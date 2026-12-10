import { createContext, use } from 'react'
import type { ProposalRef, SlidePosition } from '../types'

type SlidePositionOf = (proposal: ProposalRef) => SlidePosition

export const SlidePositionContext = createContext<SlidePositionOf | null>(null)

export function useSlidePositionOf(): SlidePositionOf {
  const slidePositionOf = use(SlidePositionContext)
  if (!slidePositionOf) throw new Error('useSlidePositionOf needs a SlidePositionContext from the deck')
  return slidePositionOf
}
