import type { ReactElement } from 'react'
import {
  aiModelLabel,
  aiProvider,
  aiProviderRequiresApiKey,
  CHATGPT_MANAGE_USAGE_URL,
  errorMessage,
  localizedAiProviderLabel,
  providerModels,
  type AiProviderConfig,
} from '@reflect/core'
import { Drawer, DrawerBody, DrawerContent, DrawerTitle } from '@/mobile/scroll-drawer.tsx'
import { useAsyncAction } from '@/hooks/use-async-action.ts'
import { SettingsActionRow, SettingsGroup, SettingsSelectRow } from '@/mobile/settings-list.tsx'
import { chatGptReconnectAction, chatGptStatusMessage } from '@/lib/chatgpt-status.ts'
import { useStore } from '@/lib/use-store.ts'
import { useLocale, useT } from '@/providers/language-provider.tsx'
import { useAppServices, useCoreServices } from '@/services/services-provider.tsx'

interface AiProviderActionsDrawerProps {
  /**
   * Null before the first open.
   */
  provider: AiProviderConfig | null
  isDefault: boolean
  open: boolean
  onOpenChange: (open: boolean) => void
  onMakeDefault: (id: string) => void
  onSetDefaultModel: (id: string, model: string) => void
  /**
   * Delete the entry's credentials, then drop the settings entry.
   */
  onRemove: (id: string) => Promise<void>
  /**
   * Sign in to a ChatGPT entry again; `forceConsent` turns plan use back on.
   */
  onReconnect: (id: string, forceConsent: boolean) => void
}

/**
 * The per-provider management sheet: make-default and remove for a
 * configured provider row in Settings.
 */
export function AiProviderActionsDrawer({
  provider,
  isDefault,
  open,
  onOpenChange,
  onMakeDefault,
  onSetDefaultModel,
  onRemove,
  onReconnect,
}: AiProviderActionsDrawerProps): ReactElement {
  const locale = useLocale()
  const t = useT()
  const { logger, chatGptAuth } = useCoreServices()
  const { opener } = useAppServices()
  const { run, pending: removing } = useAsyncAction()
  const chatGptStatuses = useStore(chatGptAuth)
  const chatGptStatus = provider?.provider === 'chatgpt' ? chatGptStatuses[provider.id] : undefined
  const providerInfo = provider === null ? null : aiProvider(provider.provider)
  const providerLabel = providerInfo === null ? '' : localizedAiProviderLabel(providerInfo, locale)
  const catalog = provider === null ? [] : providerModels(provider)
  const models =
    provider === null || providerInfo === null
      ? []
      : catalog.some((model) => model.id === provider.model)
        ? catalog
        : [
            {
              id: provider.model,
              label: aiModelLabel(provider, provider.model, locale),
            },
            ...catalog,
          ]
  const title =
    provider === null || providerInfo === null
      ? ''
      : provider.provider === 'chatgpt'
        ? `ChatGPT · ${provider.accountLabel}`
        : aiProviderRequiresApiKey(provider.provider) || provider.keyHint !== ''
          ? `${providerLabel} ·····${provider.keyHint}`
          : `${providerLabel} · ${t('settings.ai.noApiKey')}`

  // A failed removal keeps the sheet open (closing would read as success)
  // and logs, so the user can retry.
  const remove = async (id: string): Promise<void> => {
    await run(async () => {
      try {
        await onRemove(id)
        onOpenChange(false)
      } catch (cause) {
        logger.error('AI provider removal failed:', errorMessage(cause))
      }
    })
  }

  const chatGptMessage = chatGptStatusMessage(chatGptStatus, t)
  const reconnect = chatGptReconnectAction(chatGptStatus, t)

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent aria-label={t('mobile.settings.ai.manageAria')}>
        {provider !== null && providerInfo !== null ? (
          <>
            <DrawerTitle>{title}</DrawerTitle>
            <DrawerBody className="gap-6 px-4">
              {chatGptMessage !== null ? (
                <p className="text-sm text-destructive">{chatGptMessage}</p>
              ) : null}
              <SettingsGroup header={t('settings.ai.defaultModelLabel')}>
                {models.map((model) => (
                  <SettingsSelectRow
                    key={model.id}
                    label={model.label}
                    selected={model.id === provider.model}
                    onPress={() => {
                      onSetDefaultModel(provider.id, model.id)
                      onOpenChange(false)
                    }}
                  />
                ))}
              </SettingsGroup>
              <SettingsGroup>
                <SettingsActionRow
                  label={
                    isDefault
                      ? t('mobile.settings.ai.defaultProvider')
                      : t('mobile.settings.ai.useAsDefault')
                  }
                  disabled={isDefault}
                  onPress={() => {
                    onMakeDefault(provider.id)
                    onOpenChange(false)
                  }}
                />
                {provider.provider === 'chatgpt' ? (
                  <>
                    {reconnect !== null ? (
                      <SettingsActionRow
                        label={reconnect.label}
                        onPress={() => onReconnect(provider.id, reconnect.forceConsent)}
                      />
                    ) : null}
                    <SettingsActionRow
                      label={t('settings.ai.chatgpt.manageUsage')}
                      onPress={() => opener.openUrlSync(CHATGPT_MANAGE_USAGE_URL)}
                    />
                  </>
                ) : null}
                <SettingsActionRow
                  label={t('mobile.settings.ai.removeProvider')}
                  tone="destructive"
                  pending={removing}
                  onPress={() => void remove(provider.id)}
                />
              </SettingsGroup>
            </DrawerBody>
          </>
        ) : null}
      </DrawerContent>
    </Drawer>
  )
}
