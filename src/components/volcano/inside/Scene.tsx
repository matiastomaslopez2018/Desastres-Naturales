'use client';
/*
 * El volcán por dentro (three.js): bloque de 16 × 16 km con el relieve real sin exagerar, que se abre con un
 * plano de corte y muestra la geología, los cuerpos de magma y lo que pasa en cada etapa. Ejes en `shaders.ts`.
 */
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import type { InsideMark, InsideStage } from '@/lib/volcano/study/types';
import { MODELS } from './models';
import { makeBolts } from './bolts';
import { makeSheet } from './sheet';
import * as S from './shaders';
import { blastVert } from './slide';

export type InsideProps = {
  dataUrl: string; model: string; stages: InsideStage[]; stage: number; cut: number; paused: boolean; labels: boolean;
  marks: (Omit<InsideMark, 'text'> & { text: string })[];
  onReady: () => void; onFail: () => void;
};

const HALF = 8;
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/** Ruido suave para deformar las mallas (los cuerpos reales no son elipsoides). */
const noise3 = (x: number, y: number, z: number) => Math.sin(x * 2.1 + 1.3 * Math.sin(y * 1.7)) * 0.5 + Math.sin(y * 3.3 + z * 1.9) * 0.3 + Math.sin(z * 4.7 + x * 3.1) * 0.2;

function puff() {
  const n = 128, c = document.createElement('canvas'); c.width = c.height = n;
  const g = c.getContext('2d')!; let s = 11; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let k = 0; k < 30; k++) {
    const a = r() * 6.283, d = Math.sqrt(r()) * n * 0.25, x = n / 2 + Math.cos(a) * d, y = n / 2 + Math.sin(a) * d, q = n * (0.1 + r() * 0.14);
    const f = g.createRadialGradient(x - q * 0.3, y - q * 0.35, 0, x, y, q); f.addColorStop(0, 'rgba(255,255,255,.75)'); f.addColorStop(0.55, 'rgba(205,205,205,.45)'); f.addColorStop(1, 'rgba(150,150,150,0)');
    g.fillStyle = f; g.fillRect(0, 0, n, n);
  }
  return new THREE.CanvasTexture(c);
}

async function loadHeights(url: string, n: number, off = 0) {
  const img = new Image(); img.src = url; await img.decode();
  const c = document.createElement('canvas'); c.width = c.height = n;
  const g = c.getContext('2d', { willReadFrequently: true })!; g.drawImage(img, 0, 0);
  const d = g.getImageData(0, 0, n, n).data, h = new Float32Array(n * n);
  for (let k = 0; k < n * n; k++) h[k] = (d[4 * k] * 256 + d[4 * k + 1] + d[4 * k + 2] / 256 - off) / 1000;
  return h;
}

type Flow = { set?: string; /** Ancho: 1 = el de siempre. */ w?: number; s0: number; q: number; p: [number, number][] };
const FLOW_R = 0.17;
const KIND = { mud: 0, lava: 1, ash: 2, water: 3 };
const flowOf = (s: InsideStage) => s.flow ?? (s.lahar ? 'mud' : null);
/** Va de 0 a 1 en `run` segundos, espera `rest` y vuelve a empezar. */
const cycle = (t: number, run: number, rest: number) => { const e = Math.min(1, (t % (run + rest)) / run); return e * e * (3 - 2 * e); };
/** Textura de los cauces: recorrido desde la salida (km), cercanía al centro y caudal. El ancho está exagerado para que se vea. */
function flowMask(paths: Flow[]) {
  const n = 1024, km = n / (2 * HALF), d = new Uint16Array(n * n * 4), near = new Float32Array(n * n).fill(1), H = THREE.DataUtils.toHalfFloat;
  for (const f of paths) {
    let s = f.s0; const w = Math.min(1, 0.35 + f.q * 0.16);
    for (let i = 1; i < f.p.length; i++) {
      const [x0, z0] = f.p[i - 1], [x1, z1] = f.p[i], len = Math.hypot(x1 - x0, z1 - z0), m = Math.max(1, Math.ceil(len / 0.012));
      for (let k = 0; k < m; k++) {
        const t = k / m, px = (HALF - x0 - (x1 - x0) * t) * km, py = (HALF - z0 - (z1 - z0) * t) * km, sk = s + len * t, R = (f.w ?? 1) * FLOW_R * (0.62 + 0.38 * smooth(0, 5, sk)) * km;
        for (let y = Math.max(0, Math.floor(py - R)); y <= Math.min(n - 1, py + R); y++) for (let x = Math.max(0, Math.floor(px - R)); x <= Math.min(n - 1, px + R); x++) {
          const e = Math.hypot(x + 0.5 - px, y + 0.5 - py) / R, o = y * n + x; if (e >= near[o]) continue;
          near[o] = e; d[4 * o] = H(sk); d[4 * o + 1] = H(1 - e); d[4 * o + 2] = H(w); d[4 * o + 3] = H(1);
        }
      }
      s += len;
    }
  }
  const tx = new THREE.DataTexture(d, n, n, THREE.RGBAFormat, THREE.HalfFloatType); tx.magFilter = tx.minFilter = THREE.LinearFilter; tx.flipY = false; tx.needsUpdate = true;
  return tx;
}

export default function InsideScene(props: InsideProps) {
  const wrap = useRef<HTMLDivElement>(null), box = useRef<HTMLDivElement>(null), ref = useRef(props);
  ref.current = props;

  useEffect(() => {
    const el = wrap.current!, marksEl = box.current!, P = ref.current, found = MODELS[P.model];
    if (!found) { P.onFail(); return; }
    const G3 = found, { top: TOP, bottom: BOTTOM, bodies: BODIES } = G3; let ventX = 0; const pathX = (y: number) => G3.pathX.js(y) + (G3.shift && ventX ? ventX * smooth(G3.shift[0], G3.shift[1], y) : 0);
    const small = el.clientWidth < 700 || matchMedia('(pointer: coarse)').matches, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: small, powerPreference: 'high-performance' }); } catch { P.onFail(); return; }
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.4 : 1.5));
    const dom = renderer.domElement; el.insertBefore(dom, el.firstChild);
    let alive = true, ready = false, visible = true, raf = 0, last = performance.now();
    const onLost = (e: Event) => { e.preventDefault(); if (alive) ref.current.onFail(); };
    dom.addEventListener('webglcontextlost', onLost);
    const trash: { dispose: () => void }[] = [renderer];
    const keep = <T extends { dispose: () => void }>(x: T) => { trash.push(x); return x; };

    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(36, 1, 0.02, 160);
    const controls = new OrbitControls(camera, dom);
    controls.enableDamping = true; controls.dampingFactor = 0.08; controls.minDistance = 0.3; controls.maxDistance = 90; controls.zoomSpeed = 0.7;
    // La rueda y un dedo hacia arriba o abajo mueven la página; el modelo se acerca con Ctrl + rueda o con dos dedos.
    controls.enableZoom = false; dom.style.touchAction = 'pan-y';
    const onWheel = (e: WheelEvent) => { controls.enableZoom = e.ctrlKey || e.metaKey; };
    dom.addEventListener('wheel', onWheel, { capture: true, passive: true });
    const fingers = new Set<number>();
    const fDown = (e: PointerEvent) => { if (e.pointerType === 'touch') { fingers.add(e.pointerId); controls.enableZoom = fingers.size > 1; } }, fUp = (e: PointerEvent) => { fingers.delete(e.pointerId); };
    dom.addEventListener('pointerdown', fDown, true); addEventListener('pointerup', fUp); addEventListener('pointercancel', fUp);

    const sunDir = new THREE.Vector3(-0.45, 0.62, 0.64).normalize();
    const hemi = new THREE.HemisphereLight(0xcfe0f2, 0x4a4238, 1.25), sun = new THREE.DirectionalLight(0xfff0dc, 3.0); sun.position.copy(sunDir).multiplyScalar(30);
    const fire = new THREE.PointLight(0xff6a1e, 0, 9, 1.4); fire.position.set(0, 3.5, 0.25); scene.add(hemi, sun, fire);

    const st0 = P.stages[P.stage];
    const u = {
      uTime: { value: 0 }, uCut: { value: P.cut }, uR: { value: 0.03 }, uNight: { value: st0.night }, uHeat: { value: 1 }, uPulse: { value: st0.pulse }, uLake: { value: st0.lake }, uMag: { value: st0.magma ?? st0.lake }, uFrost: { value: st0.frost ?? 0 }, uSun: { value: sunDir },
      uH: { value: null as THREE.Texture | null }, uH2: { value: null as THREE.Texture | null }, uWave: { value: -1 }, uWaveH: { value: 0 }, uWaveDir: { value: 0 }, uWaveAt: { value: new THREE.Vector2() }, uFlow: { value: null as THREE.Texture | null }, uLahar: { value: -1 }, uGlow: { value: 1 }, uSwell: { value: 0 },
      uKind: { value: 0 }, uGrow: { value: st0.growFrom ?? st0.grow ?? 1 }, uSpine: { value: st0.spine ?? 0 }, uAshfall: { value: st0.ashfall ?? 0 }, uIce: { value: st0.ice ?? 0 }, uEpoch: { value: st0.epoch ?? (G3.frames ? 4 : 2) }, uVentX: { value: st0.ventX ?? 0 }, uBulge: { value: st0.bulge ?? 0 }, uSag: { value: 0 }, uBurst: { value: -1 },
      uC: { value: BODIES.map((b) => new THREE.Vector4(...b.c, b.hot)) }, uT: { value: BODIES.map((b) => new THREE.Vector2(Math.cos(((b.tilt ?? 0) * Math.PI) / 180), Math.sin(((b.tilt ?? 0) * Math.PI) / 180))) }, uS: { value: BODIES.map((b) => new THREE.Vector3(...b.s)) },
    };
    const defs = (o: number) => ({ OCT: small ? o - 1 : o });

    // Fondo: degradé que oscurece de noche y hacia el interior.
    const bgU = { uNight: u.uNight, uDeep: { value: 0 } };
    const bg = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.ShaderMaterial({ uniforms: bgU, depthTest: false, depthWrite: false, vertexShader: S.bgVert, fragmentShader: S.bgFrag })));
    bg.frustumCulled = false; bg.renderOrder = -10; scene.add(bg);

    // Paredes del bloque y plano de corte: la misma roca.
    const rock = (face: number) => keep(new THREE.ShaderMaterial({ uniforms: { ...u, uFace: { value: face } }, defines: defs(5), vertexShader: S.rockVert, fragmentShader: S.rockFrag(G3), side: THREE.DoubleSide }));
    const cy = (TOP + BOTTOM) / 2, wall = keep(new THREE.PlaneGeometry(2 * HALF, TOP - BOTTOM)), mSide = rock(1);
    const section = new THREE.Mesh(wall, rock(0)); section.position.y = cy; scene.add(section);
    for (const [x, z, a] of [[HALF, 0, Math.PI / 2], [-HALF, 0, -Math.PI / 2], [0, -HALF, Math.PI], [0, HALF, 0]]) { const m = new THREE.Mesh(wall, mSide); m.position.set(x, cy, z); m.rotation.y = a; scene.add(m); }

    // Cuerpos de magma en relieve y los diques que los conectan.
    const magma = (hot: number, scale: number, oct: number, swell: { value: number } = { value: 0 }, z = 0) => keep(new THREE.ShaderMaterial({
      uniforms: { uTime: u.uTime, uCut: u.uCut, uHot: { value: hot }, uScale: { value: scale }, uSwell: swell, uZ: { value: z } }, defines: defs(oct), vertexShader: S.magmaVert, fragmentShader: S.magmaFrag }));
    const ico = keep(new THREE.SphereGeometry(1, small ? 48 : 96, small ? 28 : 56));
    const passing: THREE.Mesh[] = [];
    BODIES.forEach((b, k) => {
      const g = keep(ico.clone()), p = g.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), y = p.getY(i), z = p.getZ(i), f = 1 + 0.15 * noise3(x * 1.5 + k * 3, y * 1.5, z * 1.5 + k) + 0.05 * noise3(x * 5 + k, y * 4, z * 5);
        p.setXYZ(i, x * f * b.s[0], y * f * b.s[1], z * f * b.s[2]);
      }
      g.computeVertexNormals();
      const mesh = new THREE.Mesh(g, magma(b.swell ? 0.72 : 0.45 + 0.35 * b.hot, b.swell ? 2.2 : 1.5, 5, b.swell ? u.uSwell : undefined, b.c[2])); mesh.position.set(...b.c); mesh.rotation.z = ((b.tilt ?? 0) * Math.PI) / 180; scene.add(mesh); if (b.only) passing.push(mesh);
    });
    for (const { y0, y1, dx0, dx1, r, tip } of G3.dikes) {
      const pts = Array.from({ length: 9 }, (_, i) => { const t = i / 8, y = y0 + (y1 - y0) * t; return new THREE.Vector3(pathX(y) + dx0 + (dx1 - dx0) * t + 0.08 * Math.sin(i * 1.9 + y0), y, 0); });
      const line = new THREE.CatmullRomCurve3(pts), g = keep(new THREE.TubeGeometry(line, 60, r, 12)), p = g.attributes.position as THREE.BufferAttribute;
      if (tip) for (let j = 36; j <= 60; j++) { const c = line.getPointAt(j / 60), k = Math.sqrt(Math.max(0, (60 - j) / 24)); for (let i = j * 13; i < j * 13 + 13; i++) p.setXYZ(i, c.x + (p.getX(i) - c.x) * k, c.y + (p.getY(i) - c.y) * k, c.z + (p.getZ(i) - c.z) * k); }
      // Un dique es una lámina: angosto en el corte y más ancho hacia el fondo.
      for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setXYZ(i, p.getX(i) + 0.035 * noise3(y * 2.4, y, 1), y, p.getZ(i) * 2.5); }
      g.computeVertexNormals(); scene.add(new THREE.Mesh(g, magma(0.75, 2.6, 4)));
    }

    // Burbujas y pulsos de magma nuevo: suben por los diques, el reservorio y el conducto, y crecen al bajar la presión.
    const NB = small ? 150 : 260, bub = new THREE.InstancedMesh(keep(new THREE.SphereGeometry(1, 14, 10)), keep(new THREE.ShaderMaterial({ transparent: true, vertexShader: S.bubVert, fragmentShader: S.bubFrag })), NB);
    bub.frustumCulled = false; keep(bub); scene.add(bub);
    const seeds = Array.from({ length: NB }, (_, k) => [1, 2, 3, 4].map((a) => { const x = Math.sin(k * 12.9898 + a * 78.233) * 43758.5453; return x - Math.floor(x); }));
    const M = new THREE.Matrix4();

    // Lago de lava, pluma y fuente.
    const lake = G3.crater && G3.crust ? new THREE.Mesh(keep(new THREE.RingGeometry(0.0001, 1, 96, 40).rotateX(-Math.PI / 2)), keep(new THREE.ShaderMaterial({ uniforms: u, defines: defs(4), vertexShader: S.crustVert(G3.crater), fragmentShader: S.crustFrag, side: THREE.DoubleSide }))) : G3.crater && new THREE.Mesh(keep(new THREE.CircleGeometry(G3.crater.r1 + 0.002, 64).rotateX(-Math.PI / 2)), keep(new THREE.ShaderMaterial({ uniforms: u, defines: defs(4), vertexShader: S.lakeVert, fragmentShader: G3.acid ? S.acidFrag(G3.crater) : S.lakeFrag(G3.crater) }))); if (lake) { lake.position.y = G3.crust ? 0 : st0.lake; lake.frustumCulled = !G3.crust; scene.add(lake); }
    const pools = (G3.pools ?? []).map((q) => { const m = new THREE.Mesh(keep(new THREE.CircleGeometry(q.r, 40).rotateX(-Math.PI / 2)), keep(new THREE.ShaderMaterial({ uniforms: { ...u, uCol: { value: new THREE.Vector3(...q.color) } }, defines: defs(3), vertexShader: S.lakeVert, fragmentShader: S.poolFrag }))); m.position.set(q.at[0], q.y, q.at[1]); m.visible = false; scene.add(m); return m; });
    const points = (n: number, uniforms: Record<string, THREE.IUniform>, v: string, f: string, add: boolean, order: number) => {
      const g = keep(new THREE.BufferGeometry()), a = new Float32Array(n * 4); let s = 5; for (let i = 0; i < a.length; i++) { s = (s * 16807) % 2147483647; a[i] = s / 2147483647; }
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('seed', new THREE.BufferAttribute(a, 4));
      const m = new THREE.Points(g, keep(new THREE.ShaderMaterial({ uniforms, vertexShader: v, fragmentShader: f, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending }))); m.frustumCulled = false; m.renderOrder = order; scene.add(m);
    };
    // Bocas alineadas de una fisura: cada partícula sale de una.
    const plU = { uFis: { value: Array.from({ length: 6 }, () => new THREE.Vector3()) }, uFisN: { value: 0 }, uTime: u.uTime, uBurst: u.uBurst, uNight: u.uNight, uScale: { value: 800 }, uTop: { value: st0.plumeKm }, uAmt: { value: st0.plume }, uAsh: { value: st0.ash }, uWarm: { value: st0.cold ? 0 : 1 }, uLife: { value: 16 }, uVent: { value: new THREE.Vector3() }, uWind: { value: new THREE.Vector2(...(G3.wind ?? [-1, 0])) }, map: { value: keep(puff()) } };
    const uBig = { value: 1 };
    let spray: ((head: number) => void) | null = null; let pickFlow: ((k?: string) => void) | null = null, flowSet = P.stages[P.stage].flowSet, flowSize = 1;
    const foU = { uFis: plU.uFis, uFisN: plU.uFisN, uTime: u.uTime, uBurst: u.uBurst, uFrom: { value: new THREE.Vector3() }, uScale: plU.uScale, uAmt: { value: 0 }, uTopF: { value: 0.05 } };
    const bolts = makeBolts(scene, keep); let sheet: ReturnType<typeof makeSheet> | null = null;
    points(small ? 700 : 1500, plU, S.plumeVert, S.plumeFrag, false, 5); points(small ? 2500 : 6000, foU, S.fountVert, S.fountFrag, true, 6);

    // Explosión lateral: sale cuando el derrumbe destapa el magma.
    const blU = { uTime: u.uTime, uScale: plU.uScale, uH: u.uH, uVent: { value: new THREE.Vector3(...(G3.epochs?.slide?.crypto.c ?? [0, 0, 0])) }, uFront: { value: 0 }, uFade: { value: 0 }, map: plU.map };
    if (G3.epochs?.slide) points(small ? 1300 : 3200, blU, blastVert, S.plumeFrag, false, 5);

    let seaCut: THREE.Mesh | null = null; const seas: THREE.Mesh[] = [];
    // Terreno: grilla más densa hacia el cráter.
    (async () => {
      const meta = (await (await fetch(`${P.dataUrl}/block.json`)).json()) as { n: number; offset?: number; before?: { half: number } }, n = meta.n, three = !!G3.epochs;
      const [h, map, flows] = await Promise.all([loadHeights(`${P.dataUrl}/block.png`, n, meta.offset), new THREE.TextureLoader().loadAsync(`${P.dataUrl}/block.jpg`).then((t) => { if (alive) return keep(t); t.dispose(); return t; }),
        P.stages.some(flowOf) ? fetch(`${P.dataUrl}/flows.json`).then((r) => r.json() as Promise<{ paths: Flow[] }>) : { paths: [] as Flow[] }]);
      if (!alive) return;
      map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = renderer.capabilities.getMaxAnisotropy();
      // Con domo se cargan dos relieves: el de hoy (rojo) y el de antes (verde), que solo cambia en el recuadro central.
      const hb = (G3.dome || three) && meta.before ? h.slice() : null, hp = three ? h.slice() : null;
      for (const [to, file] of [[hb, 'before'], [hp, 'pit']] as const) if (to) {
        const H = meta.before!.half, w = 2 * H + 1, o = (n - 1) / 2 - H, b = await loadHeights(`${P.dataUrl}/${file}.png`, w); if (!alive) return;
        for (let j = 0; j < w; j++) to.set(b.subarray(j * w, (j + 1) * w), (j + o) * n + o);
      }
      // Con `frames`: el relieve de base es el cuadro 2 y los demás vienen como diferencia.
      const fr = G3.frames ? await Promise.all([0, 1, 3, 4].map((k) => loadHeights(`${P.dataUrl}/f${k}.png`, n, meta.offset))) : null; if (!alive) return;
      if (fr) {
        const a = new Uint16Array(n * n * 4), b = new Uint16Array(n * n), H = THREE.DataUtils.toHalfFloat;
        for (let k = 0; k < h.length; k++) { a[4 * k] = H(h[k] + fr[0][k]); a[4 * k + 1] = H(h[k] + fr[1][k]); a[4 * k + 2] = H(h[k]); a[4 * k + 3] = H(h[k] + fr[2][k]); b[k] = H(h[k] + fr[3][k]); }
        for (const [d, fmt, to] of [[a, THREE.RGBAFormat, u.uH], [b, THREE.RedFormat, u.uH2]] as const) { const t = keep(new THREE.DataTexture(d, n, n, fmt, THREE.HalfFloatType)); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; to.value = t; }
      }
      // Con `slide.mid`: relieves medidos entre el derrumbe y hoy.
      if (G3.epochs?.slide?.mid) {
        const mid = await Promise.all([1, 2, 3].map((k) => loadHeights(`${P.dataUrl}/m${k}.png`, n))), d = new Uint16Array(n * n * 4); if (!alive) return;
        for (let k = 0; k < h.length; k++) for (let c = 0; c < 3; c++) d[4 * k + c] = THREE.DataUtils.toHalfFloat(mid[c][k]);
        const t = keep(new THREE.DataTexture(d, n, n, THREE.RGBAFormat, THREE.HalfFloatType)); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; u.uH2.value = t;
      }
      const ch = hp ? 4 : hb ? 2 : 1, half = new Uint16Array(n * n * ch); for (let k = 0; k < h.length; k++) { half[ch * k] = THREE.DataUtils.toHalfFloat(h[k]); if (hb) half[ch * k + 1] = THREE.DataUtils.toHalfFloat(hb[k]); if (hp) half[ch * k + 2] = THREE.DataUtils.toHalfFloat(hp[k]); }
      const ht = keep(new THREE.DataTexture(half, n, n, hp ? THREE.RGBAFormat : hb ? THREE.RGFormat : THREE.RedFormat, THREE.HalfFloatType)); ht.magFilter = ht.minFilter = THREE.LinearFilter; ht.needsUpdate = true; if (!fr) u.uH.value = ht;
      const masks = new Map([...new Set(flows.paths.map((f) => f.set))].map((k) => [k, keep(flowMask(flows.paths.filter((f) => f.set === k)))])); pickFlow = (k) => { u.uFlow.value = masks.get(k) ?? blank; };
      const blank = masks.size ? [...masks.values()][0] : keep(flowMask([])); pickFlow(st0.flowSet);
      const G = small ? 300 : 460, geo = keep(new THREE.PlaneGeometry(1, 1, G, G)), p = geo.attributes.position as THREE.BufferAttribute;
      const warp = (t: number) => HALF * (0.17 * t + 0.83 * t * t * t);
      const cub = (a: number, b: number, c: number, d: number, t: number) => b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
      const holes = S.cratersOf(G3);
      const raw = (h: Float32Array, x: number, z: number) => {
        const fx = ((HALF - x) / 16) * (n - 1), fy = ((HALF - z) / 16) * (n - 1), i = Math.min(n - 2, Math.floor(fx)), j = Math.min(n - 2, Math.floor(fy));
        const g = (a: number, b: number) => h[Math.max(0, Math.min(n - 1, b)) * n + Math.max(0, Math.min(n - 1, a))];
        const r = [-1, 0, 1, 2].map((q) => cub(g(i - 1, j + q), g(i, j + q), g(i + 1, j + q), g(i + 2, j + q), fx - i));
        return cub(r[0], r[1], r[2], r[3], fy - j);
      };
      const hAt = (x: number, z: number, from = h, carve = !three) => {
        let y = raw(from, x, z); if (!carve) return y;
        for (const c of holes) { const R = Math.hypot(x - c.at[0], z - c.at[1]); if (R < c.r) y = Math.min(y, c.floor + (c.rim - c.floor) * smooth(c.r0, c.r1, R + 0.006 * noise3(x * 70, z * 70, 1))); }
        return y;
      };
      for (let j = 0; j <= G; j++) for (let i = 0; i <= G; i++) { const x = warp(1 - (2 * i) / G), z = warp(1 - (2 * j) / G); p.setXYZ(j * (G + 1) + i, x, hAt(x, z), z); }
      // Con x hacia el oeste los triángulos pueden quedar al revés: si la normal apunta hacia abajo, se da vuelta el orden.
      geo.computeVertexNormals(); const nn = geo.attributes.normal as THREE.BufferAttribute;
      if (nn.getY(Math.floor(G / 4) * (G + 2)) < 0) { const ix = geo.index!; for (let k = 0; k < ix.count; k += 3) { const a = ix.getX(k); ix.setX(k, ix.getX(k + 1)); ix.setX(k + 1, a); } geo.computeVertexNormals(); }
      if (hb) {
        // Altura y normal anteriores en cada vértice, para mezclarlas en la placa de video.
        const g2 = geo.clone(), q = g2.attributes.position as THREE.BufferAttribute, yb = new Float32Array(q.count);
        for (let k = 0; k < q.count; k++) { yb[k] = hAt(q.getX(k), q.getZ(k), hb, three); q.setY(k, yb[k]); }
        if (hp) {
          for (let k = 0; k < q.count; k++) q.setY(k, raw(hp, q.getX(k), q.getZ(k)));
          g2.computeVertexNormals(); geo.setAttribute('yp', new THREE.BufferAttribute(Float32Array.from({ length: q.count }, (_, k) => q.getY(k)), 1)); geo.setAttribute('np', (g2.attributes.normal as THREE.BufferAttribute).clone());
          for (let k = 0; k < q.count; k++) q.setY(k, yb[k]);
        }
        g2.computeVertexNormals(); geo.setAttribute('yb', new THREE.BufferAttribute(yb, 1)); geo.setAttribute('nb', g2.attributes.normal); g2.dispose();
      }
      const mat = keep(new THREE.MeshStandardMaterial({ map, roughness: 0.94, metalness: 0, side: THREE.DoubleSide })); mat.defines = { ...mat.defines, ...defs(5) };
      const map2 = G3.frames?.photo2 ? keep(await new THREE.TextureLoader().loadAsync(`${P.dataUrl}/photo2.jpg`)) : null; if (!alive) return; if (map2) { map2.colorSpace = THREE.SRGBColorSpace; map2.anisotropy = map.anisotropy; }
      mat.onBeforeCompile = (sh) => {
        if (map2) sh.uniforms.uPhoto2 = { value: map2 };
        Object.assign(sh.uniforms, { uCut: u.uCut, uTime: u.uTime, uLahar: u.uLahar, uFlow: u.uFlow, uNight: u.uNight, uGlow: u.uGlow, uKind: u.uKind, uAshfall: u.uAshfall, uIce: u.uIce, uGrow: u.uGrow, uSpine: u.uSpine, uPulse: u.uPulse, uEpoch: u.uEpoch, uBulge: u.uBulge, uH: u.uH, uH2: u.uH2 });
        sh.vertexShader = S.terrainVertPars(G3) + '\n' + sh.vertexShader.replace('#include <beginnormal_vertex>', S.terrainNormal(G3)).replace('#include <begin_vertex>', S.terrainVert(G3));
        sh.fragmentShader = S.terrainPars(G3) + '\n' + sh.fragmentShader.replace('#include <map_fragment>', S.terrainMap(G3)).replace('#include <emissivemap_fragment>', S.terrainEmis(G3));
      };
      const ground = new THREE.Mesh(geo, mat); ground.frustumCulled = !fr; scene.add(ground);
      if (G3.sheet) { sheet = makeSheet(G3.sheet, (x, z) => hAt(x, z), u.uTime, keep); scene.add(sheet.group); }
      if (fr) {
        // El mar: superficie con olas y las caras de agua del corte y de las paredes.
        const sg = keep(new THREE.PlaneGeometry(16, 16, small ? 160 : 280, small ? 160 : 280)); sg.rotateX(-Math.PI / 2);
        const sea = new THREE.Mesh(sg, keep(new THREE.ShaderMaterial({ uniforms: u, defines: defs(4), vertexShader: S.seaVert(G3), fragmentShader: S.seaFrag(G3), transparent: true, side: THREE.DoubleSide }))); sea.frustumCulled = false; sea.renderOrder = 2; scene.add(sea); seas.push(sea);
        const deep = G3.frames?.deep ?? 0.42, wg = keep(new THREE.PlaneGeometry(16, deep + 0.18)), face = (k: number) => keep(new THREE.ShaderMaterial({ uniforms: { ...u, uFace: { value: k } }, defines: defs(4), vertexShader: S.rockVert, fragmentShader: S.seaWallFrag(G3), transparent: true, side: THREE.DoubleSide })), fs = face(1);
        const cutSea = new THREE.Mesh(wg, face(0)); cutSea.position.y = 0.09 - deep / 2; cutSea.renderOrder = 3; scene.add(cutSea); seas.push(cutSea); seaCut = cutSea;
        for (const [x, z, a] of [[HALF, 0, Math.PI / 2], [-HALF, 0, -Math.PI / 2], [0, -HALF, Math.PI], [0, HALF, 0]]) { const m = new THREE.Mesh(wg, fs); m.position.set(x, 0.09 - deep / 2, z); m.rotation.y = a; m.renderOrder = 3; scene.add(m); seas.push(m); }
      }

      // Frente de cada lahar: partículas repartidas detrás de la punta, sobre el cauce. Los tramos cortos no llevan.
      const runs = flows.paths.map((f) => { let s = f.s0; const acc = f.p.map((c, i) => (s += i ? Math.hypot(c[0] - f.p[i - 1][0], c[1] - f.p[i - 1][1]) : 0)); return { ...f, acc, y: f.p.map((c) => Math.max(fr ? 0 : -9, hAt(c[0], c[1]))), yp: hp ? f.p.map((c) => raw(hp, c[0], c[1])) : null }; }).filter((f) => f.p.length > 30);
      const per = small ? 40 : 90, N = runs.length * per;
      if (N) {
        const pos = new THREE.BufferAttribute(new Float32Array(N * 3), 3), kind = new THREE.BufferAttribute(new Float32Array(N * 2), 2), g = keep(new THREE.BufferGeometry()); g.setAttribute('position', pos); g.setAttribute('kind', kind);
        const pts = new THREE.Points(g, keep(new THREE.ShaderMaterial({ uniforms: { map: plU.map, uScale: plU.uScale, uBig }, vertexShader: S.sprayVert, fragmentShader: S.sprayFrag, transparent: true, depthWrite: false }))); pts.frustumCulled = false; pts.renderOrder = 4; pts.visible = false; scene.add(pts);
        const rnd = (k: number) => { const x = Math.sin(k * 12.9898) * 43758.5453; return x - Math.floor(x); };
        spray = (head) => {
          const ash = u.uKind.value === KIND.ash; uBig.value = ash ? 4.2 * flowSize : 1; pts.visible = head > 0 && (ash || u.uKind.value === KIND.mud); if (!pts.visible) return;
          runs.forEach((f, a) => {
            let i = 1; const Y = f.yp && u.uEpoch.value < 1.5 ? f.yp : f.y, off = f.set !== flowSet;
            for (let b = 0; b < per; b++) {
              const o = a * per + b, r1 = rnd(o + 1), r2 = rnd(o * 1.7 + 5), r3 = rnd(o * 2.3 + 9), s = head - (ash ? 1.5 : 0.45) * ((b / per) ** 1.6) - (ash ? 0.35 * r3 * r3 : 0), far = b / per;
              if (off || s <= f.s0 || s >= f.acc[f.acc.length - 1]) { kind.setY(o, 0); continue; }
              while (i < f.acc.length - 1 && f.acc[i] < s) i++; while (i > 1 && f.acc[i - 1] > s) i--;
              const t = (s - f.acc[i - 1]) / (f.acc[i] - f.acc[i - 1] || 1), [x0, z0] = f.p[i - 1], [x1, z1] = f.p[i], L = Math.hypot(x1 - x0, z1 - z0) || 1, side = (r1 - 0.5) * (ash ? 0.3 * flowSize : 0.17) * (f.w ?? 1);
              const hop = Math.abs(Math.sin(clock * (3 + 5 * r2) + r3 * 6.3));
              pos.setXYZ(o, x0 + (x1 - x0) * t - ((z1 - z0) / L) * side, Y[i - 1] + (Y[i] - Y[i - 1]) * t + (ash ? 0.03 * flowSize + 0.5 * flowSize * r2 * far * (0.7 + 0.3 * hop) : 0.012 + 0.055 * hop * (1 - far)), z0 + (z1 - z0) * t + ((x1 - x0) / L) * side);
              kind.setXY(o, r3 > 0.45 || (ash && flowSize < 1) ? 1 : 0, (1 - far) ** 0.7);
            }
          });
          pos.needsUpdate = kind.needsUpdate = true;
        };
      }
      ready = true; ref.current.onReady();
    })().catch(() => { if (alive) ref.current.onFail(); });

    // Resplandor: solo en computadoras.
    let comp: EffectComposer | null = null;
    if (!small) {
      comp = keep(new EffectComposer(renderer, keep(new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 })))); comp.addPass(new RenderPass(scene, camera));
      comp.addPass(keep(new UnrealBloomPass(new THREE.Vector2(4, 4), 0.3, 0.5, 1.0))); comp.addPass(keep(new OutputPass()));
    }
    let aspect = 1;
    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; aspect = w / h;
      renderer.setSize(w, h); comp?.setPixelRatio(renderer.getPixelRatio()); comp?.setSize(w, h); camera.aspect = aspect; camera.updateProjectionMatrix();
      plU.uScale.value = (h * renderer.getPixelRatio()) / (2 * Math.tan((camera.fov * Math.PI) / 360));
    };
    const ro = new ResizeObserver(resize); ro.observe(el); resize();
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) { last = before = performance.now(); slow = 16; raf = requestAnimationFrame(frame); } }); io.observe(el);

    // En pantallas angostas la cámara se aleja para que entre lo mismo.
    const pose = (s: InsideStage) => { const t = new THREE.Vector3(...s.target), c = new THREE.Vector3(...s.cam).sub(t).multiplyScalar(Math.max(1, (s.fit ?? 1.25) / aspect)); return { t, c: c.add(t) }; };
    let cur = P.stage, fly = 1, fromC = new THREE.Vector3(), fromT = new THREE.Vector3(), since = 0, clock = 0, slow = 16, before = performance.now(), count = 0, ratio = renderer.getPixelRatio();
    { const q = pose(st0); camera.position.copy(q.c); controls.target.copy(q.t); }
    controls.addEventListener('start', () => { fly = 1; });
    const v3 = new THREE.Vector3();

    function frame(now: number) {
      raf = 0; if (!alive || !visible) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now; const p = ref.current, s = p.stages[p.stage];
      if (p.stage !== cur) { cur = p.stage; since = 0; if (G3.frames && Math.abs(u.uEpoch.value - (s.epoch ?? 4)) > 1.01) u.uEpoch.value = s.epochFrom ?? s.epoch ?? 4; fly = still ? 0.999 : 0; fromC = camera.position.clone(); fromT = controls.target.clone(); }
      if (!p.paused) { clock += dt; since += dt; }
      const k = still ? 1 : 1 - Math.exp(-dt * 2.6), mv = (o: { value: number }, x: number) => { o.value += (x - o.value) * k; };
      if (fly < 1) {
        fly = Math.min(1, fly + dt / 2.4); const e = fly * fly * fly * (fly * (6 * fly - 15) + 10), q = pose(s);
        // La distancia se interpola en escala logarítmica: el acercamiento se siente parejo de 30 km a 400 m.
        const d0 = fromC.distanceTo(fromT), d1 = q.c.distanceTo(q.t), d = Math.exp(Math.log(d0) + (Math.log(d1) - Math.log(d0)) * e);
        controls.target.lerpVectors(fromT, q.t, d0 > d1 ? 1 - Math.pow(1 - e, 2.2) : Math.pow(e, 2.2));
        v3.copy(fromC).sub(fromT).normalize().lerp(q.c.clone().sub(q.t).normalize(), e).normalize(); camera.position.copy(controls.target).addScaledVector(v3, d);
      }
      controls.update(dt);
      // Si el equipo no llega a unos 33 cuadros por segundo, se baja la resolución de a poco.
      if (now - before < 250) slow += (now - before - slow) * 0.05; else count = 0;
      before = now;
      if (++count > 50 && ready) { count = 0; if (slow > 30 && ratio > 0.8) { ratio = Math.max(0.8, ratio * 0.82); renderer.setPixelRatio(ratio); resize(); } }
      const dist = camera.position.distanceTo(controls.target);
      u.uTime.value = clock; u.uCut.value += (p.cut - u.uCut.value) * (still ? 1 : 1 - Math.exp(-dt * 3.2)); if (Math.abs(p.cut - u.uCut.value) < 0.002) u.uCut.value = p.cut;
      section.position.z = u.uCut.value; if (seaCut) seaCut.position.z = u.uCut.value + 0.001; u.uR.value = Math.max(0.03, Math.min(0.13, dist * 0.0052));
      mv(u.uNight, s.night); mv(u.uPulse, s.pulse); mv(u.uSpine, s.spine ?? 0); mv(u.uAshfall, s.ashfall ?? 0); mv(u.uIce, s.ice ?? 0); mv(u.uVentX, s.ventX ?? 0); ventX = u.uVentX.value;
      if (s.lakeFrom === undefined || still) mv(u.uLake, s.lake); else u.uLake.value = s.lakeFrom + (s.lake - s.lakeFrom) * cycle(since, 9, s.growFrom === undefined ? 3 : 6);
      // Con lago ácido el magma tiene su propia altura; si no, llega hasta el lago de lava.
      if (!G3.acid) u.uMag.value = u.uLake.value; else { const to = s.magma ?? G3.conduit.bottom; if (s.magmaFrom === undefined || still) mv(u.uMag, to); else u.uMag.value = s.magmaFrom + (to - s.magmaFrom) * cycle(since, 9, 3); mv(u.uFrost, s.frost ?? 0); }
      mv(u.uSag, s.lakeFrom !== undefined && s.lakeFrom > s.lake ? 1 : 0); u.uBurst.value = s.burst ? since % s.burst : -1;
      if (s.growFrom === undefined || still) mv(u.uGrow, s.grow ?? 1); else u.uGrow.value = s.growFrom + ((s.grow ?? 1) - s.growFrom) * cycle(since, 11, 4);
      if (s.bulgeFrom === undefined || still) mv(u.uBulge, s.bulge ?? 0); else u.uBulge.value = s.bulgeFrom + ((s.bulge ?? 0) - s.bulgeFrom) * cycle(since, 9, 3);
      // El hundimiento avanza a sacudidas; el llenado y el derrumbe de una ladera, parejos.
      if (s.epochFrom === undefined || still) { const to = s.epoch ?? (G3.frames ? 4 : 2); mv(u.uEpoch, to); if (Math.abs(u.uEpoch.value - to) < 0.004) u.uEpoch.value = to; }
      else if (G3.frames) { const to = s.epoch ?? 4, run = s.epochRun ?? 12, x = Math.min(1, (since % (run + (s.epochRest ?? 6))) / run); u.uEpoch.value = s.epochFrom + (to - s.epochFrom) * x; }
      else { const sl = (s.epoch ?? 2) <= 1 && G3.epochs?.slide, e = sl ? Math.min(1, (since % 21) / 17) : G3.epochs?.slide?.mid ? Math.min(1, (since % 23) / 18) : cycle(since, 13, 4), g = e * 14, q = (s.epoch ?? 2) > 1 || G3.epochs?.slide || G3.epochs?.lava ? e : Math.min(1, (Math.floor(g) + smooth(0.7, 1, g % 1)) / 14); u.uEpoch.value = s.epochFrom + ((s.epoch ?? 2) - s.epochFrom) * q; }
      { const x = u.uEpoch.value; blU.uFront.value = s.blast ? (still ? 6.5 : 8.5 * Math.max(0, (x - 0.2) / 0.8) ** 0.85) : blU.uFront.value; mv(blU.uFade, s.blast ? 1 : 0); }
      sheet?.tick(s.sheet ? 1 : 0, still || !s.sheet ? 1 : cycle(since, 13, 4), k);
      seas.forEach((m) => { m.visible = !s.dry; }); pools.forEach((m) => { m.visible = !!s.pools; });
      { const w = s.wave; u.uWaveH.value = w && !still ? w.h : 0; if (w) { const T = since % w.every; u.uWave.value = T - w.at; u.uWaveDir.value = w.dir ?? 0; u.uWaveAt.value.set(...w.from); } else u.uWave.value = -1; }
      plU.uFisN.value = s.fissure?.length ?? 0; s.fissure?.slice(0, 6).forEach((q, i) => plU.uFis.value[i].set(...q));
      const top = G3.crater && !G3.crust && !G3.acid ? G3.crater.rim - 0.075 : u.uLake.value; if (s.from) { plU.uVent.value.set(...s.from); foU.uFrom.value.set(...s.from); } else { plU.uVent.value.set(0, top, 0); foU.uFrom.value.set(0, u.uLake.value, 0); } mv(plU.uTop, s.plumeKm); mv(plU.uAmt, s.plume); mv(plU.uAsh, s.ash); plU.uWarm.value = s.cold ? 0 : 1; mv(foU.uTopF, s.fountKm); mv(foU.uAmt, s.fount); mv(u.uGlow, s.fissure || (G3.acid && u.uMag.value < G3.crater!.floor - 0.02) ? 0 : 0.6 + 1.6 * s.pulse + 1.4 * s.night);
      u.uSwell.value = s.swell * (0.5 - 0.5 * Math.cos(since * 0.9)); for (const m of passing) m.visible = s.swell > 0; if (lake) { if (!G3.crust) lake.position.y = u.uLake.value + 0.0015; lake.visible = !G3.epochs || u.uEpoch.value < 0.5; }
      const fl = flowOf(s), end = s.flowKm ?? 19, sp = fl === 'lava' ? 0.45 : 0.95; if (fl) { u.uKind.value = KIND[fl]; flowSize = s.flowSize ?? 1; if (flowSet !== s.flowSet) { flowSet = s.flowSet; pickFlow?.(flowSet); } }
      u.uLahar.value = fl ? Math.min(end, (since * sp) % (end + (s.flowKm ? 4 * sp : 0))) : -1; spray?.(u.uLahar.value);
      mv(bgU.uDeep, p.cut < 4 && s.night < 0.5 && dist > 0.9 ? 1 : 0);
      hemi.intensity = 1.25 * (1 - 0.86 * u.uNight.value); sun.intensity = 3.0 * (1 - 0.93 * u.uNight.value); const fm = s.fissure?.[s.fissure.length >> 1]; if (fm) fire.position.set(fm[0], fm[1] + 0.8 * s.fountKm, fm[2] + 0.12); else if ((G3.epochs || G3.frames) && s.from) fire.position.set(s.from[0], s.from[1] + 0.8 * s.fountKm, s.from[2] + 0.12); else if (G3.crust) fire.position.set(0, u.uLake.value + 0.5 * s.fountKm + 0.1, 0.12); fire.intensity = (G3.epochs || G3.frames || G3.crust ? 5 : 34) * (s.burst ? Math.exp(-(since % s.burst) / 1.6) : 1) * foU.uAmt.value * Math.min(1, foU.uTopF.value) * u.uNight.value * (0.85 + 0.15 * Math.sin(clock * 13));
      const open = u.uCut.value < 0.4, bs = Math.max(0.0036, Math.min(0.05, dist * 0.0021));
      for (let i = 0; i < NB; i++) {
        const q = seeds[i], deepB = i % 5 < 2, sp = deepB ? 0.035 : 0.055 * (1 + 2.4 * u.uPulse.value), a = (q[0] + clock * sp) % 1;
        // Un 40 % viene de la zona profunda; el resto recorre el conducto.
        const y = deepB ? G3.bubbles.from + G3.bubbles.rise * a : G3.bubbles.conduit + (u.uMag.value - G3.bubbles.conduit) * a, near = smooth(-1.2, 2.7, y), rad = deepB ? 0.05 : u.uR.value * 0.62;
        const x = pathX(y) + (q[1] - 0.5) * 2 * rad + (deepB ? 0.25 * (1 - a) : 0), size = open ? bs * (0.32 + 0.9 * q[3]) * (deepB ? 0.8 + 0.5 * a : 0.5 + 1.15 * near) : 0;
        M.makeScale(size, size * (1 + 0.35 * near), size).setPosition(x, y, deepB ? 0.2 : 0.004 + size * 0.4); bub.setMatrixAt(i, M);
      }
      bub.instanceMatrix.needsUpdate = true;
      bolts(!!s.bolts && fly > 0.6, clock, still, plU.uVent.value, plU.uTop.value, camera.position, G3.wind ?? [-1, 0]);
      if (ready) { if (comp) comp.render(); else renderer.render(scene, camera); }

      // Rótulos: se proyectan y se ocultan los que salen del cuadro.
      const W = el.clientWidth, Hh = el.clientHeight;
      p.marks.forEach((m, i) => {
        const n = marksEl.children[i] as HTMLElement | undefined; if (!n) return;
        v3.set(...m.at).project(camera); const x = (v3.x * 0.5 + 0.5) * W, y = (-v3.y * 0.5 + 0.5) * Hh, w = n.offsetWidth;
        const on = ready && p.labels && m.stages.includes(p.stage) && fly > 0.85 && v3.z < 1 && y > 10 && y < Hh - 10 && (m.side === 'r' ? x > 0 && x + w < W : x - w > 0 && x < W) && (s.cut > 4 ? u.uCut.value > 4 : open);
        n.style.opacity = on ? '1' : '0'; n.style.transform = `translate(${Math.round(m.side === 'r' ? x : x - w)}px,${Math.round(y)}px) translateY(-50%)`;
      });
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => {
      alive = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); controls.dispose(); removeEventListener('pointerup', fUp); removeEventListener('pointercancel', fUp);
      dom.removeEventListener('webglcontextlost', onLost); trash.reverse().forEach((x) => x.dispose()); dom.remove();
    };
  }, [props.dataUrl, props.model]);

  return (
    <div className="vin-3d" ref={wrap}>
      <div ref={box} aria-hidden="true">{props.marks.map((m, i) => <span key={i} className={`vin-mark ${m.side} k-${m.kind}`}><i />{m.text}</span>)}</div>
    </div>
  );
}
