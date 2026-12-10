import type { Slide } from '../../types'
import { proposedSlide } from '../shared/content/proposalSlide'
import { speakerNotes } from './content/speakerNotes'
import { ManifestoMockup } from './ManifestoMockup'

export const slide = {
  id: '09',
  ...proposedSlide('C'),
  interactive: <ManifestoMockup />,
  speakerNotes,
} satisfies Slide
