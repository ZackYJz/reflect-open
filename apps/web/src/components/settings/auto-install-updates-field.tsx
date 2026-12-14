import { useEffect, useState, type ReactElement } from 'react'
import { useT } from '@/providers/language-provider.tsx'
import { useAutoInstallUpdates, useSettingsService } from '@/providers/settings-provider.tsx'
import { useAppServices } from '@/services/services-provider.tsx'
import { SettingsSwitchField } from './switch-field.tsx'

export function AutoInstallUpdatesField(): ReactElement | null {
  const t = useT()
  const { update } = useAppServices()
  const [canInstallSilently, setCanInstallSilently] = useState(false)
  useEffect(() => {
    void Promise.resolve(update.canInstallSilently()).then(setCanInstallSilently)
  }, [update])
  const autoInstallUpdates = useAutoInstallUpdates()
  const settingsService = useSettingsService()
  if (!canInstallSilently) {
    return null
  }
  return (
    <SettingsSwitchField
      legend={t('settings.about.autoInstallUpdates')}
      checked={autoInstallUpdates}
      onCheckedChange={(autoInstallUpdates) => settingsService.update({ autoInstallUpdates })}
    />
  )
}
