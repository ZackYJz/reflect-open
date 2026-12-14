import prettyMs from 'pretty-ms'
import type { DateLocale } from './dates.ts'

/** An elapsed time as `m:ss` under an hour and `h:mm:ss` from there. */
export function formatElapsed(ms: number): string {
  return prettyMs(ms, { colonNotation: true, secondsDecimalDigits: 0, hideYearAndDays: true })
}

function formatZhDuration(seconds: number): string {
  if (seconds === 0) {
    return '0 秒'
  }
  const parts: string[] = []
  const days = Math.floor(seconds / 86_400)
  const hours = Math.floor((seconds % 86_400) / 3_600)
  const minutes = Math.floor((seconds % 3_600) / 60)
  const secs = seconds % 60
  if (days > 0) parts.push(`${days} 天`)
  if (hours > 0) parts.push(`${hours} 小时`)
  if (minutes > 0) parts.push(`${minutes} 分钟`)
  if (secs > 0 && days === 0) parts.push(`${secs} 秒`)
  return parts.join(' ')
}

/** A duration in whole seconds and words, such as `2 minutes` or `0 seconds`. */
export function formatDurationInWords(ms: number, locale: DateLocale = 'en'): string {
  // pretty-ms words anything under a second in milliseconds.
  const seconds = Math.floor(Math.max(ms, 0) / 1000)
  if (locale === 'zh-CN') {
    return formatZhDuration(seconds)
  }
  return seconds === 0 ? '0 seconds' : prettyMs(seconds * 1000, { compact: true, verbose: true })
}
