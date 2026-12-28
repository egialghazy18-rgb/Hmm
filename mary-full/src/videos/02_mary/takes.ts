import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {ship: [[0, 3.4, 8], [6.5, 4.6, 1]], far: [[3, 1.6, -14], [4, 3, 1]], shipB: [[0.8, 2.4, 4], [3, 2.6, 2]],
  barrels: [[0, 1, 7.4], [2.4, 1.3, 0.6]], davit: [[0.6, 1.2, 7.2], [1.3, 1.3, 0.5]], pump: [[0.2, 0.8, 8.2], [1.1, 1, 0.5]], deck: [[0, 1.1, 8], [2, 1.5, 1]]};
const two = (name: string, a: any, b: any, word: string) => ({name, keys: [a, K(T(name, word), b[0], b[1], b[2], b[3], b[4], {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06})]});
export const TAKES: Take[] = [
  two('buka', K(R.buka, 'youngman', 'WS', -20, 18, 45, {push: 1.05}), ['youngman', 'MS', 12, 4, 40], 'Samudra'),
  two('jauh', K(R.jauh, 'youngman', 'MS', 22, 6, 40), [['youngman', 'prop:far'], 'WS', -5, 8, 46], 'terlihat'),
  two('kosong', K(R.kosong, 'prop:deck', 'WS', -30, 20, 46), ['prop:deck', 'MS', 18, 8, 42], 'Tidak'),
  two('judul', K(R.judul, 'prop:ship', 'WS', -28, 14, 46, {push: 1.05}), ['prop:ship', 'FS', 5, 2, 44], 'kapal'),
  two('newyork', K(R.newyork, 'prop:ship', 'WS', 28, 18, 46), ['prop:ship', 'FS', -12, 6, 44], 'Mary'),
  two('kapten', K(R.kapten, 'cop', 'FS', 26, 10, 42), ['cop', 'MCU', -12, -4, 38], 'Kapten'),
  two('keluarga', K(R.keluarga, ['cop', 'youngwoman'], 'MS', 18, 5, 40), [['cop', 'youngwoman', 'sophia'], 'FS', -10, 8, 42], 'putri'),
  two('awak', K(R.awak, ['cop', 'man', 'preacher'], 'FS', -24, 8, 44), [['cop', 'man', 'preacher'], 'WS', 8, 22, 46], 'Total'),
  two('layar', K(R.layar, 'prop:ship', 'FS', 34, 6, 46), ['prop:ship', 'WS', -20, 18, 46], 'berlangsung'),
  two('barel', K(R.barel, 'prop:barrels', 'WS', -26, 20, 44), ['man', 'MS', 14, 4, 40], 'barel'),
  two('badai', K(R.badai, ['cop', 'man'], 'FS', 22, 14, 44), ['cop', 'MCU', -12, -6, 38], 'sesuatu'),
  two('teropong', K(R.teropong, 'rancher', 'MS', -30, 8, 40), [['rancher', 'prop:far'], 'WS', -6, 12, 46], 'melihat'),
  two('ternyata', K(R.ternyata, 'prop:ship', 'WS', 25, 16, 46), ['prop:ship', 'FS', -10, -2, 44], 'Mary'),
  two('naik', K(R.naik, 'prop:deck', 'WS', -28, 16, 46), ['youngman', 'MS', 10, 4, 40], 'pemandangan'),
  two('muatan', K(R.muatan, 'prop:barrels', 'WS', 24, 16, 44), [['man', 'youngman'], 'MS', -14, 4, 40], 'Makanan'),
  two('hilang', K(R.hilang, 'prop:deck', 'FS', -16, 8, 42), ['prop:deck', 'WS', 14, 20, 46], 'Bahkan'),
  two('sekoci', K(R.sekoci, ['rancher', 'prop:davit'], 'WS', 28, 14, 46), [['rancher', 'prop:davit'], 'FS', -10, 6, 42], 'sekoci'),
  two('pompa', K(R.pompa, ['man', 'prop:pump'], 'FS', -22, 16, 44), ['prop:pump', 'MS', 14, 14, 40], 'dibongkar'),
  two('air', K(R.air, 'man', 'MCU', 16, -4, 40), ['man', 'FS', -18, 22, 46], 'meter'),
  two('tanya', K(R.tanya, 'youngman', 'FS', -24, 18, 44), ['youngman', 'MCU', 8, -4, 38], 'sebenarnya'),
  two('uap', K(R.uap, ['cop', 'prop:barrels'], 'WS', 26, 16, 44), ['cop', 'MCU', -12, -2, 38], 'mungkin'),
  two('pergi', K(R.pergi, ['cop', 'sophia', 'prop:shipB'], 'WS', 20, 20, 46), [['cop', 'sophia'], 'FS', -12, 6, 42], 'Kapten'),
  two('nasib', K(R.nasib, 'prop:ship', 'FS', 20, 4, 44), ['prop:ship', 'EWS', -8, 24, 48], 'Mary'),
  two('lenyap', K(R.lenyap, 'prop:ship', 'WS', -22, 14, 46), ['prop:ship', 'FS', 10, 30, 46], 'sepuluh'),
  two('komen', K(R.komen, 'youngman', 'MS', -18, 4, 40), ['youngman', 'FS', 12, 12, 42], 'Apa'),
  two('akhir', K(R.akhir, 'prop:ship', 'FS', -14, -2, 44), ['prop:ship', 'EWS', 12, 22, 48], 'Melainkan'),
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
