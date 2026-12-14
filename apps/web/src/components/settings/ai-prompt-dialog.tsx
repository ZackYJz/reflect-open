import { lazy, Suspense, type ReactElement } from 'react'
import type { AiPrompt, AiPromptDraft } from '@reflect/core'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog.tsx'
import { useT } from '@/providers/language-provider.tsx'

interface AiPromptDialogProps {
  /**
   * The prompt being edited, or null when adding a new one.
   */
  prompt: AiPrompt | null
  onSave: (draft: AiPromptDraft) => void
  onClose: () => void
}

const AiPromptForm = lazy(async () => {
  const { AiPromptForm } = await import('@/components/settings/ai-prompt-form.tsx')
  return { default: AiPromptForm }
})

/**
 * The add/edit dialog for a saved AI prompt: a label for the picker, the
 * prompt body (referencing the selection via `{{selectedText}}`, old
 * Reflect's syntax), and whether the accepted result replaces the selection
 * or is inserted below it.
 */
export function AiPromptDialog({ prompt, onSave, onClose }: AiPromptDialogProps): ReactElement {
  const t = useT()
  return (
    <Dialog
      open
      onOpenChange={(isOpen) => {
        if (!isOpen) onClose()
      }}
    >
      <Suspense>
        <DialogContent
          showCloseButton={false}
          className="max-h-[calc(100dvh-2rem)] max-w-md overflow-y-auto"
        >
          <DialogHeader>
            <DialogTitle>
              {prompt === null ? t('settings.prompts.add') : t('settings.prompts.editTitle')}
            </DialogTitle>
            <DialogDescription>
              {t('settings.prompts.dialogDesc', { placeholder: '{{selectedText}}' })}
            </DialogDescription>
          </DialogHeader>

          <AiPromptForm prompt={prompt} onSave={onSave} onClose={onClose} />
        </DialogContent>
      </Suspense>
    </Dialog>
  )
}
