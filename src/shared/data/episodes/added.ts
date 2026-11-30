/**
 * Events the episodes needed that the curated list and the chronicle lacked (ids `ep-…`), written with the episodes.
 * They are curated events: each was checked not to hide a chronicle entry nearby (importedEvents in corpus.ts).
 */
import type { HistEvent } from '../types.ts';
import { ADDED_PREHISTORY_ZHOU } from './added-prehistory-zhou.ts';
import { ADDED_MINGQING } from './added-mingqing.ts';
import { ADDED_LATEQING } from './added-lateqing.ts';
import { ADDED_ROC } from './added-roc.ts';
import { ADDED_PRC } from './added-prc.ts';

export const EVENTS_EPISODES: HistEvent[] = [...ADDED_PREHISTORY_ZHOU, ...ADDED_MINGQING, ...ADDED_LATEQING, ...ADDED_ROC, ...ADDED_PRC];
