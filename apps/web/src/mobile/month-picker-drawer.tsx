import { useState, type ReactElement } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button.tsx'
import { Drawer, DrawerContent, DrawerTitle } from '@/mobile/scroll-drawer.tsx'
import { getYearMonthsOfYear, getYear } from '@reflect/utils'
import { formatMonthLabel, formatShortMonthLabel } from '@reflect/app'
import { cn } from '@/lib/utils.ts'
import { hapticImpactLight } from '@/mobile/haptics.ts'
import { useMobileServices } from '@/mobile/mobile-services.ts'
import { useLocale, useT } from '@/providers/language-provider.tsx'

interface MonthPickerDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /**
   * The strip header's `YYYY-MM` month: the year the sheet opens on.
   */
  month: string
  /**
   * The selection's `YYYY-MM` month, shown filled like the strip's day.
   */
  selected: string
  /**
   * Today's `YYYY-MM` month, marked like the strip's today cell.
   */
  today: string
  /**
   * Pick a `YYYY-MM` month. The strip navigates and closes the sheet.
   */
  onPick: (month: string) => void
}

/**
 * The month title's picker sheet: a year pager over a tap-to-jump grid of its
 * twelve months (iOS's compact date-picker idiom as a bottom sheet). Only
 * tapping a month navigates; browsing years does not. The sheet dismisses by
 * drag or a tap outside, like every mobile sheet.
 */
export function MonthPickerDrawer({
  open,
  onOpenChange,
  month,
  selected,
  today,
  onPick,
}: MonthPickerDrawerProps): ReactElement {
  const t = useT()
  const locale = useLocale()
  const { haptics } = useMobileServices()
  const [year, setYear] = useState(() => getYear(month))
  // Each open starts from the currently displayed month's year, not wherever
  // the previous visit browsed to. Adjust-on-render, mirroring MonthTitle.
  const [wasOpen, setWasOpen] = useState(open)
  if (open !== wasOpen) {
    setWasOpen(open)
    if (open) {
      setYear(getYear(month))
    }
  }

  const months = getYearMonthsOfYear(year)

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent aria-label={t('mobile.daily.pickMonth')}>
        <DrawerTitle className="sr-only">{t('mobile.daily.pickMonth')}</DrawerTitle>
        <div className="flex items-center justify-between p-4">
          <Button
            variant="ghost"
            size="icon"
            className="size-9"
            aria-label={t('mobile.daily.previousYear')}
            onClick={() => setYear(year - 1)}
          >
            <ChevronLeft />
          </Button>
          <div className="text-base font-semibold tabular-nums">{year}</div>
          <Button
            variant="ghost"
            size="icon"
            className="size-9"
            aria-label={t('mobile.daily.nextYear')}
            onClick={() => setYear(year + 1)}
          >
            <ChevronRight />
          </Button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {months.map((candidate) => {
            const isSelected = candidate === selected
            const isThisMonth = candidate === today
            return (
              <button
                key={candidate}
                type="button"
                aria-label={formatMonthLabel(candidate, locale)}
                aria-pressed={isSelected}
                aria-current={isThisMonth ? 'date' : undefined}
                onClick={() => {
                  hapticImpactLight(haptics)
                  onPick(candidate)
                }}
                className={cn(
                  'h-11 rounded-lg text-sm',
                  isSelected && 'bg-primary font-semibold text-primary-foreground',
                  !isSelected && isThisMonth && 'font-semibold text-primary',
                  !isSelected && !isThisMonth && 'text-text',
                )}
              >
                {formatShortMonthLabel(candidate, locale)}
              </button>
            )
          })}
        </div>
      </DrawerContent>
    </Drawer>
  )
}
