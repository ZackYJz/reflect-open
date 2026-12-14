import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog.tsx'
import { useT } from '@/providers/language-provider.tsx'
import { useNoteTemplates } from '@/providers/note-templates-provider.tsx'
import { lazy, Suspense, type ReactElement } from 'react'

/**
 * The "New template" dialog (docs/porting/note-templates.md): name it, and the
 * file lands at `templates/<slug>.md` seeded with the name as its H1, opened
 * in the normal editor to fill in. Creating the first template also creates
 * the `templates/` folder; the graph is never seeded with one.
 */

const TemplateCreateForm = lazy(async () => {
  const { TemplateCreateForm } = await import('@/components/templates/template-create-form.tsx')
  return { default: TemplateCreateForm }
})

export function TemplateCreateDialog(): ReactElement {
  const t = useT()
  const { createOpen, closeTemplateCreate } = useNoteTemplates()
  return (
    <Dialog
      open={createOpen}
      onOpenChange={(isOpen) => {
        if (!isOpen) {
          closeTemplateCreate()
        }
      }}
    >
      <Suspense>
        <DialogContent showCloseButton={false} className="max-w-sm">
          <DialogHeader>
            <DialogTitle>{t('templates.createTitle')}</DialogTitle>
            <DialogDescription>
              {t('templates.createDescPrefix')}
              <code>templates/</code>
              {t('templates.createDescSuffix')}
            </DialogDescription>
          </DialogHeader>

          <TemplateCreateForm onClose={closeTemplateCreate} />
        </DialogContent>
      </Suspense>
    </Dialog>
  )
}
