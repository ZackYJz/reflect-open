import type { TagFacet } from '@reflect/types'
import { useState, type ReactElement } from 'react'
import { foldTag, isTagName } from '@reflect/core'
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from '@/components/ui/combobox.tsx'
import { cn } from '@/lib/utils.ts'
import { useT } from '@/providers/language-provider.tsx'

interface CustomFilterMenuProps {
  /**
   * Tags not pinned as their own tab, with non-daily note counts.
   */
  facets: TagFacet[]
  /**
   * The active tag when it isn't pinned (the menu owns it), else null.
   */
  activeTag: string | null
  onSelect: (tag: string) => void
}

/**
 * The filter group's last segment: a combobox, its search input inside the
 * popup, listing every tag that isn't pinned in settings, the original app's
 * "Custom" dropdown. The search input doubles as free entry, typing any
 * valid tag name offers a "Filter by #tag" item, so the filter isn't limited
 * to tags the facet query happened to return.
 */
export function CustomFilterMenu({
  facets,
  activeTag,
  onSelect,
}: CustomFilterMenuProps): ReactElement {
  const t = useT()
  const [query, setQuery] = useState('')

  // Accept "#book" as readily as "book", the UI renders tags hash-prefixed,
  // so people type them that way too.
  const typed = query.trim().replace(/^#/, '')
  const counts = new Map(facets.map((facet) => [foldTag(facet.tag), facet.count]))
  const offerTyped = typed !== '' && !counts.has(foldTag(typed)) && isTagName(typed)
  const tags = facets.map((facet) => facet.tag)

  const triggerLabel = activeTag !== null ? `#${activeTag}` : t('allNotes.customTab')
  let emptyMessage = t('allNotes.customEmptyMatch')
  if (typed === '') {
    emptyMessage = t('allNotes.customEmptyPrompt')
  } else if (!isTagName(typed)) {
    emptyMessage = t('allNotes.customEmptyInvalid')
  }

  return (
    <Combobox
      items={offerTyped ? [...tags, typed] : tags}
      // Tags match on their hash-prefixed label, so `#trav` and `trav` both find `#travel`.
      itemToStringLabel={(tag: string) => `#${tag}`}
      isItemEqualToValue={(tag: string, value: string) => foldTag(tag) === foldTag(value)}
      value={activeTag}
      onValueChange={(tag: string | null) => {
        if (tag !== null) {
          onSelect(tag)
        }
      }}
      inputValue={query}
      onInputValueChange={setQuery}
      autoHighlight
    >
      <ComboboxTrigger
        aria-label={triggerLabel}
        className={cn(
          'flex h-full items-center gap-1 px-3 py-1.5 text-[13px] font-medium transition-colors duration-100',
          activeTag !== null
            ? 'bg-surface-hover text-text'
            : 'text-text-secondary hover:bg-surface-hover hover:text-text',
        )}
      >
        {triggerLabel}
      </ComboboxTrigger>
      <ComboboxContent align="end" className="w-56" aria-label={t('allNotes.customAria')}>
        <ComboboxInput showTrigger={false} placeholder={t('allNotes.customPlaceholder')} />
        <ComboboxEmpty>{emptyMessage}</ComboboxEmpty>
        <ComboboxList>
          {(tag: string) => {
            const count = counts.get(foldTag(tag))
            return (
              <ComboboxItem key={foldTag(tag)} value={tag}>
                {count === undefined ? (
                  <span className="min-w-0 flex-1 truncate">
                    {t('allNotes.customFilterBy', { tag })}
                  </span>
                ) : (
                  <>
                    <span className="min-w-0 flex-1 truncate">#{tag}</span>
                    <span className="shrink-0 text-xs tabular-nums text-text-muted">{count}</span>
                  </>
                )}
              </ComboboxItem>
            )
          }}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
