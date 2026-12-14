import { formatBinding, localizedAppCommandTitle, type AppCommandId } from '@reflect/app'
import type { AppLocale } from '@reflect/core'
import { AI_MENU_BINDING } from '@/editor/keymap.ts'
import { WEB_MESSAGES } from '@/i18n/messages.ts'
import { APP_SHORTCUTS, EDITOR_SHORTCUTS, type Shortcut } from './shortcuts.ts'

export type ShortcutRow = Shortcut & { rangeEnd?: number }

function groupShortcuts() {
  const app = new Map(APP_SHORTCUTS.map((item) => [item.id, item]))
  const editor = new Map(EDITOR_SHORTCUTS.map((item) => [item.id, item]))
  function take<Key extends string>(map: Map<Key, Shortcut>, keys: Key[]) {
    const items: Shortcut[] = []
    for (const key of keys) {
      const item = map.get(key)
      if (item) {
        items.push({ ...item, description: item.description.replace(/…$/, '') })
        map.delete(key)
      }
    }
    return items
  }
  const commands = (...ids: AppCommandId[]) => take(app, ids)
  const editing = (...bindings: string[]) => take(editor, bindings)
  return {
    General: commands(
      'palette.open',
      'shortcuts.show',
      'settings.open',
      'sidebar.toggle',
      'dev.toggleDevtools',
    ),
    Navigation: [
      ...commands('nav.today', 'nav.allNotes', 'nav.tasks', 'history.back', 'history.forward'),
      ...take(app, [...app.keys()].filter((id) => id.startsWith('graph.switch')).sort()),
    ],
    Notes: commands(
      'note.new',
      'note.openInNewWindow',
      'note.togglePin',
      'note.copyDeepLink',
      'note.copyPath',
      'note.print',
      'audioMemo.toggle',
    ),
    Find: commands('note.find', 'note.findNext', 'note.findPrevious'),
    AI: [...commands('chat.open', 'chat.new'), ...editing(AI_MENU_BINDING)],
    Formatting: editing('Mod-b', 'Mod-i', 'Mod-e', 'Mod-Shift-x', 'Mod-Shift-h', 'Mod-Shift-k'),
    Blocks: editing(
      ...[...editor.keys()].filter((key) => /^Mod-Alt-\d$/.test(key)).sort(),
      'Mod-Shift-7',
      'Mod-Shift-8',
      'Mod-Shift-9',
      'Mod-Enter',
      'Mod-Shift-Enter',
      'Mod-.',
      'Alt-ArrowUp',
      'Alt-ArrowDown',
      'Shift-Enter',
    ),
    'Caret and selection': editing(
      'Mod-ArrowUp',
      'Mod-ArrowDown',
      'Mod-Shift-ArrowUp',
      'Mod-Shift-ArrowDown',
      'Escape',
    ),
    More: [...app.values(), ...editor.values()],
  }
}

const groups = groupShortcuts()
export const SHORTCUT_COLUMNS = [
  ['General', 'Navigation', 'Notes', 'Find'],
  ['AI', 'Formatting', 'Blocks', 'Caret and selection', 'More'],
] as const
export type ShortcutGroup = (typeof SHORTCUT_COLUMNS)[number][number]
const titles = SHORTCUT_COLUMNS.flat()

export function collapseRuns(items: Shortcut[]): ShortcutRow[] {
  const rows: ShortcutRow[] = []
  for (const item of items) {
    const previous = rows.at(-1)
    const digit = item.binding.slice(-1)
    if (previous && /^\d$/.test(digit) && item.description.endsWith(digit)) {
      const first = previous.binding.slice(-1)
      const prefix = item.description.slice(0, -1)
      if (
        previous.binding.slice(0, -1) === item.binding.slice(0, -1) &&
        previous.description === prefix + first &&
        Number(digit) === (previous.rangeEnd ?? Number(first)) + 1
      ) {
        previous.rangeEnd = Number(digit)
        continue
      }
    }
    rows.push({ ...item })
  }
  return rows.map((row) => {
    return row.rangeEnd ? { ...row, description: row.description + '–' + row.rangeEnd } : row
  })
}

const aliases = new Map([
  ['cmd', '⌘'],
  ['command', '⌘'],
  ['option', '⌥'],
  ['opt', '⌥'],
  ['control', 'ctrl'],
])

function chord(text: string, apple: boolean) {
  const tokens = text
    .toLowerCase()
    .replaceAll(/([⌘⇧⌥⌃])/g, ' $1 ')
    .split(/[+\s-]+/)
    .filter(Boolean)
  return tokens.map((token) => {
    if (token === 'mod') return apple ? '⌘' : 'ctrl'
    if (token === 'enter') return '↩'
    if (token === 'arrowup') return '↑'
    if (token === 'arrowdown') return '↓'
    const name = aliases.get(token) ?? token
    if (apple) {
      if (name === 'ctrl') return '⌃'
      if (name === 'shift') return '⇧'
      if (name === 'alt') return '⌥'
    }
    return name
  })
}

const modifiers = new Set(['⌘', '⇧', '⌥', '⌃', 'ctrl', 'shift', 'alt', 'win'])

const APP_COMMAND_IDS_BY_KEY = new Map<string, AppCommandId>(
  APP_SHORTCUTS.map((item) => [item.id, item.id]),
)

const ZH_EDITOR_BINDINGS: Readonly<Record<string, string>> = {
  'Mod-b': '加粗',
  'Mod-i': '斜体',
  'Mod-e': '行内代码',
  'Mod-Shift-x': '删除线',
  'Mod-Shift-h': '高亮',
  'Mod-k': '插入或编辑链接',
  'Mod-Shift-k': '插入双向链接',
  'Mod-Alt-1': '标题 1',
  'Mod-Alt-2': '标题 2',
  'Mod-Alt-3': '标题 3',
  'Mod-Alt-4': '标题 4',
  'Mod-Alt-5': '标题 5',
  'Mod-Alt-6': '标题 6',
  'Mod-.': '折叠或展开列表项',
  'Mod-/': '打开代码块或嵌入菜单',
  'Shift-Enter': '插入换行或跳出代码块结尾',
  'Mod-Enter': '打开光标处的链接，或切换任务状态',
  'Mod-Shift-Enter': '切换圆形复选框任务状态',
  'Mod-Shift-7': '有序列表',
  'Mod-Shift-8': '无序列表',
  'Mod-Shift-9': '任务列表',
  'Alt-ArrowUp': '上移当前段落或列表项',
  'Alt-ArrowDown': '下移当前段落或列表项',
  'Mod-ArrowUp': '移动光标到文档开头',
  'Mod-ArrowDown': '移动光标到文档末尾',
  'Mod-Shift-ArrowUp': '选中至文档开头',
  'Mod-Shift-ArrowDown': '选中至文档末尾',
  Escape: '取消选区',
  [AI_MENU_BINDING]: WEB_MESSAGES['zh-CN']['shortcuts.editor.aiMenu'],
}

const ZH_GROUP_TITLES: Readonly<Record<ShortcutGroup, string>> = {
  General: WEB_MESSAGES['zh-CN']['shortcuts.group.General'],
  Navigation: WEB_MESSAGES['zh-CN']['shortcuts.group.Navigation'],
  Notes: WEB_MESSAGES['zh-CN']['shortcuts.group.Notes'],
  Find: WEB_MESSAGES['zh-CN']['shortcuts.group.Find'],
  AI: WEB_MESSAGES['zh-CN']['shortcuts.group.AI'],
  Formatting: WEB_MESSAGES['zh-CN']['shortcuts.group.Formatting'],
  Blocks: WEB_MESSAGES['zh-CN']['shortcuts.group.Blocks'],
  'Caret and selection': WEB_MESSAGES['zh-CN']['shortcuts.group.Caret and selection'],
  More: WEB_MESSAGES['zh-CN']['shortcuts.group.More'],
}

function localizedShortcut(item: Shortcut, locale: AppLocale): Shortcut {
  if (locale !== 'zh-CN') {
    return item
  }
  const commandId = APP_COMMAND_IDS_BY_KEY.get(item.id)
  if (commandId !== undefined) {
    const title = localizedAppCommandTitle(commandId, locale)
    return { ...item, description: title.replace(/…$/, '') }
  }
  const translated = ZH_EDITOR_BINDINGS[item.id]
  return translated === undefined ? item : { ...item, description: translated }
}

export function shortcutGroups(query: string, apple: boolean, locale: AppLocale = 'en') {
  const term = query.trim().toLowerCase()
  const keys = chord(term, apple)
  const fullChord = keys.length > 1 && keys.some((key) => !modifiers.has(key))
  const result = new Map<ShortcutGroup, ShortcutRow[]>()
  for (const title of titles) {
    const localizedTitle = locale === 'zh-CN' ? ZH_GROUP_TITLES[title] : title
    const localizedItems = groups[title].map((item) => localizedShortcut(item, locale))
    const items = localizedItems.filter(({ binding, description }) => {
      if (
        !term ||
        title.toLowerCase().includes(term) ||
        localizedTitle.toLowerCase().includes(term) ||
        description.toLowerCase().includes(term) ||
        (!fullChord && binding.toLowerCase().includes(term))
      ) {
        return true
      }
      const label = formatBinding(binding, apple).join(apple ? '' : '+')
      if (!fullChord && label.toLowerCase().includes(term)) return true
      const tokens = chord(label, apple)
      if (fullChord && tokens.length !== keys.length) return false
      return keys.length > 0 && keys.every((key) => tokens.includes(key))
    })
    if (items.length > 0) result.set(title, collapseRuns(items))
  }
  return result
}
