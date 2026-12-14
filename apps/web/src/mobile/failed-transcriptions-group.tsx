import type { ReactElement } from 'react'
import { useFailedAudioMemos } from '@/hooks/use-failed-audio-memos.ts'
import { useT } from '@/providers/language-provider.tsx'
import { SettingsButtonRow, SettingsGroup } from './settings-list.tsx'

/**
 * The audio memos that failed to transcribe, each with a retry. Hidden when there are none.
 */
export function FailedTranscriptionsGroup(): ReactElement | null {
  const t = useT()
  const { memos, retryingMemo, retry } = useFailedAudioMemos()

  if (memos.length === 0) {
    return null
  }

  return (
    <SettingsGroup
      header={t('settings.audio.failed.legend')}
      footer={t('settings.audio.failed.description')}
    >
      {memos.map((memo) => (
        <SettingsButtonRow
          key={memo.base}
          label={memo.title}
          description={memo.message ?? t('settings.audio.failed.autoRetry')}
          buttonLabel={t('common.retry')}
          pending={retryingMemo?.base === memo.base}
          disabled={retryingMemo !== null}
          onPress={() => retry(memo)}
        />
      ))}
    </SettingsGroup>
  )
}
