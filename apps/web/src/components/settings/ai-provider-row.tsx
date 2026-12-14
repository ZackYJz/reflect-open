import type { ReactElement } from 'react'
import { Trash2 } from 'lucide-react'
import {
  aiModelLabel,
  aiProvider,
  aiProviderRequiresApiKey,
  errorMessage,
  localizedAiProviderLabel,
  type AiProviderConfig,
} from '@reflect/core'
import { Button } from '@/components/ui/button.tsx'
import { useLocale, useT } from '@/providers/language-provider.tsx'
import { useAppServices } from '@/services/services-provider.tsx'
import { ModelCombobox } from './model-combobox.tsx'

interface AiProviderRowProps {
  config: AiProviderConfig
  /**
   * Whether this entry is the (resolved) app-wide default.
   */
  isDefault: boolean
  onMakeDefault: (id: string) => void
  onSetDefaultModel: (id: string, model: string) => void
  /**
   * Remove the entry and its keychain secret; rejects on failure.
   */
  onRemove: (id: string) => Promise<void>
}

/**
 * One configured AI provider in the settings list: provider + default model,
 * the stored key's trailing characters, and the default/remove controls. The
 * row owns its own removal (including surfacing a keychain failure as an
 * operation).
 */
export function AiProviderRow({
  config,
  isDefault,
  onMakeDefault,
  onSetDefaultModel,
  onRemove,
}: AiProviderRowProps): ReactElement {
  const locale = useLocale()
  const t = useT()
  const { operations } = useAppServices()
  const provider = aiProvider(config.provider)
  const providerLabel = localizedAiProviderLabel(provider, locale)
  const modelLabel = aiModelLabel(config, config.model, locale)
  const name = `${providerLabel} — ${modelLabel}`
  const showKeyHint = aiProviderRequiresApiKey(config.provider) || config.keyHint !== ''

  const remove = (): void => {
    onRemove(config.id).catch((error: unknown) => {
      operations.start(`Removing ${name}`).fail(errorMessage(error))
    })
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_12rem_auto] items-center gap-3 px-4 py-3">
      <div className="min-w-0">
        <div className="truncate text-sm font-medium text-text">{providerLabel}</div>
        <p className="mt-0.5 text-xs text-text-muted">
          {showKeyHint ? (
            <>
              {t('settings.ai.apiKey')} <span className="font-mono">·····{config.keyHint}</span>
            </>
          ) : (
            t('settings.ai.noApiKey')
          )}
        </p>
        {config.provider === 'openai-compatible' ? (
          <p className="mt-0.5 truncate text-xs text-text-muted">{config.baseUrl}</p>
        ) : null}
      </div>
      <ModelCombobox
        value={config.model}
        models={provider.models}
        onChange={(model) => onSetDefaultModel(config.id, model)}
        ariaLabel={t('settings.ai.defaultModelFor', { provider: providerLabel })}
      />
      <div className="flex shrink-0 items-center gap-2">
        {isDefault ? (
          <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-accent-soft-text">
            {t('common.default')}
          </span>
        ) : (
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={() => onMakeDefault(config.id)}
            className="text-text-secondary hover:bg-surface-hover hover:text-text"
          >
            {t('settings.ai.makeDefault')}
          </Button>
        )}
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={t('settings.ai.removeAria', { name })}
          onClick={remove}
          className="text-text-muted hover:bg-surface-hover hover:text-text"
        >
          <Trash2 aria-hidden strokeWidth={1.75} />
        </Button>
      </div>
    </div>
  )
}
