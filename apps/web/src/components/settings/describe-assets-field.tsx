import { useCallback, useState, type ReactElement } from 'react'
import { Button } from '@/components/ui/button.tsx'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog.tsx'
import { Switch } from '@/components/ui/switch.tsx'
import { useAsyncAction } from '@/hooks/use-async-action.ts'
import { useGraphInfo } from '@/providers/graph-provider.tsx'
import { useT } from '@/providers/language-provider.tsx'
import {
  useAiProvidersSetting,
  useDescribeAssets,
  useSettingsService,
} from '@/providers/settings-provider.tsx'
import { useCoreServices } from '@/services/services-provider.tsx'
import { SettingsField } from './field.tsx'

/**
 * Settings → Search → OCR assets: a toggle for the automatic path (read new
 * images and PDFs as they are added) plus an explicit backfill. The backfill
 * needs a cost-warning confirmation because an existing graph can hold many
 * large or costly assets. Progress and final state surface through the
 * operations status UI.
 */
export function DescribeAssetsField(): ReactElement {
  const t = useT()
  const graph = useGraphInfo()
  const aiProviders = useAiProvidersSetting()
  const describeAssets = useDescribeAssets()
  const settingsService = useSettingsService()
  const { assetDescription } = useCoreServices()
  const [confirming, setConfirming] = useState(false)
  const backfill = useAsyncAction()

  const hasProvider = aiProviders.length > 0

  const { run: runAction } = backfill
  const runBackfill = useCallback((): void => {
    setConfirming(false)
    // `error` is intentionally not rendered: the operations UI owns failures.
    void runAction(async () => {
      await assetDescription.backfillVisibly()
    })
  }, [runAction, assetDescription])

  return (
    <SettingsField
      legend={t('settings.search.ocr.legend')}
      description={t('settings.search.ocr.description')}
    >
      <div className="mt-3 flex items-center gap-3">
        <Switch
          aria-label={t('settings.search.ocr.autoToggle')}
          checked={describeAssets}
          onCheckedChange={(checked) => settingsService.update({ describeAssets: checked })}
        />
        <span className="text-xs text-text-muted">{t('settings.search.ocr.autoToggle')}</span>
      </div>
      <div className="mt-3 flex flex-col items-start">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={graph === null || !hasProvider || backfill.pending}
          onClick={() => setConfirming(true)}
          className="text-text-secondary"
        >
          {backfill.pending
            ? t('settings.search.ocr.scanning')
            : t('settings.search.ocr.scanExisting')}
        </Button>
        {!hasProvider ? (
          <p className="mt-2 text-xs text-text-muted">{t('settings.search.ocr.needProvider')}</p>
        ) : null}
      </div>
      {confirming ? (
        <Dialog
          open
          onOpenChange={(isOpen) => {
            if (!isOpen) setConfirming(false)
          }}
        >
          <DialogContent showCloseButton={false} className="max-w-sm">
            <DialogHeader>
              <DialogTitle>{t('settings.search.ocr.confirmTitle')}</DialogTitle>
              <DialogDescription>{t('settings.search.ocr.confirmDesc')}</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button type="button" variant="ghost" size="sm" onClick={() => setConfirming(false)}>
                {t('common.cancel')}
              </Button>
              <Button type="button" size="sm" onClick={runBackfill}>
                {t('settings.search.ocr.scanExisting')}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      ) : null}
    </SettingsField>
  )
}
