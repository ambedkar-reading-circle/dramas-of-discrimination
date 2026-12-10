import { useCallback, useEffect, useRef, useState } from 'react'
import { slidePositionOf, slides } from './slides'
import MarkButton from '#/components/MarkButton'
import { useFullscreen } from './hooks/useFullscreen'
import { SlidePositionContext } from './hooks/useSlidePosition'
import { deckPoints, usePresentationDeck } from './hooks/usePresentationDeck'
import SlideNav from './components/SlideNav'
import SlideStage from './components/SlideStage'
import StartDialog from './components/StartDialog'
import { ExitFullscreenMark, FullscreenMark } from './components/marks'
import { controlSelector, plainKey, pressedOn } from './keyTargets'
import { PlaybackContext, usePlaybackState } from './playback/playback'
import type { StartChoice } from './playback/playback'
import { slideLabel } from './slideLabel'
import './PresentationDeck.css'
import { twoDigit } from '#/lib/format'
import { useLatest } from '#/lib/use-latest'

export default function PresentationDeck() {
  const position = usePresentationDeck()
  const { slide, point, total, goTo, onDeckKeyDown, stageSwipeHandlers, initialSwitches, rememberPlayback } = position
  const current = slides[slide - 1]
  // Runs once per mount: a fresh arrival asks first; moving within the deck only changes the search, so it never asks again.
  const [awaitingStart, setAwaitingStart] = useState(() => initialSwitches.play || initialSwitches.voice)
  const playback = usePlaybackState({ slide, point, slideId: current.id, points: deckPoints[slide - 1], atEnd: position.atEnd, next: position.next, goTo, awaitingStart }, initialSwitches)
  useEffect(() => {
    if (!awaitingStart) rememberPlayback({ play: playback.playing, voice: playback.voice })
  }, [awaitingStart, rememberPlayback, playback.playing, playback.voice])
  const deck = useRef<HTMLElement>(null)

  const notebook = useCallback(() => deck.current?.closest<HTMLElement>('.notebook-surface') ?? null, [])
  const { fullscreen, toggle: toggleFullscreen } = useFullscreen(notebook)

  const start = (choice: StartChoice, wantsFullscreen: boolean) => {
    setAwaitingStart(false)
    playback.start(choice)
    if (wantsFullscreen && !fullscreen) toggleFullscreen()
  }

  const onKeyDown = useLatest((event: KeyboardEvent) => {
    if (awaitingStart) return
    if (event.key === ' ' && plainKey(event) && !pressedOn(event, controlSelector)) {
      event.preventDefault()
      if (!event.repeat) playback.toggle()
      return
    }
    onDeckKeyDown(event)
  })

  useEffect(() => {
    const listen = (event: KeyboardEvent) => {
      const surface = notebook()
      const here = event.target === document.body || (event.target instanceof Node && surface?.contains(event.target) === true)
      if (here) onKeyDown.current(event)
    }
    document.addEventListener('keydown', listen)
    return () => document.removeEventListener('keydown', listen)
  }, [onKeyDown, notebook])

  return (
    <PlaybackContext value={playback}>
    <section ref={deck} className="presentation-deck page-wrap" {...stageSwipeHandlers}>
      <header className="presentation-meta">
        <p className="eyebrow" title={current.ownsHeading ? undefined : current.kicker}>
          <span>
            {twoDigit(slide)} / {twoDigit(total)}
          </span>
          {current.ownsHeading ? null : <> {current.kicker}</>}
        </p>
      </header>

      <SlidePositionContext value={slidePositionOf}>
        <SlideStage slide={current} index={slide} total={total} />
      </SlidePositionContext>

      <SlideNav slides={slides} deck={position} onSelect={goTo} tools={<MarkButton label={fullscreen ? 'Exit fullscreen' : 'Fullscreen'} pressed={fullscreen} onClick={toggleFullscreen} mark={fullscreen ? <ExitFullscreenMark /> : <FullscreenMark />} />} />

      {awaitingStart && <StartDialog switches={initialSwitches} onStart={start} />}

      <p className="slide-sr" aria-live="polite">
        {slideLabel(slide, current.heading, ` of ${total}`)}
      </p>
    </section>
    </PlaybackContext>
  )
}
