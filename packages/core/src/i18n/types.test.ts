import { describe, expect, it } from 'vitest'
import { normalizeSystemLocale, resolveLocale } from './types.ts'

describe('normalizeSystemLocale', () => {
  it('maps Chinese language tags to zh-CN and others to en', () => {
    expect(normalizeSystemLocale('zh-CN')).toBe('zh-CN')
    expect(normalizeSystemLocale('zh-Hans-CN')).toBe('zh-CN')
    expect(normalizeSystemLocale('zh')).toBe('zh-CN')
    expect(normalizeSystemLocale('zh_TW')).toBe('zh-CN')
    expect(normalizeSystemLocale('en-US')).toBe('en')
    expect(normalizeSystemLocale('fr-FR')).toBe('en')
    expect(normalizeSystemLocale(undefined)).toBe('en')
  })
})

describe('resolveLocale', () => {
  it('uses systemLocale when preference is system and explicit preference otherwise', () => {
    expect(resolveLocale('system', 'zh-CN')).toBe('zh-CN')
    expect(resolveLocale('system', 'en')).toBe('en')
    expect(resolveLocale('en', 'zh-CN')).toBe('en')
    expect(resolveLocale('zh-CN', 'en')).toBe('zh-CN')
  })
})
