/**
 * Story registry. `npm run new -- <slug>` adds a story here automatically (keep the marker comments).
 */
import type {StoryEntry} from './engine/story';
import {entry as penicillin_discovery} from '../stories/penicillin-discovery';
import {entry as telephone_invention} from '../stories/telephone-invention';
import {entry as ai_learned_to_think} from '../stories/ai-learned-to-think';
import {entry as bitcoin_mystery} from '../stories/bitcoin-mystery';
import {entry as search_engine_origin} from '../stories/search-engine-origin';
import {entry as anesthesia_ether} from '../stories/anesthesia-ether';
import {entry as voltaic_pile} from '../stories/voltaic-pile';
import {entry as fosbury_flop} from '../stories/fosbury-flop';
import {entry as mona_lisa_theft} from '../stories/mona-lisa-theft';
// @new-story-import

export const STORIES: StoryEntry[] = [
  penicillin_discovery,
  telephone_invention,
  ai_learned_to_think,
  bitcoin_mystery,
  search_engine_origin,
  anesthesia_ether,
  voltaic_pile,
  fosbury_flop,
  mona_lisa_theft,
  // @new-story-entry
];
