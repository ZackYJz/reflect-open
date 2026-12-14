import { useState, type ReactElement } from 'react'
import {
  API_KEY_AI_PROVIDERS,
  DEFAULT_OPENAI_COMPATIBLE_BASE_URL,
  aiProvider,
  aiProviderRequiresApiKey,
  isPlainHttpRemoteBaseUrl,
  localizedAiProviderLabel,
  type ApiKeyAiProviderId,
  type NewAiProvider,
} from '@reflect/core'
import { InlineAlert } from '@/components/inline-alert.tsx'
import { Button } from '@/components/ui/button.tsx'
import { Drawer, DrawerBody, DrawerContent, DrawerTitle } from '@/mobile/scroll-drawer.tsx'
import { Input } from '@/components/ui/input.tsx'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select.tsx'
import { useAddAiProviderSubmit } from '@/hooks/use-add-ai-provider-submit.ts'
import { useAsyncAction } from '@/hooks/use-async-action.ts'
import { AiProviderConsent } from '@/mobile/ai-provider-consent.tsx'
import { useLocale, useT } from '@/providers/language-provider.tsx'

interface AddAiProviderDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /**
   * Persists the new provider (keychain + settings); rejects on failure.
   */
  onAdd: (draft: NewAiProvider) => Promise<void>
}

const FIELD_LABEL_CLASS = 'text-xs font-medium text-text-secondary'

/**
 * The mobile "Add AI provider" bottom sheet, over {@link useAddAiProviderSubmit}.
 * Hosted providers use the curated model list; OpenAI-compatible endpoints
 * take free-form endpoint and model inputs. The body unmounts once the sheet
 * has closed, so a dismissed half-typed key does not come back.
 */
export function AddAiProviderDrawer({
  open,
  onOpenChange,
  onAdd,
}: AddAiProviderDrawerProps): ReactElement {
  const t = useT()
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent aria-label={t('settings.ai.addDialogTitle')}>
        <AddAiProviderSheet onAdd={onAdd} onClose={() => onOpenChange(false)} />
      </DrawerContent>
    </Drawer>
  )
}

/**
 * The sheet body, separate so each open starts a fresh draft.
 */
function AddAiProviderSheet({
  onAdd,
  onClose,
}: {
  onAdd: (draft: NewAiProvider) => Promise<void>
  onClose: () => void
}): ReactElement {
  const locale = useLocale()
  const t = useT()
  const [providerId, setProviderId] = useState<ApiKeyAiProviderId>(API_KEY_AI_PROVIDERS[0].id)
  const [model, setModel] = useState(API_KEY_AI_PROVIDERS[0].models[0].id)
  const [baseUrl, setBaseUrl] = useState('')
  const [apiKey, setApiKey] = useState('')
  const [isDefault, setIsDefault] = useState(false)
  const [consented, setConsented] = useState(false)
  const { submitError, unverified, resetUnverified, submit } = useAddAiProviderSubmit({
    onAdd,
    onDone: onClose,
  })
  // `submit` reports its own failures and never rejects, so only `pending` is used.
  const { run, pending: submitting } = useAsyncAction()
  const provider = aiProvider(providerId)
  const providerLabel = localizedAiProviderLabel(provider, locale)
  const isOpenAICompatible = provider.id === 'openai-compatible'
  const apiKeyRequired = aiProviderRequiresApiKey(provider.id)

  const submitDraft = async (): Promise<void> => {
    await run(() => submit({ provider: providerId, model, baseUrl, apiKey, isDefault }))
  }

  const submitDisabled =
    submitting ||
    !consented ||
    model.trim() === '' ||
    (apiKeyRequired && apiKey.trim() === '') ||
    (isOpenAICompatible && baseUrl.trim() === '')

  return (
    <>
      <DrawerTitle>{t('settings.ai.addDialogTitle')}</DrawerTitle>
      <DrawerBody>
        <p className="text-sm text-text-muted">{t('mobile.settings.ai.keychainHint')}</p>

        <div className="flex flex-col gap-1">
          <span className={FIELD_LABEL_CLASS}>{t('settings.ai.providerLabel')}</span>
          <Select
            value={provider.id}
            items={API_KEY_AI_PROVIDERS.map((candidate) => ({
              value: candidate.id,
              label: localizedAiProviderLabel(candidate, locale),
            }))}
            onValueChange={(value) => {
              const next = API_KEY_AI_PROVIDERS.find((candidate) => candidate.id === value)
              if (next === undefined) {
                return
              }
              setProviderId(next.id)
              setModel(next.models[0].id)
              setBaseUrl(next.id === 'openai-compatible' ? DEFAULT_OPENAI_COMPATIBLE_BASE_URL : '')
              setConsented(false)
              resetUnverified()
            }}
          >
            <SelectTrigger aria-label={t('settings.ai.providerLabel')} className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {API_KEY_AI_PROVIDERS.map((candidate) => (
                  <SelectItem key={candidate.id} value={candidate.id}>
                    {localizedAiProviderLabel(candidate, locale)}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1">
          <span className={FIELD_LABEL_CLASS}>{t('settings.ai.defaultModelLabel')}</span>
          {isOpenAICompatible ? (
            <Input
              aria-label={t('settings.ai.defaultModelLabel')}
              autoComplete="off"
              spellCheck={false}
              value={model}
              onChange={(event) => {
                setModel(event.target.value)
                resetUnverified()
              }}
            />
          ) : (
            <Select
              value={model}
              items={provider.models.map((candidate) => ({
                value: candidate.id,
                label: candidate.label,
              }))}
              onValueChange={(value) => {
                setModel(value ?? '')
                resetUnverified()
              }}
            >
              <SelectTrigger aria-label={t('settings.ai.defaultModelLabel')} className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {provider.models.map((candidate) => (
                    <SelectItem key={candidate.id} value={candidate.id}>
                      {candidate.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          )}
        </div>

        {isOpenAICompatible ? (
          <label className="flex flex-col gap-1">
            <span className={FIELD_LABEL_CLASS}>{t('settings.ai.endpointBaseUrl')}</span>
            <Input
              type="url"
              placeholder={DEFAULT_OPENAI_COMPATIBLE_BASE_URL}
              autoComplete="off"
              spellCheck={false}
              value={baseUrl}
              onChange={(event) => {
                setBaseUrl(event.target.value)
                resetUnverified()
              }}
            />
            {isPlainHttpRemoteBaseUrl(baseUrl) ? (
              <InlineAlert tone="warning">{t('settings.ai.plainHttpWarning')}</InlineAlert>
            ) : null}
          </label>
        ) : null}

        <label className="flex flex-col gap-1">
          <span className={FIELD_LABEL_CLASS}>
            {apiKeyRequired ? t('settings.ai.apiKey') : t('settings.ai.apiKeyOptional')}
          </span>
          <Input
            type="password"
            placeholder={provider.keyPlaceholder}
            autoComplete="off"
            spellCheck={false}
            value={apiKey}
            onChange={(event) => {
              setApiKey(event.target.value)
              resetUnverified()
            }}
          />
        </label>

        <AiProviderConsent
          provider={provider}
          consented={consented}
          onConsentedChange={setConsented}
        />

        <label className="flex items-center gap-2 py-1">
          <input
            type="checkbox"
            className="accent-accent"
            checked={isDefault}
            onChange={(event) => setIsDefault(event.target.checked)}
          />
          <span className="text-sm text-text">{t('settings.ai.useAsDefault')}</span>
        </label>

        {submitError !== null ? <InlineAlert tone="error">{submitError}</InlineAlert> : null}
        {unverified ? (
          <InlineAlert tone="warning">
            {t('settings.ai.unverifiedWarning', { provider: providerLabel })}
          </InlineAlert>
        ) : null}
        <Button disabled={submitDisabled} onClick={() => void submitDraft()}>
          {unverified ? t('settings.ai.saveAnyway') : t('settings.ai.addProvider')}
        </Button>
      </DrawerBody>
    </>
  )
}
