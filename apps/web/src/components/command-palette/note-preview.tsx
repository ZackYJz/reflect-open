import type { ReactElement } from 'react'
import { useQuery } from '@tanstack/react-query'
import { MarkdownPreview } from '@/editor/markdown-preview.tsx'
import { useNoteAttachments } from '@/editor/use-note-attachments.ts'
import { splitFrontmatter, formatDayLabel } from '@reflect/core'
import type { NoteEntry } from '@reflect/app'
import { queryKeys } from '@/lib/query-client.ts'
import { useGraphInfo } from '@/providers/graph-provider.tsx'
import { useLocale, useT } from '@/providers/language-provider.tsx'
import { useDateFormat } from '@/providers/settings-provider.tsx'
import { useCoreServices } from '@/services/services-provider.tsx'

/**
 * The palette's live preview pane: the highlighted result's markdown, read
 * straight from disk and rendered read-only. Keyed under the index scope so an
 * edit that re-indexes while the palette is open refreshes the preview too.
 *
 * A missing file is not an error: daily suggestions are valid jump targets
 * before their file exists (the lazy contract), so it previews as Empty.
 */

interface NotePreviewProps {
  entry: NoteEntry
}

export function NotePreview({ entry }: NotePreviewProps): ReactElement {
  const locale = useLocale()
  const t = useT()
  const graph = useGraphInfo()
  const dateFormat = useDateFormat()
  const { noteDocuments } = useCoreServices()
  const { resolveImageUrl, resolveWikiEmbed } = useNoteAttachments(entry.path)
  const { data, isError } = useQuery({
    queryKey: queryKeys.index.notePreview(graph?.root, entry.path),
    queryFn: () => noteDocuments.readSource(entry.path),
    enabled: graph !== null,
  })

  const body = data === null || data === undefined ? null : splitFrontmatter(data).body

  let content: ReactElement | null
  if (isError) {
    content = <p className="text-sm text-text-muted">{t('palette.previewError')}</p>
  } else if (data === undefined) {
    content = null // blank beats a flash of the wrong state while loading
  } else if (body === null || body.trim() === '') {
    content = <p className="text-sm text-text-muted italic">{t('palette.previewEmpty')}</p>
  } else {
    content = (
      <MarkdownPreview
        content={body}
        // Note links stay inert, like the preview's wiki link chips.
        sourcePath={null}
        resolveImageUrl={resolveImageUrl}
        resolveWikiEmbed={resolveWikiEmbed}
      />
    )
  }

  return (
    <div data-testid="palette-preview" className="h-full px-5 py-4">
      {entry.date !== null ? (
        <h2 className="mb-3 text-lg font-semibold">
          {formatDayLabel(entry.date, dateFormat, locale)}
        </h2>
      ) : null}
      {content}
    </div>
  )
}
