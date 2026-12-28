import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
type A = [number, any, any?][];
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, n = s.name, P: PersonP[] = [];
  const w = (word: string) => W(n, word);
  const add = (who: any, x: number, z: number, list: A, o: Partial<PersonP> = {}) => P.push({who, p: [x, 0, z], ...seq(lf, list), ...o});
  const crew = (act: any, ex: any, show = (_i: number) => true) => (['man', 'goldman', 'magee', 'youngman', 'shopper2', 'rancher', 'preacher'] as any[])
    .forEach((m, i) => show(i) && add(m, -2.1 + i * 0.7, 6.9 + (i % 2) * 0.55, [[0, act, ex]], {seed: i}));
  switch (n) {
    case 'buka': add('youngman', 0, 8, [[0, 'idle', 'neutral'], [w('Samudra'), 'think', 'worried']]); break;
    case 'jauh': add('youngman', -0.9, 8, [[0, 'idle', 'surprised'], [w('kapal'), 'point', 'shock']]); break;
    case 'kapten': add('cop', 0, 8, [[0, 'idle', 'happy'], [w('Benjamin'), 'proud', 'smug']], {gaze: 'cam'}); break;
    case 'keluarga': add('cop', -0.95, 8, [[0, 'idle', 'happy']]); add('youngwoman', 0.1, 8, [[0, 'wave', 'happy']]);
      if (lf >= w('putri')) add('sophia', 0.95, 8.3, [[0, 'cheer', 'grin']], {gaze: 'cam'}); break;
    case 'awak': add('cop', 0, 8, [[0, 'proud', 'smug']]); crew('idle', 'happy'); break;
    case 'barel': add('man', -0.6, 8.6, [[0, 'idle', 'neutral'], [w('barel'), 'present', 'surprised']]); break;
    case 'badai': add('cop', -0.6, 8, [[0, 'think', 'worried'], [w('sesuatu'), 'cheer', 'shock']]); add('man', 0.8, 7.6, [[0, 'idle', 'worried'], [w('sesuatu'), 'cheer', 'shock']]); break;
    case 'teropong': add('rancher', -0.8, 8, [[0, 'think', 'neutral'], [w('melihat'), 'point', 'surprised']]); add('man', -1.9, 7.4, [[0, 'idle', 'neutral']]); break;
    case 'naik': {const u = Math.min(1, lf / 90);
      (['man', 'youngman', 'rancher'] as any[]).forEach((m, i) => add(m, -4 + i * 1.1 + u * 3, 8 - i * 0.4, u < 1 ? [[0, 'walk', 'neutral']] : [[0, 'idle', 'surprised']], u < 1 ? {dir: 1} : {})); break;}
    case 'muatan': add('man', -0.8, 8.4, [[0, 'present', 'surprised'], [w('enam'), 'cheer', 'grin']]); add('youngman', 0.8, 8.7, [[0, 'think', 'neutral'], [w('enam'), 'idle', 'surprised']]); break;
    case 'hilang': if (lf < w('Kaptennya') + 30) add('cop', -1, 8, [[0, 'idle', 'neutral']]);
      if (lf < w('Istrinya') + 30) add('youngwoman', 0, 8, [[0, 'idle', 'neutral']]);
      if (lf < w('Bahkan') + 48) add('sophia', 0.95, 8.2, [[0, 'idle', 'happy']]);
      crew('idle', 'neutral', () => lf < w('lenyap') + 12); break;
    case 'sekoci': add('rancher', -1.3, 8, [[0, 'think', 'neutral'], [w('sekoci'), 'point', 'shock']]); break;
    case 'pompa': add('man', -0.95, 8.3, [[0, 'think', 'neutral'], [w('dibongkar'), 'shrug', 'worried']]); break;
    case 'air': add('man', 0, 8, [[0, 'idle', 'worried'], [w('meter'), 'cheer', 'shock']], {gaze: 'cam'}); break;
    case 'tanya': add('youngman', 0, 8, [[0, 'think', 'neutral'], [w('terjadi'), 'shrug', 'surprised']], {gaze: 'cam'}); break;
    case 'uap': add('cop', -0.9, 8.4, [[0, 'think', 'neutral'], [w('uap'), 'idle', 'surprised'], [w('ledakan'), 'cheer', 'shock']]); break;
    case 'pergi': add('cop', -0.8, 8, [[0, 'point', 'worried']]); add('youngwoman', 0.15, 8, [[0, 'idle', 'worried']]); add('sophia', 0.95, 8.1, [[0, 'idle', 'sad']]); break;
    case 'komen': add('youngman', 0, 8, [[0, 'shrug', 'smirk'], [w('sebenarnya'), 'think', 'neutral'], [w('Tulis'), 'point', 'grin']], {gaze: 'cam'}); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0};
}
