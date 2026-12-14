import {
  combineStores,
  resolveLocale,
  WritableStore,
  type AppLocale,
  type LanguagePreference,
  type SettingsService,
  type StorageService,
  type Store,
  type Unlisten,
} from '@reflect/core'
import type { SystemPreferencesService } from '../app/system-preferences-service.ts'

/**
 * The local storage key that mirrors the language preference for the next
 * launch.
 */
export const LANGUAGE_PREFERENCE_CACHE_KEY = 'reflect.language.preference'

export interface LanguageState {
  readonly preference: LanguagePreference
  readonly resolved: AppLocale
  /**
   * True once the settings load has ended, successfully or not.
   */
  readonly settled: boolean
}

/**
 * The app language: the `language` setting resolved against the OS/browser
 * language.
 */
export interface LanguageService extends Store<LanguageState> {
  setPreference: (preference: LanguagePreference) => void
  whenSettled(): Promise<void>
}

export interface LanguageServiceDeps {
  readonly settings: SettingsService
  readonly storage: StorageService
  readonly systemPreferences: SystemPreferencesService
}

interface LanguageSourceState {
  readonly preference: LanguagePreference
  readonly settled: boolean
}

function resolveLanguage(state: LanguageSourceState, systemLanguage: AppLocale): LanguageState {
  return {
    preference: state.preference,
    resolved: resolveLocale(state.preference, systemLanguage),
    settled: state.settled,
  }
}

function isLanguageStateEqual(a: LanguageState, b: LanguageState): boolean {
  return a.preference === b.preference && a.resolved === b.resolved && a.settled === b.settled
}

class LanguageServiceImpl implements LanguageService {
  readonly #deps: LanguageServiceDeps
  readonly #state = new WritableStore<LanguageSourceState>({
    preference: 'system',
    settled: false,
  })
  readonly #language: Store<LanguageState>
  #started = false
  #mirrored: LanguagePreference | null = null

  constructor(deps: LanguageServiceDeps) {
    this.#deps = deps
    this.#language = combineStores(
      [this.#state, deps.systemPreferences.language],
      resolveLanguage,
      isLanguageStateEqual,
    )
  }

  readonly get = (): LanguageState => {
    this.#start()
    return this.#language.get()
  }

  readonly subscribe = (listener: VoidFunction): Unlisten => {
    this.#start()
    return this.#language.subscribe(listener)
  }

  readonly setPreference = (preference: LanguagePreference): void => {
    this.#start()
    this.#deps.settings.update({ language: preference })
  }

  async whenSettled(): Promise<void> {
    this.#start()
    await this.#deps.settings.whenLoaded()
  }

  #setState(patch: Partial<LanguageSourceState>): void {
    this.#state.set({ ...this.#state.get(), ...patch })
  }

  #sync(): void {
    const { settings, storage } = this.#deps
    const preference = settings.get().language
    const status = settings.status.get()
    if (status === 'loaded' && this.#mirrored !== preference) {
      this.#mirrored = preference
      storage.local.set(LANGUAGE_PREFERENCE_CACHE_KEY, preference)
    }
    this.#setState({ preference, settled: status !== 'loading' })
  }

  #start(): void {
    const { settings } = this.#deps
    if (this.#started) {
      return
    }
    this.#started = true
    settings.subscribe(() => {
      this.#sync()
    })
    settings.status.subscribe(() => {
      this.#sync()
    })
    this.#sync()
  }
}

export function createLanguageService(deps: LanguageServiceDeps): LanguageService {
  return new LanguageServiceImpl(deps)
}
