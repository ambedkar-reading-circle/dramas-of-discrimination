import { cuesOf } from '../../../playback/cues'
import type { SpeakerNote } from '../../../types'

const mode = cuesOf('mode')

export const speakerNotes: ReadonlyArray<SpeakerNote> = [
  mode('local'),
  'Proposal B is about who holds the data. The guide we plan to build would run in two modes, Local and Cloud. Both would run the same facilitation guide. What changes is where the data lives, and the Community would decide.',
  'Local mode is about data sovereignty. The guide would be only a shell: it would run in one browser on the room’s shared screen, with no account, and the Group’s worksheets would never leave that device.',
  'What a Group writes down is often discrimination its own members have lived. In Local mode, none of it would leave the room unless the Community chose to carry it out.',
  'In the mockup, one cursor fills the Actor map. The room talks it through, and one person writes it down.',
  'When the worksheets are done, Local mode would turn them into a prompt the Community can take to an LLM of its own choosing. The platform would never see it.',
  mode('cloud'),
  'Cloud mode would be the opt-in. The Community would choose to share its data with the platform, and through it with other Communities working through the same questions.',
  'In return, it would get a live, shared platform. A Facilitator would register the Community and give each Group a Join code. Every Community would keep its own space.',
  'In the mockup, every Member writes into the same sheet from their own device, at the same time, each under their own name.',
  'There would be no single scribe. In a truly participatory spirit, everyone would chart the course together.',
]
