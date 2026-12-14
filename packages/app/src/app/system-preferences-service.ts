import {
  deriveStore,
  normalizeSystemLocale,
  type AppLocale,
  type Store,
  type Unlisten,
} from '@reflect/core'
import { noop } from '@ocavue/utils'

export type ColorScheme = 'light' | 'dark'

/**
 * The webview's reduced-motion, color-scheme, and language preferences, live.
 */
export interface SystemPreferencesService {
  readonly reducedMotion: Store<boolean>
  readonly colorScheme: Store<ColorScheme>
  readonly language: Store<AppLocale>
}

export interface PlatformMedia {
  readonly matchMedia?: (query: string) => MediaQueryList
  readonly navigatorLanguage?: () => string | undefined
}

export interface SystemPreferencesServiceDeps {
  readonly media?: PlatformMedia | undefined
}

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'
const DARK_QUERY = '(prefers-color-scheme: dark)'

// Resolved per call: the global `matchMedia` may be replaced after construction.
function resolveMatchMedia(
  media: PlatformMedia | undefined,
): ((query: string) => MediaQueryList) | undefined {
  if (media) {
    return media.matchMedia
  }
  if (typeof globalThis.matchMedia !== 'function') {
    return undefined
  }
  return (query) => globalThis.matchMedia(query)
}

function createMediaQueryStore(media: PlatformMedia | undefined, query: string): Store<boolean> {
  return {
    get: (): boolean => {
      const matchMedia = resolveMatchMedia(media)
      return matchMedia !== undefined && matchMedia(query).matches
    },
    subscribe: (listener: VoidFunction): Unlisten => {
      const list = resolveMatchMedia(media)?.(query)
      if (typeof list?.addEventListener !== 'function') {
        return noop
      }
      const controller = new AbortController()
      list.addEventListener('change', listener, { signal: controller.signal })
      return () => controller.abort()
    },
  }
}

function createSystemLanguageStore(media: PlatformMedia | undefined): Store<AppLocale> {
  return {
    get: (): AppLocale => {
      const tag = media?.navigatorLanguage
        ? media.navigatorLanguage()
        : typeof globalThis.navigator !== 'undefined'
          ? globalThis.navigator.language
          : undefined
      return normalizeSystemLocale(tag)
    },
    subscribe: (listener: VoidFunction): Unlisten => {
      if (typeof globalThis.addEventListener !== 'function') {
        return noop
      }
      const controller = new AbortController()
      globalThis.addEventListener('languagechange', listener, { signal: controller.signal })
      return () => controller.abort()
    },
  }
}

class SystemPreferencesServiceImpl implements SystemPreferencesService {
  readonly reducedMotion: Store<boolean>
  readonly colorScheme: Store<ColorScheme>
  readonly language: Store<AppLocale>

  constructor(deps: SystemPreferencesServiceDeps) {
    const { media } = deps
    this.reducedMotion = createMediaQueryStore(media, REDUCED_MOTION_QUERY)
    this.colorScheme = deriveStore(createMediaQueryStore(media, DARK_QUERY), (dark) => {
      return dark ? 'dark' : 'light'
    })
    this.language = createSystemLanguageStore(media)
  }
}

export function createSystemPreferencesService(
  deps: SystemPreferencesServiceDeps,
): SystemPreferencesService {
  return new SystemPreferencesServiceImpl(deps)
}
