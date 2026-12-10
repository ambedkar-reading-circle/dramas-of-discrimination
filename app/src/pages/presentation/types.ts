import type { ReactNode } from 'react'
import type { Cue } from './playback/cues'
import type { PlaybackSwitches } from './playback/switches'

export type AssetSlot = Readonly<{
  role: 'image' | 'video' | 'document'
  note?: string
}>

export type SpeakerNote = string | Cue

export type SlidePosition = number

export type DeckSearch = { slide: SlidePosition; point?: number } & Partial<PlaybackSwitches>

export type ProposalLetter = 'A' | 'B' | 'C' | 'D'

export type ProposalRef = ProposalLetter | 'overview'

export type Seal = Readonly<{ lead?: string; title: string; sticker?: boolean; linkTo?: ProposalRef }>

export type SlideId = '01' | '02' | '03' | '04' | '05' | '06' | '07' | '08' | '09' | '10' | '11'

export type Slide = Readonly<{
  id: SlideId
  kicker: string
  heading: string
  body?: ReactNode
  interactive?: ReactNode
  assets?: ReadonlyArray<AssetSlot>
  layout?: 'default' | 'split' | 'grid' | 'centered' | 'fill'
  ownsHeading?: boolean
  seal?: Seal
  proposal?: ProposalRef
  speakerNotes?: ReadonlyArray<SpeakerNote>
}>
