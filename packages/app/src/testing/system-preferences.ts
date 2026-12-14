import { WritableStore, type AppLocale } from '@reflect/core'
import type { ColorScheme, SystemPreferencesService } from '../app/system-preferences-service.ts'

export interface TestSystemPreferencesOptions {
  reducedMotion?: boolean
  colorScheme?: ColorScheme
  language?: AppLocale
}

export interface TestSystemPreferencesService extends SystemPreferencesService {
  readonly reducedMotion: WritableStore<boolean>
  readonly colorScheme: WritableStore<ColorScheme>
  readonly language: WritableStore<AppLocale>
}

export function createTestSystemPreferencesService(
  options?: TestSystemPreferencesOptions,
): TestSystemPreferencesService {
  return {
    reducedMotion: new WritableStore(options?.reducedMotion ?? false),
    colorScheme: new WritableStore<ColorScheme>(options?.colorScheme ?? 'light'),
    language: new WritableStore<AppLocale>(options?.language ?? 'en'),
  }
}
