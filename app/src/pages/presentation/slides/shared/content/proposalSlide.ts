import type { ProposalLetter, Seal, Slide } from '../../../types'
// The .ts extension lets scripts/deck-keyboard.mjs load this module in plain Node, which needs it.
import { proposalByLetter, proposalTag } from './proposals.ts'

export const proposedLabel = 'Mockup · not yet built'

export const seekingSupport = 'seeking support'

const proposedLead = 'Proposed'

/** The heading of the slide showing a proposal. */
export const proposedHeading = (letter: ProposalLetter) => `${proposedLead}: ${proposalByLetter(letter).title}`

export const proposedSeal = (title: string, extra?: Omit<Seal, 'lead' | 'title'>): Seal => ({ lead: proposedLead, title, ...extra })

/** What every proposal slide shares: its kicker, a heading led by "Proposed", a sticker seal linking back to the overview, and the proposal it shows. */
export function proposedSlide(letter: ProposalLetter) {
  const { title } = proposalByLetter(letter)
  return {
    kicker: `${proposalTag(letter)} · ${seekingSupport}`,
    heading: proposedHeading(letter),
    seal: proposedSeal(title, { sticker: true, linkTo: 'overview' }),
    proposal: letter,
  } satisfies Partial<Slide>
}
