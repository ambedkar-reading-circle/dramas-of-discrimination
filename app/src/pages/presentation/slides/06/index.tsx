import type { Slide } from '../../types'
import { proposedSeal, seekingSupport } from '../shared/content/proposalSlide'
import { speakerNotes } from './content/speakerNotes'
import { ProposalsSlideBody } from './ProposalsSlideBody'

export const slide = {
  id: '06',
  kicker: `What comes next · ${seekingSupport}`,
  heading: 'What we want to build, with your support',
  body: <ProposalsSlideBody />,
  layout: 'centered',
  seal: proposedSeal('what we want to build next'),
  proposal: 'overview',
  speakerNotes,
} satisfies Slide
