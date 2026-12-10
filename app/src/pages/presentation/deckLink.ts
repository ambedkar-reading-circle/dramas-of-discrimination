import type { DeckSearch, SlidePosition } from './types'

/** The props that make a router link open a deck slide at its first point, keeping the rest of the search, without adding history. */
export function deckLinkProps(slide: SlidePosition) {
  return {
    to: '/approach',
    search: (search: Partial<DeckSearch>): DeckSearch => ({ ...search, slide, point: 1 }),
    replace: true,
  } as const
}
