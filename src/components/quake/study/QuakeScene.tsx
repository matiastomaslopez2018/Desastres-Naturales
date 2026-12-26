'use client';
/*
 * Terremoto de subducción por dentro (three.js): bloque con el relieve y el fondo del mar reales, que se corta por
 * latitud y cuya placa de arriba se levanta para ver la falla. Las medidas de cada sismo vienen en `block`. Ejes en `geometry.ts`.
 */
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { GeoAt, QuakeBlock, QuakeMark, QuakeStage } from '@/lib/quake/study/types';
import { type BlockMeta, makeGeo, PER_M, type Shock, Y } from './geometry';
import { makeShaders } from './shaders';
import { makeWave, type Wave } from './wave';

export type QuakeSceneProps = {
  dataUrl: string; block: QuakeBlock; stages: QuakeStage[]; stage: number; cut: number; lift: number; paused: boolean; labels: boolean; bars: GeoAt[];
  marks: (Omit<QuakeMark, 'text'> & { text: string })[];
  /** Texto del contador: km de falla rotos, segundos de rotura y minutos de tsunami. */ hud: { broke: string; time: string; wave: string; fall: string };
  onReady: () => void; onFail: () => void;
};
const LIFT = 1.7;
export const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export async function pixels(url: string) {
  const img = await new THREE.ImageLoader().loadAsync(url), c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
  const g = c.getContext('2d', { willReadFrequently: true })!; g.drawImage(img, 0, 0); return g.getImageData(0, 0, c.width, c.height).data;
}

export default function QuakeScene(props: QuakeSceneProps) {
  const box = useRef<HTMLDivElement>(null), hud = useRef<HTMLParagraphElement>(null), P = useRef(props);
  useEffect(() => { P.current = props; });
  useEffect(() => {
    const el = box.current!, p0 = P.current, B = p0.block, { HX, HZ, X, Z } = makeGeo(B), S = makeShaders(B), [WX, WZ] = B.wave, STAR = B.star, way = B.rupture, IN = -B.sea; let alive = true, raf = 0, visible = true, ready = false;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch { p0.onFail(); return; }
    const trash: { dispose: () => void }[] = [renderer], keep = <T extends { dispose: () => void }>(x: T) => { trash.push(x); return x; };
    const small = el.clientWidth < 700, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.75 : 2)); renderer.setClearColor(0x000000, 0); renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    const dom = renderer.domElement; el.prepend(dom);
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(34, 1, 0.05, 120), controls = new OrbitControls(camera, dom);
    controls.enableDamping = true; controls.enablePan = false; controls.minDistance = 2; controls.maxDistance = 34; controls.maxPolarAngle = 1.62; controls.enableZoom = false; dom.style.touchAction = 'pan-y';
    // La rueda sola mueve la página; con Ctrl (o dos dedos) acerca el modelo.
    const onWheel = (e: WheelEvent) => { controls.enableZoom = e.ctrlKey || e.metaKey; }; dom.addEventListener('wheel', onWheel, { capture: true, passive: true });
    const fingers = new Set<number>(), fDown = (e: PointerEvent) => { if (e.pointerType === 'touch') { fingers.add(e.pointerId); controls.enableZoom = fingers.size > 1; } }, fUp = (e: PointerEvent) => { fingers.delete(e.pointerId); };
    dom.addEventListener('pointerdown', fDown, { capture: true }); addEventListener('pointerup', fUp); addEventListener('pointercancel', fUp);
    let touched = false; controls.addEventListener('start', () => { touched = true; });
    const onLost = () => { p0.onFail(); }; dom.addEventListener('webglcontextlost', onLost);

    const blank = keep(new THREE.DataTexture(new Uint8Array(4), 1, 1)); blank.needsUpdate = true;
    const u: Record<string, THREE.IUniform> = {
      uD: { value: blank }, uMap: { value: blank }, uEta: { value: blank }, uCut: { value: HZ }, uLift: { value: 0 }, uDisp: { value: 0 }, uFront: { value: 99 }, uTime: { value: 0 }, uLock: { value: 0 }, uPaint: { value: 0 },
      uGlow: { value: 0 }, uDrift: { value: 0 }, uPatch: { value: 0 }, uRing: { value: 0 }, uOpen: { value: 0 }, uBare: { value: 0 }, uSea: { value: 1 }, uWave: { value: 0 }, uScale: { value: 1 }, uSince: { value: 0 },
    };
    const mat = (v: string, f: string, extra: Record<string, unknown> = {}, o: Partial<THREE.ShaderMaterialParameters> = {}) => keep(new THREE.ShaderMaterial({ uniforms: { ...u, ...Object.fromEntries(Object.entries(extra).map(([k, value]) => [k, { value }])) }, vertexShader: v, fragmentShader: f, ...o }));
    const add = (g: THREE.BufferGeometry, m: THREE.Material, order = 0) => { const x = new THREE.Mesh(keep(g), m); x.frustumCulled = false; x.renderOrder = order; scene.add(x); return x; };
    const sheet = (a: number, b: number) => new THREE.PlaneGeometry(2 * HX, 2 * HZ, a, b).rotateX(-Math.PI / 2);
    const top = sheet(small ? 220 : 340, small ? 380 : 580);
    add(top, mat(S.topVert, S.landFrag, { uLower: 0 })); add(top, mat(S.topVert, S.plateFrag, { uLower: 1 }));
    /** Cara vertical: tira de 0 a 1 en alto, sobre un borde del bloque. */
    const wall = (along: 'x' | 'z', at: number, n: number) => { const g = new THREE.PlaneGeometry(1, 1, n, 1), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const t = q.getX(i) * 2, b = q.getY(i) + 0.5; if (along === 'x') q.setXYZ(i, t * HX, b, at); else q.setXYZ(i, at, b, t * HZ); } return g; };
    const two = { side: THREE.DoubleSide };
    for (const [g, at, shade] of [[wall('x', 0, 400), 1, 0.62], [wall('x', -HZ, 200), 0, 0.4], [wall('z', -HX, 300), 0, IN > 0 ? 0.5 : 0.36], [wall('z', HX, 300), 0, IN > 0 ? 0.36 : 0.5]] as [THREE.BufferGeometry, number, number][]) {
      add(g, mat(S.wallVert, S.wallFrag, { uLower: 1, uAt: at, uShade: shade }, two)); add(g, mat(S.wallVert, S.wallFrag, { uLower: 0, uAt: at, uShade: shade }, two));
      add(g, mat(S.brineVert, S.brineFrag, { uAt: at }, { ...two, transparent: true, depthWrite: false }), 2);
    }
    // La cara de abajo del continente, para que no se vea hueco al levantarlo.
    add(top, mat(S.topVert.replace('uLower > .5 ? d.g * YK : d.r * YK', `max(d.g, ${(-120).toFixed(1)}) * YK * 1.0`).replace('vMove * PM', '0.'), S.landFrag.replace(/void main\(\) \{[\s\S]*$/, 'void main() { if (vP.y > uCut || uOpen < .5 || uBare > .5) discard; vec3 d = texture2D(uD, uvOf(vP)).rgb; if (d.r - d.g < .3) discard; float g = fbm(vP * vec2(14., 40.)); put(vec3(.12, .10, .085) * (.6 + g), 1.); }'), { uLower: 0 }, { side: THREE.BackSide }));
    add(sheet(WX, WZ), mat(S.seaVert, S.seaFrag, {}, { transparent: true, depthWrite: false }), 3);

    // Flechas: placa (plana, sobre el mar) y cambio de altura en los lugares medidos.
    const arrow = new THREE.Shape(); ([[-0.6, -0.1], [0.15, -0.1], [0.15, -0.26], [0.6, 0], [0.15, 0.26], [0.15, 0.1], [-0.6, 0.1]] as [number, number][]).forEach(([a, b], i) => (i ? arrow.lineTo(a, b) : arrow.moveTo(a, b)));
    const arrowM = keep(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthTest: false, side: THREE.DoubleSide })), arrows = B.drift.lats.map((la) => { const m = add(new THREE.ShapeGeometry(arrow).rotateX(-Math.PI / 2), arrowM, 6); m.position.set(X(B.drift.lon), 0.05, Z(la)); if (IN < 0) m.rotation.y = Math.PI; return m; });
    const barM = [0xff7a2e, 0x49b4ff].map((color) => keep(new THREE.MeshBasicMaterial({ color }))), shaft = keep(new THREE.CylinderGeometry(0.028, 0.028, 1, 12).translate(0, 0.5, 0)), tip = keep(new THREE.ConeGeometry(0.075, 0.16, 16));
    const bars = p0.bars.map(([lo, la, m]) => { const g = new THREE.Group(), M = barM[m > 0 ? 0 : 1], len = 0.16 + Math.abs(m) * 0.13, s = new THREE.Mesh(shaft, M), t = new THREE.Mesh(tip, M); s.scale.y = len; if (m > 0) t.position.y = len + 0.06; else { t.rotation.x = Math.PI; t.position.y = 0.08; s.position.y = 0.1; } g.add(s, t); g.position.set(X(lo), 0, Z(la)); g.userData = { lo, la }; scene.add(g); return g; });
    const starM = keep(new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, depthTest: false, side: THREE.DoubleSide })), star = add(new THREE.RingGeometry(0.75, 1, 48).rotateX(-Math.PI / 2), starM, 7), dot = add(new THREE.CircleGeometry(0.06, 32).rotateX(-Math.PI / 2), keep(new THREE.MeshBasicMaterial({ color: 0xfff1c4, transparent: true, depthTest: false })), 7);

    const clouds: { pts: THREE.Points; kind: NonNullable<QuakeStage['quakes']> }[] = [];
    const cloud = (list: Shock[], kind: 'modern' | 'before' | 'after', color: number) => {
      const g = keep(new THREE.BufferGeometry()), n = list.length;
      g.setAttribute('position', new THREE.Float32BufferAttribute(list.flatMap((q) => [X(q[0]), Y(-q[2]), Z(q[1])]), 3));
      g.setAttribute('size', new THREE.Float32BufferAttribute(list.map((q) => (kind === 'modern' ? 0.028 + Math.max(0, (q[3] ?? 5) - 4.7) * 0.016 : 0.05 + Math.max(0, (q[3] ?? 5.5) - 5.5) * 0.055)), 1));
      g.setAttribute('when', new THREE.Float32BufferAttribute(list.map((_, i) => 0.8 + (i / n) * (kind === 'modern' ? 3 : 7)), 1));
      const pts = new THREE.Points(g, mat(S.dotVert, S.dotFrag, { uCol: new THREE.Color(color) }, { transparent: true, depthWrite: false, depthTest: false })); pts.frustumCulled = false; pts.renderOrder = 5; pts.visible = false; scene.add(pts); clouds.push({ pts, kind });
    };
    // Columna de ceniza: bolas de humo que suben y se corren hacia el este.
    const smoke = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d')!, r = g.createRadialGradient(32, 32, 2, 32, 32, 32); r.addColorStop(0, 'rgba(225,220,212,.95)'); r.addColorStop(0.5, 'rgba(180,174,166,.5)'); r.addColorStop(1, 'rgba(150,145,140,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return keep(new THREE.CanvasTexture(c)); })();
    const puffs = Array.from({ length: 26 }, (_, i) => { const m = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: smoke, transparent: true, depthWrite: false }))); m.renderOrder = 6; m.visible = false; scene.add(m); return { m, k: i / 26, a: Math.sin(i * 7.3) }; });

    const wet = new Uint8Array(WX * WZ); let heightAt: (lo: number, la: number) => number = () => 0, dispAt = heightAt, wave: Wave | null = null, etaTex: THREE.DataTexture | null = null, etaBuf: Uint16Array<ArrayBuffer> | null = null;
    (async () => {
      const [meta, a, b, map] = await Promise.all([fetch(`${p0.dataUrl}/block.json`).then((r) => { if (!r.ok) throw new Error('block.json'); return r.json() as Promise<BlockMeta>; }), pixels(`${p0.dataUrl}/block.png`), pixels(`${p0.dataUrl}/slab.png`), new THREE.TextureLoader().loadAsync(`${p0.dataUrl}/block.jpg`)]);
      if (!alive) { map.dispose(); return; }
      const { w, h } = meta, n = w * h, half = THREE.DataUtils.toHalfFloat, buf = new Uint16Array(n * 4), hh = new Float32Array(n), dd = new Float32Array(n), un = (q: Uint8ClampedArray, k: number, [lo, hi]: [number, number]) => lo + ((q[k * 4] * 256 + q[k * 4 + 1]) / 65535) * (hi - lo);
      for (let k = 0; k < n; k++) { hh[k] = un(a, k, meta.height); dd[k] = meta.disp[0] + (a[k * 4 + 2] / 255) * (meta.disp[1] - meta.disp[0]); if (Math.abs(dd[k]) < 0.03) dd[k] = 0; buf[k * 4] = half(hh[k]); buf[k * 4 + 1] = half(un(b, k, meta.slab)); buf[k * 4 + 2] = half(dd[k]); buf[k * 4 + 3] = half(b[k * 4 + 2] / 255); }
      const tex = keep(new THREE.DataTexture(buf, w, h, THREE.RGBAFormat, THREE.HalfFloatType)); tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.needsUpdate = true; u.uD.value = tex;
      keep(map); map.flipY = false; map.anisotropy = 8; map.needsUpdate = true; u.uMap.value = map;
      const pick = (q: Float32Array, lo: number, la: number) => { const i = Math.round(((lo - meta.lon[0]) / (meta.lon[1] - meta.lon[0])) * (w - 1)), j = Math.round(((la - meta.lat[0]) / (meta.lat[1] - meta.lat[0])) * (h - 1)); return q[Math.max(0, Math.min(h - 1, j)) * w + Math.max(0, Math.min(w - 1, i))]; };
      heightAt = (lo, la) => Math.max(0, pick(hh, lo, la)); dispAt = (lo, la) => pick(dd, lo, la);
      const deep = new Float32Array(WX * WZ), push = new Float32Array(WX * WZ);
      for (let j = 0; j < WZ; j++) for (let i = 0; i < WX; i++) { const k = Math.min(h - 1, Math.round(((j + 0.5) / WZ) * h)) * w + Math.min(w - 1, Math.round(((i + 0.5) / WX) * w)); deep[j * WX + i] = hh[k] < 0 ? Math.max(40, -hh[k] * 1000) : -1; push[j * WX + i] = dd[k]; }
      for (let k = 0; k < deep.length; k++) wet[k] = deep[k] > 0 ? 1 : 0;
      wave = makeWave(WX, WZ, deep, push, (2 * HX * 1e5) / WX);
      etaBuf = new Uint16Array(WX * WZ); etaTex = keep(new THREE.DataTexture(etaBuf, WX, WZ, THREE.RedFormat, THREE.HalfFloatType)); etaTex.minFilter = etaTex.magFilter = THREE.LinearFilter; etaTex.needsUpdate = true; u.uEta.value = etaTex;
      cloud(meta.modern, 'modern', 0xffb24a); cloud(meta.before, 'before', 0xffa43a); cloud(meta.after, 'after', 0xffc46b);
      ready = true; P.current.onReady();
    })().catch(() => { if (alive) P.current.onFail(); });

    let W = 1, Hh = 1, aspect = 1;
    const resize = () => { W = Math.max(1, el.clientWidth); Hh = Math.max(1, el.clientHeight); aspect = W / Hh; renderer.setSize(W, Hh); camera.aspect = aspect; camera.updateProjectionMatrix(); u.uScale.value = (Hh * renderer.getPixelRatio()) / (2 * Math.tan((camera.fov * Math.PI) / 360)); };
    const ro = new ResizeObserver(resize); ro.observe(el); resize();
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }); io.observe(el);
    const pose = (s: QuakeStage) => { const t = new THREE.Vector3(...s.target), c = new THREE.Vector3(...s.cam).sub(t).multiplyScalar(Math.max(1, (s.fit ?? 1.5) / aspect)); return { t, c: c.add(t) }; };
    let cur = -1, since = 0, clock = 0, last = performance.now(), fly = 1, waveT = -1; const fromC = new THREE.Vector3(), fromT = new THREE.Vector3(), v3 = new THREE.Vector3(), marksEl = el.querySelector('div')!;
    { const q = pose(p0.stages[p0.stage]); camera.position.copy(q.c); controls.target.copy(q.t); }
    u.uCut.value = Z(p0.cut);

    function frame(now: number) {
      raf = 0; if (!alive || !visible) return;
      const p = P.current, s = p.stages[p.stage], dt = Math.min(0.05, (now - last) / 1000); last = now; const run = p.paused || !ready ? 0 : dt, ease = still ? 1 : 1 - Math.exp(-dt * 3.2);
      if (p.stage !== cur) { const first = cur < 0; cur = p.stage; since = still ? 60 : 0; fly = first || still ? 1 : 0; fromC.copy(camera.position); fromT.copy(controls.target); touched = false; waveT = -1; u.uSince.value = since; }
      since += run; clock += run; u.uTime.value = clock; u.uSince.value = since;
      if (fly < 1 && !touched) {
        fly = Math.min(1, fly + dt / 1.7); const e = smooth(0, 1, fly), q = pose(s), d = Math.exp(THREE.MathUtils.lerp(Math.log(fromC.distanceTo(fromT)), Math.log(q.c.distanceTo(q.t)), e));
        controls.target.lerpVectors(fromT, q.t, e); v3.copy(fromC).sub(fromT).normalize().lerp(q.c.clone().sub(q.t).normalize(), e).normalize(); camera.position.copy(controls.target).addScaledVector(v3, d);
      } else fly = 1;
      controls.update();
      const to = (k: string, v: number) => { u[k].value += (v - u[k].value) * ease; };
      to('uCut', Z(p.cut)); to('uLift', p.lift * LIFT); to('uLock', s.lock ?? 0); to('uPaint', s.paint ? 1 : 0); to('uDrift', s.drift ? 1 : 0); to('uPatch', s.patch ? 1 : 0); to('uSea', s.dry || s.bare ? 0 : 1 - smooth(0.02, 0.25, p.lift)); to('uWave', s.tsunami ? 1 : 0);
      u.uBare.value = s.bare ? 1 : 0; u.uOpen.value = s.bare || u.uLift.value > 0.015 ? 1 : 0;

      // Ruptura: arranca en el epicentro y corre hacia el sur o hacia todos lados; al terminar se queda unos segundos y vuelve a empezar.
      let label = '', broke = 99;
      if (s.rupture) {
        const T = still ? s.rupture : since % (s.rupture + 6), z0 = Z(STAR[1]); broke = way.way === 'out' ? (T / s.rupture) * way.reach : z0 - 0.4 + (T / s.rupture) * (HZ + 0.6 - z0); u.uFront.value = broke; u.uDisp.value = s.disp ?? 1; u.uRing.value = T < s.rupture ? 1 : 0; to('uGlow', 1);
        label = way.way === 'out' ? p.hud.time.replace('#', String(Math.round(Math.min(1, T / s.rupture) * way.seconds))) : p.hud.broke.replace('#', String(Math.round(Math.max(0, Math.min(HZ, broke) - z0) * 10) * 10));
      } else { u.uFront.value = 99; to('uRing', 0); to('uGlow', 0); const a = s.dispFrom, d = s.disp ?? 0; if (a === undefined) to('uDisp', d); else u.uDisp.value = a + (d - a) * smooth(0, 7, still ? 9 : since % 10); }
      if (wave && etaTex && etaBuf) {
        if (s.tsunami) {
          const rate = s.tsunami / 16, T = still ? 9 : since % 19; if (waveT < 0 || T < waveT) wave.reset(); if (still && waveT < 0) wave.run(60 * 8); else if (T < 16) wave.run(run * rate * 60); waveT = T;
          const E = wave.eta, N = E.length;
          // En tierra se copia el nivel de la celda de al lado, para que la orilla no se vea cortada.
          for (let k = 0; k < N; k++) etaBuf[k] = THREE.DataUtils.toHalfFloat(Math.max(-30, Math.min(30, wet[k] ? E[k] : (k && wet[k - 1] ? E[k - 1] : k + 1 < N && wet[k + 1] ? E[k + 1] : 0)))); etaTex.needsUpdate = true; label = p.hud.wave.replace('#', String(Math.round(Math.min(T, 16) * rate)));
        } else if (waveT !== -2) { etaBuf.fill(0); etaTex.needsUpdate = true; waveT = -2; }
      }
      if (hud.current && hud.current.textContent !== label) hud.current.textContent = label;

      const lifted = u.uLift.value as number, shown = (la: number) => Z(la) <= u.uCut.value + 0.01, movedAt = (lo: number, la: number) => { const m = 1 - smooth(u.uFront.value - 0.35, u.uFront.value, way.way === 'out' ? Math.hypot(X(lo) - X(STAR[0]), Z(la) - Z(STAR[1])) : Z(la)); return u.uDisp.value * m * dispAt(lo, la) * PER_M; };
      arrowM.opacity += ((s.drift ? 0.85 : 0) - arrowM.opacity) * ease; arrows.forEach((m) => { m.visible = arrowM.opacity > 0.02 && m.position.z + 0.4 < u.uCut.value; m.position.x = X(B.drift.lon) + (still ? 0 : ((clock * 0.12) % 0.5) - 0.25) * IN; });
      bars.forEach((g) => { const { lo, la } = g.userData as { lo: number; la: number }; g.visible = !!s.bars && shown(la); g.position.y = Y(heightAt(lo, la)) + lifted + movedAt(lo, la); g.scale.setScalar(Math.max(0.001, smooth(0.4, 1.6, since))); });
      star.visible = dot.visible = !!s.rupture || s.quakes === 'after'; if (star.visible) { const y = Y(STAR[2]) * (p.lift > 0.3 ? 1 : 0) + (p.lift > 0.3 ? 0 : 0.03 + lifted), k = still ? 0.4 : (clock * 0.6) % 1; star.position.set(X(STAR[0]), y, Z(STAR[1])); dot.position.copy(star.position); star.scale.setScalar(0.08 + 0.5 * k); starM.opacity = 1 - k; }
      clouds.forEach((c) => { c.pts.visible = c.kind === s.quakes; });
      const vent = s.plume; puffs.forEach(({ m, k, a }) => { m.visible = !!vent && shown(vent[1]); if (!vent) return; const t = (k + clock * 0.09) % 1, up = Math.min(1, t * 1.7); m.position.set(X(vent[0]) + 0.02 * a + Math.max(0, t - 0.4) ** 1.3 * 1.1, Y(heightAt(...vent)) + lifted + 0.02 + up * 0.55 + 0.02 * a, Z(vent[1]) + 0.03 * a * t); m.scale.setScalar(0.1 + 0.5 * t); m.material.opacity = Math.min(1, t * 8) * (1 - t) ** 1.2 * 0.8; });
      if (ready) renderer.render(scene, camera);

      p.marks.forEach((m, i) => {
        const n = marksEl.children[i] as HTMLElement | undefined; if (!n) return; const [lo, la, km] = m.at;
        v3.set(X(lo), Y(km) + (m.up ? lifted : 0), Z(la)).project(camera); const x = (v3.x * 0.5 + 0.5) * W, y = (-v3.y * 0.5 + 0.5) * Hh, w = n.offsetWidth;
        const on = ready && p.labels && m.stages.includes(p.stage) && fly > 0.85 && v3.z < 1 && y > 12 && y < Hh - 12 && shown(la) && (m.side === 'r' ? x > 0 && x + w < W : x - w > 0 && x < W);
        n.style.opacity = on ? '1' : '0'; n.style.transform = `translate(${m.side === 'r' ? x : x - w}px, ${y}px) translateY(-50%)`;
      });
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => {
      alive = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); controls.dispose(); removeEventListener('pointerup', fUp); removeEventListener('pointercancel', fUp);
      dom.removeEventListener('webglcontextlost', onLost); trash.reverse().forEach((x) => x.dispose()); dom.remove();
    };
  }, []);
  return (
    <div className="vin-3d" ref={box}>
      <div aria-hidden="true">{props.marks.map((m, i) => <span key={i} className={`vin-mark ${m.side} k-${m.kind}`}><i />{m.text}</span>)}</div>
      <p className="qk-hud" ref={hud} aria-hidden="true" />
    </div>
  );
}
