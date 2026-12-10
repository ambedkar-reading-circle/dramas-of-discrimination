import type { Slide } from '../../types'
import { proposedSlide } from '../shared/content/proposalSlide'
import { speakerNotes } from './content/speakerNotes'
import { ModesMockup } from './ModesMockup'

export const slide = {
  id: '08',
  ...proposedSlide('B'),
  interactive: <ModesMockup />,
  speakerNotes,
} satisfies Slide
