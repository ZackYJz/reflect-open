import { useState, type ReactElement } from 'react'
import { Plus } from 'lucide-react'
import { ChatGptIcon } from '@/components/icons/chatgpt-icon.tsx'
import { useAiProviders } from '@/hooks/use-ai-providers.ts'
import { Button } from '@/components/ui/button.tsx'
import { useT } from '@/providers/language-provider.tsx'
import { AddAiProviderDialog } from './add-ai-provider-dialog.tsx'
import { AiProviderRow } from './ai-provider-row.tsx'
import { ChatGptProviderRow } from './chatgpt-provider-row.tsx'
import { ConnectChatGptDialog } from './connect-chatgpt-dialog.tsx'
import { SettingsSection } from './section.tsx'

/**
 * Settings → AI providers: the configured providers. Each entry
 * pairs a provider + default model choice (persisted in the settings
 * document) with a credential in the OS keychain: an API key, or the tokens
 * of a ChatGPT sign-in. The list shows which is the app-wide default.
 */
export function AiProvidersSection(): ReactElement {
  const t = useT()
  const { providers, defaultProvider, addProvider, removeProvider, makeDefault, setDefaultModel } =
    useAiProviders()
  const [adding, setAdding] = useState(false)
  const [connecting, setConnecting] = useState(false)
  const hasChatGpt = providers.some((config) => config.provider === 'chatgpt')

  return (
    <SettingsSection id="ai-providers">
      {providers.length === 0 ? (
        <p className="px-4 py-3.5 text-xs text-text-muted">{t('settings.ai.empty')}</p>
      ) : (
        providers.map((config) => {
          return config.provider === 'chatgpt' ? (
            <ChatGptProviderRow
              key={config.id}
              config={config}
              isDefault={config.id === defaultProvider?.id}
              onMakeDefault={makeDefault}
              onSetDefaultModel={setDefaultModel}
              onRemove={removeProvider}
            />
          ) : (
            <AiProviderRow
              key={config.id}
              config={config}
              isDefault={config.id === defaultProvider?.id}
              onMakeDefault={makeDefault}
              onSetDefaultModel={setDefaultModel}
              onRemove={removeProvider}
            />
          )
        })
      )}
      {hasChatGpt ? null : (
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <div className="min-w-0">
            <div className="text-sm font-medium text-text">{t('settings.ai.chatgpt.title')}</div>
            <p className="mt-0.5 text-xs text-text-muted">{t('settings.ai.chatgpt.subtitle')}</p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={() => setConnecting(true)}>
            <ChatGptIcon className="size-3.5" />
            {t('settings.ai.chatgpt.continue')}
          </Button>
        </div>
      )}
      <div className="px-4 py-2.5">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => setAdding(true)}
          className="text-accent hover:bg-surface-hover"
        >
          <Plus aria-hidden strokeWidth={1.75} />
          {t('settings.ai.addProvider')}
        </Button>
      </div>
      {adding ? <AddAiProviderDialog onAdd={addProvider} onClose={() => setAdding(false)} /> : null}
      {connecting ? <ConnectChatGptDialog onClose={() => setConnecting(false)} /> : null}
    </SettingsSection>
  )
}
