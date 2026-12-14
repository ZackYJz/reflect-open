import type { ReactElement } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { Check, CircleAlert, Dot } from 'lucide-react'
import appIcon from '@/assets/app-icon.png'
import { Button } from '@/components/ui/button.tsx'
import { Spinner } from '@/components/ui/spinner.tsx'
import type { ClassicSignIn } from '@/mobile/use-classic-access.ts'
import { type AppLocale, type DateFormat, formatFullDate } from '@reflect/core'
import type { WebTranslator } from '@/i18n/messages.ts'
import { useLocale, useT } from '@/providers/language-provider.tsx'
import { useCoreServices } from '@/services/services-provider.tsx'
import { useDateFormat } from '@/providers/settings-provider.tsx'

type StepState = 'done' | 'active' | 'pending' | 'failed'

interface Step {
  state: StepState
  label: string
}

interface Screen {
  title: string
  steps: Step[]
}

function signedInLabel(email: string | null, t: WebTranslator): string {
  return email === null
    ? t('mobile.classic.signedInNoEmail')
    : t('mobile.classic.signedInAs', { email })
}

function screenFor(
  signIn: ClassicSignIn,
  dateFormat: DateFormat,
  t: WebTranslator,
  locale: AppLocale,
): Screen | null {
  const { mutation, checking } = signIn
  if (checking) {
    return {
      title: t('mobile.classic.unlocking'),
      steps: [
        { state: 'done', label: t('mobile.classic.signedInNoEmail') },
        { state: 'active', label: t('mobile.classic.checkingSub') },
        { state: 'pending', label: t('mobile.classic.workingOut') },
      ],
    }
  }
  if (mutation.isError) {
    return {
      title: t('mobile.classic.couldNotUnlock'),
      steps: [
        {
          state: 'failed',
          label: t('mobile.classic.checkFailed'),
        },
      ],
    }
  }
  const result = mutation.data
  if (result?.kind === 'signed-in') {
    return {
      title: t('mobile.classic.unlocked'),
      steps: [
        { state: 'done', label: signedInLabel(result.access.email, t) },
        { state: 'done', label: t('mobile.classic.subFound') },
        {
          state: 'done',
          label: t('mobile.paywall.freeUntil', {
            date: formatFullDate(new Date(result.access.expiresAt), dateFormat, locale),
          }),
        },
      ],
    }
  }
  if (result?.kind === 'not-eligible') {
    return {
      title: t('mobile.classic.couldNotUnlock'),
      steps: [
        { state: 'done', label: signedInLabel(result.email, t) },
        { state: 'failed', label: t('mobile.classic.noSubFound') },
      ],
    }
  }
  return null
}

function StepIcon({ state }: { state: StepState }): ReactElement {
  switch (state) {
    case 'done':
      return <Check className="size-4" strokeWidth={3} />
    case 'active':
      return <Spinner className="size-4" />
    case 'pending':
      return <Dot className="size-4 text-text-muted" />
    case 'failed':
      return <CircleAlert className="size-4 text-destructive" />
  }
}

/**
 * Full-screen progress of a Reflect Classic sign-in, from the moment the
 * sign-in sheet closes until the user acknowledges the result. Renders nothing
 * while idle, while the sheet is open, or after a cancelled sheet. It is a
 * dialog of its own, so it stacks above an open drawer.
 */
export function ClassicSignInProgress({ signIn }: { signIn: ClassicSignIn }): ReactElement | null {
  const t = useT()
  const locale = useLocale()
  const { classicAccess: classic, logger } = useCoreServices()
  const screen = screenFor(signIn, useDateFormat(), t, locale)
  if (screen === null) return null
  const { mutation } = signIn

  const done = async () => {
    try {
      await classic.read()
    } catch (error: unknown) {
      logger.error('Reading the Reflect Classic access failed', error)
    }
    mutation.reset()
  }

  return (
    <DialogPrimitive.Root open disablePointerDismissal>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Popup className="fixed inset-0 z-50 flex bg-surface-app px-safe-offset-5 pt-safe-or-6 pb-safe-or-4 text-text outline-none">
          <div className="mx-auto flex w-full max-w-md flex-col gap-6 py-6">
            <div className="mt-[20vh] flex flex-col gap-5">
              <img src={appIcon} alt="" draggable={false} className="size-11 rounded-xl" />
              <DialogPrimitive.Title
                id="classic-sign-in-title"
                className="text-[24px] font-semibold leading-tight"
              >
                {screen.title}
              </DialogPrimitive.Title>
              <ul className="flex flex-col gap-3" aria-live="polite">
                {screen.steps.map((step) => (
                  <li
                    key={step.label}
                    className="flex items-start gap-3 text-sm leading-5"
                    data-state={step.state}
                  >
                    <span aria-hidden className="flex h-5 shrink-0 items-center">
                      <StepIcon state={step.state} />
                    </span>
                    <span className={step.state === 'pending' ? 'text-text-muted' : undefined}>
                      {step.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto flex flex-col items-center gap-4">
              {mutation.data?.kind === 'signed-in' ? (
                <Button className="h-12 w-full rounded-xl text-base" onClick={() => void done()}>
                  {t('mobile.classic.startWriting')}
                </Button>
              ) : null}
              {mutation.data?.kind === 'not-eligible' ? (
                <Button
                  className="h-12 w-full rounded-xl text-base"
                  onClick={() => mutation.mutate(true)}
                >
                  {t('mobile.classic.differentAccount')}
                </Button>
              ) : null}
              {mutation.isError ? (
                <Button
                  className="h-12 w-full rounded-xl text-base"
                  onClick={() => mutation.mutate(false)}
                >
                  {t('common.tryAgain')}
                </Button>
              ) : null}
              {mutation.data?.kind === 'not-eligible' || mutation.isError ? (
                <button
                  type="button"
                  className="text-sm text-text-secondary underline"
                  onClick={() => mutation.reset()}
                >
                  {t('mobile.nav.back')}
                </button>
              ) : null}
            </div>
          </div>
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
