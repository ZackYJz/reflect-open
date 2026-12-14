import { APP_COMMANDS } from '@reflect/app'
import type { TemplateEntry } from '@reflect/types'
import { useCallback, useState, type ReactElement } from 'react'
import { useQuery } from '@tanstack/react-query'
import { displayNoteTitle, errorMessage } from '@reflect/core'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button.tsx'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from '@/components/ui/dialog.tsx'
import { Input } from '@/components/ui/input.tsx'
import { useAsyncAction } from '@/hooks/use-async-action.ts'
import { useNoteLinkNavigation } from '@/hooks/use-note-link-navigation.ts'
import { createTemplatesQueryOptions } from '@/lib/query-options.ts'
import { useGraphInfo } from '@/providers/graph-provider.tsx'
import { useT } from '@/providers/language-provider.tsx'
import { useNoteTemplates } from '@/providers/note-templates-provider.tsx'
import { useAppServices, useCoreServices } from '@/services/services-provider.tsx'
import { ConfirmActionDialog } from '@/components/confirm-action-dialog.tsx'
import { InlineAlert } from '@/components/inline-alert.tsx'
import { SettingsField } from './field.tsx'
import { SettingsSection } from './section.tsx'
import { isModEvent } from '@meowdown/core'

const PALETTE_BINDING = APP_COMMANDS['palette.open'].keybinding

/**
 * Note templates (docs/porting/note-templates.md): the `templates/` folder as
 * a settings card. Templates are plain markdown files, a row opens one in the
 * normal editor; rename moves the file to the new name's slug; delete sends it
 * to the trash. "New template" shares the "New Template" command's dialog.
 */
export function TemplatesSection(): ReactElement {
  const t = useT()
  const graph = useGraphInfo()
  const { indexQuery } = useCoreServices()
  const { keymap } = useAppServices()
  const navigateNoteLink = useNoteLinkNavigation()
  const { openTemplateCreate } = useNoteTemplates()
  const [renaming, setRenaming] = useState<TemplateEntry | null>(null)
  const [deleting, setDeleting] = useState<TemplateEntry | null>(null)
  const closeRename = useCallback(() => setRenaming(null), [])
  const closeDelete = useCallback(() => setDeleting(null), [])
  const { data: templates } = useQuery({
    ...createTemplatesQueryOptions(indexQuery, graph?.root),
    enabled: graph !== null,
  })

  return (
    <SettingsSection id="templates">
      <SettingsField
        legend={t('settings.templates.legend')}
        description={t('settings.templates.description', {
          binding: keymap.formatLabel(PALETTE_BINDING),
        })}
      >
        {templates !== undefined && templates.length > 0 ? (
          <ul className="mt-3 divide-y divide-border rounded-md border border-border">
            {templates.map((template) => (
              <li key={template.path} className="group flex items-center gap-2 px-3 py-2">
                <button
                  type="button"
                  onClick={(event) => {
                    navigateNoteLink({
                      target: { kind: 'note', path: template.path },
                      openInNewWindow: isModEvent(event),
                    })
                  }}
                  className="min-w-0 flex-1 text-left"
                >
                  <span className="block truncate text-sm text-text hover:text-accent">
                    {displayNoteTitle(template.title)}
                  </span>
                  <span className="block truncate text-xs text-text-muted">{template.path}</span>
                </button>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={t('settings.templates.renameAria', {
                    title: displayNoteTitle(template.title),
                  })}
                  onClick={() => setRenaming(template)}
                >
                  <Pencil aria-hidden strokeWidth={1.75} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={t('settings.templates.deleteAria', {
                    title: displayNoteTitle(template.title),
                  })}
                  onClick={() => setDeleting(template)}
                >
                  <Trash2 aria-hidden strokeWidth={1.75} />
                </Button>
              </li>
            ))}
          </ul>
        ) : null}
        <div className="mt-3">
          <Button variant="outline" size="sm" onClick={openTemplateCreate}>
            <Plus aria-hidden strokeWidth={1.75} />
            {t('settings.templates.new')}
          </Button>
        </div>
      </SettingsField>
      {renaming !== null ? (
        <TemplateRenameDialog template={renaming} onClose={closeRename} />
      ) : null}
      {deleting !== null ? (
        <TemplateDeleteDialog template={deleting} onClose={closeDelete} />
      ) : null}
    </SettingsSection>
  )
}

interface TemplateDialogProps {
  template: TemplateEntry
  onClose: () => void
}

/**
 * Rename = move onto the new name's slug and rewrite the authored title.
 */
function TemplateRenameDialog({ template, onClose }: TemplateDialogProps): ReactElement {
  const t = useT()
  const { templates } = useCoreServices()
  const [name, setName] = useState(template.title)
  const { run, pending, error } = useAsyncAction()

  const rename = useCallback((): void => {
    const trimmed = name.trim()
    if (trimmed === '') {
      return
    }
    void run(async () => {
      await templates.renameTemplate(template.path, trimmed)
      onClose()
    })
  }, [name, run, templates, template.path, onClose])

  return (
    <Dialog
      open
      onOpenChange={(isOpen) => {
        if (!isOpen && !pending) {
          onClose()
        }
      }}
    >
      <DialogContent showCloseButton={false} className="max-w-sm">
        <DialogTitle>{t('settings.templates.renameTitle')}</DialogTitle>
        <DialogDescription className="sr-only">
          {t('settings.templates.renameDesc')}
        </DialogDescription>
        <form
          className="flex flex-col gap-3"
          onSubmit={(event) => {
            event.preventDefault()
            rename()
          }}
        >
          <Input
            autoFocus
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-label={t('settings.templates.nameLabel')}
            autoComplete="off"
            spellCheck={false}
          />
          {error !== null ? <InlineAlert tone="error">{error}</InlineAlert> : null}
          <DialogFooter>
            <Button type="button" variant="outline" size="sm" disabled={pending} onClick={onClose}>
              {t('common.cancel')}
            </Button>
            <Button type="submit" size="sm" disabled={pending || name.trim() === ''}>
              {t('common.rename')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

/**
 * Delete = move the file to the trash (recoverable), confirmed first.
 */
function TemplateDeleteDialog({ template, onClose }: TemplateDialogProps): ReactElement {
  const t = useT()
  const { noteActions } = useCoreServices()
  const { operations } = useAppServices()

  const trash = useCallback(async (): Promise<void> => {
    const operation = operations.start('Trashing template')
    try {
      await noteActions.trashOne(template.path)
    } catch (cause) {
      operation.fail(errorMessage(cause))
      throw cause
    }
    operation.done()
  }, [operations, noteActions, template.path])

  return (
    <ConfirmActionDialog
      title={t('settings.templates.deleteTitle')}
      description={t('settings.templates.deleteDesc', { title: template.title })}
      confirmLabel={t('common.delete')}
      pendingLabel={t('common.deleting')}
      variant="destructive"
      onConfirm={trash}
      onClose={onClose}
    />
  )
}
