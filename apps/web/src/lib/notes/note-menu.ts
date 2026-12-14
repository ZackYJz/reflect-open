import type { ContextMenuAction, ContextMenuSeparator } from '@reflect/app'
import { canTrashNote } from '@reflect/core'
import { defaultEnTranslator, type WebTranslator } from '@/i18n/messages.ts'

export type NoteMenuId =
  | 'open'
  | 'open-in-new-window'
  | 'pin'
  | 'unpin'
  | 'toggle-private'
  | 'copy-deep-link'
  | 'copy-path'
  | 'reveal'
  | 'trash'

export type NoteMenuSurface = 'allNotes' | 'sidebar'

export interface NoteMenuTarget {
  readonly path: string
  readonly isPinned: boolean
}

type NoteMenuAction = ContextMenuAction<NoteMenuId>

type NoteMenuItem = NoteMenuAction | ContextMenuSeparator

interface NoteMenuOptions {
  surface: NoteMenuSurface
  isPrivate?: boolean | undefined
}

function action(id: NoteMenuId, title: string): NoteMenuAction {
  return { type: 'action', id, title }
}

export function getNoteMenuItems(
  notes: readonly NoteMenuTarget[],
  options: NoteMenuOptions,
  t: WebTranslator = defaultEnTranslator,
): NoteMenuItem[] {
  const allNotes = options.surface === 'allNotes'
  const single = notes.length === 1
  const { isPrivate } = options
  const groups = [
    [
      allNotes && single && action('open', t('noteMenu.open')),
      single && action('open-in-new-window', t('noteMenu.openInNewWindow')),
    ],
    [
      notes.some((note) => !note.isPinned)
        ? action('pin', single ? t('noteMenu.pinOne') : t('noteMenu.pinMany'))
        : action('unpin', single ? t('noteMenu.unpinOne') : t('noteMenu.unpinMany')),
      single &&
        isPrivate !== undefined &&
        action('toggle-private', isPrivate ? t('noteMenu.unlock') : t('noteMenu.lock')),
    ],
    [
      single && action('copy-deep-link', t('noteMenu.copyLink')),
      single && action('copy-path', t('noteMenu.copyFilePath')),
      single && action('reveal', t('noteMenu.revealFinder')),
    ],
    [
      allNotes &&
        notes.some((note) => canTrashNote(note.path)) &&
        action('trash', t('noteMenu.moveToTrash')),
    ],
  ]
  return groups
    .map((group) => group.filter((item): item is NoteMenuAction => item !== false))
    .filter((group) => group.length > 0)
    .flatMap((group, index) => (index === 0 ? group : [{ type: 'separator' } as const, ...group]))
}
