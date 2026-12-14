import type { AppLocale, GitRemote, GitSyncState } from '@reflect/core'

/**
 * The plain-language sync status mobile shows (Plan 19, step 10). It never
 * speaks git: no commits, branches, or merges.
 */
export interface MobileSyncStatus {
  label: string
  /**
   * The indicator color: calm, working, or wants a look. On `ok` the floating
   * pill hides, and the settings sheet still shows the label.
   */
  tone: 'ok' | 'active' | 'attention'
  /**
   * More detail, if any: a plain-language line (offline and error states), or
   * the time the next sync is due (waiting state), which the surface counts
   * down itself.
   */
  detail: MobileSyncDetail | null
}

export type MobileSyncDetail =
  | { kind: 'message'; text: string }
  | { kind: 'countdown'; until: number }

/**
 * Map the engine's product state to the mobile wording. `null` when no sync
 * lifecycle is mounted (dev harness, tests) or the graph has no remote
 * configured: there is no status to speak of. A remote that waits for its
 * sign-in wants a look.
 *
 * Precedence: an in-flight cycle shows as `Syncing`; errors and offline last.
 */
export function getMobileSyncStatus(
  state: GitSyncState | null,
  locale: AppLocale = 'en',
): MobileSyncStatus | null {
  const zh = locale === 'zh-CN'
  if (state === null) {
    return null
  }
  if (state.phase === 'needsCredential') {
    return {
      label: zh ? '需要登录' : 'Sign-in needed',
      tone: 'attention',
      detail: { kind: 'message', text: signInNeededText(state.remote, locale) },
    }
  }
  if (state.phase !== 'connected') {
    return null
  }
  const status = state.status
  if (status.state === 'syncing') {
    return { label: zh ? '正在同步' : 'Syncing', tone: 'active', detail: null }
  }
  if (status.state === 'error') {
    return {
      label: zh ? '需要注意' : 'Needs attention',
      tone: 'attention',
      detail: { kind: 'message', text: status.message },
    }
  }
  if (status.state === 'offline') {
    return {
      label: zh ? '离线' : 'Offline',
      tone: 'attention',
      detail: { kind: 'message', text: status.message },
    }
  }
  if (status.state === 'waiting') {
    return {
      label: zh ? '已是最新' : 'Up to date',
      tone: 'ok',
      detail: { kind: 'countdown', until: status.until },
    }
  }
  return { label: zh ? '已是最新' : 'Up to date', tone: 'ok', detail: null }
}

/**
 * Why the remote waits, and what resumes it. A host sign-in is added in
 * Settings; the GitHub account lives under Accounts; plain http never gets
 * a sign-in, so the fix is the https address.
 */
export function signInNeededText(remote: GitRemote, locale: AppLocale = 'en'): string {
  const zh = locale === 'zh-CN'
  if (remote.kind === 'github') {
    return zh
      ? '已退出 GitHub 登录。请在“账号”中重新登录以恢复同步。'
      : 'Signed out of GitHub. Sign in under Accounts to resume.'
  }
  if (remote.kind === 'https' && remote.origin.startsWith('http:')) {
    return zh
      ? 'Reflect 不会通过明文 HTTP 发送登录凭据，请改用该仓库的 HTTPS 地址。'
      : 'Reflect does not send sign-ins over plain http. Use the https address of this repository.'
  }
  const host = remote.kind === 'https' ? new URL(remote.origin).host : zh ? '此主机' : 'This host'
  return zh
    ? `${host} 需要用户名以及访问令牌或密码。`
    : `${host} needs a username and an access token or password.`
}
