import { useCallback, useState, type ReactElement } from 'react'
import { getIsComposing } from '@meowdown/core'
import { Button } from '@/components/ui/button.tsx'
import { Input } from '@/components/ui/input.tsx'
import { useGraphActions, useGraphInfo } from '@/providers/graph-provider.tsx'
import { useT } from '@/providers/language-provider.tsx'
import { ConfirmActionDialog } from '@/components/confirm-action-dialog.tsx'
import { SettingsField } from './field.tsx'
import { SettingsSection } from './section.tsx'

export function DestructiveSection(): ReactElement {
  const t = useT()
  const graph = useGraphInfo()
  const { forget } = useGraphActions()
  const [confirming, setConfirming] = useState(false)
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const graphRoot = graph?.root ?? null
  const forgetGraph = useCallback(async () => {
    if (graphRoot !== null) {
      await forget(graphRoot)
    }
  }, [forget, graphRoot])
  const closeForget = useCallback(() => setConfirming(false), [])
  const closeDelete = useCallback(() => setConfirmingDelete(false), [])
  const graphId = graph?.root ?? t('settings.destructive.thisGraph')

  return (
    <>
      <SettingsSection id="destructive">
        <SettingsField
          legend={t('settings.destructive.forgetLegend')}
          description={t('settings.destructive.forgetDesc')}
        >
          <div className="mt-3 flex justify-start">
            <Button
              type="button"
              variant="destructive"
              size="sm"
              disabled={graph === null}
              onClick={() => setConfirming(true)}
            >
              {t('settings.destructive.forgetButton')}
            </Button>
          </div>
        </SettingsField>
        <SettingsField
          legend={t('settings.destructive.deleteLegend')}
          description={t('settings.destructive.deleteDesc')}
        >
          <div className="mt-3 flex justify-start">
            <Button
              type="button"
              variant="destructive"
              size="sm"
              disabled={graph === null}
              onClick={() => setConfirmingDelete(true)}
            >
              {t('settings.destructive.deleteButton')}
            </Button>
          </div>
        </SettingsField>
      </SettingsSection>

      {confirming && graph !== null ? (
        <ConfirmActionDialog
          title={t('settings.destructive.forgetTitle')}
          description={
            <>
              {t('settings.destructive.forgetDialogPrefix')}
              <span className="font-mono text-text [overflow-wrap:anywhere]">{graphId}</span>
              {t('settings.destructive.forgetDialogSuffix')}
            </>
          }
          confirmLabel={t('settings.destructive.forgetButton')}
          pendingLabel={t('settings.destructive.forgetting')}
          variant="destructive"
          onConfirm={forgetGraph}
          onClose={closeForget}
        />
      ) : null}

      {confirmingDelete && graph !== null ? (
        <DeleteGraphDialog root={graph.root} name={graph.name} onClose={closeDelete} />
      ) : null}
    </>
  )
}

/**
 * Mounted only while open, so the typed name and any error start fresh each time.
 */
function DeleteGraphDialog({
  root,
  name,
  onClose,
}: {
  root: string
  name: string
  onClose: () => void
}): ReactElement {
  const t = useT()
  const { deleteGraph } = useGraphActions()
  const [typedName, setTypedName] = useState('')
  // GitHub-style guard: the delete button stays dead until the typed name
  // matches the graph's folder name exactly.
  const nameConfirmed = typedName === name

  return (
    <ConfirmActionDialog
      title={t('settings.destructive.deleteTitle')}
      description={
        <>
          {t('settings.destructive.deleteDialogBeforeRoot')}
          <span className="font-mono text-text [overflow-wrap:anywhere]">{root}</span>
          {t('settings.destructive.deleteDialogBeforeName')}
          <span className="font-mono text-text">{name}</span>
          {t('settings.destructive.deleteDialogAfterName')}
        </>
      }
      confirmLabel={t('settings.destructive.deleteButton')}
      pendingLabel={t('common.deleting')}
      variant="destructive"
      confirmDisabled={!nameConfirmed}
      onConfirm={deleteGraph}
      onClose={onClose}
    >
      {({ confirm, pending }) => (
        <Input
          aria-label={t('settings.destructive.graphNameAria')}
          placeholder={name}
          value={typedName}
          autoComplete="off"
          spellCheck={false}
          disabled={pending}
          onChange={(event) => setTypedName(event.target.value)}
          onKeyDown={(event) => {
            if (getIsComposing()) {
              return
            }
            if (event.key === 'Enter') {
              event.preventDefault()
              confirm()
            }
          }}
        />
      )}
    </ConfirmActionDialog>
  )
}
