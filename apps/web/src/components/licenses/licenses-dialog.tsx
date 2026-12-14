import type { ReactElement } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog.tsx'
import { useT } from '@/providers/language-provider.tsx'
import { LicenseList } from './license-list.tsx'

export function LicensesDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}): ReactElement {
  const t = useT()
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex h-170 max-h-11/12 flex-col gap-0 overflow-hidden p-0 sm:max-w-xl">
        <div className="flex min-h-0 flex-1 flex-col bg-muted/50">
          <div className="px-6 pt-6 pb-3">
            <DialogTitle className="text-base font-semibold">{t('licenses.title')}</DialogTitle>
            <DialogDescription className="mt-1 text-sm text-text-muted">
              {t('licenses.description')}
            </DialogDescription>
          </div>
          <LicenseList className="flex-1 px-6" />
        </div>
      </DialogContent>
    </Dialog>
  )
}
