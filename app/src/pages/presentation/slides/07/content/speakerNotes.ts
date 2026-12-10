import { cuesOf } from '../../../playback/cues'
import type { SpeakerNote } from '../../../types'

const guide = cuesOf('guide')

export const speakerNotes: ReadonlyArray<SpeakerNote> = [
  'Proposal A is a facilitation guide. It does not exist yet. We are designing it, and we need support to build it.',
  'Today the Workshop runs without any software. It needs a trained Facilitator in the room. Usually that means someone from outside is brought into the Community, or someone inside has to be trained first.',
  'We propose to put that facilitation on screen: a facilitation guide that a Community would open on a shared screen, and that would walk the room through the whole Workshop.',
  'With it, a Community could facilitate itself. Anyone could offer to guide the room, and if no one does, the room could run the Workshop together from the screen.',
  'That would make the Workshop more participatory, more independent, and safer, on the Community’s own terms: no outsider would need to be let in for it to happen.',
  guide({ act: 1, step: 0 }),
  'In this mockup, the whole journey runs across the top: the five acts, sized by their length, with a segment for every step. Everyone would see where the room is, what came before, and what comes next.',
  'Below it, the act the room is in would open as a sheet. Each step gives its instruction, with the question to put to the room at the foot, and the manual pages and worksheets to print pinned above.',
  guide({ act: 1, step: 1 }),
  'Beside the steps would sit a recorded example from a past Workshop, with audio-visual instructions and captions in the room’s language. As the room moves to the next step, the example would move with it, so people learn each activity just when they need it.',
  guide({ act: 1, step: 2 }),
  'The guide would hold the room together without directing it. Each activity is timed, and the guide would help the room keep to that timing. It would never rush anyone on: the room presses We’re ready when it is ready to move.',
  guide({ act: 2, step: 0 }),
  'Then the next act would open as a fresh sheet, with the journey above keeping the whole Workshop in view. The room could go back, or linger, whenever it wants.',
]
