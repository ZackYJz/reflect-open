import type { ReactElement } from 'react'
import type { GraphImportProgress, GraphImportSummary, V1ImportState } from '@reflect/core'
import { Button } from '@/components/ui/button.tsx'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from '@/components/ui/dialog.tsx'
import { Progress } from '@/components/ui/progress.tsx'
import { defaultEnTranslator, type WebTranslator } from '@/i18n/messages.ts'
import { useFrozen } from '@/lib/use-frozen.ts'
import { useT } from '@/providers/language-provider.tsx'

interface V1ImportDialogProps {
  state: V1ImportState
  onCancel: () => void
  onDismiss: () => void
}

export function summaryText(
  summary: GraphImportSummary,
  t: WebTranslator = defaultEnTranslator,
): string {
  const parts = [
    summary.importedFiles === 1
      ? t('import.summary.filesOne')
      : t('import.summary.filesMany', { count: String(summary.importedFiles) }),
  ]
  if (summary.mergedFiles > 0) {
    parts.push(
      summary.mergedFiles === 1
        ? t('import.summary.mergedOne')
        : t('import.summary.mergedMany', { count: String(summary.mergedFiles) }),
    )
  }
  if (summary.renamedFiles > 0) {
    parts.push(t('import.summary.renamed', { count: String(summary.renamedFiles) }))
  }
  if (summary.skippedFiles > 0) {
    parts.push(t('import.summary.skipped', { count: String(summary.skippedFiles) }))
  }
  if (summary.downloadedAssets > 0) {
    parts.push(
      summary.downloadedAssets === 1
        ? t('import.summary.downloadedOne')
        : t('import.summary.downloadedMany', { count: String(summary.downloadedAssets) }),
    )
  }
  const text = `${parts.join(t('import.summary.separator'))}${t('import.summary.period')}`
  if (summary.failedAssetDownloads === 0) {
    return text
  }
  if (summary.failedAssetDownloads === 1) {
    return `${text}${t('import.summary.failedOne')}`
  }
  return `${text}${t('import.summary.failedMany', { count: String(summary.failedAssetDownloads) })}`
}

function stageText(progress: GraphImportProgress | null, t: WebTranslator): string {
  if (progress === null) {
    return t('import.stage.reading')
  }
  if (progress.stage === 'downloading') {
    return t('import.stage.downloading', {
      done: String(progress.done),
      total: String(progress.total),
    })
  }
  return t('import.stage.adding', {
    done: String(progress.done),
    total: String(progress.total),
  })
}

function stagePercent(progress: GraphImportProgress | null): number | undefined {
  if (progress === null || progress.total === 0) {
    return undefined
  }
  return Math.round((progress.done / progress.total) * 100)
}

/**
 * The modal face of a running Reflect Classic import. While the import runs the
 * dialog cannot be dismissed (there is nothing else to do in the graph until
 * it settles), but it can be cancelled up until writing starts, because
 * nothing lands in the graph before then. Once finished it reports the
 * outcome and closes on demand.
 */
export function V1ImportDialog({ state, onCancel, onDismiss }: V1ImportDialogProps): ReactElement {
  const t = useT()
  const running = state.phase === 'running'
  // The last shown state, so the exit animation keeps its content.
  const shown = useFrozen(state.phase === 'idle', state)
  // Cancelling mid-write would leave a half-imported graph; the native side
  // only honours cancellation before writes start, so the button goes with it.
  const cancellable =
    shown.phase === 'running' && (shown.progress === null || shown.progress.stage === 'downloading')

  return (
    <Dialog
      open={state.phase !== 'idle'}
      onOpenChange={(next, eventDetails) => {
        if (next) {
          return
        }
        if (running || eventDetails.reason === 'outside-press') {
          eventDetails.cancel()
          return
        }
        onDismiss()
      }}
    >
      <DialogContent showCloseButton={false}>
        {shown.phase === 'running' ? (
          <>
            <DialogTitle>{t('import.runningTitle')}</DialogTitle>
            <DialogDescription role="status">{stageText(shown.progress, t)}</DialogDescription>
            <Progress value={stagePercent(shown.progress) ?? null} />
            {cancellable ? (
              <DialogFooter>
                <Button variant="ghost" disabled={shown.cancelling} onClick={onCancel}>
                  {shown.cancelling ? t('import.cancelling') : t('common.cancel')}
                </Button>
              </DialogFooter>
            ) : null}
          </>
        ) : null}
        {shown.phase === 'done' ? (
          <>
            <DialogTitle>{t('import.doneTitle')}</DialogTitle>
            <DialogDescription role="status">{summaryText(shown.summary, t)}</DialogDescription>
            <DialogFooter>
              <Button onClick={onDismiss}>{t('common.done')}</Button>
            </DialogFooter>
          </>
        ) : null}
        {shown.phase === 'failed' ? (
          <>
            <DialogTitle>{t('import.failedTitle')}</DialogTitle>
            <DialogDescription role="alert">{shown.message}</DialogDescription>
            <DialogFooter>
              <Button variant="ghost" onClick={onDismiss}>
                {t('common.close')}
              </Button>
            </DialogFooter>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
