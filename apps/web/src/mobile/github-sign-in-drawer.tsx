import type { ReactElement } from 'react'
import { GithubAuthStep } from '@/components/settings/github-auth-step.tsx'
import { Drawer, DrawerBody, DrawerContent, DrawerTitle } from '@/mobile/scroll-drawer.tsx'
import { useT } from '@/providers/language-provider.tsx'

interface GithubSignInDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

/**
 * The mobile "Sign in to GitHub" bottom sheet: the connect wizard's own
 * sign-in step on its own, for the GitHub account group. It closes once
 * GitHub has confirmed the credential. The body mounts per open cycle so a
 * dismissed device flow stops polling.
 */
export function GithubSignInDrawer({ open, onOpenChange }: GithubSignInDrawerProps): ReactElement {
  const t = useT()
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent aria-label={t('settings.accounts.github.signInTitle')}>
        {open ? (
          <>
            <DrawerTitle>{t('settings.accounts.github.signInTitle')}</DrawerTitle>
            <DrawerBody>
              <GithubAuthStep onAuthed={() => onOpenChange(false)} />
            </DrawerBody>
          </>
        ) : null}
      </DrawerContent>
    </Drawer>
  )
}
