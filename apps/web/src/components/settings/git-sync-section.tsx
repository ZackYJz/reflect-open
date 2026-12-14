import { useRef, useState, type ReactElement } from 'react'
import { ExternalLink } from 'lucide-react'
import { remoteLabel, signInNeededText } from '@reflect/app'
import {
  githubRepoOf,
  isICloudRoot,
  suggestRepoName,
  type GithubRepoRef,
  type GitSyncState,
} from '@reflect/core'
import { CountdownText } from '@/components/countdown-text.tsx'
import { ConnectGithubDialog } from '@/components/settings/connect-github-dialog.tsx'
import { ConnectGitHostDialog } from '@/components/settings/connect-git-host-dialog.tsx'
import { ConnectRepositoryDialog } from '@/components/settings/connect-repository-dialog.tsx'
import { SettingsField } from '@/components/settings/field.tsx'
import { Button } from '@/components/ui/button.tsx'
import { useAsyncAction } from '@/hooks/use-async-action.ts'
import { useGraphInfo } from '@/providers/graph-provider.tsx'
import { useLocale, useT } from '@/providers/language-provider.tsx'
import { useGitSyncActions, useGitSyncState } from '@/providers/sync-provider.tsx'
import { useAppServices } from '@/services/services-provider.tsx'

type OpenDialog =
  | { kind: 'choose' }
  | { kind: 'github' }
  // `remoteUrl` prefills the form for a remote that is already set.
  | { kind: 'host'; remoteUrl?: string }

/**
 * A short, plain-language line for each git sync state, never Git jargon.
 */
function GitSyncStatusLine({
  state,
}: {
  state: Extract<GitSyncState, { phase: 'connected' }>
}): ReactElement {
  const t = useT()
  switch (state.status.state) {
    case 'idle':
      return <span>{t('settings.sync.git.upToDate')}</span>
    case 'waiting':
      return (
        <span>
          {t('settings.sync.git.syncsInPrefix')}
          <CountdownText until={state.status.until} />
        </span>
      )
    case 'syncing':
      return <span>{t('settings.sync.git.syncing')}</span>
    case 'offline':
      return <span>{state.status.message}</span>
    case 'error':
      // A rejected GitHub sign-in (expired or revoked; the account is still
      // stored) is fixed under Accounts. A host remote gets "Update sign-in…"
      // beside this line; an SSH remote's message already names the fix
      // (ssh-add, known_hosts…).
      return (
        <span>
          {state.status.errorKind === 'auth' && state.remote.kind === 'github'
            ? t('settings.sync.git.authFailedGithub')
            : t('settings.sync.git.syncFailed', { message: state.status.message })}
        </span>
      )
  }
}

function githubRepoBrowserUrl(repo: GithubRepoRef): string {
  return `https://github.com/${repo.owner}/${repo.name}`
}

/**
 * Settings → Sync → Git repository: connect this graph to a repository on
 * GitHub or any other https host through one door, see the current state in
 * product language, sync on demand, and stop.
 */
export function GitSyncSettingsField(): ReactElement {
  const locale = useLocale()
  const t = useT()
  const state = useGitSyncState()
  const { disconnectGraph, syncNow } = useGitSyncActions()
  const graph = useGraphInfo()
  const { opener } = useAppServices()
  const [dialog, setDialog] = useState<OpenDialog | null>(null)
  const openRepoAttemptRef = useRef(0)
  const action = useAsyncAction()
  // Opening the repository in the browser is separate from sync/disconnect,
  // so neither clears the other's message.
  const [openError, setOpenError] = useState<string | null>(null)

  const hosted = graph !== null && isICloudRoot(graph.root)
  const repo = state.phase === 'connected' ? githubRepoOf(state.remote) : null
  // A remote that waits for its sign-in: a host sign-in is added here, a
  // GitHub one under Accounts, and plain http never gets one.
  const canAddSignIn =
    state.phase === 'needsCredential' &&
    state.remote.kind === 'https' &&
    !state.remote.origin.startsWith('http:')

  function openGithubRepo(): void {
    if (repo === null) {
      return
    }
    const url = githubRepoBrowserUrl(repo)
    const attempt = openRepoAttemptRef.current + 1
    openRepoAttemptRef.current = attempt
    setOpenError(null)
    void opener
      .openUrl(url)
      .then(() => {
        if (openRepoAttemptRef.current === attempt) {
          setOpenError(null)
        }
      })
      .catch(() => {
        if (openRepoAttemptRef.current === attempt) {
          setOpenError(t('settings.sync.git.openBrowserError', { url }))
        }
      })
  }

  const stopButton = (
    <Button
      variant="ghost"
      size="sm"
      title={t('settings.sync.git.stopTitle')}
      disabled={action.pending}
      onClick={() => void action.run(disconnectGraph)}
    >
      {t('settings.sync.git.stopSyncing')}
    </Button>
  )

  return (
    <>
      <SettingsField
        legend={t('settings.sync.git.legend')}
        description={
          state.phase === 'connected' && !state.isPrimaryChannel
            ? t('settings.sync.git.descSecondary')
            : state.phase === 'connected'
              ? t('settings.sync.git.descPrimary')
              : hosted
                ? t('settings.sync.git.descHosted')
                : t('settings.sync.git.descDisconnected')
        }
      >
        <div className="mt-3 flex flex-col gap-2">
          {state.phase === 'loading' ? (
            <p className="text-xs text-text-muted">{t('settings.sync.git.checking')}</p>
          ) : null}

          {state.phase === 'disconnected' ? (
            <div>
              <Button size="sm" onClick={() => setDialog({ kind: 'choose' })}>
                {t('settings.sync.git.connectButton')}
              </Button>
            </div>
          ) : null}

          {state.phase === 'needsCredential' ? (
            <>
              <p className="text-sm text-text">
                <span className="font-medium">
                  {remoteLabel(state.remote, state.remoteUrl, locale)}
                </span>
                <span className="ml-2 text-xs text-text-muted">
                  {t('settings.sync.git.signInNeeded')}
                </span>
              </p>
              <p className="text-xs text-text-muted">{signInNeededText(state.remote, locale)}</p>
              <div className="flex flex-wrap gap-2">
                {canAddSignIn ? (
                  <Button
                    size="sm"
                    onClick={() => setDialog({ kind: 'host', remoteUrl: state.remoteUrl })}
                  >
                    {t('settings.sync.git.addSignIn')}
                  </Button>
                ) : null}
                {stopButton}
              </div>
            </>
          ) : null}

          {state.phase === 'connected' ? (
            <>
              <p className="text-sm text-text">
                <span className="font-medium">
                  {remoteLabel(state.remote, state.remoteUrl, locale)}
                </span>
                <span className="ml-2 text-xs text-text-muted">
                  <GitSyncStatusLine state={state} />
                </span>
              </p>
              <div className="flex flex-wrap gap-2">
                {/* Beside iCloud the engine only commits now; the repository
                    updates after the quiet window, so the button says so. */}
                <Button
                  variant="outline"
                  size="sm"
                  disabled={state.status.state === 'syncing' || action.pending}
                  title={
                    state.isPrimaryChannel ? undefined : t('settings.sync.git.saveHistoryTitle')
                  }
                  onClick={() => void action.run(syncNow)}
                >
                  {state.isPrimaryChannel
                    ? t('settings.sync.git.syncNow')
                    : t('settings.sync.git.saveHistoryNow')}
                </Button>
                {stopButton}
                {repo !== null ? (
                  <Button variant="ghost" size="sm" onClick={openGithubRepo}>
                    <ExternalLink aria-hidden />
                    {t('settings.sync.git.openOnGithub')}
                  </Button>
                ) : null}
                {state.remote.kind === 'https' &&
                state.status.state === 'error' &&
                state.status.errorKind === 'auth' ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setDialog({ kind: 'host', remoteUrl: state.remoteUrl })}
                  >
                    {t('settings.sync.git.updateSignIn')}
                  </Button>
                ) : null}
              </div>
            </>
          ) : null}

          {action.error !== null ? (
            <p className="text-xs text-red-700 dark:text-red-300">{action.error}</p>
          ) : null}
          {/* Only while the repository it names is still connected. */}
          {openError !== null && repo !== null ? (
            <p className="text-xs text-red-700 dark:text-red-300">{openError}</p>
          ) : null}
        </div>
      </SettingsField>
      {dialog?.kind === 'choose' ? (
        <ConnectRepositoryDialog
          onChoose={(host) => setDialog(host === 'github' ? { kind: 'github' } : { kind: 'host' })}
          onClose={() => setDialog(null)}
        />
      ) : null}
      {dialog?.kind === 'github' ? (
        <ConnectGithubDialog
          suggestedRepoName={suggestRepoName(graph?.name)}
          onClose={() => setDialog(null)}
        />
      ) : null}
      {dialog?.kind === 'host' ? (
        <ConnectGitHostDialog remoteUrl={dialog.remoteUrl} onClose={() => setDialog(null)} />
      ) : null}
    </>
  )
}
