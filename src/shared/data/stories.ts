/**
 * Scripted animations for flagship events. Each step is plain data (see StoryStep in types.ts), so stories can be
 * authored, validated and unit-tested without the renderer. Events without a script get `autoStory()`.
 *
 * The scripts live by era in stories/early.ts, middle.ts and modern.ts (step builders and shared colours in
 * stories/kit.ts); the default animation is stories/auto.ts; journeys (travellers, legs, sea craft) are
 * stories/journey.ts. Everything is re-exported here, so imports from './stories.ts' keep working.
 */
import type { StoryStep } from './types.ts';
import { EARLY_STORIES } from './stories/early.ts';
import { MIDDLE_STORIES } from './stories/middle.ts';
import { MODERN_STORIES } from './stories/modern.ts';

export { autoStory } from './stories/auto.ts';
export { TRAVELLER, drawnLine, journeyLegs, journeyStory, legPoints, runDurations, seaCraft, travellerModel } from './stories/journey.ts';

/** in era order, so iteration order is unchanged */
export const STORIES: Record<string, StoryStep[]> = { ...EARLY_STORIES, ...MIDDLE_STORIES, ...MODERN_STORIES };
