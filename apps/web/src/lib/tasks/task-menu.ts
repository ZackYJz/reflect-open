import type { ContextMenuItem } from '@reflect/app'
import type { OpenTask } from '@reflect/core'
import { defaultEnTranslator, type WebTranslator } from '@/i18n/messages.ts'
import { getTaskDatePresets } from './task-date-presets.ts'

export type TaskMenuId =
  | 'toggle'
  | `schedule:${string}`
  | 'clear-date'
  | 'convert'
  | 'open-note'
  | 'open-note-in-new-window'
  | 'delete'

type TaskMenuItem = ContextMenuItem<TaskMenuId>

export function getTaskMenuItems(
  tasks: readonly OpenTask[],
  today: string,
  t: WebTranslator = defaultEnTranslator,
): TaskMenuItem[] {
  const notePath = tasks[0]?.notePath
  const items: TaskMenuItem[] = [
    {
      type: 'action',
      id: 'toggle',
      title: tasks.some((task) => !task.checked)
        ? t('tasks.menu.markCompleted')
        : t('tasks.menu.markIncomplete'),
    },
    {
      type: 'submenu',
      title: t('tasks.menu.dueDate'),
      items: [
        ...getTaskDatePresets(today, t).map((preset): TaskMenuItem => {
          return {
            type: 'action',
            id: `schedule:${preset.date}`,
            title: preset.title,
            checked: tasks.every((task) => task.dueDate === preset.date),
          }
        }),
        { type: 'separator' },
        {
          type: 'action',
          id: 'clear-date',
          title: t('common.none'),
          checked: tasks.every((task) => task.dueDate === null),
        },
      ],
    },
    { type: 'action', id: 'convert', title: t('tasks.menu.convertToBullet') },
  ]
  if (tasks.every((task) => task.notePath === notePath)) {
    items.push(
      { type: 'separator' },
      { type: 'action', id: 'open-note', title: t('tasks.menu.openNote') },
      { type: 'action', id: 'open-note-in-new-window', title: t('tasks.menu.openNoteNewWindow') },
    )
  }
  items.push({ type: 'separator' }, { type: 'action', id: 'delete', title: t('common.delete') })
  return items
}
