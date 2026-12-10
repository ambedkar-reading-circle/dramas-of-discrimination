import { cuesOf } from '../../../playback/cues'
import type { SpeakerNote } from '../../../types'

const portal = cuesOf('portal')

export const speakerNotes: ReadonlyArray<SpeakerNote> = [
  portal('explore'),
  'Proposal D is the Manifesto portal: one open place for every Manifesto of Inclusion a Community chooses to share.',
  'No Manifesto has been published yet. The Communities, places and numbers in this mockup are illustrative, to show how the portal would work.',
  'Here, Communities would explore and share what inclusion means to them: a garment workers’ collective, a college hostel, a ward’s residents’ forum, each in its own words.',
  'You could filter by the kind of Community, or search for a word, and open any Manifesto to read it whole: the Scenario it came from, the rules drawn from it, and who adopted it.',
  'A Community about to run its own Workshop could read what others have already committed to. Sharing would stay its choice: a Community in Local mode could bring its finished Manifesto here, or keep it to itself.',
  portal('common'),
  'Read together, the Manifestos would show where Communities agree. Each bar would be the share of Manifestos that make the same rule, whatever Scenario it came from and however it is worded.',
  'A handful of Manifestos is only a conversation. Gathered in the thousands, the same rules would keep rising to the top, across workplaces, colleges and neighbourhoods.',
  'With a large enough collection, the portal could become significant and credible enough to shape inclusion policy, centrally and in law.',
  'That would be participatory consultation in its true sense: policy drawn from what thousands of people wrote and adopted, with every rule traced back to the Manifestos that make it, and to the Scenarios behind them.',
  'That is the last of the four proposals. None of them exists yet, and we cannot build them alone.',
]
