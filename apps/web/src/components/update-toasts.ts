import { useEffect } from 'react'
import type { MaybePromise } from '@reflect/utils'
import type { UpdateService, UpdateState } from '@reflect/app'
import type { LoggerService } from '@reflect/core'
import type { ToastManagerAddOptions } from '@base-ui/react/toast'
import type { ToastData } from '@/components/ui/toast.tsx'
import { defaultEnTranslator, type WebTranslator } from '@/i18n/messages.ts'
import { useToastController, type ToastController } from '@/lib/use-toasts.ts'
import { useStore } from '@/lib/use-store.ts'
import { useT } from '@/providers/language-provider.tsx'
import { useAppServices, useCoreServices } from '@/services/services-provider.tsx'

const UPDATE_TOAST_ID = 'reflect-update'
const UPDATE_CHECK_TOAST_ID = 'reflect-update-check'

type ToastOptions = ToastManagerAddOptions<ToastData>

async function runToastAction(
  action: () => MaybePromise<void>,
  logger: LoggerService,
): Promise<void> {
  try {
    await action()
  } catch (error: unknown) {
    logger.error('update toast action failed:', error)
  }
}

function describeUpdateToast(
  state: UpdateState,
  update: UpdateService,
  logger: LoggerService,
  t: WebTranslator,
): Omit<ToastOptions, 'id' | 'timeout'> | null {
  switch (state.phase) {
    case 'available':
    case 'ready': {
      if (state.dismissed) {
        return null
      }
      const ready = state.phase === 'ready'
      return {
        title: ready
          ? t('updates.ready', { version: state.version })
          : t('updates.available', { version: state.version }),
        description: undefined,
        type: undefined,
        data: { dismissible: true },
        // Fires on the × button and on a swipe; a programmatic close only
        // happens here once the prompt no longer shows, where it does nothing.
        onClose: () => update.dismiss(),
        actionProps: {
          children: ready ? t('updates.restart') : t('common.update'),
          onClick: () => {
            return void (ready ? runToastAction(() => update.restart(), logger) : update.install())
          },
        },
      }
    }
    case 'downloading':
      if (state.silent) {
        return null
      }
      return {
        title: t('updates.downloading', { version: state.version }),
        description: state.percent !== null ? `${state.percent}%` : undefined,
        type: 'loading',
        data: { dismissible: false },
        onClose: undefined,
        actionProps: undefined,
      }
    case 'error':
      if (state.during !== 'install') {
        return null
      }
      return {
        title: t('updates.failed'),
        description: state.message,
        type: 'error',
        data: { dismissible: true },
        onClose: undefined,
        actionProps: {
          children: t('common.retry'),
          onClick: () => void update.install(),
        },
      }
    default:
      return null
  }
}

/**
 * Runs the user's own check and reports an outcome that no other toast shows:
 * "up to date", a background download in progress, or a failed check.
 */
export async function checkForUpdates(
  update: UpdateService,
  toastController: ToastController,
  t: WebTranslator = defaultEnTranslator,
): Promise<void> {
  await update.checkNow()
  const state = update.get()
  // One id for every outcome, so each sets the fields the others use.
  if (state.phase === 'upToDate') {
    toastController.add({
      id: UPDATE_CHECK_TOAST_ID,
      type: undefined,
      title: t('updates.upToDate'),
      description: undefined,
    })
  } else if (state.phase === 'downloading' && state.silent) {
    toastController.add({
      id: UPDATE_CHECK_TOAST_ID,
      type: undefined,
      title: t('updates.downloading', { version: state.version }),
      description: undefined,
    })
  } else if (state.phase === 'error' && state.during === 'check') {
    toastController.add({
      id: UPDATE_CHECK_TOAST_ID,
      type: 'error',
      title: t('updates.checkFailed'),
      description: state.message,
    })
  }
}

/**
 * Mirrors the auto-update lifecycle into the global toast surface.
 */
export function UpdateToasts(): null {
  const t = useT()
  const { update } = useAppServices()
  const { logger } = useCoreServices()
  const toastController = useToastController()
  const state = useStore(update)
  useEffect(() => {
    const options = describeUpdateToast(state, update, logger, t)
    if (options === null) {
      toastController.close(UPDATE_TOAST_ID)
      return
    }
    // `add()` with an existing id merges into the current toast, so every
    // phase sets each field it does not use to `undefined`. `timeout: 0`
    // disables Base UI's auto-dismiss.
    toastController.add({ id: UPDATE_TOAST_ID, timeout: 0, ...options })
  }, [toastController, state, update, logger, t])
  return null
}
