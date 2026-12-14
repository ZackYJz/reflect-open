import { addDaysToIsoDate, formatIsoDate, parseIsoDate } from '@reflect/utils'
import type { AppLocale } from '../i18n/types.ts'
/**
 * An updated-at constraint: resolved epoch-ms bounds plus the chip label.
 */
export interface UpdatedFilter {
  /**
   * What the badge shows while active ("Last 7 days", "Since Jun 1").
   */
  label: string
  /**
   * Inclusive lower bound on `mtime`, epoch ms, or null.
   */
  afterMs: number | null
  /**
   * Exclusive upper bound on `mtime`, epoch ms, or null.
   */
  beforeMs: number | null
}

/**
 * The updated-at badge's relative presets.
 */
export type UpdatedPreset = 'today' | 'week' | 'month'

const UPDATED_PRESET_LABELS: Record<AppLocale, Record<UpdatedPreset, string>> = {
  en: {
    today: 'Today',
    week: 'Last 7 days',
    month: 'Last 30 days',
  },
  'zh-CN': {
    today: '今天',
    week: '最近 7 天',
    month: '最近 30 天',
  },
}

export const UPDATED_PRESETS: readonly { preset: UpdatedPreset; label: string }[] = [
  { preset: 'today', label: 'Today' },
  { preset: 'week', label: 'Last 7 days' },
  { preset: 'month', label: 'Last 30 days' },
]

export function updatedPresetLabel(preset: UpdatedPreset, locale: AppLocale = 'en'): string {
  return UPDATED_PRESET_LABELS[locale][preset]
}

export function updatedPresetFilter(
  preset: UpdatedPreset,
  now: Date = new Date(),
  locale: AppLocale = 'en',
): UpdatedFilter {
  const days = preset === 'today' ? 0 : preset === 'week' ? -6 : -29
  const label = updatedPresetLabel(preset, locale)
  return {
    label,
    afterMs: parseIsoDate(addDaysToIsoDate(formatIsoDate(now), days)).getTime(),
    beforeMs: null,
  }
}
