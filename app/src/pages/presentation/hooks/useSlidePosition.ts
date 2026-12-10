import { createContext, use } from 'react'
import type { ProposalRef, SlidePosition } from '../types'

type SlidePositionOf = (proposal: ProposalRef) => SlidePosition

/**
 * Finds the deck position of the slide showing a proposal. Provided by the deck, so a slide can link to another
 * without importing the slide list, which imports it in turn.
 */
export const SlidePositionContext = createContext<SlidePositionOf | null>(null)

export function useSlidePositionOf(): SlidePositionOf {
  const slidePositionOf = use(SlidePositionContext)
  if (!slidePositionOf) throw new Error('useSlidePositionOf needs a SlidePositionContext from the deck')
  return slidePositionOf
}
