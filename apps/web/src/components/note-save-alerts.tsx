import type { ReactElement } from 'react'
import { InlineAlert } from '@/components/inline-alert.tsx'
import type { AssetSaveError } from '@reflect/core'
import { useT } from '@/providers/language-provider.tsx'

interface NoteSaveAlertsProps {
  saveError: string | null
  assetSaveError?: AssetSaveError | null | undefined
}

export function NoteSaveAlerts({
  saveError,
  assetSaveError = null,
}: NoteSaveAlertsProps): ReactElement {
  const t = useT()
  return (
    <>
      {saveError !== null ? (
        <InlineAlert tone="error" className="mb-4">
          {t('note.saveFailed', { error: saveError })}
        </InlineAlert>
      ) : null}
      {assetSaveError !== null ? (
        <InlineAlert tone="error" className="mb-4">
          {t('note.assetSaveFailed', {
            kind:
              assetSaveError.kind === 'image'
                ? t('note.assetKind.image')
                : t('note.assetKind.file'),
            message: assetSaveError.message,
          })}
        </InlineAlert>
      ) : null}
    </>
  )
}
