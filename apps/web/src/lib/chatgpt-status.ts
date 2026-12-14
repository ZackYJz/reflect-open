import type { ChatGptEntryStatus } from '@reflect/core'
import { defaultEnTranslator, type WebTranslator } from '@/i18n/messages.ts'

/**
 * The line a ChatGPT entry shows for a state that needs the user; null when connected.
 */
export function chatGptStatusMessage(
  status: ChatGptEntryStatus | undefined,
  t: WebTranslator = defaultEnTranslator,
): string | null {
  switch (status) {
    case undefined:
    case 'connected':
      return null
    case 'reauth-required':
      return t('settings.ai.chatgpt.status.reauthRequired')
    case 'plan-disabled':
      return t('settings.ai.chatgpt.status.planDisabled')
    case 'not-eligible':
      return t('settings.ai.chatgpt.status.notEligible')
    case 'usage-limit':
      return t('settings.ai.chatgpt.status.usageLimit')
  }
}

/**
 * The sign-in a ChatGPT entry offers for its state; null when none helps.
 */
export function chatGptReconnectAction(
  status: ChatGptEntryStatus | undefined,
  t: WebTranslator = defaultEnTranslator,
): { label: string; forceConsent: boolean } | null {
  switch (status) {
    case 'reauth-required':
      return { label: t('settings.ai.chatgpt.action.reconnect'), forceConsent: false }
    case 'plan-disabled':
      return { label: t('settings.ai.chatgpt.action.turnOnPlan'), forceConsent: true }
    default:
      return null
  }
}
