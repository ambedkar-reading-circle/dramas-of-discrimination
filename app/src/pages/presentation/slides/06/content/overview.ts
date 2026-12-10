export const proposalsLede =
  'Everything so far is the Workshop as it runs today. What follows does not exist yet: four pieces of software we propose to build, with your support.'

export const proposalLinkLabel = 'See the mockup'

/** A proposal card's accessible name: its tag and name, then where the link goes. */
export const proposalCardLabel = (tag: string, name: string) => `${tag}, ${name}: ${proposalLinkLabel.toLowerCase()}`

export const proposalsAsk = {
  lead: 'None of this exists yet.',
  line: 'We need code, design, translation, a Community to pilot it, or funding.',
}

export const proposalsNote =
  'The mockups ahead are clickable. Their names, places and numbers are illustrative.'
