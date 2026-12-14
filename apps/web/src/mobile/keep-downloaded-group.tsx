import type { ReactElement } from 'react'
import { useAsyncAction } from '@/hooks/use-async-action.ts'
import { useICloudStall } from '@/hooks/use-icloud-stall.ts'
import { SettingsActionRow, SettingsGroup } from '@/mobile/settings-list.tsx'
import { useGraphInfo } from '@/providers/graph-provider.tsx'
import { useT } from '@/providers/language-provider.tsx'
import { useAppServices } from '@/services/services-provider.tsx'

/**
 * Asks the user to turn on Keep Downloaded for the graph folder while a note
 * download has stalled.
 */
export function KeepDownloadedGroup(): ReactElement | null {
  const t = useT()
  const stall = useICloudStall()
  const graph = useGraphInfo()
  const { opener } = useAppServices()
  const openFiles = useAsyncAction()
  if (stall === null || graph === null) {
    return null
  }
  return (
    <SettingsGroup
      header={t('mobile.settings.keepDownloadedHeader')}
      footer={
        openFiles.error === null
          ? t('mobile.settings.keepDownloadedBodyWithGraph', { name: graph.name })
          : t('mobile.settings.openFilesError')
      }
    >
      <SettingsActionRow
        label={t('mobile.settings.openFiles')}
        pending={openFiles.pending}
        onPress={() => void openFiles.run(() => opener.revealInFileManager(graph.root))}
      />
      <SettingsActionRow
        label={t('settings.sync.icloud.stallConfirm')}
        onPress={() => stall.confirm()}
      />
    </SettingsGroup>
  )
}
