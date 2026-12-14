import type { ReactElement } from 'react'
import { InlineAlert } from '@/components/inline-alert.tsx'
import { ConnectGithubFinishStep } from '@/components/settings/connect-github-finish-step.tsx'
import { GithubAuthStep } from '@/components/settings/github-auth-step.tsx'
import { Button } from '@/components/ui/button.tsx'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog.tsx'
import { Input } from '@/components/ui/input.tsx'
import { useConnectGithubWizard } from '@/hooks/use-connect-github-wizard.ts'
import type { WebMessageKey } from '@/i18n/messages.ts'
import { useT } from '@/providers/language-provider.tsx'
import { useMaybeGraphServices } from '@/services/services-provider.tsx'
import type { ConnectGithubWizardDeps, ConnectWizardStep } from '@reflect/app'

interface ConnectGithubDialogProps {
  /**
   * A suggested name for a newly created backup repo (from the graph name).
   */
  suggestedRepoName: string
  onClose: () => void
  /**
   * Delay between repo-existence polls on the create handoff (test hook).
   */
  pollIntervalMs?: number
}

const STEP_DESCRIPTION_KEYS: Record<ConnectWizardStep, WebMessageKey> = {
  repo: 'settings.sync.github.step.repo',
  auth: 'settings.sync.github.step.auth',
  finish: 'settings.sync.github.step.finish',
  connected: 'settings.sync.github.step.connected',
}

/**
 * The desktop "Connect GitHub" dialog: a Dialog shell over
 * {@link useConnectGithubWizard}, which owns the whole flow (repo, sign-in,
 * connect, with the create-handoff and grant-access polls and the public-repo
 * consent gate). Flow changes belong in the hook.
 */
export function ConnectGithubDialog(props: ConnectGithubDialogProps): ReactElement | null {
  // Connect is offered only while the graph runs git sync, which has a connector.
  const connector = useMaybeGraphServices()?.githubConnector ?? null
  return connector === null ? null : <ConnectGithubDialogContent {...props} connector={connector} />
}

function ConnectGithubDialogContent({
  connector,
  suggestedRepoName,
  onClose,
  pollIntervalMs = 3000,
}: ConnectGithubDialogProps & {
  connector: ConnectGithubWizardDeps['connector']
}): ReactElement {
  const t = useT()
  const { state, wizard } = useConnectGithubWizard({
    connector,
    suggestedRepoName,
    onConnected: onClose,
    pollIntervalMs,
  })

  return (
    <Dialog
      open
      onOpenChange={(isOpen) => {
        if (!isOpen) {
          onClose()
        }
      }}
    >
      <DialogContent showCloseButton={false} className="max-w-sm">
        <DialogHeader>
          <DialogTitle>{t('settings.sync.github.title')}</DialogTitle>
          <DialogDescription>{t(STEP_DESCRIPTION_KEYS[state.step])}</DialogDescription>
        </DialogHeader>

        {state.step === 'repo' ? (
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2 text-sm text-text">
                <input
                  type="radio"
                  name="repo-mode"
                  checked={state.mode === 'create'}
                  onChange={() => wizard.setMode('create')}
                />
                {t('settings.sync.github.createNew')}
              </label>
              {state.mode === 'create' ? (
                <Input
                  autoFocus
                  value={state.repoName}
                  onChange={(event) => wizard.setRepoName(event.target.value)}
                  className="ml-6 w-auto"
                  aria-label={t('settings.sync.github.newNameAria')}
                />
              ) : null}
              <label className="flex items-center gap-2 text-sm text-text">
                <input
                  type="radio"
                  name="repo-mode"
                  checked={state.mode === 'existing'}
                  onChange={() => wizard.setMode('existing')}
                />
                {t('settings.sync.github.useExisting')}
              </label>
              {state.mode === 'existing' ? (
                <Input
                  autoFocus
                  value={state.existingRepo}
                  onChange={(event) => wizard.setExistingRepo(event.target.value)}
                  placeholder="owner/name"
                  className="ml-6 w-auto"
                  aria-label={t('settings.sync.github.existingAria')}
                />
              ) : null}
            </div>
            <Button onClick={wizard.continueFromRepo} size="sm">
              {t('common.continue')}
            </Button>
          </div>
        ) : null}

        {state.step === 'auth' ? (
          <GithubAuthStep
            onAuthed={wizard.onAuthed}
            repoName={state.choice.kind === 'create' ? state.choice.name : undefined}
          />
        ) : null}

        {state.step === 'finish' ? (
          <ConnectGithubFinishStep state={state} wizard={wizard} layout="row" />
        ) : null}

        {state.step === 'repo' && state.error !== null ? (
          <InlineAlert tone="error">{state.error}</InlineAlert>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
