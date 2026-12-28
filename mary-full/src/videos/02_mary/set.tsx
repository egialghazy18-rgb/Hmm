import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt, W} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'voice.mp3', bed: null};
export const useSetData = () => ({} as any);
type P = {d: any; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V = [number, number, number];
const Mat = ({c, e}: {c: string; e?: number}) => <meshStandardMaterial color={c} roughness={0.85} metalness={0} emissive={c} emissiveIntensity={e ?? 0} />;
const B = ({p, s, c, r, e}: {p: V; s: V; c: string; r?: V; e?: number}) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={s} /><Mat c={c} e={e} /></mesh>;
const C = ({p, r1, r2, h, c, r}: {p: V; r1: number; r2: number; h: number; c: string; r?: V}) => <mesh position={p} rotation={r} castShadow receiveShadow><cylinderGeometry args={[r1, r2, h, 18]} /><Mat c={c} /></mesh>;
const WOOD = ['#9a6438', '#a8703f', '#8f5a32', '#b07a48'];

const Sea = ({t, amp, col, y}: {t: number; amp: number; col: string; y: number}) => {
  const g = useMemo(() => new THREE.PlaneGeometry(260, 260, 130, 130).rotateX(-Math.PI / 2), []);
  const a = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i); a.setY(i, amp * (Math.sin(x * 0.45 + t * 1.4) + 0.7 * Math.sin(z * 0.6 - t * 1.8) + 0.4 * Math.sin((x + z) * 1.1 + t * 2.4))); }
  a.needsUpdate = true; g.computeVertexNormals();
  return <mesh geometry={g} position={[0, y, 0]} receiveShadow><meshStandardMaterial color={col} roughness={0.55} metalness={0.05} flatShading /></mesh>;
};
const Sail = ({p, w, h}: {p: V; w: number; h: number}) => {
  const g = useMemo(() => { const q = new THREE.PlaneGeometry(w, h, 16, 10), a = q.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < a.count; i++) { const u = a.getX(i) / w * 2, v = a.getY(i) / h * 2; a.setZ(i, (1 - u * u) * (1 - v * v * 0.5) * 0.45); } q.computeVertexNormals(); return q; }, [w, h]);
  return <group position={p}><mesh geometry={g} castShadow><meshStandardMaterial color="#f3e7c8" roughness={0.95} side={THREE.DoubleSide} emissive="#f3e7c8" emissiveIntensity={0.08} /></mesh>
    <C p={[0, h / 2 + 0.05, 0]} r1={0.07} r2={0.07} h={w + 0.3} c="#5c3a22" r={[0, 0, Math.PI / 2]} /></group>;
};
const Ship = ({p, s = 1, t}: {p: V; s?: number; t: number}) => {
  const hull = useMemo(() => { const q = new THREE.Shape(); q.moveTo(-4.6, 1.5); q.lineTo(5.6, 1.5); q.quadraticCurveTo(4.6, -0.2, 3.2, -0.4); q.lineTo(-3.6, -0.4); q.quadraticCurveTo(-4.6, 0.1, -4.6, 1.5);
    return new THREE.ExtrudeGeometry(q, {depth: 2.2, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 2}).translate(0, 0, -1.1); }, []);
  return <group position={[p[0], p[1] + 0.09 * Math.sin(t * 1.3), p[2]]} scale={s} rotation={[0, 0, 0.025 * Math.sin(t)]}>
    <mesh geometry={hull} castShadow receiveShadow><Mat c="#6e4026" /></mesh>
    <B p={[0.4, 1.57, 0]} s={[10.2, 0.14, 2.5]} c="#e2b45a" /><B p={[0.3, 0.75, 1.21]} s={[8.4, 0.1, 0.04]} c="#4a2a18" />
    {[-3, -1.8, -0.6, 0.6, 1.8, 3].map((x) => <mesh key={x} position={[x, 1.05, 1.21]}><circleGeometry args={[0.17, 18]} /><meshBasicMaterial color="#20130c" /></mesh>)}
    {Array.from({length: 17}, (_, i) => <C key={i} p={[-4.4 + i * 0.6, 1.9, 1.15]} r1={0.035} r2={0.035} h={0.55} c="#7a4a2c" />)}
    <B p={[0.4, 2.18, 1.15]} s={[10, 0.08, 0.08]} c="#8a5a38" />
    {([[-2.8, 5.6], [0.2, 6.8], [3, 5.2]] as [number, number][]).map(([x, h]) => <group key={x}>
      <C p={[x, 1.5 + h / 2, 0]} r1={0.08} r2={0.13} h={h} c="#5c3a22" />
      <Sail p={[x, 3.2, 0.2]} w={2.5} h={1.9} /><Sail p={[x, 5.2, 0.2]} w={2} h={1.5} />{h > 6 && <Sail p={[x, 6.9, 0.2]} w={1.4} h={1.1} />}</group>)}
    <C p={[6.1, 2.1, 0]} r1={0.05} r2={0.1} h={2.6} c="#5c3a22" r={[0, 0, -1.1]} />
  </group>;
};
const Barrel = ({p, s = 1}: {p: V; s?: number}) => {
  const g = useMemo(() => new THREE.LatheGeometry([[0, 0], [0.3, 0], [0.38, 0.22], [0.4, 0.45], [0.38, 0.68], [0.3, 0.9], [0, 0.9]].map(([x, y]) => new THREE.Vector2(x, y)), 22), []);
  return <group position={p} scale={s}><mesh geometry={g} castShadow receiveShadow><Mat c="#a9683a" /></mesh>
    {[0.14, 0.76].map((y) => <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.355, 0.028, 8, 28]} /><Mat c="#35302c" /></mesh>)}</group>;
};
const Deck = () => <>
  <B p={[0, -0.62, 6]} s={[9.4, 1, 9]} c="#5a331e" />
  {Array.from({length: 30}, (_, i) => <B key={i} p={[-4.5 + i * 0.31, -0.06, 6]} s={[0.29, 0.12, 9]} c={WOOD[(i * 7) % 4]} />)}
  {Array.from({length: 15}, (_, i) => <B key={i} p={[-4.5 + i * 0.64, 0.5, 5.6]} s={[0.12, 1, 0.12]} c="#6e4428" />)}
  <B p={[0, 1.02, 5.6]} s={[9.4, 0.12, 0.2]} c="#8a5a38" /><B p={[0, 0.55, 5.6]} s={[9.4, 0.08, 0.1]} c="#8a5a38" />
  <C p={[2.1, 3, 6.6]} r1={0.14} r2={0.19} h={6} c="#6b4428" /><Sail p={[2.1, 3.9, 6.7]} w={3.2} h={2.6} />
  <Barrel p={[-2.7, 0, 6.5]} /><Barrel p={[-3.2, 0, 7.6]} s={0.85} /><B p={[3.1, 0.35, 7]} s={[0.7, 0.7, 0.7]} r={[0, 0.3, 0]} c="#b98a50" />
</>;
const Room = () => <>
  <B p={[0, -0.1, 8]} s={[12, 0.2, 10]} c="#5a3c28" />
  {Array.from({length: 24}, (_, i) => <B key={i} p={[-5.75 + i * 0.5, 2.2, 6.2]} s={[0.47, 4.4, 0.2]} c={['#6a4630', '#5e3e2a', '#734d34'][i % 3]} />)}
  {[-3, 0, 3].map((x) => <B key={x} p={[x, 2.2, 6.4]} s={[0.25, 4.4, 0.2]} c="#452a1c" />)}
  <mesh position={[-1.9, 2.7, 6.6]}><sphereGeometry args={[0.14, 16, 12]} /><meshBasicMaterial color="#ffd98a" /></mesh>
  <pointLight position={[-1.9, 2.6, 7.4]} intensity={6} color="#ffc27a" distance={9} />
</>;
const Sign = ({text, p, w = 2.4}: {text: string; p: V; w?: number}) => {
  const tex = useMemo(() => { const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const g = c.getContext('2d')!;
    g.fillStyle = '#7b3a30'; g.fillRect(0, 0, 1024, 256); g.fillStyle = '#f4e6b8'; g.fillRect(18, 18, 988, 220); g.fillStyle = '#a5262a'; g.textAlign = 'center'; g.textBaseline = 'middle';
    let z = 150; do { g.font = `${z}px "Archivo Black", Impact, sans-serif`; z -= 6; } while (g.measureText(text).width > 930); g.fillText(text, 512, 134);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }, [text]);
  return <mesh position={p}><planeGeometry args={[w, w / 4]} /><meshStandardMaterial map={tex} roughness={1} emissive="#ffffff" emissiveMap={tex} emissiveIntensity={0.25} /></mesh>;
};
const Q = ({p, s = 1}: {p: V; s?: number}) => <group position={p} scale={s}>
  <mesh rotation={[0, 0, -0.9]} castShadow><torusGeometry args={[0.2, 0.065, 12, 28, 4.4]} /><Mat c="#ffd61f" e={0.6} /></mesh>
  <B p={[0, -0.3, 0]} s={[0.12, 0.18, 0.12]} c="#ffd61f" e={0.6} /><mesh position={[0, -0.52, 0]}><sphereGeometry args={[0.08, 12, 10]} /><Mat c="#ffd61f" e={0.6} /></mesh></group>;
const Rain = ({t}: {t: number}) => <group>{Array.from({length: 260}, (_, i) => <mesh key={i} position={[((i * 1.37) % 16) - 8, ((i * 0.53 - t * 9) % 7 + 7) % 7, 3 + ((i * 0.91) % 9)]} rotation={[0, 0, -0.2]}><boxGeometry args={[0.012, 0.4, 0.012]} /><meshBasicMaterial color="#bcd4ee" transparent opacity={0.55} /></mesh>)}</group>;
const Row = ({p, t}: {p: V; t: number}) => <group position={[p[0], p[1] + 0.06 * Math.sin(t * 2), p[2]]}>
  <B p={[0, 0.16, 0.45]} s={[2.9, 0.34, 0.14]} c="#8a5432" /><B p={[0, -0.14, 0.4]} s={[2.4, 0.3, 0.14]} c="#6e4026" /><B p={[0, 0.36, 0.45]} s={[3.05, 0.08, 0.2]} c="#e2b45a" />
  <B p={[0, 0.02, -0.45]} s={[2.9, 0.5, 0.14]} c="#7a4a2c" />{[-1.45, 1.45].map((x) => <B key={x} p={[x, 0.1, 0]} s={[0.16, 0.46, 1]} c="#8a5432" />)}</group>;

export const SetBefore: React.FC<P> = ({f}) => {
  const s = shotAt(f), n = s.name, t = f / 30, lf = s.lf;
  const is = (...a: string[]) => a.includes(n);
  const room = is('barel', 'muatan', 'pompa', 'air', 'uap');
  const deck = is('kosong', 'kapten', 'keluarga', 'awak', 'badai', 'teropong', 'naik', 'hilang', 'sekoci', 'tanya', 'komen');
  const open = is('judul', 'layar', 'ternyata', 'nasib', 'lenyap', 'akhir', 'newyork');
  const storm = is('badai', 'pergi');
  return <>
    {room && <Room />}
    {!room && <Sea t={t} amp={storm ? 0.28 : 0.09} col={storm ? '#2a5670' : '#2f86a6'} y={deck ? -1.3 : open ? 0 : -0.12} />}
    {deck && <Deck />}
    {open && <Ship p={[n === 'newyork' ? -2 + lf * 0.012 : 0, 0, 8]} t={t} />}
    {is('newyork') && <><B p={[0, 0.3, -6]} s={[50, 1, 5]} c="#8a6240" />
      {Array.from({length: 14}, (_, i) => { const h = 3 + (i * 37) % 6, x = -19 + i * 3; return <group key={i}><B p={[x, 0.8 + h / 2, -8]} s={[2.6, h, 2]} c={['#b0654f', '#c9996a', '#8a7a84', '#d9b07a'][i % 4]} />
        {Array.from({length: Math.floor(h)}, (_, k) => <B key={k} p={[x, 1.4 + k, -6.95]} s={[1.5, 0.5, 0.05]} c="#ffdf94" e={0.5} />)}</group>; })}
      <Sign text="NEW YORK" p={[0, 9.6, 8]} w={5} /></>}
    {is('judul') && lf >= W(n, 'Kapal') && <Sign text="MARY CELESTE  1872" p={[0, 10.4, 8]} w={6} />}
    {is('ternyata') && <Sign text="MARY CELESTE!" p={[0, 10.4, 8]} w={6} />}
    {is('nasib') && <Sign text="10 ORANG HILANG" p={[0, 10.4, 8]} w={6} />}
    {is('buka', 'jauh') && <><Row p={[n === 'jauh' ? -0.9 : 0, 0, 8]} t={t} /><Ship p={[3, -0.1, -14]} s={0.8} t={t} /></>}
    {is('pergi') && <><Row p={[0, 0, 8]} t={t} /><Ship p={[0.8, -0.1, 2]} s={0.6} t={t} /><Rain t={t} /></>}
    {is('badai') && <Rain t={t} />}
    {is('teropong') && <><Ship p={[3, -1.2, -14]} s={0.8} t={t} /><Sign text="DEI GRATIA" p={[-0.8, 2.6, 7]} w={1.8} /></>}
    {is('kapten') && lf >= W(n, 'Kapten') && <Sign text="KAPTEN BRIGGS" p={[0, 2.35, 7.3]} w={1.7} />}
    {is('awak') && lf >= W(n, 'Total') && <Sign text="10 ORANG" p={[0, 2.5, 6.8]} w={2.2} />}
    {is('hilang') && [-1, 0, 0.95].map((x, i) => lf >= W(n, ['Kaptennya', 'Istrinya', 'Bahkan'][i]) + (i === 2 ? 48 : 30) && <Q key={x} p={[x, 1.2 + 0.08 * Math.sin(t * 3 + i), 8]} />)}
    {is('tanya') && [-0.75, 0, 0.75].map((x, i) => <Q key={x} p={[x, 2.1 + 0.1 * Math.sin(t * 3 + i * 2), 7.8]} s={i === 1 ? 1.1 : 0.75} />)}
    {is('kosong') && lf >= W(n, 'Tidak') && <Q p={[0, 1.7, 8]} s={1.6} />}
    {is('komen') && <Sign text="APA TEORIMU?" p={[0, 2.35, 7.4]} w={2} />}
    {is('sekoci') && <>{[0, 1.3].map((x) => <group key={x}><C p={[x, 1.1, 6.5]} r1={0.07} r2={0.07} h={2.2} c="#3a3f4a" /><B p={[x, 2.2, 6.9]} s={[0.1, 0.1, 0.9]} c="#3a3f4a" />
      <C p={[x + 0.12 * Math.sin(t * 2 + x), 1.55, 7.3]} r1={0.018} r2={0.018} h={1.3} c="#d8c090" /></group>)}<Sign text="SEKOCI HILANG" p={[0.65, 2.75, 7]} w={2} /></>}
    {is('barel', 'muatan', 'uap') && <>{[0, 1, 2].map((r) => Array.from({length: 6 - r}, (_, i) => (n !== 'barel' || lf > (r * 6 + i) * 3) && <Barrel key={r + '-' + i} p={[-2 + i * 0.82 + r * 0.41, r * 0.9, 7]} />))}
      <Sign text={n === 'barel' ? '1.701 BAREL' : n === 'muatan' ? 'CUKUP 6 BULAN' : 'TEORI: UAP ALKOHOL'} p={[0, 3.35, 6.8]} w={2.6} /></>}
    {is('uap') && Array.from({length: 22}, (_, i) => { const u = (t * 0.25 + i / 22) % 1; return <mesh key={i} position={[-1.6 + (i % 5) * 0.8 + 0.15 * Math.sin(u * 9 + i), 0.9 + u * 2.6, 7.5]} scale={0.08 + u * 0.22}><sphereGeometry args={[1, 14, 10]} /><meshBasicMaterial color="#d8f0c4" transparent opacity={0.28} depthWrite={false} /></mesh>; })}
    {is('pompa') && <group><C p={[0, 0.65, 8.2]} r1={0.17} r2={0.26} h={1.3} c="#7a7f88" /><C p={[0, 1.33, 8.2]} r1={0.3} r2={0.3} h={0.12} c="#4c5058" />
      <C p={[0.45, 1.55, 8.2]} r1={0.05} r2={0.05} h={1.1} c="#3a3e46" r={[0, 0, -1]} /><C p={[0.7, 0.08, 8.3]} r1={0.08} r2={0.08} h={1.1} c="#5b5f68" r={[0, 0, 1.57]} />
      <mesh position={[0.9, 0.35, 8]} rotation={[-0.4, 0, 0]} castShadow><torusGeometry args={[0.28, 0.07, 10, 26]} /><Mat c="#b08640" /></mesh><Sign text="POMPA DIBONGKAR" p={[0, 2.4, 7]} w={2.4} /></group>}
    {is('air') && <><Barrel p={[-1.6, 0, 7.2]} /><Barrel p={[1.6, 0, 7]} s={0.9} />
      <mesh position={[0, 0.1 + 0.42 * Math.min(1, lf / 50), 8]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[12, 10]} /><meshStandardMaterial color="#2a8098" transparent opacity={0.82} roughness={0.25} /></mesh>
      <Sign text="1 METER AIR" p={[0, 2.8, 6.8]} w={2.4} /></>}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
