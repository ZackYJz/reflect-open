import type { DateLocale } from '@reflect/utils'

export const APP_LOCALES = ['en', 'zh-CN'] as const satisfies readonly DateLocale[]

export type AppLocale = (typeof APP_LOCALES)[number]

export const LANGUAGE_PREFERENCES = ['system', ...APP_LOCALES] as const

export type LanguagePreference = (typeof LANGUAGE_PREFERENCES)[number]

/**
 * Normalizes a BCP-47 language tag (such as `navigator.language`) to a
 * supported {@link AppLocale}. All Chinese variants (`zh`, `zh-CN`, `zh-Hans`,
 * `zh-TW`, etc.) resolve to `'zh-CN'`; everything else resolves to `'en'`.
 */
export function normalizeSystemLocale(tag: string | null | undefined): AppLocale {
  if (!tag) {
    return 'en'
  }
  const lower = tag.trim().toLowerCase()
  if (lower === 'zh' || lower.startsWith('zh-') || lower.startsWith('zh_')) {
    return 'zh-CN'
  }
  return 'en'
}

export function resolveLocale(preference: LanguagePreference, systemLocale: AppLocale): AppLocale {
  return preference === 'system' ? systemLocale : preference
}
