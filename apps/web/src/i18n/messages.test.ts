import { describe, expect, it } from 'vitest'
import { commonEn, commonZhCN } from './common.ts'
import { editorEn, editorZhCN } from './editor.ts'
import { createWebTranslator, webEn, webZhCN, type WebMessageKey } from './messages.ts'
import { mobileEn, mobileZhCN } from './mobile.ts'
import { settingsEn, settingsZhCN } from './settings.ts'
import { workspaceEn, workspaceZhCN } from './workspace.ts'

function extractPlaceholders(text: string): string[] {
  const matches = [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]!)
  return [...new Set(matches)].toSorted()
}

describe('web i18n messages', () => {
  it('keeps identical keysets across every namespace and between en and zh-CN', () => {
    expect(Object.keys(commonZhCN).toSorted()).toEqual(Object.keys(commonEn).toSorted())
    expect(Object.keys(settingsZhCN).toSorted()).toEqual(Object.keys(settingsEn).toSorted())
    expect(Object.keys(workspaceZhCN).toSorted()).toEqual(Object.keys(workspaceEn).toSorted())
    expect(Object.keys(editorZhCN).toSorted()).toEqual(Object.keys(editorEn).toSorted())
    expect(Object.keys(mobileZhCN).toSorted()).toEqual(Object.keys(mobileEn).toSorted())
    expect(Object.keys(webZhCN).toSorted()).toEqual(Object.keys(webEn).toSorted())
  })

  it('keeps identical interpolation placeholders between en and zh-CN', () => {
    const keys = Object.keys(webEn) as WebMessageKey[]
    for (const key of keys) {
      expect(extractPlaceholders(webZhCN[key]), key).toEqual(extractPlaceholders(webEn[key]))
      expect(webEn[key].trim().length, key).toBeGreaterThan(0)
      expect(webZhCN[key].trim().length, key).toBeGreaterThan(0)
    }
  })

  it('interpolates parameters cleanly in both locales', () => {
    const en = createWebTranslator('en')
    const zh = createWebTranslator('zh-CN')
    expect(en('settings.language.legend')).toBe('Language')
    expect(zh('settings.language.legend')).toBe('语言')
    expect(zh('mobile.whatsNew.version', { version: '1.2.3' })).toBe('版本 1.2.3')
  })
})
