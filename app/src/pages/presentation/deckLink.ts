import type { DeckSearch, SlidePosition } from './types'

export function deckLinkProps(slide: SlidePosition) {
  return {
    to: '/approach',
    search: (search: Partial<DeckSearch>): DeckSearch => ({ ...search, slide, point: 1 }),
    replace: true,
  } as const
}
