import { useState, type ReactElement } from 'react'
import type { AiPrompt, AiPromptMode, AiPromptDraft } from '@reflect/core'
import { Button } from '@/components/ui/button.tsx'
import { Drawer, DrawerBody, DrawerContent, DrawerTitle } from '@/mobile/scroll-drawer.tsx'
import { Input } from '@/components/ui/input.tsx'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select.tsx'
import { Textarea } from '@/components/ui/textarea.tsx'
import { useT } from '@/providers/language-provider.tsx'

interface AiPromptDrawerProps {
  /**
   * The prompt being edited, `'new'` when adding; null before the first open.
   */
  prompt: AiPrompt | 'new' | null
  open: boolean
  onOpenChange: (open: boolean) => void
  /**
   * Persists the draft (add or update).
   */
  onSave: (draft: AiPromptDraft) => void
  /**
   * Drops the saved prompt being edited.
   */
  onRemove: (id: string) => void
}

const FIELD_LABEL_CLASS = 'text-xs font-medium text-text-secondary'

/**
 * The mobile add/edit sheet for a saved AI prompt: a label for the picker,
 * the prompt body (`{{selectedText}}` refers to the selection), and whether
 * the result replaces the selection or goes below it. The body unmounts once
 * the sheet has closed, so a dismissed half-typed draft does not come back.
 */
export function AiPromptDrawer({
  prompt,
  open,
  onOpenChange,
  onSave,
  onRemove,
}: AiPromptDrawerProps): ReactElement {
  const t = useT()
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent
        aria-label={prompt === 'new' ? t('settings.prompts.add') : t('settings.prompts.editTitle')}
      >
        {prompt !== null ? (
          <AiPromptSheet
            key={prompt === 'new' ? 'new' : prompt.id}
            prompt={prompt === 'new' ? null : prompt}
            onSave={onSave}
            onRemove={onRemove}
            onClose={() => onOpenChange(false)}
          />
        ) : null}
      </DrawerContent>
    </Drawer>
  )
}

/**
 * The sheet body, separate so each open starts a fresh draft.
 */
function AiPromptSheet({
  prompt,
  onSave,
  onRemove,
  onClose,
}: {
  prompt: AiPrompt | null
  onSave: (draft: AiPromptDraft) => void
  onRemove: (id: string) => void
  onClose: () => void
}): ReactElement {
  const t = useT()
  const [label, setLabel] = useState(prompt?.label ?? '')
  const [body, setBody] = useState(prompt?.body ?? '')
  const [mode, setMode] = useState<AiPromptMode>(prompt?.mode ?? 'replace')
  const saveDisabled = label.trim() === '' || body.trim() === ''

  return (
    <>
      <DrawerTitle>
        {prompt === null ? t('settings.prompts.add') : t('settings.prompts.editTitle')}
      </DrawerTitle>
      <DrawerBody>
        <p className="text-sm text-text-muted">
          {t('settings.prompts.dialogDesc', { placeholder: '{{selectedText}}' })}
        </p>

        <label className="flex flex-col gap-1">
          <span className={FIELD_LABEL_CLASS}>{t('settings.prompts.labelField')}</span>
          <Input
            autoComplete="off"
            placeholder={t('settings.prompts.labelPlaceholder')}
            value={label}
            onChange={(event) => setLabel(event.target.value)}
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className={FIELD_LABEL_CLASS}>{t('settings.prompts.bodyField')}</span>
          <Textarea
            rows={6}
            placeholder={t('settings.prompts.bodyPlaceholder')}
            value={body}
            onChange={(event) => setBody(event.target.value)}
            className="min-h-36 resize-y text-sm"
          />
        </label>

        <div className="flex flex-col gap-1">
          <span className={FIELD_LABEL_CLASS}>{t('settings.prompts.resultField')}</span>
          <Select
            value={mode}
            items={{
              replace: t('settings.prompts.mode.replace'),
              append: t('settings.prompts.mode.append'),
            }}
            onValueChange={(value) => {
              if (value !== null) {
                setMode(value)
              }
            }}
          >
            <SelectTrigger aria-label={t('settings.prompts.resultField')} className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="replace">{t('settings.prompts.mode.replace')}</SelectItem>
                <SelectItem value="append">{t('settings.prompts.mode.append')}</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="flex justify-end gap-2">
          {prompt !== null ? (
            <Button
              type="button"
              variant="ghost"
              className="text-destructive"
              onClick={() => {
                onRemove(prompt.id)
                onClose()
              }}
            >
              {t('common.remove')}
            </Button>
          ) : null}
          <Button
            type="button"
            disabled={saveDisabled}
            onClick={() => {
              onSave({ label: label.trim(), body: body.trim(), mode })
              onClose()
            }}
          >
            {prompt === null ? t('settings.prompts.add') : t('common.save')}
          </Button>
        </div>
      </DrawerBody>
    </>
  )
}
