import { cuesOf } from '../../../playback/cues'
import type { SpeakerNote } from '../../../types'

const mode = cuesOf('mode')
const manifesto = cuesOf('manifesto')

export const speakerNotes: ReadonlyArray<SpeakerNote> = [
  mode('cloud'),
  'Proposal C is how the Workshop would end: where it began, with the Community. What its Groups worked through would become a Manifesto of Inclusion, the rules the whole Community holds itself to.',
  'The worksheets in this mockup are the ones from the last slide: the girl who wants to open a beauty parlour, and the Actor map her Group filled in.',
  'In Cloud mode, each Group’s Members would sign off their worksheets when they are ready, and the Facilitator would submit them to the Workshop.',
  'Once every Group is in, the Facilitator would press Generate Manifesto.',
  manifesto('generate'),
  'The platform would read every Group’s worksheets together and write a single draft.',
  'We propose that an LLM writes that draft, on purpose. Turning a brainstorm into policy is slow, specialised work, and its jargon keeps most people out. The LLM would take on that work, while every rule stays true to what the Groups worked out. The Community would draft its own policy without jargon or access in its way, and could still edit every word.',
  'The draft would read as policy, not as a statement of values. It opens with the Scenario it came from, the girl and her beauty parlour, and every rule after that answers one of the Failures her Group found.',
  'The building owner’s bias becomes a rule on renting. The bank’s demand for collateral becomes a guarantor. The customers’ taboos of purity and pollution, the leaders who would not act, the police under pressure: each gets a rule that names who acts, and when.',
  manifesto('edit'),
  'The draft would only be a starting point. Every Member would open it on their own device and rework it at the same time, the way they filled the Actor map.',
  mode('local'),
  'In Local mode, the platform would do none of that. It would never see the worksheets, so it could not write the draft. Instead, it would turn them into a prompt that one click copies.',
  'The prompt would ask for the same Manifesto the platform would have written: the same sections, and the same condition that every rule answers a Failure on the Actor map.',
  'The Community would paste it into an LLM of its own choosing, and read the draft together. Nothing would leave the device unless the room carried it out.',
  'Whichever mode it chose, the Community could then share its finished Manifesto on the Manifesto portal, beside the Manifestos of other Communities.',
]
