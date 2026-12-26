'use client';
/*
 * Deslizamiento (three.js): dos bloques con el relieve y las fotos reales, uno de cerca y otro de todo el valle, sin exagerar el alto.
 * El bloque caído sale de restar el relieve de antes y el de después; la avalancha, de un cálculo propio (scripts/nepal-flow.mjs).
 * Ejes: x hacia el este, z hacia el sur; 1 unidad = `unit` metros de cada vista.
 */
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { QuakeStage, SlideBlock } from '@/lib/quake/study/types';
import { pixels, type QuakeSceneProps, smooth } from './QuakeScene';
import * as S from './slideShaders';

type Key = 'near' | 'far';
type TileMeta = { w: number; h: number; height: [number, number]; size: [number, number]; /** Longitud y latitud a posición en la imagen. */ uv: [number[], number[]]; flow: [number, number, number, number] };
type Meta = { tiles: Record<Key, TileMeta>; dz: [number, number]; dust: [number, number, number, number][] };
type Tile = { H: THREE.Vector2; unit: number; base: number; meta: TileMeta; y: Float32Array; dz: Float32Array; a: THREE.Texture; before: THREE.Texture; later: THREE.Texture };
type Props = Omit<QuakeSceneProps, 'block' | 'bars'> & { block: SlideBlock };
const HOLD = 3.5, LIFT = 0.75;

export default function SlideScene(props: Props) {
  const box = useRef<HTMLDivElement>(null), hud = useRef<HTMLParagraphElement>(null), P = useRef(props);
  useEffect(() => { P.current = props; });
  useEffect(() => {
    const el = box.current!, p0 = P.current, B = p0.block; let alive = true, raf = 0, visible = true, ready = false;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch { p0.onFail(); return; }
    const trash: { dispose: () => void }[] = [renderer], keep = <T extends { dispose: () => void }>(x: T) => { trash.push(x); return x; };
    const small = el.clientWidth < 700, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.75 : 2)); renderer.setClearColor(0x000000, 0); renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    const dom = renderer.domElement; el.prepend(dom); dom.style.transition = 'opacity .35s'; dom.style.opacity = '0';
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(34, 1, 0.03, 80), controls = new OrbitControls(camera, dom);
    controls.enableDamping = true; controls.enablePan = false; controls.minDistance = 0.8; controls.maxDistance = 20; controls.maxPolarAngle = 1.55; controls.enableZoom = false; dom.style.touchAction = 'pan-y';
    // La rueda sola mueve la página; con Ctrl (o dos dedos) acerca el modelo.
    const onWheel = (e: WheelEvent) => { controls.enableZoom = e.ctrlKey || e.metaKey; }; dom.addEventListener('wheel', onWheel, { capture: true, passive: true });
    const fingers = new Set<number>(), fDown = (e: PointerEvent) => { if (e.pointerType === 'touch') { fingers.add(e.pointerId); controls.enableZoom = fingers.size > 1; } }, fUp = (e: PointerEvent) => { fingers.delete(e.pointerId); };
    dom.addEventListener('pointerdown', fDown, { capture: true }); addEventListener('pointerup', fUp); addEventListener('pointercancel', fUp);
    let touched = false; controls.addEventListener('start', () => { touched = true; });
    const onLost = () => { p0.onFail(); }; dom.addEventListener('webglcontextlost', onLost);

    const blank = keep(new THREE.DataTexture(new Uint8Array(4), 1, 1)); blank.needsUpdate = true;
    const u: Record<string, THREE.IUniform> = {
      uA: { value: blank }, uF: { value: blank }, uN: { value: blank }, uBefore: { value: blank }, uLater: { value: blank }, uH: { value: new THREE.Vector2(1, 1) }, uFlow: { value: new THREE.Vector4() }, uE: { value: new THREE.Vector2() },
      uM: { value: 1 }, uBot: { value: -1 }, uCut: { value: 9 }, uT: { value: 0 }, uRun: { value: 0 }, uNear: { value: 1 }, uFat: { value: 1 }, uAfter: { value: 0 }, uOpen: { value: 0 }, uLift: { value: 0 }, uPaint: { value: 0 }, uEdge: { value: 0 }, uTime: { value: 0 }, uScale: { value: 1 },
    };
    const mat = (v: string, f: string, extra: Record<string, unknown> = {}, o: Partial<THREE.ShaderMaterialParameters> = {}) => keep(new THREE.ShaderMaterial({ uniforms: { ...u, ...Object.fromEntries(Object.entries(extra).map(([k, value]) => [k, { value }])) }, vertexShader: v, fragmentShader: f, side: THREE.DoubleSide, ...o }));
    const add = (g: THREE.BufferGeometry, m: THREE.Material) => { const x = new THREE.Mesh(keep(g), m); x.frustumCulled = false; scene.add(x); return x; };
    const cells = small ? 300 : 500; add(new THREE.PlaneGeometry(2, 2, cells, cells).rotateX(-Math.PI / 2), mat(S.topVert, S.landFrag));
    /** Cara vertical: tira de 0 a 1 en alto, sobre un borde del bloque. */
    const wall = (along: 'x' | 'z', at: number) => { const g = new THREE.PlaneGeometry(1, 1, 480, 1), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const t = q.getX(i) * 2, b = q.getY(i) + 0.5; if (along === 'x') q.setXYZ(i, t, b, at); else q.setXYZ(i, at, b, t); } return g; };
    for (const [g, at, shade] of [[wall('x', 0), 1, 0.9], [wall('x', -1), 0, 0.5], [wall('z', -1), 0, 0.6], [wall('z', 1), 0, 0.6]] as [THREE.BufferGeometry, number, number][]) add(g, mat(S.wallVert, S.wallFrag, { uAt: at, uShade: shade }));

    let tiles: Record<Key, Tile> | null = null, tile: Tile | null = null, piece: THREE.Mesh | null = null, rocks: THREE.Mesh | null = null, spots: THREE.InstancedBufferAttribute | null = null; const bits: { way: number[]; lag: number; size: number; end: number; k: number }[] = [];
    const place = (t: Tile, lon: number, lat: number) => { const { w, h, uv } = t.meta, [a, b] = uv.map((k) => k[0] + k[1] * lon + k[2] * lat), i = Math.max(0, Math.min(w - 1, Math.round(a * w - 0.5))), j = Math.max(0, Math.min(h - 1, Math.round(b * h - 0.5))); return { x: (a * 2 - 1) * t.H.x, z: (b * 2 - 1) * t.H.y, k: j * w + i }; };
    (async () => {
      const get = (n: string) => pixels(`${p0.dataUrl}/${n}.png`), pic = async (n: string) => { const t = keep(await new THREE.TextureLoader().loadAsync(`${p0.dataUrl}/${n}.jpg`)); t.flipY = false; t.anisotropy = 8; t.needsUpdate = true; return t; };
      const [meta, nz, nd, fz, fd, f1, f2, fr, nb, na, fb, fa] = await Promise.all([fetch(`${p0.dataUrl}/block.json`).then((r) => { if (!r.ok) throw new Error('block.json'); return r.json() as Promise<Meta>; }), get('near'), get('near-dz'), get('far'), get('far-dz'), get('flow1'), get('flow2'), get('flow-near'), pic('near-before'), pic('near-after'), pic('far-before'), pic('far-after')]);
      if (!alive) return;
      const half = THREE.DataUtils.toHalfFloat, float = (d: Uint16Array<ArrayBuffer>, w: number, h: number) => { const t = keep(new THREE.DataTexture(d, w, h, THREE.RGBAFormat, THREE.HalfFloatType)); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; };
      const two = (q: Uint8ClampedArray, i: number, [lo, hi]: [number, number]) => lo + ((q[i] * 256 + q[i + 1]) / 65535) * (hi - lo), root = (v: number, top: number) => (v / 255) ** 2 * top;
      const make = (key: Key, z: Uint8ClampedArray, d: Uint8ClampedArray, before: THREE.Texture, later: THREE.Texture): Tile => {
        const m = meta.tiles[key], { unit, base } = B.tiles[key], n = m.w * m.h, y = new Float32Array(n), dz = new Float32Array(n), A = new Uint16Array(n * 4);
        for (let k = 0; k < n; k++) { const i = k * 4, v = two(d, i, meta.dz); y[k] = (two(z, i, m.height) - base) / unit; dz[k] = Math.abs(v) < 0.2 ? 0 : v / unit; A[i] = half(y[k]); A[i + 1] = half(dz[k]); A[i + 2] = half(z[i + 2] / 255); A[i + 3] = half(1); }
        return { H: new THREE.Vector2(m.size[0] / unit / 2, m.size[1] / unit / 2), unit, base, meta: m, y, dz, a: float(A, m.w, m.h), before, later };
      };
      tiles = { near: make('near', nz, nd, nb, na), far: make('far', fz, fd, fb, fa) };
      const [FW, FH] = meta.tiles.far.size.map((q) => Math.round(q / 30)), F = new Uint16Array(FW * FH * 4), arrive = new Float32Array(FW * FH);
      for (let i = 0; i < F.length; i += 4) { const arr = two(f1, i, [0, 1500]); arrive[i / 4] = arr; F[i] = half(arr); F[i + 1] = half(arr + root(f2[i], 1500)); F[i + 2] = half(root(f1[i + 2], 300)); F[i + 3] = half(root(f2[i + 1], 300)); }
      u.uF.value = float(F, FW, FH);
      const side = Math.sqrt(fr.length / 4), N = new Uint8Array(side * side); for (let k = 0; k < N.length; k++) N[k] = fr[k * 4];
      const nt = keep(new THREE.DataTexture(N, side, side, THREE.RedFormat, THREE.UnsignedByteType)); nt.minFilter = nt.magFilter = THREE.LinearFilter; nt.needsUpdate = true; u.uN.value = nt;

      // El bloque suelto: dos capas de triángulos sobre el rectángulo que ocupa la cicatriz.
      const t = tiles.near, { w, h } = t.meta; let i0 = w, i1 = 0, j0 = h, j1 = 0; for (let k = 0; k < t.dz.length; k++) if (t.dz[k] * t.unit < -7) { const i = k % w, j = (k / w) | 0; i0 = Math.min(i0, i); i1 = Math.max(i1, i); j0 = Math.min(j0, j); j1 = Math.max(j1, j); }
      const pos: number[] = [], idx: number[] = [], cw = i1 - i0 + 3, ch = j1 - j0 + 3; for (const up of [0, 1]) for (let j = 0; j < ch; j++) for (let i = 0; i < cw; i++) pos.push(((i0 + i - 0.5) / w) * 2 - 1, up, ((j0 + j - 0.5) / h) * 2 - 1);
      for (const up of [0, 1]) for (let j = 1; j < ch; j++) for (let i = 1; i < cw; i++) { const k = up * cw * ch + j * cw + i, q = [k - cw - 1, k - 1, k - cw, k - cw, k - 1, k]; idx.push(...(up ? q : q.reverse())); }
      const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); bg.setIndex(idx); piece = add(bg, mat(S.blockVert, S.blockFrag)); piece.visible = false;

      const dust = small ? meta.dust.slice(0, 450) : meta.dust, dg = keep(new THREE.BufferGeometry()); dg.setAttribute('position', new THREE.Float32BufferAttribute(dust.flatMap((q, i) => [q[0] * 2 - 1, (i * 0.618) % 1, q[1] * 2 - 1]), 3)); dg.setAttribute('aDust', new THREE.Float32BufferAttribute(dust.flatMap((q) => [q[2], q[3]]), 2));
      const pts = new THREE.Points(dg, mat(S.dustVert, S.dustFrag, {}, { transparent: true, depthWrite: false })); pts.frustumCulled = false; pts.renderOrder = 5; scene.add(pts);

      // Pedazos que bajan con la masa: cada uno sigue la hora de llegada calculada, con su propio retraso.
      const seed = (n: number) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); }, [ox, oy, ow, oh] = t.meta.flow, scar: number[] = []; for (let k = 0; k < t.dz.length; k++) if (t.dz[k] * t.unit < -25) scar.push(k);
      const at = (x: number, y: number) => arrive[Math.max(0, Math.min(FH - 1, Math.round(y))) * FW + Math.max(0, Math.min(FW - 1, Math.round(x)))], low = (x: number, y: number) => { const i = Math.max(0, Math.min(w - 1, Math.round(((x + 0.5) / FW - ox) / ow * w))), j = Math.max(0, Math.min(h - 1, Math.round(((y + 0.5) / FH - oy) / oh * h))), k = j * w + i; return (t.y[k] + Math.min(0, t.dz[k])) * t.unit; };
      for (let n = 0; n < (small ? 700 : 2400); n++) {
        const k = scar[Math.floor(seed(n) * scar.length)], way: number[] = []; let x = (ox + (((k % w) + 0.5) / w) * ow) * FW - 0.5, y = (oy + ((((k / w) | 0) + 0.5) / h) * oh) * FH - 0.5, time = 0, dx = 0, dy = 0;
        for (let q = 0; q < 420 && time < 125; q++) {
          const u0 = ((x + 0.5) / FW - ox) / ow, v0 = ((y + 0.5) / FH - oy) / oh; if (u0 < 0.004 || u0 > 0.996 || v0 < 0.004 || v0 > 0.996) break; way.push(u0 * 2 - 1, v0 * 2 - 1, time);
          let gx = at(x + 2, y) - at(x - 2, y), gy = at(x, y + 2) - at(x, y - 2); const big = Math.abs(gx) + Math.abs(gy) > 400; if (big || Math.hypot(gx, gy) < 0.4) { gx = low(x - 2, y) - low(x + 2, y); gy = low(x, y - 2) - low(x, y + 2); }
          const g = Math.hypot(gx, gy) || 1; dx = dx * 0.72 + (gx / g) * 0.28; dy = dy * 0.72 + (gy / g) * 0.28; const v = Math.hypot(dx, dy) || 1; x += (dx / v) * 0.8; y += (dy / v) * 0.8;
          const a = at(x, y), run = 24 / Math.min(120, 12 + q * 5); time = Math.max(time + run * 0.7, a < 200 ? Math.min(a, time + 3) : time + run);
        }
        const wet = way.length / 3 > 90 && Array.from({ length: way.length / 3 - 25 }, (_, q) => at((ox + ((way[(q + 25) * 3] + 1) / 2) * ow) * FW - 0.5, (oy + ((way[(q + 25) * 3 + 1] + 1) / 2) * oh) * FH - 0.5)).every((q) => q < 200);
        // Se descartan los que quedarían dando vueltas en el borde del hueco.
        const gone = (q: number) => Math.hypot(way[q * 3] - way[0], way[q * 3 + 1] - way[1]); if (wet && gone(25) > 0.07 && gone(80) > 0.25) bits.push({ way, lag: seed(n + 0.3) ** 2.5 * 14, size: (16 + 70 * seed(n + 0.6) ** 5) * (small ? 1.5 : 1), end: 0.45 + 0.6 * seed(n + 0.8), k: 1 });
      }
      const rg = new THREE.InstancedBufferGeometry(), ico = new THREE.IcosahedronGeometry(1, 1), rp = ico.getAttribute('position') as THREE.BufferAttribute; for (let q = 0; q < rp.count; q++) { const s1 = 0.72 + 0.5 * seed(Math.round(rp.getX(q) * 50) * 3.1 + Math.round(rp.getY(q) * 50) * 7.7 + Math.round(rp.getZ(q) * 50)); rp.setXYZ(q, rp.getX(q) * s1, rp.getY(q) * s1, rp.getZ(q) * s1); }
      rg.setAttribute('position', rp); spots = new THREE.InstancedBufferAttribute(new Float32Array(bits.length * 4), 4); spots.setUsage(THREE.DynamicDrawUsage); rg.setAttribute('aC', spots); rg.setAttribute('aS', new THREE.InstancedBufferAttribute(new Float32Array(bits.flatMap((_, q) => [seed(q + 0.17), seed(q + 0.51) < 0.14 ? 1 : 0])), 2)); rg.instanceCount = bits.length;
      rocks = add(rg, mat(S.rockVert, S.rockFrag)); rocks.visible = false;
      ready = true; P.current.onReady();
    })().catch(() => { if (alive) P.current.onFail(); });

    let W = 1, Hh = 1, aspect = 1;
    const resize = () => { W = Math.max(1, el.clientWidth); Hh = Math.max(1, el.clientHeight); aspect = W / Hh; renderer.setSize(W, Hh); camera.aspect = aspect; camera.updateProjectionMatrix(); u.uScale.value = (Hh * renderer.getPixelRatio()) / (2 * Math.tan((camera.fov * Math.PI) / 360)); };
    const ro = new ResizeObserver(resize); ro.observe(el); resize();
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }); io.observe(el);
    const pose = (s: QuakeStage) => { const t = new THREE.Vector3(...s.target), c = new THREE.Vector3(...s.cam).sub(t).multiplyScalar(Math.max(1, (s.fit ?? 1.5) / aspect)); return { t, c: c.add(t) }; };
    const show = (key: Key) => {
      const t = tiles![key]; tile = t; u.uA.value = t.a; u.uBefore.value = t.before; u.uLater.value = t.later; u.uH.value.copy(t.H); u.uFlow.value.set(...t.meta.flow); u.uE.value.set(1 / t.meta.w, 1 / t.meta.h);
      u.uM.value = t.unit; u.uBot.value = (B.tiles[key].bottom - t.base) / t.unit; u.uNear.value = key === 'near' ? 1 : 0; u.uFat.value = key === 'near' ? 1 : B.fat;
    };
    let cur = -1, shown = '', since = 0, last = performance.now(), fly = 1, wait = 0; const fromC = new THREE.Vector3(), fromT = new THREE.Vector3(), v3 = new THREE.Vector3(), marksEl = el.querySelector('div')!;

    function frame(now: number) {
      raf = 0; if (!alive || !visible) return; raf = requestAnimationFrame(frame);
      const p = P.current, dt = Math.min(0.05, (now - last) / 1000); last = now; if (!ready || !tiles) return;
      const s = p.stages[p.stage], key = s.tile ?? 'near', cutAt = (t: Tile) => (p.cut <= B.tiles[key].cutRange[0] + 1e-4 ? t.H.y + 0.01 : place(t, (B.tiles[key].box[0] + B.tiles[key].box[2]) / 2, p.cut).z);
      if (p.stage !== cur) {
        cur = p.stage; since = still ? 60 : 0; touched = false; fromC.copy(camera.position); fromT.copy(controls.target); fly = still ? 1 : 0;
        // Al cambiar de vista no hay viaje: se apaga y vuelve a prenderse en la otra.
        if (key !== shown) { fly = 1; wait = shown && !still ? 0.35 : 0.001; dom.style.opacity = '0'; } else { wait = 0; dom.style.opacity = '1'; }
      }
      const snap = wait > 0 && (wait -= dt) <= 0;
      if (snap) { show(key); shown = key; const q = pose(s); camera.position.copy(q.c); controls.target.copy(q.t); dom.style.opacity = '1'; since = still ? 60 : 0; }
      if (!tile || wait > 0) { if (tile) renderer.render(scene, camera); return; }
      const run = p.paused ? 0 : dt, ease = still || snap ? 1 : 1 - Math.exp(-dt * 3.2); since += run; u.uTime.value += run;
      if (fly < 1 && !touched) {
        fly = Math.min(1, fly + dt / 1.7); const e = smooth(0, 1, fly), q = pose(s), d = Math.exp(THREE.MathUtils.lerp(Math.log(fromC.distanceTo(fromT)), Math.log(q.c.distanceTo(q.t)), e));
        controls.target.lerpVectors(fromT, q.t, e); v3.copy(fromC).sub(fromT).normalize().lerp(q.c.clone().sub(q.t).normalize(), e).normalize(); camera.position.copy(controls.target).addScaledVector(v3, d);
      } else fly = 1;
      controls.update();
      const to = (k: string, v: number) => { u[k].value += (v - u[k].value) * ease; };
      to('uCut', cutAt(tile)); to('uAfter', s.later ? 1 : 0); to('uPaint', s.paint ? 1 : 0); to('uEdge', s.edge ? 1 : 0); to('uLift', s.run || s.later ? 0 : p.lift * LIFT);
      u.uRun.value = s.run ? 1 : 0; const open = key === 'near' && !s.run && u.uLift.value > 0.004; u.uOpen.value = open ? 1 : 0; if (piece) piece.visible = open; if (rocks) rocks.visible = !!s.run && key === 'near';
      let label = '';
      if (s.run && s.seconds) {
        const [a, b] = s.run, k = still ? 1 : Math.min(1, Math.max(0, (since % (s.seconds + HOLD)) - 0.6) / (s.seconds - 0.6)), T = a + (b - a) * k; u.uT.value = T;
        if (key === 'near' && spots) {
          const o = spots.array as Float32Array;
          bits.forEach((q, i) => {
            const { way } = q, last = way.length / 3 - 1, stop = Math.floor(last * Math.min(1, q.end)), now = Math.max(0, T - q.lag); if (way[q.k * 3 - 1] > now) q.k = 1; while (q.k < stop && way[q.k * 3 + 2] < now) q.k++;
            const j = q.k * 3, e = Math.min(1, Math.max(0, (now - way[j - 1]) / Math.max(0.01, way[j + 2] - way[j - 1])));
            o[i * 4] = way[j - 3] + (way[j] - way[j - 3]) * e; o[i * 4 + 1] = way[j - 2] + (way[j + 1] - way[j - 2]) * e; o[i * 4 + 2] = q.size * (1 - 0.45 * Math.min(1, now / 45)); o[i * 4 + 3] = i + (q.k + e) * 0.55;
          });
          spots.needsUpdate = true;
        }
        const m = Math.floor(T / 60), q = Math.floor(T % 60); label = p.hud.fall.replace('#', m ? `${m} min ${q} s` : `${q} s`);
      }
      if (hud.current && hud.current.textContent !== label) hud.current.textContent = label;
      renderer.render(scene, camera);

      p.marks.forEach((m, i) => {
        const n = marksEl.children[i] as HTMLElement | undefined; if (!n) return; if (!m.stages.includes(p.stage)) { n.style.opacity = '0'; return; }
        const { x: px, z: pz, k } = place(tile!, m.at[0], m.at[1]), low = (s.later || s.run || open) && !m.up ? Math.min(0, tile!.dz[k]) : 0;
        v3.set(px, tile!.y[k] + low + m.at[2] / tile!.unit + (m.up ? (u.uLift.value as number) : 0), pz).project(camera); const x = (v3.x * 0.5 + 0.5) * W, y = (-v3.y * 0.5 + 0.5) * Hh, w = n.offsetWidth;
        const on = p.labels && fly > 0.85 && v3.z < 1 && y > 12 && y < Hh - 12 && pz <= u.uCut.value + 0.02 && (m.side === 'r' ? x > 0 && x + w < W : x - w > 0 && x < W);
        n.style.opacity = on ? '1' : '0'; n.style.transform = `translate(${m.side === 'r' ? x : x - w}px, ${y}px) translateY(-50%)`;
      });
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
