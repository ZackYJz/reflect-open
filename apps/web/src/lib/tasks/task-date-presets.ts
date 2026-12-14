import { addDaysToIsoDate } from '@reflect/utils'
import { defaultEnTranslator, type WebTranslator } from '@/i18n/messages.ts'

export interface TaskDatePreset {
  title: string
  date: string
}

export function getTaskDatePresets(
  today: string,
  t: WebTranslator = defaultEnTranslator,
): TaskDatePreset[] {
  return [
    { title: t('tasks.menu.today'), date: today },
    { title: t('tasks.menu.tomorrow'), date: addDaysToIsoDate(today, 1) },
    { title: t('tasks.menu.nextWeek'), date: addDaysToIsoDate(today, 7) },
  ]
}
