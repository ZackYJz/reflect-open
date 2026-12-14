import { useId, useState, type ReactElement, type ReactNode } from 'react'
import appIcon from '@/assets/app-icon.png'
import { useQuery } from '@tanstack/react-query'
import { useAiPrompts } from '@/hooks/use-ai-prompts.ts'
import { useAiProviders } from '@/hooks/use-ai-providers.ts'
import { useGithubConnected } from '@/hooks/use-github-connected.ts'
import { useAsyncAction } from '@/hooks/use-async-action.ts'
import { useCrashTest, useDebugUnlockTap } from '@/hooks/use-debug-unlock.ts'
import { queryKeys } from '@/lib/query-client.ts'
import { AddAiProviderDrawer } from '@/mobile/add-ai-provider-drawer.tsx'
import { AiPromptDrawer } from '@/mobile/ai-prompt-drawer.tsx'
import { AiProviderActionsDrawer } from '@/mobile/ai-provider-actions-drawer.tsx'
import { ConnectChatGptDrawer } from '@/mobile/connect-chatgpt-drawer.tsx'
import { ConnectGithubDrawer } from '@/mobile/connect-github-drawer.tsx'
import { ConnectGitHostDrawer } from '@/mobile/connect-git-host-drawer.tsx'
import { ConnectRepositoryDrawer } from '@/mobile/connect-repository-drawer.tsx'
import { KeepDownloadedGroup } from '@/mobile/keep-downloaded-group.tsx'
import { GithubSignInDrawer } from '@/mobile/github-sign-in-drawer.tsx'
import { PRIVACY_POLICY_URL } from '@/mobile/legal-urls.ts'
import { ChromeTopBar } from '@/mobile/chrome/chrome-top-bar.tsx'
import { TextSettingDrawer } from '@/mobile/text-setting-drawer.tsx'
import {
  SettingsActionRow,
  SettingsGroup,
  SettingsHeroRow,
  SettingsNavRow,
  SettingsMenuRow,
  SettingsSelectRow,
  SettingsSwitchRow,
  SettingsValueRow,
  type SettingsMenuOption,
} from '@/mobile/settings-list.tsx'
import { useFrozen } from '@/lib/use-frozen.ts'
import { useStore } from '@/lib/use-store.ts'
import {
  setMobileFormOverride,
  useMobileFormOverride,
  type MobileFormOverride,
} from '@/mobile/mobile-form.ts'
import { useMobileServices } from '@/mobile/mobile-services.ts'
import { useAppStoreEnvironment } from '@/mobile/use-app-store-environment.ts'
import { useSubscriptionControls } from '@/mobile/use-subscription-controls.ts'
import { setPerfHudEnabled, usePerfHudEnabled } from '@/perf-hud/flag.ts'
import { useGraphActions, useGraphInfo } from '@/providers/graph-provider.tsx'
import { useMobileStorageKind } from '@/providers/use-mobile-graph-boot.ts'
import { useAppServices, useCoreServices } from '@/services/services-provider.tsx'
import {
  aiProvider,
  aiProviderRequiresApiKey,
  errorMessage,
  localizedAiProviderLabel,
  marketingVersion,
  CHAT_SYSTEM_PROMPT_MAX_LENGTH,
  TEXT_CAPTURE_PARENT_MAX_LENGTH,
  TRANSCRIPTION_PROMPT_MAX_LENGTH,
  normalizeChatSystemPrompt,
  normalizeQuickNoteParent,
  normalizeTranscriptionPrompt,
  type AiPrompt,
  type AiProviderConfig,
  type EditorTextSize,
  type LanguagePreference,
  type PaywallPhase,
  type ThemePreference,
  type TimeFormat,
  type WeekStartDay,
  DATE_FORMATS,
  formatFullDate,
} from '@reflect/core'
import { getMobileSyncStatus, remoteLabel, type MobileSyncDetail } from '@reflect/app'
import type { WebTranslator } from '@/i18n/messages.ts'
import { useLocale, useT } from '@/providers/language-provider.tsx'
import {
  useChatSystemPrompt,
  useDateFormat,
  useEditorBulletAfterHeading,
  useEditorDefaultBullet,
  useEditorSelectionAiButton,
  useEditorSmoothCaretAnimation,
  useEditorTextSize,
  useLanguagePreference,
  useQuickNoteParent,
  useSettingsService,
  useThemeSetting,
  useTimeFormat,
  useTranscriptionFormat,
  useTranscriptionPrompt,
  useWeekStartDay,
} from '@/providers/settings-provider.tsx'
import { CountdownText } from '@/components/countdown-text.tsx'
import { useGitSyncActions, useGitSyncState } from '@/providers/sync-provider.tsx'
import { useScreenEntry, useRouterActions } from '@/routing/router.tsx'
import { FailedTranscriptionsGroup } from '@/mobile/failed-transcriptions-group.tsx'
import { SemanticSearchGroup } from '@/mobile/semantic-search-group.tsx'

function WhatsNewRow(): ReactElement {
  const t = useT()
  const { whatsNew } = useAppServices()
  const override = useStore(whatsNew.override)
  return (
    <SettingsSwitchRow
      label={t('mobile.settings.simulateWhatsNew')}
      checked={override}
      onCheckedChange={whatsNew.setOverride}
    />
  )
}

/**
 * Shows the review page after What's New in this session.
 */
function ReviewRow(): ReactElement {
  const t = useT()
  const { review } = useAppServices()
  const override = useStore(review.override)
  return (
    <SettingsSwitchRow
      label={t('mobile.settings.simulateReview')}
      checked={override}
      onCheckedChange={review.setOverride}
    />
  )
}

/**
 * Pins the form of the web chrome until the page reloads. A web page cannot
 * tell an iPhone Duo from an iPhone, so its layout shows only when pinned.
 */
function MobileLayoutRow(): ReactElement {
  const t = useT()
  const options: readonly SettingsMenuOption<MobileFormOverride>[] = [
    { value: 'auto', label: t('mobile.settings.layout.auto') },
    { value: 'bar', label: t('mobile.settings.layout.iphone') },
    { value: 'rail', label: t('mobile.settings.layout.iphoneDuo') },
    { value: 'pad', label: t('mobile.settings.layout.ipad') },
  ]
  return (
    <SettingsMenuRow
      label={t('mobile.settings.mobileLayout')}
      value={useMobileFormOverride()}
      options={options}
      onChange={setMobileFormOverride}
    />
  )
}

/**
 * Simulates a paywall phase for this session, so a TestFlight build can walk
 * through every phase.
 */
function PaywallPhaseRow(): ReactElement {
  const t = useT()
  const { paywall } = useMobileServices()
  const override = useStore(paywall.phaseOverride)
  const options: readonly SettingsMenuOption<PaywallPhase | 'off'>[] = [
    { value: 'off', label: t('mobile.settings.paywall.off') },
    { value: 'hidden', label: t('mobile.settings.paywall.hidden') },
    { value: 'skippable', label: t('mobile.settings.paywall.skippable') },
    { value: 'required', label: t('mobile.settings.paywall.required') },
  ]
  return (
    <SettingsMenuRow
      label={t('mobile.settings.paywall')}
      value={override ?? 'off'}
      options={options}
      onChange={(next) => paywall.setPhaseOverride(next === 'off' ? null : next)}
    />
  )
}

function aiProviderValue(
  provider: AiProviderConfig,
  defaultProviderId: string | null,
  t: WebTranslator,
): string {
  const credential =
    provider.provider === 'chatgpt'
      ? provider.accountLabel
      : aiProviderRequiresApiKey(provider.provider) || provider.keyHint !== ''
        ? `·····${provider.keyHint}`
        : t('settings.ai.noApiKey')
  return provider.id === defaultProviderId
    ? `${credential}${t('mobile.settings.defaultSuffix')}`
    : credential
}

function SyncDetail({ detail }: { detail: MobileSyncDetail }): ReactNode {
  const t = useT()
  if (detail.kind === 'message') {
    return detail.text
  }
  return (
    <>
      {t('settings.sync.git.syncsInPrefix')}
      <CountdownText until={detail.until} />
    </>
  )
}

/**
 * The mobile Settings screen. Appearance and editor preferences edit the
 * shared settings document (the same keys desktop exposes). A local graph
 * connects a repository through one door: the {@link ConnectRepositoryDrawer}
 * choice, then the {@link ConnectGithubDrawer} or {@link ConnectGitHostDrawer}
 * sheet. The Accounts group is the device's GitHub sign-in, independent of
 * the graph.
 */
export function MobileSettings(): ReactElement {
  const locale = useLocale()
  const t = useT()
  const { canBack } = useScreenEntry()
  const { back, navigate } = useRouterActions()
  const graph = useGraphInfo()
  const { platform } = useGraphActions()
  const mobileStorageKind = useMobileStorageKind()
  const isIos = platform === 'ios'
  const subscriptionControls = useSubscriptionControls()
  const { opener, review } = useAppServices()
  const { githubAuth, platform: platformService, noteList, logger, diagnostics } = useCoreServices()
  const theme = useThemeSetting()
  const languagePreference = useLanguagePreference()
  const editorTextSize = useEditorTextSize()
  const selectedDateFormat = useDateFormat()
  const weekStartDay = useWeekStartDay()
  const timeFormat = useTimeFormat()
  const editorSmoothCaretAnimation = useEditorSmoothCaretAnimation()
  const editorDefaultBullet = useEditorDefaultBullet()
  const editorBulletAfterHeading = useEditorBulletAfterHeading()
  const editorSelectionAiButton = useEditorSelectionAiButton()
  const chatSystemPrompt = useChatSystemPrompt()
  const transcriptionFormat = useTranscriptionFormat()
  const transcriptionPrompt = useTranscriptionPrompt()
  const quickNoteParent = useQuickNoteParent()
  const settingsService = useSettingsService()
  const [today] = useState(() => new Date())
  const { unlocked: debugUnlocked, tap: versionTap } = useDebugUnlockTap()
  const crashTest = useCrashTest()
  const perfHudEnabled = usePerfHudEnabled()
  const environment = useAppStoreEnvironment()
  const showPrerelease =
    platformService.isDev || environment.value === 'Sandbox' || environment.value === 'Xcode'
  const versionLabel = showPrerelease
    ? platformService.appVersion
    : marketingVersion(platformService.appVersion)
  const gitSync = useGitSyncState()
  const { disconnectGraph } = useGitSyncActions()
  const githubConnected = useGithubConnected()
  const disconnectAction = useAsyncAction()
  const signOutAction = useAsyncAction()
  const shareLogsAction = useAsyncAction()
  const [signInOpen, setSignInOpen] = useState(false)
  // Which connect sheet is open: the host choice, or one host's own flow.
  // `remoteUrl` prefills the host form for a remote that is already set.
  const [sheet, setSheet] = useState<
    { kind: 'choose' } | { kind: 'github' } | { kind: 'host'; remoteUrl?: string } | null
  >(null)
  // The host sheet's last remote, so its exit animation keeps the title.
  const hostRemoteUrl = useFrozen(
    sheet?.kind !== 'host',
    sheet?.kind === 'host' ? sheet.remoteUrl : undefined,
  )
  const { providers, defaultProvider, addProvider, removeProvider, makeDefault, setDefaultModel } =
    useAiProviders()
  const [addProviderOpen, setAddProviderOpen] = useState(false)
  const [chatGptTarget, setChatGptTarget] = useState<{
    configId: string | null
    forceConsent: boolean
  } | null>(null)
  // The last sign-in target, so the exit animation keeps its content.
  const shownChatGptTarget = useFrozen(chatGptTarget === null, chatGptTarget)
  const [systemPromptOpen, setSystemPromptOpen] = useState(false)
  const [transcriptionPromptOpen, setTranscriptionPromptOpen] = useState(false)
  const [quickNoteParentOpen, setQuickNoteParentOpen] = useState(false)
  const { prompts, addPrompt, updatePrompt, removePrompt } = useAiPrompts()
  const [editingPrompt, setEditingPrompt] = useState<AiPrompt | 'new' | null>(null)
  // The last edited prompt, so the exit animation keeps its content.
  const shownPrompt = useFrozen(editingPrompt === null, editingPrompt)
  const audioMemoDescriptionId = useId()
  const [managedProvider, setManagedProvider] = useState<AiProviderConfig | null>(null)
  // The last managed provider, so the exit animation keeps its content.
  const shownProvider = useFrozen(managedProvider === null, managedProvider)
  const shownIsDefault = useFrozen(
    managedProvider === null,
    managedProvider !== null && managedProvider.id === defaultProvider?.id,
  )

  const { data: notes } = useQuery({
    queryKey: queryKeys.index.mobileNoteCount(graph?.root),
    queryFn: () => noteList.listNotes(),
    enabled: graph !== null,
  })

  const status = getMobileSyncStatus(gitSync, locale)
  // A graph with a remote, connected or waiting for its sign-in.
  const remote =
    gitSync.phase === 'connected' || gitSync.phase === 'needsCredential' ? gitSync : null
  // A host remote that waits for its sign-in can get one here. Plain HTTP
  // cannot: the resolver never sends a sign-in in the clear.
  const canAddSignIn =
    remote?.phase === 'needsCredential' &&
    remote.remote.kind === 'https' &&
    !remote.remote.origin.startsWith('http:')
  // A host remote whose sign-in the host refused gets a new one here.
  const canUpdateSignIn =
    remote?.phase === 'connected' &&
    remote.remote.kind === 'https' &&
    remote.status.state === 'error' &&
    remote.status.errorKind === 'auth'
  // iCloud sync and a Git remote are mutually exclusive per graph. Waiting out
  // the `loading` phase keeps the rows from flashing on a connected graph.
  const canConnect = mobileStorageKind === 'local' && gitSync.phase === 'disconnected'

  // Stop syncing this graph: drop its remote. The local clone and every
  // sign-in stay; the controller restarts into its disconnected state.
  async function disconnect(): Promise<void> {
    await disconnectAction.run(async () => {
      try {
        await disconnectGraph()
      } catch (err) {
        logger.error('stop syncing failed:', errorMessage(err))
      }
    })
  }

  // Forget the GitHub sign-in of this device; every GitHub repository stops
  // syncing until the next sign-in.
  async function signOut(): Promise<void> {
    await signOutAction.run(async () => {
      try {
        await githubAuth.clear()
      } catch (err) {
        logger.error('GitHub sign-out failed:', errorMessage(err))
        // Rethrown so `signOutAction.error` shows it in the Accounts footer.
        throw err
      }
    })
  }

  const storageLabel =
    mobileStorageKind === 'icloud'
      ? t('mobile.settings.storedIcloud')
      : mobileStorageKind === 'local'
        ? t('mobile.settings.storedLocal')
        : undefined

  const themeOptions: readonly SettingsMenuOption<ThemePreference>[] = [
    { value: 'system', label: t('settings.theme.system') },
    { value: 'light', label: t('settings.theme.light') },
    { value: 'dark', label: t('settings.theme.dark') },
  ]
  const languageOptions: readonly SettingsMenuOption<LanguagePreference>[] = [
    { value: 'system', label: t('settings.language.system') },
    { value: 'en', label: t('settings.language.en') },
    { value: 'zh-CN', label: t('settings.language.zhCN') },
  ]
  const textSizeOptions: readonly SettingsMenuOption<EditorTextSize>[] = [
    { value: 'small', label: t('settings.editor.textSize.small') },
    { value: 'medium', label: t('settings.editor.textSize.medium') },
    { value: 'large', label: t('settings.editor.textSize.large') },
  ]
  const weekStartOptions: readonly SettingsMenuOption<WeekStartDay>[] = [
    { value: 'sunday', label: t('settings.dateTime.weekStart.sunday') },
    { value: 'monday', label: t('settings.dateTime.weekStart.monday') },
    { value: 'saturday', label: t('settings.dateTime.weekStart.saturday') },
  ]
  const timeFormatOptions: readonly SettingsMenuOption<TimeFormat>[] = [
    { value: '12h', label: t('settings.dateTime.timeFormat.12h') },
    { value: '24h', label: t('settings.dateTime.timeFormat.24h') },
  ]

  return (
    <div className="flex h-full w-full flex-col pt-safe">
      <ChromeTopBar
        back={() => (canBack ? back() : navigate({ kind: 'today' }))}
        title={t('settings.title')}
        hidesTabBar
      />
      <main className="min-h-0 flex-1 overflow-y-auto bg-surface-app px-safe pb-safe">
        <div className="flex flex-col gap-8 px-4 py-5">
          <SettingsGroup>
            <SettingsHeroRow
              title={graph?.name ?? '—'}
              subtitle={storageLabel}
              media={<img src={appIcon} alt="" className="size-full object-cover" />}
              onPress={() => navigate({ kind: 'settings', page: 'graphs' })}
            />
          </SettingsGroup>

          <KeepDownloadedGroup />

          <SettingsGroup header={t('settings.section.appearance')}>
            <SettingsMenuRow
              label={t('settings.theme.legend')}
              value={theme}
              options={themeOptions}
              onChange={(theme) => settingsService.update({ theme })}
            />
            <SettingsMenuRow
              label={t('settings.language.legend')}
              value={languagePreference}
              options={languageOptions}
              onChange={(language) => settingsService.update({ language })}
            />
            <SettingsMenuRow
              label={t('settings.editor.textSize.legend')}
              value={editorTextSize}
              options={textSizeOptions}
              onChange={(editorTextSize) => settingsService.update({ editorTextSize })}
            />
          </SettingsGroup>

          <SettingsGroup
            header={t('settings.dateTime.dateFormat.legend')}
            footer={t('settings.dateTime.dateFormat.description')}
          >
            {DATE_FORMATS.map((dateFormat) => (
              <SettingsSelectRow
                key={dateFormat}
                label={formatFullDate(today, dateFormat, locale)}
                selected={selectedDateFormat === dateFormat}
                onPress={() => settingsService.update({ dateFormat })}
              />
            ))}
          </SettingsGroup>

          <SettingsGroup header={t('mobile.settings.weekAndTime')}>
            <SettingsMenuRow
              label={t('mobile.settings.weekStart')}
              value={weekStartDay}
              options={weekStartOptions}
              onChange={(weekStartDay) => settingsService.update({ weekStartDay })}
            />
            <SettingsMenuRow
              label={t('settings.dateTime.timeFormat.legend')}
              value={timeFormat}
              options={timeFormatOptions}
              onChange={(timeFormat) => settingsService.update({ timeFormat })}
            />
          </SettingsGroup>

          <SettingsGroup header={t('settings.section.editor')}>
            <SettingsSwitchRow
              label={t('settings.editor.smoothCaret.legend')}
              checked={editorSmoothCaretAnimation}
              onCheckedChange={(editorSmoothCaretAnimation) => {
                settingsService.update({ editorSmoothCaretAnimation })
              }}
            />
            <SettingsSwitchRow
              label={t('settings.editor.defaultBullet.legend')}
              checked={editorDefaultBullet}
              onCheckedChange={(editorDefaultBullet) => {
                return settingsService.update({ editorDefaultBullet })
              }}
            />
            <SettingsSwitchRow
              label={t('settings.editor.bulletAfterHeading.legend')}
              checked={editorBulletAfterHeading}
              onCheckedChange={(editorBulletAfterHeading) => {
                settingsService.update({ editorBulletAfterHeading })
              }}
            />
            <SettingsSwitchRow
              label={t('settings.editor.selectionAiButton.legend')}
              checked={editorSelectionAiButton}
              onCheckedChange={(editorSelectionAiButton) => {
                settingsService.update({ editorSelectionAiButton })
              }}
            />
          </SettingsGroup>

          <SemanticSearchGroup />

          {isIos ? (
            <SettingsGroup
              header={t('mobile.settings.quickNotesHeader')}
              footer={t('mobile.settings.quickNotesFooter')}
            >
              <SettingsNavRow
                label={t('mobile.settings.addUnder')}
                value={quickNoteParent === '' ? t('mobile.settings.endOfNote') : quickNoteParent}
                onPress={() => setQuickNoteParentOpen(true)}
              />
            </SettingsGroup>
          ) : null}

          <SettingsGroup
            header={t('mobile.settings.aiHeader')}
            footer={t('mobile.settings.aiFooter')}
          >
            {providers.map((provider) => (
              <SettingsNavRow
                key={provider.id}
                label={localizedAiProviderLabel(aiProvider(provider.provider), locale)}
                value={aiProviderValue(provider, defaultProvider?.id ?? null, t)}
                onPress={() => setManagedProvider(provider)}
              />
            ))}
            {isIos && !providers.some((provider) => provider.provider === 'chatgpt') ? (
              <SettingsActionRow
                label={t('settings.ai.chatgpt.title')}
                onPress={() => setChatGptTarget({ configId: null, forceConsent: false })}
              />
            ) : null}
            <SettingsActionRow
              label={t('settings.ai.addDialogTitle')}
              onPress={() => setAddProviderOpen(true)}
            />
            <SettingsNavRow
              label={t('settings.chat.systemPrompt.legend')}
              value={
                normalizeChatSystemPrompt(chatSystemPrompt) === ''
                  ? t('common.default')
                  : t('mobile.settings.custom')
              }
              onPress={() => setSystemPromptOpen(true)}
            />
          </SettingsGroup>

          <SettingsGroup
            header={t('settings.section.aiPrompts')}
            footer={t('mobile.settings.promptsFooter')}
          >
            {prompts.map((prompt) => (
              <SettingsNavRow
                key={prompt.id}
                label={prompt.label}
                onPress={() => setEditingPrompt(prompt)}
              />
            ))}
            <SettingsActionRow
              label={t('settings.prompts.add')}
              onPress={() => setEditingPrompt('new')}
            />
          </SettingsGroup>

          <SettingsGroup
            header={t('settings.section.audioMemos')}
            footer={t('mobile.settings.audioFooter')}
            footerId={audioMemoDescriptionId}
          >
            <SettingsSwitchRow
              label={t('settings.audio.format.legend')}
              checked={transcriptionFormat}
              descriptionId={audioMemoDescriptionId}
              onCheckedChange={(transcriptionFormat) => {
                return settingsService.update({ transcriptionFormat })
              }}
            />
            <SettingsNavRow
              label={t('mobile.settings.helperText')}
              value={
                normalizeTranscriptionPrompt(transcriptionPrompt) === ''
                  ? t('common.none')
                  : t('mobile.settings.custom')
              }
              onPress={() => setTranscriptionPromptOpen(true)}
            />
          </SettingsGroup>

          <FailedTranscriptionsGroup />

          {remote !== null || canConnect ? (
            <SettingsGroup
              header={t('mobile.settings.gitHeader')}
              footer={
                canConnect ? (
                  t('mobile.settings.gitDisconnectedFooter')
                ) : status === null || status.detail === null ? null : (
                  <SyncDetail detail={status.detail} />
                )
              }
            >
              {remote !== null ? (
                <SettingsValueRow
                  label={t('mobile.settings.remote')}
                  value={remoteLabel(remote.remote, remote.remoteUrl, locale)}
                />
              ) : null}
              {status !== null ? (
                <SettingsValueRow label={t('mobile.settings.status')} value={status.label} />
              ) : null}
              {canAddSignIn ? (
                <SettingsActionRow
                  label={t('mobile.settings.addSignIn')}
                  onPress={() => setSheet({ kind: 'host', remoteUrl: remote.remoteUrl })}
                />
              ) : null}
              {canUpdateSignIn ? (
                <SettingsActionRow
                  label={t('mobile.settings.updateSignIn')}
                  onPress={() => setSheet({ kind: 'host', remoteUrl: remote.remoteUrl })}
                />
              ) : null}
              {canConnect ? (
                <SettingsActionRow
                  label={t('mobile.settings.connectRepo')}
                  onPress={() => setSheet({ kind: 'choose' })}
                />
              ) : null}
              {remote !== null ? (
                <SettingsActionRow
                  label={t('settings.sync.git.stopSyncing')}
                  tone="destructive"
                  pending={disconnectAction.pending}
                  onPress={() => void disconnect()}
                />
              ) : null}
            </SettingsGroup>
          ) : null}

          <SettingsGroup
            header={t('settings.section.accounts')}
            footer={signOutAction.error ?? t('mobile.settings.accountsFooter')}
          >
            {githubConnected ? (
              <SettingsActionRow
                label={t('mobile.settings.signOutGithub')}
                tone="destructive"
                pending={signOutAction.pending}
                onPress={() => void signOut()}
              />
            ) : (
              <SettingsActionRow
                label={t('mobile.settings.signInGithub')}
                onPress={() => setSignInOpen(true)}
              />
            )}
          </SettingsGroup>

          {isIos ? (
            <SettingsGroup
              header={t('mobile.settings.subscription')}
              footer={subscriptionControls.message}
            >
              <SettingsValueRow
                label={t('mobile.settings.plan')}
                value={subscriptionControls.planLabel}
              />
              {subscriptionControls.canSubscribe ? (
                <SettingsActionRow
                  label={t('mobile.settings.subscribe')}
                  onPress={subscriptionControls.subscribe}
                />
              ) : subscriptionControls.canManage ? (
                <SettingsActionRow
                  label={t('mobile.settings.manageSubscription')}
                  onPress={subscriptionControls.manage}
                />
              ) : null}
              {subscriptionControls.classicAccount !== null ? (
                <>
                  <SettingsValueRow
                    label={t('mobile.settings.verifiedAccount')}
                    value={subscriptionControls.classicAccount}
                  />
                  <SettingsActionRow
                    label={t('mobile.settings.removeClassicVerification')}
                    tone="destructive"
                    pending={subscriptionControls.removeClassicVerificationPending}
                    onPress={subscriptionControls.removeClassicVerification}
                  />
                </>
              ) : null}
              <SettingsActionRow
                label={t('mobile.settings.redeemCode')}
                pending={subscriptionControls.redeemPending}
                onPress={subscriptionControls.redeem}
              />
              <SettingsActionRow
                label={t('mobile.settings.restorePurchases')}
                pending={subscriptionControls.restorePending}
                onPress={subscriptionControls.restore}
              />
              <SettingsActionRow
                label={t('mobile.settings.termsOfUse')}
                onPress={subscriptionControls.openTerms}
              />
            </SettingsGroup>
          ) : null}

          <SettingsGroup header={t('mobile.settings.feedback')} footer={shareLogsAction.error}>
            {isIos ? (
              <SettingsActionRow
                label={t('mobile.settings.rateReflect')}
                onPress={review.writeReview}
              />
            ) : null}
            <SettingsActionRow
              label={t('mobile.settings.joinDiscord')}
              onPress={() => review.sendFeedback('discord')}
            />
            <SettingsActionRow
              label={t('mobile.settings.reportBug')}
              onPress={() => review.sendFeedback('github')}
            />
            <SettingsActionRow
              label={t('mobile.settings.emailSupport')}
              onPress={() => review.sendFeedback('email')}
            />
            {isIos ? (
              <SettingsActionRow
                label={t('mobile.settings.shareLogs')}
                pending={shareLogsAction.pending}
                onPress={() => void shareLogsAction.run(() => diagnostics.shareLogs())}
              />
            ) : null}
          </SettingsGroup>

          <SettingsGroup header={t('settings.section.about')}>
            <SettingsValueRow
              label={t('mobile.settings.version')}
              value={versionLabel}
              onPress={versionTap}
            />
            <SettingsValueRow
              label={t('mobile.settings.notesCount')}
              value={notes === undefined ? '…' : String(notes.length)}
            />
            <SettingsNavRow
              label={t('settings.about.licenses')}
              onPress={() => navigate({ kind: 'settings', page: 'licenses' })}
            />
            <SettingsActionRow
              label={t('mobile.settings.privacyPolicy')}
              onPress={() => {
                opener.openUrlSync(PRIVACY_POLICY_URL)
              }}
            />
          </SettingsGroup>

          {debugUnlocked ? (
            <SettingsGroup header={t('settings.about.debug')}>
              {isIos ? (
                <SettingsValueRow
                  label={t('mobile.settings.environment')}
                  value={
                    environment.value ??
                    (environment.isError
                      ? t('mobile.settings.unknown')
                      : t('mobile.settings.loading'))
                  }
                />
              ) : null}
              {isIos && (environment.value === 'Sandbox' || environment.value === 'Xcode') ? (
                <PaywallPhaseRow />
              ) : null}
              <WhatsNewRow />
              <ReviewRow />
              {isIos ? null : <MobileLayoutRow />}
              <SettingsSwitchRow
                label={t('settings.about.perfHud')}
                checked={perfHudEnabled}
                onCheckedChange={setPerfHudEnabled}
              />
              <SettingsActionRow
                label={t('settings.about.triggerError')}
                tone="destructive"
                onPress={crashTest}
              />
            </SettingsGroup>
          ) : null}
        </div>
      </main>
      <ConnectRepositoryDrawer
        open={sheet?.kind === 'choose'}
        onOpenChange={(open) => {
          if (!open) {
            setSheet(null)
          }
        }}
        onChoose={(host) => setSheet(host === 'github' ? { kind: 'github' } : { kind: 'host' })}
      />
      <ConnectGithubDrawer
        open={sheet?.kind === 'github'}
        onOpenChange={(open) => {
          if (!open) {
            setSheet(null)
          }
        }}
      />
      <ConnectGitHostDrawer
        open={sheet?.kind === 'host'}
        onOpenChange={(open) => {
          if (!open) {
            setSheet(null)
          }
        }}
        remoteUrl={hostRemoteUrl}
      />
      <GithubSignInDrawer open={signInOpen} onOpenChange={setSignInOpen} />
      <AddAiProviderDrawer
        open={addProviderOpen}
        onOpenChange={setAddProviderOpen}
        onAdd={addProvider}
      />
      <AiProviderActionsDrawer
        provider={shownProvider}
        isDefault={shownIsDefault}
        open={managedProvider !== null}
        onOpenChange={(open) => {
          if (!open) {
            setManagedProvider(null)
          }
        }}
        onMakeDefault={makeDefault}
        onSetDefaultModel={setDefaultModel}
        onRemove={removeProvider}
        onReconnect={(configId, forceConsent) => {
          setManagedProvider(null)
          setChatGptTarget({ configId, forceConsent })
        }}
      />
      <ConnectChatGptDrawer
        configId={shownChatGptTarget?.configId ?? null}
        forceConsent={shownChatGptTarget?.forceConsent ?? false}
        open={chatGptTarget !== null}
        onOpenChange={(open) => {
          if (!open) {
            setChatGptTarget(null)
          }
        }}
      />
      <TextSettingDrawer
        title={t('settings.chat.systemPrompt.legend')}
        description={t('settings.chat.systemPrompt.description')}
        ariaLabel={t('settings.chat.systemPrompt.legend')}
        placeholder={t('settings.chat.systemPrompt.placeholder')}
        maxLength={CHAT_SYSTEM_PROMPT_MAX_LENGTH}
        rows={8}
        normalize={normalizeChatSystemPrompt}
        value={chatSystemPrompt}
        open={systemPromptOpen}
        onOpenChange={setSystemPromptOpen}
        onSave={(chatSystemPrompt) => settingsService.update({ chatSystemPrompt })}
      />
      <TextSettingDrawer
        title={t('settings.audio.prompt.legend')}
        description={t('settings.audio.prompt.description')}
        ariaLabel={t('settings.audio.prompt.legend')}
        placeholder={t('settings.audio.prompt.placeholder')}
        maxLength={TRANSCRIPTION_PROMPT_MAX_LENGTH}
        rows={3}
        normalize={normalizeTranscriptionPrompt}
        value={transcriptionPrompt}
        open={transcriptionPromptOpen}
        onOpenChange={setTranscriptionPromptOpen}
        onSave={(transcriptionPrompt) => settingsService.update({ transcriptionPrompt })}
      />
      <TextSettingDrawer
        title={t('mobile.settings.quickNotesTitle')}
        description={t('mobile.settings.quickNotesDesc')}
        ariaLabel={t('mobile.settings.quickNotesAria')}
        placeholder={t('mobile.settings.quickNotesPlaceholder')}
        maxLength={TEXT_CAPTURE_PARENT_MAX_LENGTH}
        rows={1}
        normalize={normalizeQuickNoteParent}
        value={quickNoteParent}
        open={quickNoteParentOpen}
        onOpenChange={setQuickNoteParentOpen}
        onSave={(quickNoteParent) => settingsService.update({ quickNoteParent })}
      />
      <AiPromptDrawer
        prompt={shownPrompt}
        open={editingPrompt !== null}
        onOpenChange={(open) => {
          if (!open) {
            setEditingPrompt(null)
          }
        }}
        onSave={(draft) => {
          if (editingPrompt === 'new') {
            addPrompt(draft)
          } else if (editingPrompt !== null) {
            updatePrompt(editingPrompt.id, draft)
          }
        }}
        onRemove={removePrompt}
      />
    </div>
  )
}
