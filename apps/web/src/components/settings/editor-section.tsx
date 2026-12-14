import type { ReactElement } from 'react'
import type { EditorMarkdownSyntax, EditorTextSize } from '@reflect/core'
import { AI_MENU_BINDING } from '@/editor/keymap.ts'
import { cn } from '@/lib/utils.ts'
import { useT } from '@/providers/language-provider.tsx'
import {
  useEditorBulletAfterHeading,
  useEditorDefaultBullet,
  useEditorFullWidth,
  useEditorMarkdownSyntax,
  useEditorSelectionAiButton,
  useEditorSmoothCaretAnimation,
  useEditorSpellCheck,
  useEditorTextSize,
  useSettingsService,
} from '@/providers/settings-provider.tsx'
import { useAppServices } from '@/services/services-provider.tsx'
import { SettingsField } from './field.tsx'
import { KeyboardShortcutsField } from './keyboard-shortcuts-field.tsx'
import { SettingsOptionCard } from './option-card.tsx'
import { SettingsSection } from './section.tsx'
import { SettingsSwitchField } from './switch-field.tsx'

interface MarkdownSyntaxOption {
  value: EditorMarkdownSyntax
  label: string
  description: string
}

interface TextSizeOption {
  value: EditorTextSize
  label: string
  description: string
}

export function EditorSection(): ReactElement {
  const t = useT()
  const editorMarkdownSyntax = useEditorMarkdownSyntax()
  const editorTextSize = useEditorTextSize()
  const editorFullWidth = useEditorFullWidth()
  const editorSpellCheck = useEditorSpellCheck()
  const editorDefaultBullet = useEditorDefaultBullet()
  const editorBulletAfterHeading = useEditorBulletAfterHeading()
  const editorSmoothCaretAnimation = useEditorSmoothCaretAnimation()
  const editorSelectionAiButton = useEditorSelectionAiButton()
  const settingsService = useSettingsService()
  const { keymap } = useAppServices()

  const markdownSyntaxOptions: MarkdownSyntaxOption[] = [
    {
      value: 'hide',
      label: t('settings.editor.markdownSyntax.hide'),
      description: t('settings.editor.markdownSyntax.hideDesc'),
    },
    {
      value: 'hybrid',
      label: t('settings.editor.markdownSyntax.hybrid'),
      description: t('settings.editor.markdownSyntax.hybridDesc'),
    },
    {
      value: 'show',
      label: t('settings.editor.markdownSyntax.show'),
      description: t('settings.editor.markdownSyntax.showDesc'),
    },
  ]

  const textSizeOptions: TextSizeOption[] = [
    {
      value: 'small',
      label: t('settings.editor.textSize.small'),
      description: t('settings.editor.textSize.smallDesc'),
    },
    {
      value: 'medium',
      label: t('settings.editor.textSize.medium'),
      description: t('settings.editor.textSize.mediumDesc'),
    },
    {
      value: 'large',
      label: t('settings.editor.textSize.large'),
      description: t('settings.editor.textSize.largeDesc'),
    },
  ]

  return (
    <SettingsSection id="editor">
      <SettingsField
        legend={t('settings.editor.markdownSyntax.legend')}
        description={t('settings.editor.markdownSyntax.description')}
      >
        <div className="mt-3 @container">
          <div className="grid grid-cols-1 gap-2 @xl:grid-cols-3">
            {markdownSyntaxOptions.map((option) => {
              const selected = editorMarkdownSyntax === option.value
              return (
                <SettingsOptionCard
                  key={option.value}
                  selected={selected}
                  className="items-start justify-between gap-3 px-3 py-2.5"
                >
                  <span className="min-w-0 flex-1">
                    <span
                      className={cn(
                        'block text-sm font-medium',
                        selected && 'text-accent-soft-text',
                      )}
                    >
                      {option.label}
                    </span>
                    <span className="mt-0.5 block text-xs text-text-muted">
                      {option.description}
                    </span>
                  </span>
                  <input
                    type="radio"
                    name="editor-markdown-syntax"
                    value={option.value}
                    checked={selected}
                    onChange={() => settingsService.update({ editorMarkdownSyntax: option.value })}
                    className="mt-0.5 shrink-0 accent-accent"
                  />
                </SettingsOptionCard>
              )
            })}
          </div>
        </div>
      </SettingsField>

      <SettingsField
        legend={t('settings.editor.textSize.legend')}
        description={t('settings.editor.textSize.description')}
      >
        <div className="mt-3 @container">
          <div className="grid grid-cols-1 gap-2 @xl:grid-cols-3">
            {textSizeOptions.map((option) => {
              const selected = editorTextSize === option.value
              return (
                <SettingsOptionCard
                  key={option.value}
                  selected={selected}
                  className="items-start justify-between gap-3 px-3 py-2.5"
                >
                  <span className="min-w-0 flex-1">
                    <span
                      className={cn(
                        'block text-sm font-medium',
                        selected && 'text-accent-soft-text',
                      )}
                    >
                      {option.label}
                    </span>
                    <span className="mt-0.5 block text-xs text-text-muted">
                      {option.description}
                    </span>
                  </span>
                  <input
                    type="radio"
                    name="editor-text-size"
                    value={option.value}
                    checked={selected}
                    onChange={() => settingsService.update({ editorTextSize: option.value })}
                    className="mt-0.5 shrink-0 accent-accent"
                  />
                </SettingsOptionCard>
              )
            })}
          </div>
        </div>
      </SettingsField>

      <SettingsSwitchField
        legend={t('settings.editor.fullWidth.legend')}
        description={t('settings.editor.fullWidth.description')}
        checked={editorFullWidth}
        onCheckedChange={(checked) => settingsService.update({ editorFullWidth: checked })}
      />

      <SettingsSwitchField
        legend={t('settings.editor.spellCheck.legend')}
        description={t('settings.editor.spellCheck.description')}
        checked={editorSpellCheck}
        onCheckedChange={(checked) => settingsService.update({ editorSpellCheck: checked })}
      />

      <SettingsSwitchField
        legend={t('settings.editor.defaultBullet.legend')}
        description={t('settings.editor.defaultBullet.description')}
        checked={editorDefaultBullet}
        onCheckedChange={(checked) => settingsService.update({ editorDefaultBullet: checked })}
      />

      <SettingsSwitchField
        legend={t('settings.editor.bulletAfterHeading.legend')}
        description={t('settings.editor.bulletAfterHeading.description')}
        checked={editorBulletAfterHeading}
        onCheckedChange={(checked) => settingsService.update({ editorBulletAfterHeading: checked })}
      />

      <SettingsSwitchField
        legend={t('settings.editor.smoothCaret.legend')}
        description={t('settings.editor.smoothCaret.description')}
        checked={editorSmoothCaretAnimation}
        onCheckedChange={(checked) => {
          return settingsService.update({ editorSmoothCaretAnimation: checked })
        }}
      />

      <SettingsSwitchField
        legend={t('settings.editor.selectionAiButton.legend')}
        description={t('settings.editor.selectionAiButton.description', {
          binding: keymap.formatLabel(AI_MENU_BINDING),
        })}
        checked={editorSelectionAiButton}
        onCheckedChange={(checked) => {
          return settingsService.update({ editorSelectionAiButton: checked })
        }}
      />

      <KeyboardShortcutsField />
    </SettingsSection>
  )
}
