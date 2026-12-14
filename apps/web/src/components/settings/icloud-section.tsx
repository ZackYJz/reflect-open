import { useState, type ReactElement } from 'react'
import { useQuery } from '@tanstack/react-query'
import { isICloudRoot, type GitSyncState } from '@reflect/core'
import { SettingsField } from '@/components/settings/field.tsx'
import { Button } from '@/components/ui/button.tsx'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog.tsx'
import { InlineAlert } from '@/components/inline-alert.tsx'
import { useAsyncAction } from '@/hooks/use-async-action.ts'
import { useICloudStall } from '@/hooks/use-icloud-stall.ts'
import { queryKeys } from '@/lib/query-client.ts'
import { useSelector } from '@/lib/use-store.ts'
import type { WebTranslator } from '@/i18n/messages.ts'
import { useGraphActions, useGraphInfo } from '@/providers/graph-provider.tsx'
import { useT } from '@/providers/language-provider.tsx'
import { useGitSyncActions, useGitSyncStore } from '@/providers/sync-provider.tsx'
import { useAppServices, useCoreServices } from '@/services/services-provider.tsx'

const PENDING_NOTES_REFETCH_MS = 5_000

function selectGitSyncConnected(state: GitSyncState): boolean {
  return state.phase === 'connected'
}

function pendingNotesLine(count: number, t: WebTranslator): string {
  return count === 1
    ? t('settings.sync.icloud.pendingOne')
    : t('settings.sync.icloud.pendingMany', { count: String(count) })
}

/**
 * Settings → Sync → iCloud Drive: shows whether the graph syncs through iCloud
 * Drive, and moves a local graph into the container. The move copies (count and
 * byte verified), then disconnects the old folder's Git backup remote before
 * reopening the graph at its iCloud home. Copy-first order means a failed copy
 * leaves everything, the backup included, as it was; the original folder stays
 * on disk untouched as the recovery copy either way.
 *
 * macOS only: Windows and Linux have no iCloud Drive, and mobile chooses its
 * storage in onboarding.
 */
export function IcloudSettingsField(): ReactElement | null {
  const t = useT()
  const graph = useGraphInfo()
  const { openRecent } = useGraphActions()
  const gitSyncConnected = useSelector(useGitSyncStore(), selectGitSyncConnected)
  const { disconnectGraph } = useGitSyncActions()
  const { icloudMigration: migration, icloudNative, platform, logger } = useCoreServices()
  const { opener } = useAppServices()
  const stall = useICloudStall()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const move = useAsyncAction()
  // The move's own failure text: a return value, set mid-action by `onCopied`.
  const [error, setError] = useState<string | null>(null)
  const hosted = graph !== null && isICloudRoot(graph.root)
  const { data: status } = useQuery({
    queryKey: queryKeys.icloud.status,
    queryFn: () => icloudNative.status(),
    enabled: platform.isMacosDesktop,
  })
  const pendingNotes = useQuery({
    queryKey: queryKeys.icloud.pendingNotes(graph?.root),
    queryFn: () => {
      return graph === null ? Promise.resolve(0) : icloudNative.pendingCount(graph.root, 'notes')
    },
    enabled: platform.isMacosDesktop && hosted,
    staleTime: PENDING_NOTES_REFETCH_MS,
    refetchInterval: (query) => {
      const count = query.state.data
      return typeof count === 'number' && count > 0 ? PENDING_NOTES_REFETCH_MS : false
    },
  })

  // The navigator hides the entry off macOS through the same gate; the two
  // must agree (see use-visible-settings-sections).
  if (!platform.isMacosDesktop || graph === null) {
    return null
  }

  async function moveToICloud(): Promise<void> {
    setError(null)
    // Never rejects: the result is the user-facing failure text.
    const failure = await migration.moveGraph({
      disconnectGitSync: gitSyncConnected ? disconnectGraph : null,
      openGraph: openRecent,
      onCopied: (failureSoFar) => {
        setError(failureSoFar)
        setConfirmOpen(false)
      },
    })
    setError(failure)
  }

  const shownError = error ?? move.error

  return (
    <>
      <SettingsField
        legend={t('settings.sync.icloud.legend')}
        description={
          hosted
            ? t('settings.sync.icloud.descHosted')
            : status?.available === true
              ? t('settings.sync.icloud.descAvailable')
              : t('settings.sync.icloud.descUnavailable')
        }
      >
        {hosted && pendingNotes.data !== undefined && pendingNotes.data > 0 ? (
          <p className="mt-3 text-xs text-text-muted">{pendingNotesLine(pendingNotes.data, t)}</p>
        ) : null}
        {stall !== null ? (
          <InlineAlert className="mt-3">
            <p className="font-medium">{t('settings.sync.icloud.stallTitle')}</p>
            <p className="mt-1">{t('settings.sync.icloud.stallBody')}</p>
            <div className="mt-2 flex justify-end gap-2">
              <Button size="xs" variant="outline" onClick={() => stall.confirm()}>
                {t('settings.sync.icloud.stallConfirm')}
              </Button>
              <Button
                size="xs"
                variant="outline"
                onClick={() => {
                  void opener.revealInFileManager(graph.root).catch((cause: unknown) => {
                    logger.error('open graph folder failed:', cause)
                  })
                }}
              >
                {t('settings.sync.icloud.revealFinder')}
              </Button>
            </div>
          </InlineAlert>
        ) : null}
        {hosted ? null : (
          <div className="mt-2">
            <Dialog
              open={confirmOpen}
              onOpenChange={(open) => !move.pending && setConfirmOpen(open)}
            >
              <DialogTrigger
                render={
                  <Button size="xs" variant="outline" disabled={status?.available !== true}>
                    {t('settings.sync.icloud.moveButton')}
                  </Button>
                }
              />
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{t('settings.sync.icloud.moveTitle')}</DialogTitle>
                  <DialogDescription>
                    {`${t('settings.sync.icloud.moveDesc')}${gitSyncConnected ? t('settings.sync.icloud.moveDescGitExtra') : ''}`}
                  </DialogDescription>
                </DialogHeader>
                {/* A failure before the copy lands keeps the dialog open; show it here too. */}
                {shownError !== null ? <InlineAlert tone="error">{shownError}</InlineAlert> : null}
                <DialogFooter>
                  <DialogClose
                    render={
                      <Button variant="ghost" disabled={move.pending}>
                        {t('common.cancel')}
                      </Button>
                    }
                  />
                  <Button disabled={move.pending} onClick={() => void move.run(moveToICloud)}>
                    {move.pending
                      ? t('settings.sync.icloud.moving')
                      : t('settings.sync.icloud.moveAction')}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        )}
        {shownError !== null ? <p className="mt-2 text-xs text-destructive">{shownError}</p> : null}
      </SettingsField>
    </>
  )
}
