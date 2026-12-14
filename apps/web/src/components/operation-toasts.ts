import { useEffect, useRef } from 'react'
import type { AppLocale, LoggerService, Operation } from '@reflect/core'
import { localizeOperationLabel, localizeOperationMessage } from '@/i18n/operations.ts'
import { useToastController, type ToastController } from '@/lib/use-toasts.ts'
import { useStore } from '@/lib/use-store.ts'
import { useLocale } from '@/providers/language-provider.tsx'
import { useAppServices, useCoreServices } from '@/services/services-provider.tsx'

/**
 * The desktop face of the operations store: a small, unobtrusive toast stack
 * for background operations that outlive their pane, such as the rename
 * rewrite. Mobile renders the same store as pills
 * ({@link MobileOperationsPills}).
 */

// `timeout: 0` disables Base UI's auto-dismiss (the store owns lingering and
// removal); the dismissible flag hides the close button and disables
// swipe-to-dismiss (see `ToastData` in `ui/toast.tsx`).
const NON_DISMISSIBLE_OPERATION_OPTIONS = {
  timeout: 0,
  data: { dismissible: false },
}

function toastId(operation: Operation): string {
  return `operation-${operation.id}`
}

function descriptionFor(operation: Operation, locale: AppLocale): string | undefined {
  if (operation.status !== 'running' && operation.message !== null) {
    return localizeOperationMessage(operation.message, locale)
  }
  if (operation.progress !== null) {
    return `${operation.progress.done}/${operation.progress.total}`
  }
  return operation.description !== null
    ? localizeOperationMessage(operation.description, locale)
    : undefined
}

function showOperationToast(
  toastController: ToastController,
  operation: Operation,
  logger: LoggerService,
  locale: AppLocale,
): void {
  const operationAction = operation.action
  const actionProps = operationAction
    ? {
        children: localizeOperationLabel(operationAction.label, locale),
        onClick: () => {
          void Promise.resolve(operationAction.run()).catch((error: unknown) => {
            logger.error('operation action failed:', error)
          })
        },
      }
    : undefined
  const options = {
    id: toastId(operation),
    title: localizeOperationLabel(operation.label, locale),
    description: descriptionFor(operation, locale),
    ...NON_DISMISSIBLE_OPERATION_OPTIONS,
    actionProps,
  }

  switch (operation.status) {
    case 'failed':
      toastController.add({ ...options, type: 'error' })
      break
    case 'warning':
      toastController.add({ ...options, type: 'warning' })
      break
    case 'running':
      // Explicit undefined clears a stale error/warning icon if the same
      // operation id returns to running (`add()` merges by id).
      toastController.add({ ...options, type: undefined })
      break
  }
}

/**
 * Mirrors the operations store into toasts.
 */
export function OperationToasts(): null {
  const locale = useLocale()
  const { operations } = useAppServices()
  const { logger } = useCoreServices()
  const toastController = useToastController()
  const current = useStore(operations)
  const shownIdsRef = useRef(new Set<number>())
  useEffect(() => {
    const nextIds = new Set(current.map((operation) => operation.id))
    for (const id of shownIdsRef.current) {
      if (!nextIds.has(id)) {
        toastController.close(`operation-${id}`)
      }
    }
    for (const operation of current) {
      showOperationToast(toastController, operation, logger, locale)
    }
    shownIdsRef.current = nextIds
  }, [toastController, current, logger, locale])
  return null
}
