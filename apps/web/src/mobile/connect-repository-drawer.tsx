import type { ReactElement } from 'react'
import type { RepositoryHost } from '@/components/settings/connect-repository-dialog.tsx'
import { Drawer, DrawerBody, DrawerContent, DrawerTitle } from '@/mobile/scroll-drawer.tsx'
import { SettingsGroup, SettingsNavRow } from '@/mobile/settings-list.tsx'
import { useGithubConnected } from '@/hooks/use-github-connected.ts'
import { useT } from '@/providers/language-provider.tsx'

interface ConnectRepositoryDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /**
   * The host the user chose; the caller opens that host's own sheet.
   */
  onChoose: (host: RepositoryHost) => void
}

/**
 * The mobile one door to a repository: a two-row choice. GitHub goes on to
 * the connect wizard sheet, any other host to the address form sheet.
 */
export function ConnectRepositoryDrawer({
  open,
  onOpenChange,
  onChoose,
}: ConnectRepositoryDrawerProps): ReactElement {
  const t = useT()
  const githubConnected = useGithubConnected()
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent aria-label={t('settings.sync.repo.title')}>
        <DrawerTitle>{t('settings.sync.repo.title')}</DrawerTitle>
        <DrawerBody>
          <SettingsGroup footer={t('settings.sync.repo.question')}>
            <SettingsNavRow
              label={t('settings.sync.repo.github')}
              value={
                githubConnected
                  ? t('mobile.settings.repo.signedIn')
                  : t('mobile.settings.repo.signInFirst')
              }
              onPress={() => onChoose('github')}
            />
            <SettingsNavRow
              label={t('settings.sync.repo.other')}
              onPress={() => onChoose('other')}
            />
          </SettingsGroup>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  )
}
