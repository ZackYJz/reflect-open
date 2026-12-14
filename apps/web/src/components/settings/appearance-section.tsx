import type { ReactElement } from 'react'
import {
  languagePreferenceSchema,
  type LanguagePreference,
  type ThemePreference,
} from '@reflect/core'
import { Monitor, Moon, Sun, type LucideIcon } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select.tsx'
import { cn } from '@/lib/utils.ts'
import { useT } from '@/providers/language-provider.tsx'
import { useLanguagePreference, useThemeSetting } from '@/providers/settings-provider.tsx'
import { useAppServices } from '@/services/services-provider.tsx'
import { SettingsField } from './field.tsx'
import { SettingsOptionCard } from './option-card.tsx'
import { SettingsSection } from './section.tsx'

interface ThemeOption {
  value: ThemePreference
  label: string
  icon: LucideIcon
}

interface LanguageOption {
  value: LanguagePreference
  label: string
}

export function AppearanceSection(): ReactElement {
  const t = useT()
  const theme = useThemeSetting()
  const languagePreference = useLanguagePreference()
  const { theme: themeService, language: languageService } = useAppServices()

  const themeOptions: ThemeOption[] = [
    { value: 'system', label: t('settings.theme.system'), icon: Monitor },
    { value: 'light', label: t('settings.theme.light'), icon: Sun },
    { value: 'dark', label: t('settings.theme.dark'), icon: Moon },
  ]

  const languageOptions: LanguageOption[] = [
    { value: 'system', label: t('settings.language.system') },
    { value: 'en', label: t('settings.language.en') },
    { value: 'zh-CN', label: t('settings.language.zhCN') },
  ]

  return (
    <SettingsSection id="appearance">
      <SettingsField
        legend={t('settings.theme.legend')}
        description={t('settings.theme.description')}
      >
        <div className="mt-3 grid grid-cols-3 gap-2">
          {themeOptions.map(({ value, label, icon: Icon }) => {
            const selected = theme === value
            return (
              <SettingsOptionCard
                key={value}
                selected={selected}
                className={cn(
                  'flex-col items-center gap-1.5 px-3 py-3',
                  selected ? 'text-accent-soft-text' : 'text-text-secondary',
                )}
              >
                <input
                  type="radio"
                  name="theme"
                  value={value}
                  checked={selected}
                  onChange={() => themeService.setPreference(value)}
                  className="sr-only"
                />
                <Icon aria-hidden strokeWidth={1.75} className="size-4" />
                <span className="text-xs font-medium">{label}</span>
              </SettingsOptionCard>
            )
          })}
        </div>
      </SettingsField>
      <SettingsField
        legend={t('settings.language.legend')}
        description={t('settings.language.description')}
      >
        <div className="mt-3">
          <Select
            value={languagePreference}
            items={languageOptions}
            onValueChange={(value) => {
              languageService.setPreference(languagePreferenceSchema.parse(value))
            }}
          >
            <SelectTrigger aria-label={t('settings.language.legend')} className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {languageOptions.map(({ value, label }) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </SettingsField>
    </SettingsSection>
  )
}
