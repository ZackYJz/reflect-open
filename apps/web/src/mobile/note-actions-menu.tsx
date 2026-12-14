import type { MenuConfirm } from '@reflect/types'
import { useRef } from 'react'
import { canTrashNote, errorMessage } from '@reflect/core'
import type { ChromeMenuItem } from '@/mobile/chrome/screen-chrome.ts'
import { useNoteRowState } from '@/hooks/use-note-row.ts'
import { usePinnedNotes } from '@/hooks/use-pinned-notes.ts'
import { shareNote } from '@/mobile/share.ts'
import type { WebTranslator } from '@/i18n/messages.ts'
import { useT } from '@/providers/language-provider.tsx'
import { useAppServices, useCoreServices } from '@/services/services-provider.tsx'

export const NOTE_DELETE_FAILED = 'Could not delete the note'

/**
 * The confirmation before a note moves to the graph's trash.
 */
export const NOTE_DELETE_CONFIRM: MenuConfirm = {
  title: 'Delete this note?',
  message:
    'It moves to the graph’s trash and disappears from your notes. You can recover it on desktop.',
  action: 'Delete',
}

export function noteDeleteConfirm(t: WebTranslator): MenuConfirm {
  return {
    title: t('mobile.note.deleteTitle'),
    message: t('mobile.note.deleteMessage'),
    action: t('common.delete'),
  }
}

/**
 * The note actions of one note: the menu items, and the function that runs
 * one by id.
 */
export interface NoteActions {
  items: ChromeMenuItem[]
  runAction: (id: string) => Promise<void>
}

/**
 * The note actions of `path`: pin, lock or unlock, share, and delete to the
 * graph's trash. Pin and privacy read the note row with the overlay merged
 * over the index, so a menu reopened during a write shows the new state.
 * `runAction` runs Delete at once; the Delete item carries its confirmation.
 */
export function useNoteActions(path: string, onDeleted: () => void): NoteActions {
  const t = useT()
  const { noteActions, logger } = useCoreServices()
  const { share: shareService } = useAppServices()
  const isPinned = usePinnedNotes().some((note) => note.path === path)
  const { row: noteRow, settled: privacyReady } = useNoteRowState(path)
  const isPrivate = noteRow?.isPrivate ?? false
  const privacyActionLabel = !privacyReady
    ? t('mobile.note.loadingPrivacy')
    : isPrivate
      ? t('mobile.note.unlockNote')
      : t('mobile.note.lockNote')
  // Set while a delete runs, so a second confirm waits.
  const deletingRef = useRef(false)

  const runAction = async (id: string): Promise<void> => {
    switch (id) {
      case 'pin':
        await noteActions.togglePinned(path)
        return
      case 'privacy':
        await noteActions.togglePrivate(path)
        return
      case 'share':
        try {
          await shareNote(shareService, path)
        } catch (cause) {
          logger.error('share failed:', errorMessage(cause))
        }
        return
      case 'delete':
        if (!canTrashNote(path) || deletingRef.current) {
          return
        }
        deletingRef.current = true
        try {
          await noteActions.trashOne(path)
        } catch (cause) {
          deletingRef.current = false
          logger.error('delete failed:', errorMessage(cause))
          throw new Error(t('mobile.note.deleteFailed'), { cause })
        }
        onDeleted()
        return
    }
  }

  return {
    items: noteActionItems({
      isPinned,
      isPrivate,
      privacyReady,
      privacyActionLabel,
      canShare: 'share' in navigator,
      canDelete: canTrashNote(path),
      labels: {
        pin: t('mobile.note.pin'),
        unpin: t('mobile.note.unpin'),
        share: t('mobile.note.share'),
        delete: t('common.delete'),
        deleteConfirm: noteDeleteConfirm(t),
      },
    }),
    runAction,
  }
}

export interface NoteActionLabels {
  pin: string
  unpin: string
  share: string
  delete: string
  deleteConfirm: MenuConfirm
}

const DEFAULT_NOTE_ACTION_LABELS: NoteActionLabels = {
  pin: 'Pin',
  unpin: 'Unpin',
  share: 'Share',
  delete: 'Delete',
  deleteConfirm: NOTE_DELETE_CONFIRM,
}

/**
 * The note actions as menu items. Delete, when the note can go to the
 * trash, carries `NOTE_DELETE_CONFIRM`.
 */
export function noteActionItems({
  isPinned,
  isPrivate,
  privacyReady,
  privacyActionLabel,
  canShare,
  canDelete,
  labels = DEFAULT_NOTE_ACTION_LABELS,
}: {
  isPinned: boolean
  isPrivate: boolean
  privacyReady: boolean
  privacyActionLabel: string
  canShare: boolean
  canDelete: boolean
  labels?: NoteActionLabels
}): ChromeMenuItem[] {
  const items: ChromeMenuItem[] = [
    {
      type: 'action',
      id: 'pin',
      title: isPinned ? labels.unpin : labels.pin,
      icon: isPinned ? 'pin-off' : 'pin',
      destructive: false,
    },
    {
      type: 'action',
      id: 'privacy',
      title: privacyActionLabel,
      icon: privacyReady && isPrivate ? 'lock-open' : 'lock',
      destructive: false,
      disabled: !privacyReady,
    },
  ]
  // The Android WebView has no Web Share API.
  if (canShare) {
    items.push({
      type: 'action',
      id: 'share',
      title: labels.share,
      icon: 'share',
      destructive: false,
    })
  }
  if (!canDelete) {
    return items
  }
  return [
    ...items,
    {
      type: 'section',
      items: [
        {
          type: 'action',
          id: 'delete',
          title: labels.delete,
          icon: 'trash',
          destructive: true,
          confirm: labels.deleteConfirm,
        },
      ],
    },
  ]
}
