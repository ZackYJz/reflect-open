import type { ReactElement } from 'react'
import { Check } from 'lucide-react'
import { Drawer, DrawerBody, DrawerContent, DrawerTitle } from '@/mobile/scroll-drawer.tsx'
import type { TaskFilters } from '@reflect/core'
import { cn } from '@/lib/utils.ts'
import { hapticImpactLight } from '@/mobile/haptics.ts'
import { useMobileServices } from '@/mobile/mobile-services.ts'
import { useT } from '@/providers/language-provider.tsx'

interface TaskFiltersDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  filters: TaskFilters
  toggle: (key: keyof TaskFilters) => void
}

const BUCKETS = [
  { key: 'pinned', labelKey: 'mobile.tasks.filter.pinned' },
  { key: 'current', labelKey: 'mobile.tasks.filter.current' },
  { key: 'overdue', labelKey: 'mobile.tasks.filter.overdue' },
  { key: 'upcoming', labelKey: 'mobile.tasks.filter.upcoming' },
  { key: 'other', labelKey: 'mobile.tasks.filter.other' },
] as const satisfies ReadonlyArray<{
  key: keyof TaskFilters
  labelKey:
    | 'mobile.tasks.filter.pinned'
    | 'mobile.tasks.filter.current'
    | 'mobile.tasks.filter.overdue'
    | 'mobile.tasks.filter.upcoming'
    | 'mobile.tasks.filter.other'
}>

/**
 * The Tasks tab's filter sheet. "Show archived" reveals the whole completed
 * history. Rows toggle without closing, so several filters flip in one visit.
 */
export function TaskFiltersDrawer({
  open,
  onOpenChange,
  filters,
  toggle,
}: TaskFiltersDrawerProps): ReactElement {
  const t = useT()
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent aria-label={t('mobile.tasks.filtersTitle')}>
        <DrawerTitle>{t('mobile.tasks.filtersTitle')}</DrawerTitle>
        <DrawerBody className="px-4">
          <div className="flex flex-col">
            {BUCKETS.map(({ key, labelKey }) => (
              <FilterRow
                key={key}
                label={t(labelKey)}
                checked={filters[key]}
                onToggle={() => toggle(key)}
              />
            ))}
            <div className="my-1 border-t border-border" />
            <FilterRow
              label={t('mobile.tasks.filter.showArchived')}
              checked={filters.archived}
              onToggle={() => toggle('archived')}
            />
          </div>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  )
}

function FilterRow({
  label,
  checked,
  onToggle,
}: {
  label: string
  checked: boolean
  onToggle: () => void
}): ReactElement {
  const { haptics } = useMobileServices()
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => {
        hapticImpactLight(haptics)
        onToggle()
      }}
      className="flex h-12 items-center gap-3 text-left text-base"
    >
      <span
        className={cn(
          'flex size-5 items-center justify-center rounded border',
          checked ? 'border-accent bg-accent text-white' : 'border-border',
        )}
      >
        {checked ? <Check aria-hidden className="size-3.5" strokeWidth={3} /> : null}
      </span>
      {label}
    </button>
  )
}
