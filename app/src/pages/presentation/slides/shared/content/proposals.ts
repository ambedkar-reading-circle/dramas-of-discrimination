import type { ProposalLetter } from '../../../types'

export type ProposalIcon = 'guide' | 'modes' | 'manifesto' | 'portal'

export type Proposal = Readonly<{
  letter: ProposalLetter
  icon: ProposalIcon
  name: string
  /** What the proposal would make possible, on its card in the overview. */
  line: string
  /** The proposal's slide heading after "Proposed:", and the title around its seal. */
  title: string
}>

export const proposals: ReadonlyArray<Proposal> = [
  {
    letter: 'A',
    icon: 'guide',
    name: 'Facilitation guide',
    line: 'So any Community could run the Workshop for itself, without an outside Facilitator.',
    title: 'a guide for the room to run itself',
  },
  {
    letter: 'B',
    icon: 'modes',
    name: 'Local and Cloud modes',
    line: 'So each Community would decide where its data lives, and who can see it.',
    title: 'the Community decides who holds its data',
  },
  {
    letter: 'C',
    icon: 'manifesto',
    name: 'Manifesto of Inclusion',
    line: 'So each Workshop would end in rules the Community writes for itself.',
    title: 'every Workshop ends in a Manifesto of Inclusion',
  },
  {
    letter: 'D',
    icon: 'portal',
    name: 'Manifesto portal',
    line: 'So Communities could read one another’s Manifestos, and policy could be drawn from them.',
    title: 'an open portal for every Manifesto',
  },
]

/** How a proposal is named by its letter, on its card and in its slide's kicker. */
export const proposalTag = (letter: ProposalLetter) => `Proposal ${letter}`

export function proposalByLetter(letter: ProposalLetter): Proposal {
  const proposal = proposals.find((item) => item.letter === letter)
  if (!proposal) throw new Error(`No proposal ${letter}`)
  return proposal
}
