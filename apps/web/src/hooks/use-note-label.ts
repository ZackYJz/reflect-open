import { useLocale } from '@/providers/language-provider.tsx'
import { useDateFormat } from '@/providers/settings-provider.tsx'
import { formatNoteLabel, type LabeledNote } from '@/lib/note-label.ts'

/**
 * {@link formatNoteLabel} bound to the user's date-format and language settings.
 */
export function useNoteLabel(): (note: LabeledNote) => string {
  const dateFormat = useDateFormat()
  const locale = useLocale()
  return (note) => formatNoteLabel(note, dateFormat, locale)
}
