import type { ReactElement } from 'react'
import { cn } from '@/lib/utils.ts'
import { useT } from '@/providers/language-provider.tsx'

interface NoteOpenErrorProps {
  path: string
  message: string | null
  className?: string
}

export function NoteOpenError({ path, message, className }: NoteOpenErrorProps): ReactElement {
  const t = useT()
  return (
    <div role="alert" className={cn('px-1 py-2 text-sm text-red-500', className)}>
      {t('note.openError', { path, message: message ?? '' })}
    </div>
  )
}
