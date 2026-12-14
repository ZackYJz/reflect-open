import type { ReactElement } from 'react'
import { Button } from '@/components/ui/button.tsx'
import { useFailedAudioMemos } from '@/hooks/use-failed-audio-memos.ts'
import { useT } from '@/providers/language-provider.tsx'
import { SettingsField } from './field.tsx'

/**
 * The audio memos that failed to transcribe, each with a retry. Renders nothing
 * when there are none.
 */
export function FailedTranscriptionsField(): ReactElement | null {
  const t = useT()
  const { memos, retryingMemo, retry } = useFailedAudioMemos()

  if (memos.length === 0) {
    return null
  }

  return (
    <SettingsField
      legend={t('settings.audio.failed.legend')}
      description={t('settings.audio.failed.description')}
    >
      <ul className="mt-3 flex flex-col gap-2">
        {memos.map((memo) => (
          <li key={memo.base} className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm text-text">{memo.title}</div>
              <p
                className="mt-0.5 truncate text-xs text-text-muted"
                title={memo.message ?? undefined}
              >
                {memo.message ?? t('settings.audio.failed.autoRetry')}
              </p>
            </div>
            <Button
              size="xs"
              variant="secondary"
              aria-label={t('settings.audio.failed.retryAria', { title: memo.title })}
              disabled={retryingMemo !== null}
              onClick={() => retry(memo)}
            >
              {retryingMemo?.base === memo.base ? t('common.retrying') : t('common.retry')}
            </Button>
          </li>
        ))}
      </ul>
    </SettingsField>
  )
}
