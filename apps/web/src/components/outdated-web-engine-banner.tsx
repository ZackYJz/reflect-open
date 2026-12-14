import { XIcon } from 'lucide-react'
import { useState, type ReactElement } from 'react'
import { InlineAlert } from '@/components/inline-alert.tsx'
import { Button } from '@/components/ui/button.tsx'
import { useT } from '@/providers/language-provider.tsx'

/**
 * The editor colors use `light-dark()`, which Safari supports from 17.5.
 */
const SUPPORTS_LIGHT_DARK = CSS.supports('color', 'light-dark(#000, #fff)')

/**
 * A dismissible warning, floating at the top of the window, shown when the
 * system web engine is too old for the app's colors.
 */
export function OutdatedWebEngineBanner(): ReactElement | null {
  const t = useT()
  const [dismissed, setDismissed] = useState(false)
  if (SUPPORTS_LIGHT_DARK || dismissed) {
    return null
  }
  return (
    <div className="fixed inset-x-safe-offset-4 top-safe-or-9 z-50 mx-auto max-w-md rounded-md bg-background shadow-lg">
      <InlineAlert className="flex items-center gap-2">
        <span className="flex-1">{t('app.outdatedEngine')}</span>
        <Button
          variant="ghost"
          size="icon-xs"
          aria-label={t('common.dismiss')}
          onClick={() => {
            setDismissed(true)
          }}
        >
          <XIcon />
        </Button>
      </InlineAlert>
    </div>
  )
}
