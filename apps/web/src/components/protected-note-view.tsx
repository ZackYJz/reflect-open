import type { ReactElement } from 'react'
import { InlineAlert } from '@/components/inline-alert.tsx'
import { useT } from '@/providers/language-provider.tsx'

interface ProtectedNoteViewProps {
  /**
   * The full file content (frontmatter included, honest display).
   */
  content: string
}

/**
 * The read-only fallback for a note the editor can't faithfully round-trip
 * (a converter gap, e.g. task lists): the file is shown verbatim and never
 * auto-rewritten, so no content can be silently lost.
 */
export function ProtectedNoteView({ content }: ProtectedNoteViewProps): ReactElement {
  const t = useT()
  return (
    <div>
      <InlineAlert className="mb-4">{t('note.protectedBanner')}</InlineAlert>
      <pre className="reflect-protected-note whitespace-pre-wrap text-sm leading-relaxed">
        {content}
      </pre>
    </div>
  )
}
