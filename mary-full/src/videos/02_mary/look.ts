import type {Tod} from '../../engine/look/look';
import {TOTAL} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [[0, 'golden'], [R.newyork, 'day'], [R.badai, 'day'], [R.ternyata, 'golden'], [R.muatan, 'day'], [R.nasib, 'golden'], [R.lenyap, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 8] as [number, number], pool: [0, 0, 8] as [number, number, number],
  lamp: [0, 2.3, 8] as [number, number, number], lampPt: [0, 2.25, 8] as [number, number, number], cool: [0, 2.2, 8] as [number, number, number], warm: [0, 2.7, 8] as [number, number, number]};
/** night mood 0..1 (0 = none) */
const NIGHT: [number, number, number][] = [[R.badai, R.teropong, 0.6], [R.hilang, R.pompa, 0.75], [R.tanya, R.uap, 0.65], [R.pergi, R.nasib, 0.65], [R.lenyap, R.komen, 0.7], [R.akhir, TOTAL / 30, 0.75]];
export const MOOD = (f: number) => { const t = f / 30; const n = NIGHT.find((q) => t >= q[0] && t < q[1]); return n ? n[2] : 0; };
