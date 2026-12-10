import type { ProposalLetter, Seal, Slide } from '../../../types'
import { proposalByLetter, proposalTag } from './proposals.ts'

export const proposedLabel = 'Mockup · not yet built'

export const seekingSupport = 'seeking support'

const proposedLead = 'Proposed'

export const proposedHeading = (letter: ProposalLetter) => `${proposedLead}: ${proposalByLetter(letter).title}`

export const proposedSeal = (title: string, extra?: Omit<Seal, 'lead' | 'title'>): Seal => ({ lead: proposedLead, title, ...extra })

export function proposedSlide(letter: ProposalLetter) {
  const { title } = proposalByLetter(letter)
  return {
    kicker: `${proposalTag(letter)} · ${seekingSupport}`,
    heading: proposedHeading(letter),
    seal: proposedSeal(title, { sticker: true, linkTo: 'overview' }),
    proposal: letter,
  } satisfies Partial<Slide>
}
