import { describe, expect, it } from 'vitest'
import { formatDurationInWords, formatElapsed } from './durations.ts'

describe('formatElapsed', () => {
  it('formats sub-hour times as m:ss', () => {
    expect(formatElapsed(0)).toBe('0:00')
    expect(formatElapsed(65_000)).toBe('1:05')
    expect(formatElapsed(59 * 60_000 + 59_000)).toBe('59:59')
  })

  it('switches to h:mm:ss from one hour', () => {
    expect(formatElapsed(60 * 60_000)).toBe('1:00:00')
    expect(formatElapsed(2 * 60 * 60_000 + 3 * 60_000 + 4_000)).toBe('2:03:04')
    expect(formatElapsed(24 * 60 * 60_000)).toBe('24:00:00')
  })
})

describe('formatDurationInWords', () => {
  it('formats English durations by default', () => {
    expect(formatDurationInWords(0)).toBe('0 seconds')
    expect(formatDurationInWords(125_000)).toBe('2 minutes')
  })

  it('formats Simplified Chinese durations when requested', () => {
    expect(formatDurationInWords(0, 'zh-CN')).toBe('0 秒')
    expect(formatDurationInWords(45_000, 'zh-CN')).toBe('45 秒')
    expect(formatDurationInWords(3_665_000, 'zh-CN')).toBe('1 小时 1 分钟 5 秒')
    expect(formatDurationInWords(90_000_000, 'zh-CN')).toBe('1 天 1 小时')
  })
})
