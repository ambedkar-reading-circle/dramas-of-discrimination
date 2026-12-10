import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { deckSpring as spring } from '#/lib/card-motion'
import { observeResize } from '#/lib/observe-resize'
import { useLatest } from '#/lib/use-latest'
import { usePrefersReducedMotion } from '#/lib/use-media-query'
import { SlideDirectionContext } from '../hooks/useSlideDirection'
import { SlideStageHostContext } from '../hooks/useSlideStageHost'
import SlideAssetPlaceholder from './SlideAssetPlaceholder'
import { MarginSeal, StickerHeading } from './StickerSeal'
import { controlSelector, pressedOn, typingSelector } from '../keyTargets'
import { usePlayback } from '../playback/playback'
import { CueScope } from '../playback/targets'
import { slideLabel } from '../slideLabel'
import type { Slide } from '../types'

/** How a slide wears its seal: standing in for the heading (stickered), beside it (sealed), or not at all. */
type SealPlacement = 'stickered' | 'sealed' | 'none'

function sealPlacement(slide: Slide): SealPlacement {
  if (!slide.seal) return 'none'
  return slide.seal.sticker ? 'stickered' : 'sealed'
}

/** The slide's classes: its layout, and its seal placement. */
function slideClass(slide: Slide, placement: SealPlacement): string {
  const seal = placement === 'none' ? '' : ` slide--${placement}`
  return `slide slide--${slide.layout ?? 'default'}${seal}`
}

interface SlideStageProps {
  slide: Slide
  index: number
  total: number
}

export default function SlideStage({ slide, index, total }: SlideStageProps) {
  const reducedMotion = usePrefersReducedMotion()
  const stage = useRef<HTMLDivElement>(null)
  const [host, setHost] = useState<HTMLDivElement | null>(null)
  const latestHost = useLatest(host)
  const fit = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement | null>(null)
  const [scale, setScale] = useState(1)
  const mounted = useRef(false)
  const focusHeading = useCallback(() => {
    const label = stage.current?.getAttribute('aria-label') ?? ''
    const named = [...(stage.current?.querySelectorAll<HTMLElement>('h1, h2') ?? [])].find((item) => label.endsWith(item.textContent))
    const target = named ?? heading.current
    target?.focus({ preventScroll: true })
  }, [])

  const lastIndex = useRef(index)
  const [direction, setDirection] = useState<1 | -1>(1)
  if (index !== lastIndex.current) {
    setDirection(index > lastIndex.current ? 1 : -1)
    lastIndex.current = index
  }

  const fills = slide.layout === 'fill'
  useLayoutEffect(() => {
    const stageEl = stage.current
    const fitEl = fit.current
    if (!stageEl || !fitEl) return
    if (fills) {
      setScale(1)
      return
    }

    let frame = 0
    const measure = () => {
      const availableH = stageEl.clientHeight
      const availableW = stageEl.clientWidth
      fitEl.classList.add('slide-fit-measuring')
      const neededH = fitEl.scrollHeight
      const neededW = fitEl.scrollWidth
      fitEl.classList.remove('slide-fit-measuring')
      if (availableH <= 0 || availableW <= 0 || neededH <= 0 || neededW <= 0) return
      const fitted = Math.min(1, availableH / neededH, availableW / neededW)
      const next = availableW < 700 ? 1 : fitted
      setScale((current) => (Math.abs(current - next) < 0.005 ? current : next))
    }

    measure()
    const stop = observeResize([stageEl, fitEl], () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    })
    return () => {
      cancelAnimationFrame(frame)
      stop()
    }
  }, [index, slide.id, fills])

  useEffect(() => {
    const active = document.activeElement
    const inSlide = stage.current?.contains(active) === true || latestHost.current?.contains(active) === true
    const stranded = !active || active === document.body || active.matches('main') || inSlide
    if (!mounted.current) mounted.current = true
    else if (stranded) focusHeading()
    stage.current?.scrollTo({ top: 0, behavior: 'instant' })
  }, [focusHeading, index])

  const variants =
    fills && !reducedMotion
      ? { enter: { opacity: 1, x: '0%' }, center: { opacity: 1, x: '0%' }, exit: { opacity: 1, x: '0%', transition: { when: 'afterChildren' } } }
      : {
          enter: (dir: number) => (reducedMotion ? { opacity: 0 } : { opacity: 0, x: `${6 * dir}%` }),
          center: { opacity: 1, x: '0%' },
          exit: (dir: number) => (reducedMotion ? { opacity: 0 } : { opacity: 0, x: `${-6 * dir}%` }),
        }

  const ownsHeading = slide.ownsHeading === true
  const seal = slide.seal
  const placement = sealPlacement(slide)

  const playback = usePlayback()
  const playing = playback?.playing === true
  const pause = playback?.pause
  const pauseOnClick = () => {
    if (playing) pause?.()
  }
  const pauseOnKey = (event: KeyboardEvent<HTMLElement>) => {
    if (!playing) return
    const pressing = (event.key === 'Enter' || event.key === ' ') && pressedOn(event, controlSelector)
    if (pressing || pressedOn(event, typingSelector)) pause?.()
  }

  return (
    <div className="slide-stage-shell" onClickCapture={pauseOnClick} onKeyDownCapture={pauseOnKey}>
      <div ref={stage} className="slide-stage" role="group" aria-roledescription="slide" aria-label={slideLabel(index, slide.heading, ` of ${total}`)}>
        <SlideStageHostContext value={host}>
          <SlideDirectionContext value={direction}>
            <AnimatePresence initial={false} custom={direction}>
              <motion.div key={slide.id} className={`slide-frame${scale < 1 ? ' slide-frame--scaled' : ''}`} custom={direction} variants={variants} initial="enter" animate="center" exit="exit" transition={reducedMotion ? { duration: 0 } : spring}>
                <CueScope slideId={slide.id}>
                <div ref={fit} className={slideClass(slide, placement)} style={scale < 1 ? { transform: `scale(${scale})`, transformOrigin: 'top center' } : undefined}>
                  {!ownsHeading && (
                    <h2 ref={heading} className={placement === 'stickered' ? 'slide-heading slide-heading--sticker' : 'slide-heading'} tabIndex={-1}>
                      {placement === 'stickered' && seal ? <StickerHeading text={slide.heading} seal={seal} /> : slide.heading}
                    </h2>
                  )}
                  {slide.body != null && <div className="slide-body">{slide.body}</div>}
                  {slide.interactive && <div className="slide-interactive">{slide.interactive}</div>}
                  {slide.assets?.map((asset) => (
                    <SlideAssetPlaceholder key={`${asset.role}-${asset.note ?? ''}`} role={asset.role} note={asset.note} />
                  ))}
                </div>
                </CueScope>
              </motion.div>
            </AnimatePresence>
          </SlideDirectionContext>
        </SlideStageHostContext>
      </div>
      {seal && <MarginSeal key={slide.id} seal={seal} />}
      <div ref={setHost} className="slide-stage-overlay" />
    </div>
  )
}
