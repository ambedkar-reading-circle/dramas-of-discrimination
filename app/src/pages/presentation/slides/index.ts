import type { ProposalRef, Slide, SlidePosition } from '../types'
import { slide as slide01 } from './01'
import { slide as slide02 } from './02'
import { slide as slide03 } from './03'
import { slide as slide04 } from './04'
import { slide as slide05 } from './05'
import { slide as slide06 } from './06'
import { slide as slide07 } from './07'
import { slide as slide08 } from './08'
import { slide as slide09 } from './09'
import { slide as slide10 } from './10'
import { slide as slide11 } from './11'

export const slides: ReadonlyArray<Slide> = [
  slide01,
  slide02,
  slide03,
  slide04,
  slide05,
  slide06,
  slide07,
  slide08,
  slide09,
  slide10,
  slide11,
]

/**
 * The deck position, from 1, of the slide showing a proposal, or of the proposals overview.
 * Slides reach this through useSlidePositionOf, never by importing it: this module imports every slide.
 */
export function slidePositionOf(proposal: ProposalRef): SlidePosition {
  const index = slides.findIndex((slide) => slide.proposal === proposal)
  if (index < 0) throw new Error(`No slide shows proposal ${proposal}`)
  return index + 1
}
