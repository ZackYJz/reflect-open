import type { ReactElement, ReactNode } from 'react'
import type { ConnectGithubWizardService, ConnectGithubWizardState } from '@reflect/app'
import { InlineAlert } from '@/components/inline-alert.tsx'
import { Button } from '@/components/ui/button.tsx'
import { useT } from '@/providers/language-provider.tsx'

interface ConnectGithubFinishStepProps {
  state: Extract<ConnectGithubWizardState, { step: 'finish' }>
  wizard: ConnectGithubWizardService
  /**
   * `row`: desktop dialog, small buttons side by side, escape hatches
   * leading. `stack`: mobile sheet, full-width buttons, primary action
   * first (the platform's bottom-sheet convention).
   */
  layout: 'row' | 'stack'
}

/**
 * The connect wizard's finish step, shared by the desktop dialog and the
 * mobile drawer so every user-facing string lives once: the public-repo
 * consent question, the create/grant handoffs, the in-flight state, or a
 * failure with its escape back to the repo step. Only button sizing and
 * stacking varies by `layout`.
 */
export function ConnectGithubFinishStep({
  state,
  wizard,
  layout,
}: ConnectGithubFinishStepProps): ReactElement {
  const t = useT()
  const { view } = state
  const buttonSize = layout === 'row' ? ('sm' as const) : undefined
  const groupClass = layout === 'row' ? 'flex gap-2' : 'flex flex-col gap-2'

  function changeRepository(label = t('settings.sync.github.changeRepo')): ReactNode {
    return (
      <Button variant="outline" size={buttonSize} onClick={wizard.backToRepo}>
        {label}
      </Button>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs text-text-muted">
        {t('settings.sync.github.signedInAs')}
        <strong className="text-text">{state.user.login}</strong>
      </p>

      {view.kind === 'publicConfirm' ? (
        <>
          <InlineAlert tone="error">
            <strong>
              {t('settings.sync.github.publicAlertTitle', {
                owner: view.repo.owner,
                name: view.repo.name,
              })}
            </strong>
            {t('settings.sync.github.publicAlertBody')}
          </InlineAlert>
          <div className={groupClass}>
            {layout === 'row' ? changeRepository(t('settings.sync.github.chooseAnother')) : null}
            <Button variant="destructive" size={buttonSize} onClick={wizard.confirmPublic}>
              {t('settings.sync.github.syncPublic')}
            </Button>
            {layout === 'stack' ? changeRepository(t('settings.sync.github.chooseAnother')) : null}
          </div>
        </>
      ) : null}

      {view.kind === 'createGuide' ? (
        <>
          <p className="text-sm text-text">
            {t('settings.sync.github.createGuidePrefix')}
            <strong>
              {view.repo.owner}/{view.repo.name}
            </strong>
            {t('settings.sync.github.createGuideSuffix')}
          </p>
          <div className={groupClass}>
            <Button size={buttonSize} onClick={wizard.openCreatePage}>
              {t('settings.sync.github.createOnGithub')}
            </Button>
            {changeRepository()}
          </div>
          <p className="text-xs text-text-muted">{t('settings.sync.github.waitingRepo')}</p>
          {view.authKind === 'app' ? (
            <p className="text-xs text-text-muted">
              {t('settings.sync.github.appHintPrefix')}
              <button type="button" className="underline" onClick={wizard.openInstallPage}>
                {t('settings.sync.github.appHintLink')}
              </button>
              {t('settings.sync.github.appHintSuffix')}
            </p>
          ) : (
            <p className="text-xs text-text-muted">{t('settings.sync.github.patHint')}</p>
          )}
        </>
      ) : null}

      {view.kind === 'grantAccess' ? (
        <>
          <p className="text-sm text-text">
            {t('settings.sync.github.grantAccessPrefix')}
            <strong>
              {view.repo.owner}/{view.repo.name}
            </strong>
            {t('settings.sync.github.grantAccessSuffix')}
          </p>
          <div className={groupClass}>
            <Button size={buttonSize} onClick={wizard.openInstallPage}>
              {t('settings.sync.github.grantAccessBtn')}
            </Button>
            {changeRepository()}
          </div>
          {/* Steer to per-repo selection: the backup needs exactly one repo,
              so "All repositories" is needless account-wide risk. */}
          <p className="text-xs text-text-muted">
            {t('settings.sync.github.onlySelectPrefix')}
            <strong>{t('settings.sync.github.onlySelectStrong')}</strong>
            {t('settings.sync.github.onlySelectSuffix')}
          </p>
          <p className="text-xs text-text-muted">{t('settings.sync.github.waitingAccess')}</p>
        </>
      ) : null}

      {view.kind === 'connecting' ? (
        <p className="text-sm text-text-muted">{t('common.connecting')}</p>
      ) : null}

      {view.kind === 'failed' ? (
        <>
          <InlineAlert tone="error">{view.error}</InlineAlert>
          {changeRepository()}
        </>
      ) : null}

      {state.openError !== null ? <InlineAlert tone="error">{state.openError}</InlineAlert> : null}
    </div>
  )
}
