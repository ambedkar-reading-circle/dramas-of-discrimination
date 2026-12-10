import type { Slide } from '../../types'
import { proposedSlide } from '../shared/content/proposalSlide'
import { speakerNotes } from './content/speakerNotes'
import { FacilitationGuideMockup } from './FacilitationGuideMockup'

export const slide = {
  id: '07',
  ...proposedSlide('A'),
  interactive: <FacilitationGuideMockup />,
  speakerNotes,
} satisfies Slide
