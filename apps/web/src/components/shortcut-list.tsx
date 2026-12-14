import {
  Compass,
  NotebookText,
  PanelsTopLeft,
  Search,
  Sparkles,
  Type,
  ListTree,
  TextCursorInput,
  Keyboard,
  type LucideIcon,
} from 'lucide-react'
import { ShortcutKeys } from '@/components/shortcut-keys.tsx'
import type { WebMessageKey } from '@/i18n/messages.ts'
import {
  SHORTCUT_COLUMNS,
  shortcutGroups,
  type ShortcutGroup,
  type ShortcutRow,
} from '@/lib/shortcut-groups.ts'
import { useLocale, useT } from '@/providers/language-provider.tsx'
import { useAppServices, useCoreServices } from '@/services/services-provider.tsx'

const icons: Record<ShortcutGroup, LucideIcon> = {
  Navigation: Compass,
  Notes: NotebookText,
  General: PanelsTopLeft,
  Find: Search,
  AI: Sparkles,
  Formatting: Type,
  Blocks: ListTree,
  'Caret and selection': TextCursorInput,
  More: Keyboard,
}

const GROUP_TITLE_KEYS: Record<ShortcutGroup, WebMessageKey> = {
  General: 'shortcuts.group.General',
  Navigation: 'shortcuts.group.Navigation',
  Notes: 'shortcuts.group.Notes',
  Find: 'shortcuts.group.Find',
  AI: 'shortcuts.group.AI',
  Formatting: 'shortcuts.group.Formatting',
  Blocks: 'shortcuts.group.Blocks',
  'Caret and selection': 'shortcuts.group.Caret and selection',
  More: 'shortcuts.group.More',
}

function ShortcutSection({ title, rows }: { title: ShortcutGroup; rows: ShortcutRow[] }) {
  const t = useT()
  const { keymap } = useAppServices()
  const Icon = icons[title]
  return (
    <section>
      <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold">
        <Icon aria-hidden className="size-4 text-text-muted" />
        {t(GROUP_TITLE_KEYS[title])}
      </h3>
      <ul>
        {rows.map(({ id, description, binding, rangeEnd }) => (
          <li
            key={id}
            className="-mx-2 flex items-start justify-between gap-3 rounded-md px-2 py-1 text-sm leading-5 text-text hover:bg-surface-hover"
          >
            <span className="min-w-0 py-0.5 text-pretty wrap-break-word">{description}</span>
            <span className="sr-only">
              {keymap.formatLabel(binding)}
              {rangeEnd && t('shortcuts.through') + rangeEnd}
            </span>
            <ShortcutKeys binding={binding} variant="separate" rangeEnd={rangeEnd} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export function ShortcutList({ query }: { query: string }) {
  const locale = useLocale()
  const t = useT()
  const { platform } = useCoreServices()
  const term = query.trim()
  const groups = shortcutGroups(term, platform.isApplePlatform, locale)
  const count = [...groups.values()].reduce((sum, rows) => sum + rows.length, 0)
  const sections = term ? [SHORTCUT_COLUMNS.flat()] : SHORTCUT_COLUMNS
  return (
    <>
      <p
        role="status"
        className={
          count
            ? 'sr-only'
            : 'min-h-48 px-6 py-16 text-center text-sm wrap-break-word text-text-secondary'
        }
      >
        {count === 0
          ? t('shortcuts.noMatch', { term })
          : count === 1
            ? t('shortcuts.rowOne')
            : t('shortcuts.rowMany', { count: String(count) })}
      </p>
      {count > 0 && (
        <div
          className={term ? 'mx-auto min-h-48 max-w-xl' : 'grid gap-y-5 md:grid-cols-2 md:divide-x'}
        >
          {sections.map((column) => (
            <div
              key={column[0]}
              className="min-w-0 space-y-5 px-5 first:pt-5 last:pb-5 md:py-5 lg:px-6"
            >
              {column.map((title) => {
                const rows = groups.get(title)
                return rows && <ShortcutSection key={title} title={title} rows={rows} />
              })}
            </div>
          ))}
        </div>
      )}
    </>
  )
}
