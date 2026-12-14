import type { AppLocale } from './types.ts'

export type TranslationParams = Record<string, string | number>

export function formatMessage(template: string, params?: TranslationParams): string {
  if (!params) {
    return template
  }
  return template.replaceAll(/\{(\w+)\}/g, (match, key: string) => {
    const value = params[key]
    return value === undefined ? match : String(value)
  })
}

export type Translator<Catalog extends Record<string, string>> = (
  key: keyof Catalog & string,
  params?: TranslationParams,
) => string

export function createTranslator<Catalog extends Record<string, string>>(
  messages: Record<AppLocale, Catalog>,
  locale: AppLocale,
): Translator<Catalog> {
  const catalog = messages[locale]
  return (key, params) => {
    const template = catalog[key]
    return template === undefined ? key : formatMessage(template, params)
  }
}
