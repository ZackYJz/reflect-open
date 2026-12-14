import type { MaybePromise } from '@reflect/utils'
import type { UpdateService, UpdateState } from '@reflect/app'
import type { ReactElement } from 'react'
import { ArrowDownToLine, RefreshCw, RotateCw } from 'lucide-react'
import { Button } from '@/components/ui/button.tsx'
import { useStore } from '@/lib/use-store.ts'
import type { WebTranslator } from '@/i18n/messages.ts'
import { useT } from '@/providers/language-provider.tsx'
import { useAppServices } from '@/services/services-provider.tsx'

interface UpdateAction {
  label: string
  icon: typeof RefreshCw
  run?: (() => MaybePromise<void>) | undefined
  spinning?: boolean | undefined
}

function describeUpdateAction(
  state: UpdateState,
  update: UpdateService,
  t: WebTranslator,
): UpdateAction {
  // A failed install still has its found update; a failed check re-checks.
  if (state.phase === 'error' && state.during === 'install') {
    return { label: t('common.retry'), icon: ArrowDownToLine, run: () => update.install() }
  }
  switch (state.phase) {
    case 'checking':
      return { label: t('settings.about.checkingUpdates'), icon: RefreshCw, spinning: true }
    case 'available':
      return { label: t('common.update'), icon: ArrowDownToLine, run: () => update.install() }
    case 'downloading':
      return { label: t('settings.about.downloadingUpdates'), icon: ArrowDownToLine }
    case 'ready':
      return {
        label: t('settings.about.restartToUpdate'),
        icon: RotateCw,
        run: () => update.restart(),
      }
    default:
      return {
        label: t('settings.about.checkUpdates'),
        icon: RefreshCw,
        run: () => update.checkNow(),
      }
  }
}

function describeUpdateStatus(state: UpdateState, t: WebTranslator): string | null {
  switch (state.phase) {
    case 'upToDate':
      return t('settings.about.upToDate')
    case 'available':
      return t('settings.about.updateAvailable', { version: state.version })
    case 'downloading':
      return state.percent === null
        ? t('settings.about.updateDownloading', { version: state.version })
        : t('settings.about.updateDownloadingPct', {
            version: state.version,
            percent: String(state.percent),
          })
    case 'ready':
      return t('settings.about.updateReady', { version: state.version })
    default:
      return null
  }
}

interface UpdateFieldProps {
  version: string
  onVersionClick: () => void
}

/**
 * The app version and, where the host updates itself, the update status and
 * one button whose label tracks the update lifecycle.
 */
export function UpdateField({ version, onVersionClick }: UpdateFieldProps): ReactElement {
  const t = useT()
  const { update } = useAppServices()
  const state = useStore(update)
  const action = describeUpdateAction(state, update, t)
  const status = describeUpdateStatus(state, t)
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-3.5">
      <div className="min-w-0">
        <div onClick={onVersionClick} className="text-sm font-medium text-text">
          {t('settings.about.version', { version })}
        </div>
        {status === null ? null : (
          <p role="status" className="mt-0.5 text-xs text-text-muted">
            {status}
          </p>
        )}
        {state.phase === 'error' ? (
          <p role="alert" className="mt-0.5 text-xs text-red-500">
            {state.message}
          </p>
        ) : null}
      </div>
      {update.supported ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={action.run === undefined}
          onClick={() => void action.run?.()}
          className="shrink-0 text-text-secondary"
        >
          <action.icon
            aria-hidden
            strokeWidth={1.75}
            className={action.spinning ? 'animate-spin' : undefined}
          />
          {action.label}
        </Button>
      ) : null}
    </div>
  )
}
