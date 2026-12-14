import { useState, type ReactElement } from 'react'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select.tsx'
import {
  dateFormatSchema,
  timeFormatSchema,
  weekStartDaySchema,
  type TimeFormat,
  type WeekStartDay,
  DATE_FORMATS,
  formatFullDate,
} from '@reflect/core'
import { useLocale, useT } from '@/providers/language-provider.tsx'
import {
  useDateFormat,
  useSettingsService,
  useTimeFormat,
  useWeekStartDay,
} from '@/providers/settings-provider.tsx'
import { SettingsField } from './field.tsx'
import { SettingsSection } from './section.tsx'

interface TimeFormatOption {
  value: TimeFormat
  label: string
}

interface WeekStartOption {
  value: WeekStartDay
  label: string
}

// The options demonstrate themselves: each shows today's date in its format,
// so the day/month order is visible rather than described.
/**
 * Date & time display preferences. Both formats feed every date and time the
 * app renders (via `formatDayLabel`/`formatTimeOfDay`/`formatRecencyLabel` in
 * `@reflect/core`), display-only, so switching them never touches stored
 * timestamps or daily-note keys.
 */
export function DateTimeSection(): ReactElement {
  const t = useT()
  const locale = useLocale()
  const dateFormat = useDateFormat()
  const weekStartDay = useWeekStartDay()
  const timeFormat = useTimeFormat()
  const settingsService = useSettingsService()
  const [today] = useState(() => new Date())

  const timeFormatOptions: TimeFormatOption[] = [
    { value: '12h', label: t('settings.dateTime.timeFormat.12h') },
    { value: '24h', label: t('settings.dateTime.timeFormat.24h') },
  ]

  const weekStartOptions: WeekStartOption[] = [
    { value: 'sunday', label: t('settings.dateTime.weekStart.sunday') },
    { value: 'monday', label: t('settings.dateTime.weekStart.monday') },
    { value: 'saturday', label: t('settings.dateTime.weekStart.saturday') },
  ]

  return (
    <SettingsSection id="date-time">
      <SettingsField
        legend={t('settings.dateTime.dateFormat.legend')}
        description={t('settings.dateTime.dateFormat.description')}
      >
        <div className="mt-3">
          <Select
            value={dateFormat}
            items={DATE_FORMATS.map((value) => ({
              value,
              label: formatFullDate(today, value, locale),
            }))}
            onValueChange={(value) => {
              return settingsService.update({ dateFormat: dateFormatSchema.parse(value) })
            }}
          >
            <SelectTrigger aria-label={t('settings.dateTime.dateFormat.legend')} className="w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {DATE_FORMATS.map((value) => (
                  <SelectItem key={value} value={value}>
                    {formatFullDate(today, value, locale)}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </SettingsField>
      <SettingsField
        legend={t('settings.dateTime.weekStart.legend')}
        description={t('settings.dateTime.weekStart.description')}
      >
        <div className="mt-3">
          <Select
            value={weekStartDay}
            items={weekStartOptions}
            onValueChange={(value) => {
              settingsService.update({ weekStartDay: weekStartDaySchema.parse(value) })
            }}
          >
            <SelectTrigger aria-label={t('settings.dateTime.weekStart.legend')} className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {weekStartOptions.map(({ value, label }) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </SettingsField>
      <SettingsField
        legend={t('settings.dateTime.timeFormat.legend')}
        description={t('settings.dateTime.timeFormat.description')}
      >
        <div className="mt-3">
          <Select
            value={timeFormat}
            items={timeFormatOptions}
            onValueChange={(value) => {
              return settingsService.update({ timeFormat: timeFormatSchema.parse(value) })
            }}
          >
            <SelectTrigger aria-label={t('settings.dateTime.timeFormat.legend')} className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {timeFormatOptions.map(({ value, label }) => (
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
