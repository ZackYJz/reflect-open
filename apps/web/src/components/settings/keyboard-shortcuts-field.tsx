import { APP_COMMANDS } from '@reflect/app'
import type { ReactElement } from 'react'
import { Keyboard } from 'lucide-react'
import { ShortcutKeys } from '@/components/shortcut-keys.tsx'
import { Button } from '@/components/ui/button.tsx'
import { useT } from '@/providers/language-provider.tsx'
import { useShortcuts } from '@/providers/shortcuts-provider.tsx'

const SHORTCUTS_BINDING = APP_COMMANDS['shortcuts.show'].keybinding

export function KeyboardShortcutsField(): ReactElement {
  const t = useT()
  const { openShortcuts } = useShortcuts()

  return (
    <div className="flex items-center justify-between gap-4 px-4 py-3.5">
      <div className="min-w-0">
        <div className="text-sm font-medium text-text">{t('settings.shortcuts.legend')}</div>
        <p className="mt-0.5 text-xs text-text-muted">{t('settings.shortcuts.description')}</p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <ShortcutKeys binding={SHORTCUTS_BINDING} className="hidden sm:flex" />
        <Button type="button" variant="outline" size="sm" onClick={openShortcuts}>
          <Keyboard aria-hidden data-icon="inline-start" strokeWidth={1.75} />
          {t('settings.shortcuts.showAll')}
        </Button>
      </div>
    </div>
  )
}
