import type { Episode } from '../types.ts';
import { QINHAN_A } from './qinhan-a.ts';
import { QINHAN_B } from './qinhan-b.ts';

/** 秦汉: from the First Emperor's rule to the end of Eastern Han (after qin-unify). */
export const QINHAN: Episode[] = [...QINHAN_A, ...QINHAN_B];
