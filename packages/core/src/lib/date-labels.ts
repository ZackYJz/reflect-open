import { formatDate, formatIsoDate, isIsoDate, getWeekStart } from '@reflect/utils'
import type { AppLocale } from '../i18n/types.ts'
import type { DateFormat, TimeFormat } from '../settings/schema.ts'

/**
 * The display-format preferences the date/time formatters need: a structural
 * subset of the settings document, so `settings` passes as is.
 */
export interface DateTimePrefs {
  timeFormat: TimeFormat
  dateFormat: DateFormat
}

type DatePatterns = Record<Exclude<DateFormat, 'iso'>, string>

const SHORT_DATE_PATTERNS: DatePatterns = { dmy: 'd/M/yyyy', mdy: 'M/d/yyyy' }

const DAY_LABEL_PATTERNS: Record<AppLocale, DatePatterns> = {
  en: { dmy: 'EEE, do MMMM, yyyy', mdy: 'EEE, MMMM do, yyyy' },
  'zh-CN': { dmy: 'EEE, d日 M月 yyyy', mdy: 'yyyy年M月d日 EEE' },
}

const FULL_DATE_PATTERNS: Record<AppLocale, DatePatterns> = {
  en: { dmy: 'do MMMM, yyyy', mdy: 'MMMM do, yyyy' },
  'zh-CN': { dmy: 'd日 M月 yyyy', mdy: 'yyyy年M月d日' },
}

const MONTH_DAY_PATTERNS: Record<AppLocale, DatePatterns> = {
  en: { dmy: 'd MMM', mdy: 'MMM d' },
  'zh-CN': { dmy: 'M月d日', mdy: 'M月d日' },
}

/**
 * Render `date` with the pattern of the chosen format, or as ISO `YYYY-MM-DD` for `iso`.
 */
function formatByDateFormat(
  date: Date,
  dateFormat: DateFormat,
  patterns: DatePatterns,
  locale: AppLocale,
): string {
  return dateFormat === 'iso' ? formatIsoDate(date) : formatDate(date, patterns[dateFormat], locale)
}

/**
 * Render an ISO date per the chosen format. `iso`, and a date-shaped string
 * that names no real day (a file called `daily/2026-13-45.md`), render as the
 * string itself, so the label always matches the date key.
 */
function formatIsoByDateFormat(
  date: string,
  dateFormat: DateFormat,
  patterns: DatePatterns,
  locale: AppLocale,
): string {
  if (dateFormat === 'iso' || !isIsoDate(date)) {
    return date
  }
  return formatDate(date, patterns[dateFormat], locale)
}

/**
 * Label for an ISO date per the user's date-format setting. `mdy` and `dmy`
 * keep the original app's daily-subject form (`Tue, June 9th, 2026` /
 * `Tue, 9th June, 2026`); `iso` renders the daily-note key itself.
 */
export function formatDayLabel(
  date: string,
  dateFormat: DateFormat,
  locale: AppLocale = 'en',
): string {
  return formatIsoByDateFormat(date, dateFormat, DAY_LABEL_PATTERNS[locale], locale)
}

/**
 * Compact date for inline chips: `12/31/2025` for `mdy`, `31/12/2025` for
 * `dmy`, and `2025-12-31` for `iso`.
 */
export function formatShortDate(
  date: string,
  dateFormat: DateFormat,
  locale: AppLocale = 'en',
): string {
  return formatIsoByDateFormat(date, dateFormat, SHORT_DATE_PATTERNS, locale)
}

/**
 * Month and day without the year, for labels short on room (a filter chip's
 * range): `Jun 9` for `mdy`, `9 Jun` for `dmy`, and `2026-06-09` for `iso`.
 */
export function formatMonthDay(
  date: string,
  dateFormat: DateFormat,
  locale: AppLocale = 'en',
): string {
  return formatIsoByDateFormat(date, dateFormat, MONTH_DAY_PATTERNS[locale], locale)
}

/**
 * A date label per the date-format setting: `June 10th, 2026` for `mdy`,
 * `10th June, 2026` for `dmy`, and `2026-06-10` for `iso`.
 */
export function formatFullDate(
  date: Date,
  dateFormat: DateFormat,
  locale: AppLocale = 'en',
): string {
  return formatByDateFormat(date, dateFormat, FULL_DATE_PATTERNS[locale], locale)
}

/**
 * A time of day per the user's time-format setting: `8:22pm` for `12h`,
 * `20:22` for `24h`.
 */
export function formatTimeOfDay(
  date: Date,
  timeFormat: TimeFormat,
  locale: AppLocale = 'en',
): string {
  if (timeFormat === '24h') {
    return formatDate(date, 'HH:mm', locale)
  }
  return formatDate(date, locale === 'zh-CN' ? 'aaah:mm' : 'h:mmaaa', locale)
}

/**
 * Compact recency label for list rows (the original app's Updated column):
 * the time for today (per `timeFormat`), the weekday within the current
 * Sunday-first week (`Mon`), the short date otherwise (`6/3/2026`, `3/6/2026`,
 * or `2026-06-03`).
 */
export function formatRecencyLabel(
  epochMs: number,
  prefs: DateTimePrefs,
  now: Date = new Date(),
  locale: AppLocale = 'en',
): string {
  const date = new Date(epochMs)
  const day = formatIsoDate(date)
  const today = formatIsoDate(now)
  if (day === today) {
    return formatTimeOfDay(date, prefs.timeFormat, locale)
  }
  if (getWeekStart(day, 0) === getWeekStart(today, 0)) {
    return formatDate(date, 'EEE', locale)
  }
  return formatByDateFormat(date, prefs.dateFormat, SHORT_DATE_PATTERNS, locale)
}
