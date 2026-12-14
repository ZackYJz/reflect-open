import { useEffect, type ReactElement } from 'react'
import { marketingVersion } from '@reflect/core'
import { Button } from '@/components/ui/button.tsx'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog.tsx'
import { useToastController } from '@/lib/use-toasts.ts'
import { useStore } from '@/lib/use-store.ts'
import { useT } from '@/providers/language-provider.tsx'
import { useAppServices, useCoreServices } from '@/services/services-provider.tsx'
import { WhatsNewItems } from './whats-new-items.tsx'

const WHATS_NEW_TOAST_ID = 'reflect-whats-new'
const WHATS_NEW_TOAST_TIMEOUT_MS = 10_000

/**
 * The desktop What's New: a toast while it is offered, then the dialog while
 * it is shown. Every way of closing the dialog marks the version seen.
 */
export function WhatsNewDialog(): ReactElement {
  const t = useT()
  const { whatsNew } = useAppServices()
  const { platform } = useCoreServices()
  const toastController = useToastController()
  const phase = useStore(whatsNew.phase)
  const version = marketingVersion(platform.appVersion)
  useEffect(() => {
    if (phase !== 'offered') {
      toastController.close(WHATS_NEW_TOAST_ID)
      return
    }
    toastController.add({
      id: WHATS_NEW_TOAST_ID,
      title: t('whatsNew.toastTitle', { version }),
      description: t('whatsNew.toastDesc'),
      timeout: WHATS_NEW_TOAST_TIMEOUT_MS,
      onClose: whatsNew.decline,
      actionProps: {
        children: t('whatsNew.toastAction'),
        onClick: () => {
          whatsNew.accept()
          toastController.close(WHATS_NEW_TOAST_ID)
        },
      },
    })
  }, [toastController, phase, version, whatsNew, t])
  return (
    <Dialog
      open={phase === 'shown'}
      onOpenChange={(open) => {
        if (!open) {
          whatsNew.dismiss()
        }
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="gap-1.5">
          <p className="text-xs font-semibold text-accent dark:text-accent-hover">
            {t('whatsNew.eyebrow')}
          </p>
          <DialogTitle className="text-xl font-semibold tracking-tight">
            {t('whatsNew.title')}
          </DialogTitle>
          <DialogDescription>{t('whatsNew.version', { version })}</DialogDescription>
        </DialogHeader>
        <WhatsNewItems items={whatsNew.items} />
        <DialogFooter>
          <Button onClick={whatsNew.dismiss}>{t('common.continue')}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
