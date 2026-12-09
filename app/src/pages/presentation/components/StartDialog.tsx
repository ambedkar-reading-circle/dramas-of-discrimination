import { useEffect, useRef, useState } from 'react'
import MarkButton from '#/components/MarkButton'
import { useModalDialog } from '#/lib/use-modal-dialog'
import type { StartChoice } from '../playback/playback'
import { canSpeak } from '../playback/speech'
import type { PlaybackSwitches } from '../playback/switches'
import './StartDialog.css'
import { CaptionsMark, FullscreenMark, PlayMark, VoiceMark } from './marks'

interface StartDialogProps {
  switches: PlaybackSwitches
  onStart: (choice: StartChoice, fullscreen: boolean) => void
}

export default function StartDialog({ switches, onStart }: StartDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const startButton = useRef<HTMLButtonElement>(null)
  const [choice, setChoice] = useState<StartChoice>({ play: switches.play, voice: switches.voice && canSpeak, captions: true })
  const [fullscreen, setFullscreen] = useState(false)
  const toggle = (key: keyof StartChoice) => setChoice((c) => ({ ...c, [key]: !c[key] }))
  const startSilent = () => onStart({ play: false, voice: false, captions: choice.captions }, false)

  useModalDialog(dialog, true)
  useEffect(() => startButton.current?.focus(), [])

  return (
    <dialog
      ref={dialog}
      className="deck-start"
      aria-labelledby="deck-start-title"
      aria-describedby="deck-start-summary"
      onCancel={(event) => {
        event.preventDefault()
        startSilent()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) startSilent()
      }}
      onKeyDown={(event) => event.stopPropagation()}
    >
      <div className="deck-start-sheet">
        <h2 id="deck-start-title">This deck can autoplay and narrate aloud.</h2>
        <div className="deck-start-toggles">
          <MarkButton label="Play on its own" pressed={choice.play} onClick={() => toggle('play')} mark={<PlayMark />} />
          <MarkButton label="Captions" pressed={choice.captions} onClick={() => toggle('captions')} mark={<CaptionsMark />} />
          {canSpeak && <MarkButton label="Read captions aloud" pressed={choice.voice} onClick={() => toggle('voice')} mark={<VoiceMark on={choice.voice} />} />}
          <MarkButton label="Fullscreen" pressed={fullscreen} onClick={() => setFullscreen((f) => !f)} mark={<FullscreenMark />} />
        </div>
        <p id="deck-start-summary" className="deck-start-summary" aria-live="polite">
          {summarize(choice)}
        </p>
        <button ref={startButton} type="button" className="deck-start-go" onClick={() => onStart(choice, fullscreen)}>
          Start
        </button>
      </div>
    </dialog>
  )
}

function summarize({ play, voice, captions }: StartChoice): string {
  return [play ? 'Autoplay on' : 'Autoplay off', captions ? 'captions on' : 'captions off', voice ? 'sound on' : 'muted'].join(' · ')
}
