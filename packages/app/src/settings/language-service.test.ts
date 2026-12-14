import { describe, expect, it } from 'vitest'
import {
  createTestSettingsService,
  createTestStorageService,
  type TestStorageService,
} from '@reflect/core/testing'
import type { Settings } from '@reflect/core'
import { createTestSystemPreferencesService } from '../testing/system-preferences.ts'
import { createLanguageService, LANGUAGE_PREFERENCE_CACHE_KEY } from './language-service.ts'

function setup(stored: Partial<Settings> = {}, options: { gateLoad?: boolean } = {}) {
  const settings = createTestSettingsService(stored)
  const gate = Promise.withResolvers<void>()
  if (options.gateLoad) {
    settings.ipc.onCommand('settings_load', async () => {
      await gate.promise
      return stored
    })
  }
  const storage = createTestStorageService()
  const systemPreferences = createTestSystemPreferencesService({ language: 'en' })
  const language = createLanguageService({ settings, storage, systemPreferences })
  return { language, settings, storage, systemPreferences, releaseLoad: () => gate.resolve() }
}

function cached(storage: TestStorageService): string | null {
  return storage.local.get(LANGUAGE_PREFERENCE_CACHE_KEY)
}

describe('createLanguageService', () => {
  it('does not load settings until first used', () => {
    const { settings } = setup()
    expect(settings.ipc.calls()).toEqual([])
  })

  it('reports the `system` default and does not cache until the load settles', async () => {
    const { language, storage, releaseLoad } = setup({ language: 'zh-CN' }, { gateLoad: true })
    expect(language.get().preference).toBe('system')
    expect(language.get().resolved).toBe('en')
    expect(language.get().settled).toBe(false)
    expect(cached(storage)).toBeNull()

    releaseLoad()
    await language.whenSettled()
    expect(language.get().settled).toBe(true)
    expect(language.get().preference).toBe('zh-CN')
    expect(language.get().resolved).toBe('zh-CN')
    expect(cached(storage)).toBe('zh-CN')
  })

  it('follows the system language when preference is `system`', async () => {
    const { language, storage, systemPreferences } = setup({ language: 'system' })
    systemPreferences.language.set('zh-CN')
    await language.whenSettled()
    expect(cached(storage)).toBe('system')
    expect(language.get().resolved).toBe('zh-CN')
  })

  it('writes a new preference through settings and caches it', async () => {
    const { language, settings, storage } = setup({ language: 'en' })
    await language.whenSettled()
    expect(cached(storage)).toBe('en')

    language.setPreference('zh-CN')
    expect(language.get().preference).toBe('zh-CN')
    expect(language.get().resolved).toBe('zh-CN')
    expect(settings.get().language).toBe('zh-CN')
    expect(cached(storage)).toBe('zh-CN')
    await settings.flush()
    expect(settings.saves().at(-1)?.language).toBe('zh-CN')
  })
})
