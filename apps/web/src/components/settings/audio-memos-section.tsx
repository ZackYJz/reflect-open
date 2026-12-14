import type { ReactElement } from 'react'
import { TRANSCRIPTION_PROMPT_MAX_LENGTH, normalizeTranscriptionPrompt } from '@reflect/core'
import { useT } from '@/providers/language-provider.tsx'
import {
  useSettingsService,
  useTranscriptionFormat,
  useTranscriptionPrompt,
} from '@/providers/settings-provider.tsx'
import { FailedTranscriptionsField } from './failed-transcriptions-field.tsx'
import { SettingsSection } from './section.tsx'
import { SettingsSwitchField } from './switch-field.tsx'
import { SettingsTextareaField } from './textarea-field.tsx'

/**
 * Preferences for recording enrichment after the raw audio is safely stored.
 */
export function AudioMemosSection(): ReactElement {
  const t = useT()
  const transcriptionFormat = useTranscriptionFormat()
  const transcriptionPrompt = useTranscriptionPrompt()
  const settingsService = useSettingsService()

  return (
    <SettingsSection id="audio-memos">
      <SettingsSwitchField
        legend={t('settings.audio.format.legend')}
        description={t('settings.audio.format.description')}
        checked={transcriptionFormat}
        onCheckedChange={(transcriptionFormat) => settingsService.update({ transcriptionFormat })}
      />
      <SettingsTextareaField
        legend={t('settings.audio.prompt.legend')}
        description={t('settings.audio.prompt.description')}
        ariaLabel={t('settings.audio.prompt.legend')}
        value={transcriptionPrompt}
        placeholder={t('settings.audio.prompt.placeholder')}
        maxLength={TRANSCRIPTION_PROMPT_MAX_LENGTH}
        rows={2}
        normalize={normalizeTranscriptionPrompt}
        onSave={(transcriptionPrompt) => settingsService.update({ transcriptionPrompt })}
      />
      <FailedTranscriptionsField />
    </SettingsSection>
  )
}
