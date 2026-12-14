import type { ReactElement } from 'react'
import {
  semanticSearchStatusLabel,
  useSemanticSearchControls,
} from '@/lib/use-semantic-search-controls.ts'
import { useT } from '@/providers/language-provider.tsx'
import {
  SettingsActionRow,
  SettingsGroup,
  SettingsSwitchRow,
  SettingsValueRow,
} from './settings-list.tsx'

const FOOTER_ID = 'semantic-search-footer'

/**
 * The semantic search group of the mobile settings. Hidden where the runtime
 * is `unsupported`.
 */
export function SemanticSearchGroup(): ReactElement | null {
  const t = useT()
  const { phase, enable, disable, retry, downloadNow } = useSemanticSearchControls()

  if (phase.kind === 'unsupported') {
    return null
  }

  const footer = (
    <>
      {t('settings.search.semantic.description')}
      {phase.kind === 'failed' ? (
        <span className="mt-1 block">
          {t('settings.search.semantic.loadError', { message: phase.message })}
        </span>
      ) : null}
    </>
  )

  return (
    <SettingsGroup header={t('settings.section.search')} footer={footer} footerId={FOOTER_ID}>
      <SettingsSwitchRow
        label={t('settings.search.semantic.legend')}
        checked={phase.kind !== 'off'}
        onCheckedChange={(checked) => (checked ? enable() : disable())}
        descriptionId={FOOTER_ID}
      />
      {phase.kind === 'off' ? null : (
        <SettingsValueRow
          label={t('mobile.settings.status')}
          value={semanticSearchStatusLabel(phase, t)}
        />
      )}
      {phase.kind === 'waiting' ? (
        <SettingsActionRow
          label={t('settings.search.semantic.downloadNow')}
          onPress={downloadNow}
        />
      ) : null}
      {phase.kind === 'failed' ? (
        <SettingsActionRow label={t('common.tryAgain')} onPress={retry} />
      ) : null}
    </SettingsGroup>
  )
}
