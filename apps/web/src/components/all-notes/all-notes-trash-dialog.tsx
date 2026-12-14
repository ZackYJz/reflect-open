import { useCallback, type ReactElement } from 'react'
import { ConfirmActionDialog } from '@/components/confirm-action-dialog.tsx'
import { useNoteTrash } from '@/lib/notes/use-note-trash.ts'
import { useT } from '@/providers/language-provider.tsx'

interface AllNotesTrashDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /**
   * The notes to trash, a snapshot taken when the confirm opened, not the live
   * selection. The delete prunes the selection as it removes rows, so driving
   * the dialog off this stable copy keeps the title from flipping to "0 notes".
   */
  paths: readonly string[]
  /**
   * Run after every note is trashed, so the screen can clear its selection.
   */
  onTrashed: () => void
}

/**
 * The All Notes bulk-trash confirmation. Owns the delete ({@link useNoteTrash})
 * so the screen only tracks which paths to trash and whether the dialog is open.
 *
 * It always closes on confirm: on full success it clears the selection, and on
 * any failure it leaves the selection alone so the notes that did not trash
 * stay selected, ready to retry. {@link useNoteTrash} reports the reason
 * through the operations toast. No inline error, no in-dialog retry.
 */
export function AllNotesTrashDialog({
  open,
  onOpenChange,
  paths,
  onTrashed,
}: AllNotesTrashDialogProps): ReactElement | null {
  const t = useT()
  const { trash } = useNoteTrash()
  const count = paths.length

  // `trash` never rejects (failures go to the operations toast), so the
  // dialog always closes when it settles.
  const confirm = useCallback(async (): Promise<void> => {
    if (await trash(paths)) {
      onTrashed()
    }
  }, [trash, paths, onTrashed])
  const close = useCallback(() => onOpenChange(false), [onOpenChange])

  if (!open) {
    return null
  }

  return (
    <ConfirmActionDialog
      title={
        count === 1
          ? t('allNotes.trashTitleOne')
          : t('allNotes.trashTitleMany', { count: String(count) })
      }
      description={count === 1 ? t('allNotes.trashDescOne') : t('allNotes.trashDescMany')}
      confirmLabel={t('allNotes.trash')}
      pendingLabel={t('allNotes.trashing')}
      variant="destructive"
      focusConfirm
      onConfirm={confirm}
      onClose={close}
    />
  )
}
