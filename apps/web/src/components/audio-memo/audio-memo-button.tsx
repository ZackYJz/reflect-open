import { useRef, type ComponentProps, type ReactElement } from 'react'
import { Square } from 'lucide-react'
import { RecordingPopover } from '@/components/audio-memo/recording-popover.tsx'
import { MicIcon } from '@/components/icons/mic-icon.tsx'
import { Button } from '@/components/ui/button.tsx'
import { Popover } from '@/components/ui/popover.tsx'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip.tsx'
import { cn } from '@/lib/utils.ts'
import type { WebTranslator } from '@/i18n/messages.ts'
import { useT } from '@/providers/language-provider.tsx'
import {
  useAudioMemo,
  useAudioMemoAvailable,
  useAudioMemoPhase,
  useAudioMemoUnavailableReason,
} from '@/providers/audio-memo-provider.tsx'

function localizeUnavailableReason(reason: string | null, t: WebTranslator): string | null {
  if (reason === 'Add an OpenAI or Gemini model in Settings to record audio memos') {
    return t('audio.unavailable.noProvider')
  }
  if (reason === 'Audio recording is not supported on this platform') {
    return t('audio.unavailable.unsupported')
  }
  return reason
}

/**
 * The microphone beside the sidebar search box. Idle it starts a memo;
 * recording it becomes the red stop control with the recording panel anchored
 * beside it. While earlier memos are still transcribing the mic stays live ,
 * memos queue, so the next recording can start immediately. Disabled (with
 * the reason as a tooltip) when no OpenAI/Gemini model is configured ,
 * `aria-disabled` rather than `disabled` so the tooltip still fires.
 */
export function AudioMemoButton(): ReactElement {
  const t = useT()
  const { toggle, cancel, discard } = useAudioMemo()
  const phase = useAudioMemoPhase()
  const available = useAudioMemoAvailable()
  const unavailableReason = localizeUnavailableReason(useAudioMemoUnavailableReason(), t)
  const anchorRef = useRef<HTMLButtonElement>(null)

  // Esc cancels a live recording and dismisses an error. Other close
  // requests (outside clicks) stay inert: `open` is controlled and the
  // recording owns its lifecycle.
  const onOpenChange: ComponentProps<typeof Popover>['onOpenChange'] = (nextOpen, eventDetails) => {
    if (!nextOpen && eventDetails.reason === 'escape-key') {
      if (phase === 'recording') {
        cancel()
      } else if (phase === 'error') {
        discard()
      }
    }
  }

  if (phase === 'idle' || phase === 'requesting') {
    return (
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={t('audio.recordAria')}
              aria-disabled={!available || undefined}
              onClick={() => {
                if (available) {
                  toggle()
                }
              }}
              className={cn(
                'text-text-muted hover:text-text-secondary dark:hover:text-text',
                !available && 'opacity-50 hover:bg-transparent hover:text-text-muted',
              )}
            >
              <MicIcon className="size-5" />
            </Button>
          }
        />
        <TooltipContent side="bottom">{unavailableReason ?? t('audio.recordAria')}</TooltipContent>
      </Tooltip>
    )
  }

  if (phase === 'transcribing') {
    return (
      <Popover open onOpenChange={onOpenChange}>
        <Button
          ref={anchorRef}
          variant="ghost"
          size="icon-sm"
          aria-label={t('audio.recordAria')}
          onClick={() => toggle()}
          className="text-text-muted hover:text-text-secondary dark:hover:text-text"
        >
          <MicIcon className="size-5" />
        </Button>
        <RecordingPopover anchor={anchorRef} />
      </Popover>
    )
  }

  const activeLabel = phase === 'recording' ? t('audio.stopAria') : t('audio.discardAria')

  return (
    <Popover open onOpenChange={onOpenChange}>
      <Button
        ref={anchorRef}
        variant="destructive"
        size="icon-sm"
        className="rounded-full"
        aria-label={activeLabel}
        onClick={() => {
          if (phase === 'recording') {
            toggle()
          } else {
            discard()
          }
        }}
      >
        {phase === 'error' ? (
          <MicIcon className="size-5" />
        ) : (
          <Square aria-hidden fill="currentColor" className="size-3" />
        )}
      </Button>
      <RecordingPopover anchor={anchorRef} />
    </Popover>
  )
}
