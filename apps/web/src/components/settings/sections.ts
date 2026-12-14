import type { WebMessageKey, WebTranslator } from '@/i18n/messages.ts'

/**
 * The canonical, ordered registry of settings page sections. The section
 * cards and the sticky navigator both render from this list, so the
 * navigator's labels and jump targets can never drift from the page itself.
 */
export const SETTINGS_SECTIONS = [
  { id: 'appearance', title: 'Appearance', titleKey: 'settings.section.appearance' },
  { id: 'editor', title: 'Editor', titleKey: 'settings.section.editor' },
  { id: 'date-time', title: 'Date & time', titleKey: 'settings.section.dateTime' },
  { id: 'templates', title: 'Note templates', titleKey: 'settings.section.templates' },
  { id: 'all-notes', title: 'All notes', titleKey: 'settings.section.allNotes' },
  { id: 'search', title: 'Search', titleKey: 'settings.section.search' },
  { id: 'ai-providers', title: 'AI providers', titleKey: 'settings.section.aiProviders' },
  { id: 'audio-memos', title: 'Audio memos', titleKey: 'settings.section.audioMemos' },
  { id: 'ai-chat', title: 'AI chat', titleKey: 'settings.section.aiChat' },
  { id: 'ai-prompts', title: 'AI prompts', titleKey: 'settings.section.aiPrompts' },
  // macOS only, installs files under ~/.agents for terminal coding agents.
  { id: 'agents', title: 'Agents', titleKey: 'settings.section.agents' },
  // Only shown where the OS frameworks exist, see use-visible-settings-sections.
  { id: 'integrations', title: 'Integrations', titleKey: 'settings.section.integrations' },
  { id: 'sync', title: 'Sync', titleKey: 'settings.section.sync' },
  { id: 'accounts', title: 'Accounts', titleKey: 'settings.section.accounts' },
  { id: 'import', title: 'Import', titleKey: 'settings.section.import' },
  { id: 'about', title: 'About', titleKey: 'settings.section.about' },
  { id: 'destructive', title: 'Danger zone', titleKey: 'settings.section.destructive' },
] as const satisfies ReadonlyArray<{ id: string; title: string; titleKey: WebMessageKey }>

/**
 * Identifier of one {@link SETTINGS_SECTIONS} entry.
 */
export type SettingsSectionId = (typeof SETTINGS_SECTIONS)[number]['id']

/**
 * The heading a section renders, shared by its card and the navigator.
 */
export function settingsSectionTitle(id: SettingsSectionId, t?: WebTranslator): string {
  const section = SETTINGS_SECTIONS.find((candidate) => candidate.id === id)
  if (!section) {
    return id
  }
  return t ? t(section.titleKey) : section.title
}

/**
 * The DOM id a section card carries (prefixed to keep document ids unique).
 */
export function settingsSectionDomId(id: SettingsSectionId): string {
  return `settings-${id}`
}
