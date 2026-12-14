import type { ReactElement } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import type { AiPrompt, AiPromptDraft } from '@reflect/core'
import { Button } from '@/components/ui/button.tsx'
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

interface AiPromptFormProps {
  /**
   * The prompt being edited, or null when adding a new one.
   */
  prompt: AiPrompt | null
  onSave: (draft: AiPromptDraft) => void
  onClose: () => void
}

const FIELD_LABEL_CLASS = 'text-xs font-medium text-text-secondary'

export function AiPromptForm({ prompt, onSave, onClose }: AiPromptFormProps): ReactElement {
  const t = useT()
  const { register, control, handleSubmit, setValue, formState } = useForm<AiPromptDraft>({
    defaultValues: {
      label: prompt?.label ?? '',
      body: prompt?.body ?? '',
      mode: prompt?.mode ?? 'replace',
    },
  })
  const mode = useWatch({ control, name: 'mode' })

  const submit = handleSubmit((values) => {
    onSave({ label: values.label.trim(), body: values.body.trim(), mode: values.mode })
    onClose()
  })

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        void submit(event)
      }}
    >
      <label className="flex flex-col gap-1.5">
        <span className={FIELD_LABEL_CLASS}>{t('settings.prompts.labelField')}</span>
        <Input
          {...register('label', { required: true })}
          aria-invalid={formState.errors.label !== undefined || undefined}
          placeholder={t('settings.prompts.labelPlaceholder')}
          autoFocus
        />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className={FIELD_LABEL_CLASS}>{t('settings.prompts.bodyField')}</span>
        <Textarea
          {...register('body', { required: true })}
          aria-invalid={formState.errors.body !== undefined || undefined}
          className="field-sizing-fixed h-40 max-h-[50dvh] resize-y overflow-y-auto"
          rows={5}
          placeholder={t('settings.prompts.bodyPlaceholder')}
        />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className={FIELD_LABEL_CLASS}>{t('settings.prompts.resultField')}</span>
        <Select
          value={mode}
          items={{
            replace: t('settings.prompts.mode.replace'),
            append: t('settings.prompts.mode.append'),
          }}
          onValueChange={(value) => {
            if (value !== null) {
              setValue('mode', value)
            }
          }}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="replace">{t('settings.prompts.mode.replace')}</SelectItem>
              <SelectItem value="append">{t('settings.prompts.mode.append')}</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </label>
      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={onClose}>
          {t('common.cancel')}
        </Button>
        <Button type="submit">
          {prompt === null ? t('settings.prompts.add') : t('common.save')}
        </Button>
      </div>
    </form>
  )
}
