import { useEffect, useRef, useState, type ReactElement } from 'react'
import { CHATGPT_MANAGE_USAGE_URL, errorMessage, type ChatGptBrowser } from '@reflect/core'
import { InlineAlert } from '@/components/inline-alert.tsx'
import { Button } from '@/components/ui/button.tsx'
import { Spinner } from '@/components/ui/spinner.tsx'
import { PRIVACY_POLICY_URL } from '@/mobile/legal-urls.ts'
import { Drawer, DrawerBody, DrawerContent, DrawerTitle } from '@/mobile/scroll-drawer.tsx'
import { useT } from '@/providers/language-provider.tsx'
import { useAppServices, useCoreServices } from '@/services/services-provider.tsx'

interface ConnectChatGptDrawerProps {
  /**
   * The entry to reconnect; null for a new connection.
   */
  configId: string | null
  /**
   * Ask for consent again, to turn plan use back on.
   */
  forceConsent: boolean
  open: boolean
  onOpenChange: (open: boolean) => void
}

/**
 * The mobile "Use your ChatGPT plan" sheet: the data-use consent, then the
 * ChatGPT sign-in in the system web sign-in session.
 */
export function ConnectChatGptDrawer({
  configId,
  forceConsent,
  open,
  onOpenChange,
}: ConnectChatGptDrawerProps): ReactElement {
  const t = useT()
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent aria-label={t('settings.ai.chatgpt.title')}>
        <ConnectChatGptSheet
          configId={configId}
          forceConsent={forceConsent}
          onClose={() => onOpenChange(false)}
        />
      </DrawerContent>
    </Drawer>
  )
}

type Phase =
  | { kind: 'consent' }
  | { kind: 'signing-in' }
  | { kind: 'error'; message: string }
  | { kind: 'connected' }

const SLOW_SIGN_IN_MS = 60_000

function ConnectChatGptSheet({
  configId,
  forceConsent,
  onClose,
}: {
  configId: string | null
  forceConsent: boolean
  onClose: () => void
}): ReactElement {
  const t = useT()
  const { chatGptAuth, webAuth, settings } = useCoreServices()
  const { opener } = useAppServices()
  const [phase, setPhase] = useState<Phase>({ kind: 'consent' })
  const [consented, setConsented] = useState(false)
  const signInRef = useRef<AbortController | null>(null)

  useEffect(() => () => signInRef.current?.abort(), [])

  const signIn = async (): Promise<void> => {
    setPhase({ kind: 'signing-in' })
    const controller = new AbortController()
    signInRef.current = controller
    const browser: ChatGptBrowser = {
      redirect: 'reflect-chatgpt://signed-in',
      open: async (url) => {
        const callback = await webAuth.start({
          url,
          callbackScheme: 'reflect-chatgpt',
          ephemeral: false,
        })
        return callback !== null
      },
    }
    try {
      await chatGptAuth.signIn({
        browser,
        configId: configId ?? undefined,
        forceConsent,
        signal: controller.signal,
      })
    } catch (error) {
      setPhase({ kind: 'error', message: errorMessage(error) })
      return
    }
    if (settings.get().chatgptPlanNoticeShown) {
      onClose()
      return
    }
    settings.update({ chatgptPlanNoticeShown: true })
    setPhase({ kind: 'connected' })
  }

  if (phase.kind === 'connected') {
    return (
      <>
        <DrawerTitle>{t('settings.ai.chatgpt.connectedTitle')}</DrawerTitle>
        <DrawerBody>
          <p className="text-sm text-text-muted">{t('settings.ai.chatgpt.connectedDesc')}</p>
          <Button variant="outline" onClick={() => opener.openUrlSync(CHATGPT_MANAGE_USAGE_URL)}>
            {t('settings.ai.chatgpt.manageUsage')}
          </Button>
          <Button onClick={onClose}>{t('common.done')}</Button>
        </DrawerBody>
      </>
    )
  }

  return (
    <>
      <DrawerTitle>{t('settings.ai.chatgpt.title')}</DrawerTitle>
      <DrawerBody>
        <p className="text-sm text-text-muted">
          {t('mobile.settings.ai.chatgpt.consentDesc')}
          <button
            type="button"
            className="underline"
            onClick={() => opener.openUrlSync(PRIVACY_POLICY_URL)}
          >
            {t('mobile.settings.privacyPolicy')}
          </button>
        </p>
        <label className="flex items-center gap-2 py-1">
          <input
            type="checkbox"
            className="accent-accent"
            checked={consented}
            disabled={phase.kind === 'signing-in'}
            onChange={(event) => setConsented(event.target.checked)}
          />
          <span className="text-sm text-text">
            {t('mobile.settings.ai.consentCheckbox', { provider: 'OpenAI' })}
          </span>
        </label>
        {phase.kind === 'error' ? <InlineAlert tone="error">{phase.message}</InlineAlert> : null}
        {phase.kind === 'signing-in' ? (
          <SigningIn />
        ) : (
          <Button disabled={!consented} onClick={() => void signIn()}>
            {phase.kind === 'error' ? t('common.tryAgain') : t('common.continue')}
          </Button>
        )}
      </DrawerBody>
    </>
  )
}

/**
 * The wait for the sign-in sheet; after a minute it adds the Safari setting
 * that can block the return to Reflect.
 */
function SigningIn(): ReactElement {
  const t = useT()
  const [slow, setSlow] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), SLOW_SIGN_IN_MS)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="flex flex-col gap-2">
      <p className="flex items-center gap-2 text-sm text-text-secondary">
        <Spinner className="size-4" />
        {t('mobile.settings.ai.chatgpt.signingIn')}
      </p>
      {slow ? (
        <p className="text-xs text-text-muted">{t('mobile.settings.ai.chatgpt.slowSignIn')}</p>
      ) : null}
    </div>
  )
}
