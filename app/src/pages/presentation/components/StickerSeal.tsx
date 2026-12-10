import { useId } from 'react'
import { createLink } from '@tanstack/react-router'
import { motion } from 'motion/react'
import type { HTMLMotionProps } from 'motion/react'
import { hoverLift } from '#/lib/card-motion'
import { usePrefersReducedMotion } from '#/lib/use-media-query'
import { deckLinkProps } from '../deckLink'
import { useSlidePositionOf } from '../hooks/useSlidePosition'
import type { Seal, SlidePosition } from '../types'

/*
 * The seal is drawn in a 200 × 200 viewBox, so every length below is in viewBox units and scales with the seal.
 * From the outside in: the crimped edge, a padded border ring, the text band, and an inner ring.
 */
const center = 100
const crimps = 21
const edgeRadius = 93
const crimpDepth = 4.5
const borderRadius = 84
const textRadius = 68
const innerRadius = 62
const leadSpan = 58
const gapSpan = 4
const titleSpan = 360 - leadSpan - 2 * gapSpan
const maxFontSize = 15
const chakraSize = 30

/** How far the seal sits turned, in degrees, wherever it is placed. */
const sealTilt = -12
const sealSpring = { type: 'spring', stiffness: 220, damping: 18, delay: 0.15 } as const

/** The Ashoka Chakra icon in /ashoka-chakra.svg: a symbol with no fill of its own, so it takes the seal's ink. */
const chakraHref = '/ashoka-chakra.svg#chakra'

const capHeight = 0.7
const monoWidth = 0.6

function crimpedEdge(): string {
  const steps = crimps * 12
  const points: Array<string> = []
  for (let step = 0; step < steps; step++) {
    const angle = (step / steps) * 2 * Math.PI
    const radius = edgeRadius + crimpDepth * Math.cos(crimps * angle)
    points.push(`${(center + radius * Math.cos(angle)).toFixed(2)},${(center + radius * Math.sin(angle)).toFixed(2)}`)
  }
  return `M${points.join('L')}Z`
}

const edge = crimpedEdge()

/** A full circle from the bottom, clockwise: its midpoint is the top, and text along it sits outside the line. */
function topCircle(radius: number) {
  return `M${center},${center + radius} a${radius},${radius} 0 1,1 0,${-2 * radius} a${radius},${radius} 0 1,1 0,${2 * radius}`
}

/** A full circle from the top, counter-clockwise: its midpoint is the bottom, and text along it reads upright inside the line. */
function bottomCircle(radius: number) {
  return `M${center},${center - radius} a${radius},${radius} 0 1,0 0,${2 * radius} a${radius},${radius} 0 1,0 0,${-2 * radius}`
}

const arc = (radius: number, degrees: number) => (2 * Math.PI * radius * degrees) / 360

const ring = 'fill-none stroke-ink/30'

function SealGraphic({ seal }: { seal: Seal }) {
  const id = useId()
  const lead = seal.lead ?? ''
  const title = lead ? `✦ ${seal.title.toUpperCase()} ✦` : `${seal.title.toUpperCase()} ✦ `
  const titleLength = arc(textRadius, lead ? titleSpan : 360)
  const fontSize = Math.min(maxFontSize, (titleLength * 0.97) / (title.length * monoWidth))
  const leadRadius = textRadius + capHeight * fontSize

  return (
    <svg className="block size-full overflow-visible" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <defs>
        <path id={`${id}-title`} d={topCircle(textRadius)} />
        <path id={`${id}-lead`} d={bottomCircle(leadRadius)} />
      </defs>
      <path className="fill-surface-warm stroke-(--sheet-edge)" d={edge} />
      <circle className={ring} cx={center} cy={center} r={borderRadius} />
      <circle className={ring} cx={center} cy={center} r={innerRadius} />
      <text className="fill-ink font-logo" fontSize={fontSize}>
        <textPath href={`#${id}-title`} startOffset="50%" textAnchor="middle" textLength={titleLength} lengthAdjust="spacing">
          {title}
        </textPath>
      </text>
      {lead && (
        <text className="fill-ink font-logo font-bold tracking-[0.08em]" fontSize={fontSize}>
          <textPath href={`#${id}-lead`} startOffset="50%" textAnchor="middle">
            {lead.toUpperCase()}
          </textPath>
        </text>
      )}
      <use className="fill-ink" href={chakraHref} x={center - chakraSize / 2} y={center - chakraSize / 2} width={chakraSize} height={chakraSize} />
    </svg>
  )
}

const MotionLink = createLink(motion.a)

const sealLinkLabel = (slide: SlidePosition) => `Back to all proposals, slide ${slide}`

type MarkMotion = Pick<HTMLMotionProps<'span'>, 'initial' | 'animate' | 'transition' | 'style'>

/** The seal as placed on the page: a plain mark, or, when it links to a proposal, a link to that slide that lifts and straightens on hover like the deck's cards. */
function SealMark({ seal, className, motionProps }: { seal: Seal; className: string; motionProps: MarkMotion }) {
  const reduce = usePrefersReducedMotion()
  const slidePositionOf = useSlidePositionOf()
  if (seal.linkTo === undefined) {
    return (
      <motion.span className={`pointer-events-none ${className}`} aria-hidden="true" {...motionProps}>
        <SealGraphic seal={seal} />
      </motion.span>
    )
  }
  const linkTo = slidePositionOf(seal.linkTo)
  return (
    <MotionLink
      {...deckLinkProps(linkTo)}
      aria-label={sealLinkLabel(linkTo)}
      title={sealLinkLabel(linkTo)}
      className={`pointer-events-auto rounded-full hover:drop-shadow-lg focus-visible:drop-shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${className}`}
      {...motionProps}
      {...hoverLift(reduce)}
    >
      <SealGraphic seal={seal} />
    </MotionLink>
  )
}

/** A sticker slide's heading: read in full by assistive tech, and shown as the seal above the tablet on narrow screens. */
export function StickerHeading({ text, seal }: { text: string; seal: Seal }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <SealMark seal={seal} className="hidden drop-shadow-md max-md:-mb-4 max-md:block max-md:size-26" motionProps={{ style: { rotate: sealTilt } }} />
    </>
  )
}

/** The seal pinned in the stage's left margin, outside the scaled slide, on wider screens. */
export function MarginSeal({ seal }: { seal: Seal }) {
  const reduce = usePrefersReducedMotion()
  return (
    <SealMark
      seal={seal}
      className="absolute top-0 left-1 z-2 block size-(--sticker-size) drop-shadow-md max-md:hidden"
      motionProps={{
        initial: reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8, rotate: -40 },
        animate: reduce ? { opacity: 1, rotate: sealTilt } : { opacity: 1, scale: 1, rotate: sealTilt },
        transition: reduce ? { duration: 0.15 } : sealSpring,
      }}
    />
  )
}
