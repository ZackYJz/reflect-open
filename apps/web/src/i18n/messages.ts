import { createTranslator, type AppLocale, type TranslationParams } from '@reflect/core'
import { commonEn, commonZhCN } from './common.ts'
import { editorEn, editorZhCN } from './editor.ts'
import { mobileEn, mobileZhCN } from './mobile.ts'
import { settingsEn, settingsZhCN } from './settings.ts'
import { workspaceEn, workspaceZhCN } from './workspace.ts'

export const webEn = {
  ...commonEn,
  ...settingsEn,
  ...workspaceEn,
  ...editorEn,
  ...mobileEn,
} as const

export type WebMessageKey = keyof typeof webEn

export const webZhCN: Record<WebMessageKey, string> = {
  ...commonZhCN,
  ...settingsZhCN,
  ...workspaceZhCN,
  ...editorZhCN,
  ...mobileZhCN,
}

export const WEB_MESSAGES: Record<AppLocale, Record<WebMessageKey, string>> = {
  en: webEn,
  'zh-CN': webZhCN,
}

export type WebTranslator = (key: WebMessageKey, params?: TranslationParams) => string

export function createWebTranslator(locale: AppLocale): WebTranslator {
  return createTranslator(WEB_MESSAGES, locale)
}

export const defaultEnTranslator: WebTranslator = createWebTranslator('en')
