import type { Slide } from '../../types'
import { proposedSlide } from '../shared/content/proposalSlide'
import { speakerNotes } from './content/speakerNotes'
import { PortalMockup } from './PortalMockup'

export const slide = {
  id: '10',
  ...proposedSlide('D'),
  interactive: <PortalMockup />,
  speakerNotes,
} satisfies Slide
