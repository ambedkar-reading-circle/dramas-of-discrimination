import type { ReactNode } from 'react'
import type { Cue } from './playback/cues'
import type { PlaybackSwitches } from './playback/switches'

export type AssetSlot = Readonly<{
  role: 'image' | 'video' | 'document'
  note?: string
}>

export type SpeakerNote = string | Cue

/** A slide's place in the deck, counted from 1, as the /approach search carries it. */
export type SlidePosition = number

/** The /approach search: the slide and point shown, and the playback switches a link may carry. */
export type DeckSearch = { slide: SlidePosition; point?: number } & Partial<PlaybackSwitches>

export type ProposalLetter = 'A' | 'B' | 'C' | 'D'

/** A proposal's letter, or 'overview' for the slide that introduces them all. */
export type ProposalRef = ProposalLetter | 'overview'

/**
 * A seal pinned to a slide: an optional lead word set on the lower arc, and the title around the top.
 * A sticker seal also stands in for the heading on narrow screens; a seal with linkTo links to the slide showing that proposal.
 */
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
  /** The proposal this slide shows a mockup of, or 'overview' on the slide that introduces them, so the deck can link between them. */
  proposal?: ProposalRef
  speakerNotes?: ReadonlyArray<SpeakerNote>
}>
