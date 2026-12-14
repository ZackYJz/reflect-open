import type { ReactElement } from 'react'
import type { ConfirmOptions } from '@reflect/app'
import { Square, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button.tsx'
import { Drawer, DrawerContent, DrawerTitle } from '@/mobile/scroll-drawer.tsx'
import { formatElapsed } from '@reflect/utils'
import { useFrozen } from '@/lib/use-frozen.ts'
import { useStore } from '@/lib/use-store.ts'
import {
  useMobileAudioMemo,
  useMobileAudioMemoCanRetry,
  useMobileAudioMemoDrawerOpen,
  useMobileAudioMemoError,
  useMobileAudioMemoHasTranscriptionConfig,
  useMobileAudioMemoPhase,
} from '@/mobile/audio-memo-provider.tsx'
import { RecordingLevelWaveform } from '@/mobile/recording-level-waveform.tsx'
import { useT } from '@/providers/language-provider.tsx'
import { useRouterActions } from '@/routing/router.tsx'
import { useAppServices } from '@/services/services-provider.tsx'

/**
 * The recording sheet (Reflect Classic's recording modal as a bottom drawer):
 * waveform and elapsed time with a stop control while recording, and the
 * capture-failure state with Retry/Discard. Dragging the sheet down
 * mid-recording stops and saves, so a dismissal never drops audio; discarding
 * is explicit and asks in an alert first. The provider owns the open state and
 * the stop/discard semantics behind `onDrawerOpenChange`.
 *
 * Without an OpenAI/Gemini model the sheet shows key-setup guidance instead of
 * recording controls: the mic action stays discoverable, but recording starts
 * only once transcription has a key to run on.
 */
export function RecordingDrawer(): ReactElement {
  const t = useT()
  const memo = useMobileAudioMemo()
  const drawerOpen = useMobileAudioMemoDrawerOpen()
  const error = useMobileAudioMemoError()
  const canRetry = useMobileAudioMemoCanRetry()
  const hasTranscriptionConfig = useMobileAudioMemoHasTranscriptionConfig()

  return (
    <Drawer open={drawerOpen} onOpenChange={memo.onDrawerOpenChange}>
      <DrawerContent aria-label={t('mobile.recording.title')}>
        <DrawerTitle className="sr-only">{t('mobile.recording.title')}</DrawerTitle>
        {error !== null ? (
          <div className="flex flex-col gap-3 px-2 pb-2">
            <p className="text-sm text-destructive">{error}</p>
            <div className="flex gap-2">
              {canRetry ? (
                <Button variant="secondary" onClick={() => memo.retry()}>
                  {t('common.retry')}
                </Button>
              ) : null}
              <Button variant="ghost" onClick={() => memo.discard()}>
                {t('mobile.recording.discard')}
              </Button>
            </div>
          </div>
        ) : !hasTranscriptionConfig ? (
          <KeySetupControls memo={memo} />
        ) : (
          <LiveRecordingControls memo={memo} open={drawerOpen} />
        )}
      </DrawerContent>
    </Drawer>
  )
}

type MobileAudioMemo = ReturnType<typeof useMobileAudioMemo>

interface KeySetupControlsProps {
  memo: MobileAudioMemo
}

interface LiveRecordingControlsProps {
  memo: MobileAudioMemo
  open: boolean
}

function KeySetupControls({ memo }: KeySetupControlsProps): ReactElement {
  const t = useT()
  const { navigate } = useRouterActions()

  return (
    <div className="flex flex-col items-center gap-4 px-4 pb-2 text-center">
      <p className="text-sm text-text-muted">{t('mobile.recording.keySetupDesc')}</p>
      <Button
        onClick={() => {
          memo.onDrawerOpenChange(false)
          navigate({ kind: 'settings', page: 'main' })
        }}
      >
        {t('mobile.recording.openSettings')}
      </Button>
    </div>
  )
}

function LiveRecordingControls({ memo, open }: LiveRecordingControlsProps): ReactElement {
  const t = useT()
  const livePhase = useMobileAudioMemoPhase()
  // The last open phase, so the exit animation after a stop keeps the waveform.
  const phase = useFrozen(!open, livePhase)
  const level = useStore(memo.session.level)
  const elapsedMs = useStore(memo.session.elapsedMs)
  const { dialog } = useAppServices()

  const confirmDiscard = async (): Promise<void> => {
    const discardConfirm: ConfirmOptions = {
      title: t('mobile.recording.discardTitle'),
      message: t('mobile.recording.discardMessage'),
      confirm: t('mobile.recording.discard'),
      cancel: t('common.cancel'),
      destructive: true,
    }
    const confirmed = await dialog.confirm(discardConfirm)
    if (confirmed) {
      await memo.cancelRecording()
    }
  }

  return (
    <div className="flex flex-col items-center gap-4 pb-2">
      <div className="flex h-7 items-center justify-center">
        {phase === 'recording' ? (
          <RecordingLevelWaveform level={level} />
        ) : (
          <p className="text-sm text-text-muted">{t('mobile.recording.listening')}</p>
        )}
      </div>
      <span className="text-lg font-medium tabular-nums">{formatElapsed(elapsedMs)}</span>
      <div className="flex w-full flex-col items-center gap-3">
        <Button
          variant="destructive"
          size="icon"
          aria-label={t('mobile.recording.stop')}
          className="size-14 rounded-full"
          disabled={phase !== 'recording'}
          onClick={() => memo.stopAndSave()}
        >
          <Square aria-hidden fill="currentColor" className="size-5" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="text-text-muted"
          aria-label={t('mobile.recording.discardAria')}
          onClick={() => void confirmDiscard()}
        >
          <Trash2 aria-hidden className="size-3.5" />
          <span>{t('mobile.recording.discard')}</span>
        </Button>
      </div>
    </div>
  )
}
