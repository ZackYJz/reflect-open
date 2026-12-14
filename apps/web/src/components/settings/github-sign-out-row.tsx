import { useCallback, useState, type ReactElement } from 'react'
import { ConfirmActionDialog } from '@/components/confirm-action-dialog.tsx'
import { Button } from '@/components/ui/button.tsx'
import { useT } from '@/providers/language-provider.tsx'
import { useCoreServices } from '@/services/services-provider.tsx'

/**
 * The machine-level "Sign out of GitHub" button behind a confirmation
 * dialog. Clearing the sign-in restarts every graph's git sync by itself, so
 * this touches no graph.
 */
export function GithubSignOutRow(): ReactElement {
  const t = useT()
  const { githubAuth } = useCoreServices()
  const [open, setOpen] = useState(false)
  const signOut = useCallback(() => githubAuth.clear(), [githubAuth])
  const close = useCallback(() => setOpen(false), [])

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        title={t('settings.accounts.github.signOutTooltip')}
        onClick={() => setOpen(true)}
      >
        {t('settings.accounts.github.signOutButton')}
      </Button>
      {open ? (
        <ConfirmActionDialog
          title={t('settings.accounts.github.signOutTitle')}
          description={t('settings.accounts.github.signOutDesc')}
          confirmLabel={t('common.signOut')}
          pendingLabel={t('common.signingOut')}
          variant="destructive"
          onConfirm={signOut}
          onClose={close}
        />
      ) : null}
    </>
  )
}
