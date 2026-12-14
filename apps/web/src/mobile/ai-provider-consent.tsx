import type { ReactElement } from 'react'
import {
  localizedAiProviderLabel,
  TRANSCRIPTION_PROVIDERS,
  type AiProviderInfo,
} from '@reflect/core'
import { useLocale, useT } from '@/providers/language-provider.tsx'
import { useAppServices } from '@/services/services-provider.tsx'
import { PRIVACY_POLICY_URL } from '@/mobile/legal-urls.ts'

const TRANSCRIBING_PROVIDER_IDS: readonly string[] = TRANSCRIPTION_PROVIDERS

interface AiProviderConsentProps {
  provider: AiProviderInfo
  consented: boolean
  onConsentedChange: (value: boolean) => void
}

/**
 * The pre-save disclosure and consent block (App Review 5.1.1(i)/5.1.2(i),
 * https://developer.apple.com/app-store/review/guidelines/#data-use-and-sharing):
 * states what data leaves the device and which provider receives it, and
 * collects the explicit agreement that gates the submit button.
 */
export function AiProviderConsent({
  provider,
  consented,
  onConsentedChange,
}: AiProviderConsentProps): ReactElement {
  const locale = useLocale()
  const t = useT()
  const { opener } = useAppServices()
  const providerLabel = localizedAiProviderLabel(provider, locale)
  const sendsAudio = TRANSCRIBING_PROVIDER_IDS.includes(provider.id)
  const audioUse = sendsAudio ? t('mobile.settings.ai.consentAudioSuffix') : ''
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm text-text-muted">
        {t('mobile.settings.ai.consentDesc', { provider: providerLabel, audio: audioUse })}
        <button
          type="button"
          className="underline"
          onClick={() => {
            opener.openUrlSync(PRIVACY_POLICY_URL)
          }}
        >
          {t('mobile.settings.privacyPolicy')}
        </button>
      </p>
      <label className="flex items-center gap-2 py-1">
        <input
          type="checkbox"
          className="accent-accent"
          checked={consented}
          onChange={(event) => onConsentedChange(event.target.checked)}
        />
        <span className="text-sm text-text">
          {t('mobile.settings.ai.consentCheckbox', { provider: providerLabel })}
        </span>
      </label>
    </div>
  )
}
