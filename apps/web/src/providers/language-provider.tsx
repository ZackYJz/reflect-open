import { useEffect, useMemo, useRef } from 'react'
import { installAppMenu, type LanguageState } from '@reflect/app'
import type { AppLocale } from '@reflect/core'
import { createWebTranslator, type WebTranslator } from '@/i18n/messages.ts'
import { useSelector } from '@/lib/use-store.ts'
import { useAppServices, useCoreServices } from '@/services/services-provider.tsx'

function selectResolvedLanguage(state: LanguageState): AppLocale {
  return state.resolved
}

function selectSettled(state: LanguageState): boolean {
  return state.settled
}

/**
 * Syncs `<html lang>` and the macOS native application menu with the resolved
 * app language once settings settle.
 */
export function LanguageEffect(): null {
  const { language, appMenu } = useAppServices()
  const { platform, logger } = useCoreServices()
  const resolved = useSelector(language, selectResolvedLanguage)
  const settled = useSelector(language, selectSettled)
  const menuLocaleRef = useRef<AppLocale>('en')

  useEffect(() => {
    if (!settled) {
      return
    }
    document.documentElement.lang = resolved
    if (platform.isMacosDesktop && menuLocaleRef.current !== resolved) {
      menuLocaleRef.current = resolved
      installAppMenu(appMenu, resolved).catch((cause: unknown) => {
        logger.error('failed to update the application menu language', cause)
      })
    }
  }, [settled, resolved, platform.isMacosDesktop, appMenu, logger])

  return null
}

export function useLocale(): AppLocale {
  const { language } = useAppServices()
  return useSelector(language, selectResolvedLanguage)
}

export function useT(): WebTranslator {
  const locale = useLocale()
  return useMemo(() => createWebTranslator(locale), [locale])
}
