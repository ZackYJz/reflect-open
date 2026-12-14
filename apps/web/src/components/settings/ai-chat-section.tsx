import type { ReactElement } from 'react'
import { CHAT_SYSTEM_PROMPT_MAX_LENGTH, normalizeChatSystemPrompt } from '@reflect/core'
import { useT } from '@/providers/language-provider.tsx'
import { useChatSystemPrompt, useSettingsService } from '@/providers/settings-provider.tsx'
import { SettingsSection } from './section.tsx'
import { SettingsTextareaField } from './textarea-field.tsx'

/**
 * Additional user instructions applied to every AI chat turn.
 */
export function AiChatSection(): ReactElement {
  const t = useT()
  const chatSystemPrompt = useChatSystemPrompt()
  const settingsService = useSettingsService()

  return (
    <SettingsSection id="ai-chat">
      <SettingsTextareaField
        legend={t('settings.chat.systemPrompt.legend')}
        description={t('settings.chat.systemPrompt.description')}
        ariaLabel={t('settings.chat.systemPrompt.legend')}
        value={chatSystemPrompt}
        placeholder={t('settings.chat.systemPrompt.placeholder')}
        maxLength={CHAT_SYSTEM_PROMPT_MAX_LENGTH}
        rows={6}
        normalize={normalizeChatSystemPrompt}
        onSave={(chatSystemPrompt) => settingsService.update({ chatSystemPrompt })}
      />
    </SettingsSection>
  )
}
