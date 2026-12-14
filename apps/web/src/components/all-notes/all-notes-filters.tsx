import type { TagFacet } from '@reflect/types'
import type { ReactElement } from 'react'
import { foldTag } from '@reflect/core'
import { useAllNotesFilterTags } from '@/providers/settings-provider.tsx'
import { CustomFilterMenu } from './custom-filter-menu.tsx'
import { FilterTab } from './filter-tab.tsx'

interface AllNotesFiltersProps {
  /**
   * The active tag filter (`null` = the All or the Pinned tab).
   */
  tag: string | null
  /**
   * The Pinned tab is active.
   */
  pinnedOnly: boolean
  /**
   * Every tag carried by a non-daily note, for the Custom menu.
   */
  facets: TagFacet[]
  onSelect: (tag: string | null) => void
  onSelectPinned: () => void
}

/**
 * The All Notes filter bar: an All tab, a Pinned tab (pinned notes only), one
 * tab per filter tag (the `allNotesFilterTags` setting), and a Custom
 * combobox offering every remaining tag plus free entry of any tag name. Tag
 * matching is case-insensitive throughout, same as the `#tag` search token.
 */
export function AllNotesFilters({
  tag,
  pinnedOnly,
  facets,
  onSelect,
  onSelectPinned,
}: AllNotesFiltersProps): ReactElement {
  const allNotesFilterTags = useAllNotesFilterTags()

  // The setting is user-edited JSON, dedupe case-insensitively and drop
  // blanks so a hand-edited document can't render twin or empty tabs.
  const pinned: string[] = []
  const pinnedKeys = new Set<string>()
  for (const entry of allNotesFilterTags) {
    const trimmed = entry.trim()
    const key = foldTag(trimmed)
    if (key !== '' && !pinnedKeys.has(key)) {
      pinnedKeys.add(key)
      pinned.push(trimmed)
    }
  }

  const activeKey = tag === null ? null : foldTag(tag)
  const customTag = tag !== null && !pinnedKeys.has(foldTag(tag)) ? tag : null
  const customFacets = facets.filter((facet) => !pinnedKeys.has(foldTag(facet.tag)))

  return (
    <div
      role="group"
      aria-label="Filter by tag"
      className="flex items-stretch divide-x divide-border overflow-hidden rounded-lg border border-border bg-surface shadow-sm"
    >
      <FilterTab label="All" active={tag === null && !pinnedOnly} onClick={() => onSelect(null)} />
      <FilterTab label="Pinned" active={pinnedOnly} onClick={onSelectPinned} />
      {pinned.map((pinnedTag) => (
        <FilterTab
          key={foldTag(pinnedTag)}
          label={`#${pinnedTag}`}
          active={activeKey === foldTag(pinnedTag)}
          onClick={() => onSelect(pinnedTag)}
        />
      ))}
      <CustomFilterMenu facets={customFacets} activeTag={customTag} onSelect={onSelect} />
    </div>
  )
}
