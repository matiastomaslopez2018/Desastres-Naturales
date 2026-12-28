'use client';
/*
 * Terremoto de una falla que empuja hacia arriba en tierra firme (three.js): bloque con el relieve real, cortes con lo que
 * hay abajo y las dos fallas propuestas como planos inclinados. El suelo sube lo calculado para cada una.
 */
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { QuakeStage, ThrustBlock } from '@/lib/quake/study/types';
import type { Shock } from './geometry';
import { pixels, type QuakeSceneProps, smooth } from './QuakeScene';
import { BOOST, makeThrustShaders, RELIEF, thrustGeo, U } from './thrustShaders';

type Corner = [lon: number, lat: number, km: number];
type Plane = { corners: Corner[]; n: [number, number]; slip: number[]; t: number[] };
type Meta = { w: number; h: number; near: [number, number, number, number]; height: [number, number]; move: [number, number]; seconds: number; planes: Plane[]; hyps: Corner[]; modern: Shock[]; after?: Shock[]; trace: [number, number][] };
type Props = Omit<QuakeSceneProps, 'block' | 'bars'> & { block: ThrustBlock };
const LIFT = 0.95, HOLD = 6;

export default function ThrustScene(props: Props) {
  const box = useRef<HTMLDivElement>(null), hud = useRef<HTMLParagraphElement>(null), P = useRef(props);
  useEffect(() => { P.current = props; });
  useEffect(() => {
    const el = box.current!, p0 = P.current, B = p0.block, { HX, HZ, X, Z } = thrustGeo(B), S = makeThrustShaders(B), Yk = (km: number) => km * U; let alive = true, raf = 0, visible = true, ready = false;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch { p0.onFail(); return; }
    const trash: { dispose: () => void }[] = [renderer], keep = <T extends { dispose: () => void }>(x: T) => { trash.push(x); return x; };
    const small = el.clientWidth < 700, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.75 : 2)); renderer.setClearColor(0x000000, 0); renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    const dom = renderer.domElement; el.prepend(dom);
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(34, 1, 0.02, 90), controls = new OrbitControls(camera, dom);
    controls.enableDamping = true; controls.enablePan = false; controls.minDistance = 0.35; controls.maxDistance = 24; controls.maxPolarAngle = 1.62; controls.enableZoom = false; dom.style.touchAction = 'pan-y';
    // La rueda sola mueve la página; con Ctrl (o dos dedos) acerca el modelo.
    const onWheel = (e: WheelEvent) => { controls.enableZoom = e.ctrlKey || e.metaKey; }; dom.addEventListener('wheel', onWheel, { capture: true, passive: true });
    const fingers = new Set<number>(), fDown = (e: PointerEvent) => { if (e.pointerType === 'touch') { fingers.add(e.pointerId); controls.enableZoom = fingers.size > 1; } }, fUp = (e: PointerEvent) => { fingers.delete(e.pointerId); };
    dom.addEventListener('pointerdown', fDown, { capture: true }); addEventListener('pointerup', fUp); addEventListener('pointercancel', fUp);
    let touched = false; controls.addEventListener('start', () => { touched = true; });
    const onLost = () => { p0.onFail(); }; dom.addEventListener('webglcontextlost', onLost);

    const blank = keep(new THREE.DataTexture(new Uint8Array(4), 1, 1)); blank.needsUpdate = true;
    const T2 = new THREE.Vector3(-99, -99, -99);
    const u: Record<string, THREE.IUniform> = {
      uA: { value: blank }, uB: { value: blank }, uC: { value: blank }, uH: { value: blank }, uMap: { value: blank }, uNear: { value: blank }, uBox: { value: new THREE.Vector4(9, 9, 10, 10) }, uCut: { value: HZ }, uLift: { value: 0 }, uOpen: { value: 0 },
      uTime: { value: 0 }, uLock: { value: 0 }, uShake: { value: 0 }, uOther: { value: 0 }, uRing: { value: 0 }, uBoost: { value: BOOST }, uPaint: { value: 0 }, uTrace: { value: 0 }, uWhich: { value: 0 }, uT: { value: T2 }, uScale: { value: 1 }, uSeg: { value: new THREE.Vector4() }, uSince: { value: 0 }, uSand: { value: 0 }, uLen: { value: new THREE.Vector3() },
      uPl: { value: [0, 1, 2].map(() => new THREE.Vector4()) }, uSt: { value: [0, 1, 2].map(() => new THREE.Vector4()) }, uZt: { value: [0, 1, 2].map(() => new THREE.Vector2()) },
    };
    const mat = (v: string, f: string, extra: Record<string, unknown> = {}, o: Partial<THREE.ShaderMaterialParameters> = {}) => keep(new THREE.ShaderMaterial({ uniforms: { ...u, ...Object.fromEntries(Object.entries(extra).map(([k, value]) => [k, { value }])) }, vertexShader: v, fragmentShader: f, ...o }));
    const add = (g: THREE.BufferGeometry, m: THREE.Material, order = 0) => { const x = new THREE.Mesh(keep(g), m); x.frustumCulled = false; x.renderOrder = order; scene.add(x); return x; };
    const sheet = (a: number, b: number) => new THREE.PlaneGeometry(2 * HX, 2 * HZ, a, b).rotateX(-Math.PI / 2), two = { side: THREE.DoubleSide };
    add(sheet(small ? 280 : 512, small ? 256 : 467), mat(S.topVert, S.landFrag, { uFine: 0 }, two)); add(sheet(1, 1), mat(S.floorVert, S.floorFrag, {}, two));
    /** Cara vertical: tira de 0 a 1 en alto, sobre un borde del bloque. */
    const wall = (along: 'x' | 'z', at: number) => { const g = new THREE.PlaneGeometry(1, 1, 320, 1), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const t = q.getX(i) * 2, b = q.getY(i) + 0.5; if (along === 'x') q.setXYZ(i, t * HX, b, at); else q.setXYZ(i, at, b, t * HZ); } return g; };
    for (const [g, at, shade, ox, oz] of [[wall('x', 0), 1, 0.95, 0, 1], [wall('x', -HZ), 0, 0.8, 0, -1], [wall('z', -HX), 0, 0.7, -1, 0], [wall('z', HX), 0, 0.7, 1, 0]] as [THREE.BufferGeometry, number, number, number, number][]) add(g, mat(S.wallVert, S.wallFrag, { uAt: at, uShade: shade, uOut: new THREE.Vector2(ox, oz) }, two));

    // Flechas de las placas y foco de cada terremoto.
    const shape = new THREE.Shape(); ([[-0.4, -0.06], [0.12, -0.06], [0.12, -0.17], [0.42, 0], [0.12, 0.17], [0.12, 0.06], [-0.4, 0.06]] as [number, number][]).forEach(([a, b], i) => (i ? shape.lineTo(a, b) : shape.moveTo(a, b)));
    const arrowM = keep(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthTest: false, side: THREE.DoubleSide })), arrows = B.arrows.map(([lo, la, deg]) => { const m = add(new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2), arrowM, 6); m.rotation.y = (deg * Math.PI) / 180; m.userData = { x: X(lo), z: Z(la), a: (deg * Math.PI) / 180 }; return m; });
    const starM = keep(new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, depthTest: false, side: THREE.DoubleSide })), star = add(new THREE.RingGeometry(0.75, 1, 48).rotateX(-Math.PI / 2), starM, 7), dot = add(new THREE.SphereGeometry(0.025, 20, 14), keep(new THREE.MeshBasicMaterial({ color: 0xfff1c4, transparent: true, depthTest: false })), 7);

    const clouds: { pts: THREE.Points; kind: string }[] = [];
    const cloud = (list: Shock[], kind: 'modern' | 'after', color: number) => {
      const g = keep(new THREE.BufferGeometry()), n = list.length;
      g.setAttribute('position', new THREE.Float32BufferAttribute(list.flatMap((q) => [X(q[0]), Yk(-q[2]), Z(q[1])]), 3));
      g.setAttribute('size', new THREE.Float32BufferAttribute(list.map((q) => 0.02 + Math.max(0, (q[3] ?? 3.5) - 3.5) * 0.02), 1));
      g.setAttribute('when', new THREE.Float32BufferAttribute(list.map((_, i) => 0.8 + (i / n) * (kind === 'after' ? 9 : 6)), 1));
      const pts = new THREE.Points(g, mat(S.dotVert, S.dotFrag, { uCol: new THREE.Color(color) }, { transparent: true, depthWrite: false, depthTest: false })); pts.frustumCulled = false; pts.renderOrder = 5; pts.visible = false; scene.add(pts); clouds.push({ pts, kind });
    };

    const ballM = keep(new THREE.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: 0.92, depthTest: false })), stemM = keep(new THREE.LineBasicMaterial({ color: 0xffe3ad, transparent: true, opacity: 0.6, depthTest: false }));
    const balls = B.big.map(([lo, la, km, mag]) => {
      const m = add(new THREE.SphereGeometry(0.022 * 2 ** (mag - 6), 24, 16), ballM, 7); m.position.set(X(lo), Yk(km), Z(la)); const g = keep(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute([X(lo), Yk(km), Z(la), X(lo), 0, Z(la)], 3));
      const l = new THREE.Line(g, stemM); l.frustumCulled = false; l.renderOrder = 6; scene.add(l); return { m, l, z: Z(la) };
    });

    let jets: THREE.Points | null = null, hyps: Corner[] = [], heightAt: (lo: number, la: number) => number = () => 0;
    (async () => {
      const get = (n: string) => pixels(`${p0.dataUrl}/${n}.png`), pic = (n: string) => new THREE.TextureLoader().loadAsync(`${p0.dataUrl}/${n}.jpg`), size = async (n: string) => { const i = new Image(); i.src = `${p0.dataUrl}/${n}.png`; await i.decode(); return [i.width, i.height] as const; };
      const [meta, a, mv, ax, ti, fa, nr, map, near, sx, sn] = await Promise.all([fetch(`${p0.dataUrl}/block.json`).then((r) => { if (!r.ok) throw new Error('block.json'); return r.json() as Promise<Meta>; }), get('block'), get('move'), get('layers'), get('times'), get('faults'), get('near'), pic('block'), pic('near'), size('layers'), size('near')]);
      if (!alive) { map.dispose(); near.dispose(); return; }
      const { w, h } = meta, half = THREE.DataUtils.toHalfFloat, lin = (v: number, lo: number, hi: number) => half(lo + (v / 255) * (hi - lo)), tall = (p: ArrayLike<number>, i: number) => meta.height[0] + ((p[i] * 256 + p[i + 1]) / 65535) * (meta.height[1] - meta.height[0]);
      const tex = (d: Uint16Array<ArrayBuffer>, tw: number, th: number) => { const t = keep(new THREE.DataTexture(d, tw, th, THREE.RGBAFormat, THREE.HalfFloatType)); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; };
      const make = (tw: number, th: number, put: (i: number, o: Uint16Array) => void) => { const o = new Uint16Array(tw * th * 4); for (let i = 0; i < o.length; i += 4) put(i, o); return tex(o, tw, th); };
      const hh = new Float32Array(w * h), one = half(1);
      u.uA.value = make(w, h, (i, o) => { const v = tall(a, i); hh[i / 4] = v; o[i] = half(v); o[i + 1] = lin(mv[i], ...meta.move); o[i + 2] = lin(mv[i + 1], ...meta.move); o[i + 3] = B.twin ? lin(mv[i + 2], ...meta.move) : 0; });
      u.uB.value = make(sx[0], sx[1], (i, o) => { o[i] = lin(ax[i], 0, 8); o[i + 1] = lin(ax[i + 1], 0, 10); o[i + 2] = lin(ax[i + 2], 0, 10); o[i + 3] = lin(ti[i + 2], 2, 10); });
      u.uC.value = make(sx[0], sx[1], (i, o) => { o[i] = lin(ti[i], 0, meta.seconds); o[i + 1] = lin(ti[i + 1], 0, meta.seconds); o[i + 2] = lin(fa[i], 0, 8); o[i + 3] = lin(fa[i + 1], -20, 20); });
      u.uH.value = make(sn[0], sn[1], (i, o) => { o[i] = half(tall(nr, i)); o[i + 1] = o[i + 2] = 0; o[i + 3] = one; });
      for (const [k, t] of [['uMap', map], ['uNear', near]] as const) { keep(t); t.flipY = false; t.anisotropy = 8; t.needsUpdate = true; u[k].value = t; }
      const [n0, n1, n2, n3] = meta.near, x0 = X(n0), x1 = X(n1), z0 = Z(n2), z1 = Z(n3); u.uBox.value.set(x0, z0, x1, z1);
      add(new THREE.PlaneGeometry(x1 - x0, z1 - z0, small ? 200 : 380, small ? 190 : 360).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0, (z0 + z1) / 2), mat(S.topVert, S.landFrag, { uFine: 1 }, two));
      heightAt = (lo, la) => { const i = Math.round(((X(lo) / HX) * 0.5 + 0.5) * (w - 1)), j = Math.round(((Z(la) / HZ) * 0.5 + 0.5) * (h - 1)); return (hh[Math.max(0, Math.min(h - 1, j)) * w + Math.max(0, Math.min(w - 1, i))] - B.zero) * RELIEF; };
      const planeM = mat(S.faultVert, S.faultFrag, {}, two);
      meta.planes.forEach((q, k) => {
        const [c0, c1, c2, c3] = q.corners.map(([lo, la, km]) => new THREE.Vector3(X(lo), Yk(km), Z(la))), [nx, nw] = q.n, pos: number[] = [], info: number[] = [], at: number[] = [], idx: number[] = [], p = new THREE.Vector3(), p2 = new THREE.Vector3();
        const cell = (d: number[], x: number, y: number) => { const i = Math.max(0, Math.min(nx - 1.001, x - 0.5)), j = Math.max(0, Math.min(nw - 1.001, y - 0.5)), i0 = Math.floor(i), j0 = Math.floor(j), a0 = i - i0, b0 = j - j0, g = (m: number, n: number) => d[m * nw + n]; return (g(i0, j0) * (1 - a0) + g(i0 + 1, j0) * a0) * (1 - b0) + (g(i0, j0 + 1) * (1 - a0) + g(i0 + 1, j0 + 1) * a0) * b0; };
        for (let i = 0; i <= nx; i++) for (let j = 0; j <= nw; j++) {
          p.lerpVectors(c0, c1, i / nx); p2.lerpVectors(c3, c2, i / nx); p.lerp(p2, j / nw); pos.push(p.x, p.y, p.z); info.push(cell(q.slip, i, j), cell(q.t, i, j), k); at.push(i, j);
          if (i && j) { const m = i * (nw + 1) + j; idx.push(m, m - 1, m - nw - 1, m - 1, m - nw - 2, m - nw - 1); }
        }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aInfo', new THREE.Float32BufferAttribute(info, 3)); g.setAttribute('aAt', new THREE.Float32BufferAttribute(at, 2)); g.setIndex(idx); add(g, planeM);
        const n = c1.clone().sub(c0).cross(c3.clone().sub(c0)).normalize(), mid = c0.clone().add(c1).multiplyScalar(0.5 / U), t = new THREE.Vector2(c1.x - c0.x, c1.z - c0.z); u.uLen.value.setComponent(k, t.length() / U / 2); t.normalize();
        u.uPl.value[k].set(n.x, n.y, n.z, -n.dot(mid)); u.uSt.value[k].set(t.x, t.y, mid.x, mid.z); u.uZt.value[k].set(q.corners[0][2], q.corners[2][2]);
      });
      cloud(meta.modern, 'modern', 0xffb24a); if (meta.after) cloud(meta.after, 'after', 0x7fd0ff);
      if (B.sand) {
        const g = keep(new THREE.BufferGeometry()), pos: number[] = [], info: number[] = []; let n = 0; const rnd = () => { const v = Math.sin(++n * 127.1 + 3.3) * 43758.5453; return v - Math.floor(v); };
        for (const [lo, la, km] of B.sand) for (let j = 0; j < (small ? 5 : 8); j++) {
          const a0 = rnd() * 6.283, r = Math.sqrt(rnd()) * km * U * 0.7, x = X(lo) + Math.cos(a0) * r, z = Z(la) + Math.sin(a0) * r, tall0 = 0.035 + 0.05 * rnd(), id = rnd();
          for (let q = 0; q < 26; q++) { pos.push(x, 0, z); info.push(id, tall0 * (0.75 + 0.4 * rnd()), rnd(), 0.010 + 0.012 * rnd()); }
        }
        g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aS', new THREE.Float32BufferAttribute(info, 4));
        jets = new THREE.Points(g, mat(S.sandVert, S.sandFrag, {}, { transparent: true, depthWrite: false })); jets.frustumCulled = false; jets.renderOrder = 4; scene.add(jets);
      }
      hyps = meta.hyps; { const p = meta.trace[0], q = meta.trace[meta.trace.length - 1]; u.uSeg.value.set(X(p[0]), Z(p[1]), X(q[0]), Z(q[1])); }
      ready = true; P.current.onReady();
    })().catch(() => { if (alive) P.current.onFail(); });

    let W = 1, Hh = 1, aspect = 1;
    const resize = () => { W = Math.max(1, el.clientWidth); Hh = Math.max(1, el.clientHeight); aspect = W / Hh; renderer.setSize(W, Hh); camera.aspect = aspect; camera.updateProjectionMatrix(); u.uScale.value = (Hh * renderer.getPixelRatio()) / (2 * Math.tan((camera.fov * Math.PI) / 360)); };
    const ro = new ResizeObserver(resize); ro.observe(el); resize();
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }); io.observe(el);
    const pose = (s: QuakeStage) => { const t = new THREE.Vector3(...s.target), c = new THREE.Vector3(...s.cam).sub(t).multiplyScalar(Math.max(1, (s.fit ?? 1.5) / aspect)); return { t, c: c.add(t) }; };
    let cur = -1, since = 0, clock = 0, last = performance.now(), fly = 1; const fromC = new THREE.Vector3(), fromT = new THREE.Vector3(), v3 = new THREE.Vector3(), marksEl = el.querySelector('div')!;
    { const q = pose(p0.stages[p0.stage]); camera.position.copy(q.c); controls.target.copy(q.t); }
    u.uCut.value = Z(p0.cut); u.uLift.value = p0.lift * LIFT;

    function frame(now: number) {
      raf = 0; if (!alive || !visible) return;
      const p = P.current, s = p.stages[p.stage], dt = Math.min(0.05, (now - last) / 1000); last = now; const run = p.paused || !ready ? 0 : dt, ease = still ? 1 : 1 - Math.exp(-dt * 3.2);
      if (p.stage !== cur) { const first = cur < 0; cur = p.stage; since = still ? 60 : 0; fly = first || still ? 1 : 0; fromC.copy(camera.position); fromT.copy(controls.target); touched = false; }
      since += run; clock += run; u.uTime.value = u.uSince.value = since;
      if (fly < 1 && !touched) {
        fly = Math.min(1, fly + dt / 1.7); const e = smooth(0, 1, fly), q = pose(s), d = Math.exp(THREE.MathUtils.lerp(Math.log(fromC.distanceTo(fromT)), Math.log(q.c.distanceTo(q.t)), e));
        controls.target.lerpVectors(fromT, q.t, e); v3.copy(fromC).sub(fromT).normalize().lerp(q.c.clone().sub(q.t).normalize(), e).normalize(); camera.position.copy(controls.target).addScaledVector(v3, d);
      } else fly = 1;
      controls.update();
      const to = (k: string, v: number) => { u[k].value += (v - u[k].value) * ease; };
      to('uCut', Z(p.cut)); to('uLift', p.lift * LIFT); to('uLock', s.lock ?? 0); to('uShake', s.shake ? 1 : 0); to('uOther', s.others ? 1 : 0); to('uPaint', s.paint ? 1 : 0); to('uTrace', s.trace ? 1 : 0); to('uBoost', s.boost ?? BOOST); u.uWhich.value = s.planes ?? 0; u.uOpen.value = u.uLift.value > 0.012 ? 1 : 0;

      // Rotura: el reloj corre en segundos reales, más rápido; al terminar espera y vuelve a empezar.
      let label = ''; const done = s.done ?? 0, ev = s.event;
      if (ev && s.rupture) { const all = B.seconds[ev - 1], k = still ? 9 : since % (s.rupture + HOLD), T = (k / s.rupture) * all; T2.set(ev !== 2 ? T : -99, ev !== 1 ? T : -99, -99); u.uRing.value = still ? 0 : 1; label = p.hud.time.replace('#', String(Math.round(Math.min(T, all)))); }
      else { T2.set(done === 1 || done === 3 ? 999 : -99, done === 2 || done === 3 ? 999 : -99, done === 4 ? 999 : -99); u.uRing.value = 0; }
      if (hud.current && hud.current.textContent !== label) hud.current.textContent = label;

      const lifted = u.uLift.value as number, shown = (la: number) => Z(la) <= u.uCut.value + 0.01;
      arrowM.opacity += ((s.drift ? 0.9 : 0) - arrowM.opacity) * ease; arrows.forEach((m) => { const { x, z, a } = m.userData as { x: number; z: number; a: number }, k = still ? 0 : ((clock * 0.09) % 0.3) - 0.15; m.visible = arrowM.opacity > 0.02 && z < u.uCut.value; m.position.set(x + Math.cos(a) * k, 0.14 + lifted, z - Math.sin(a) * k); });
      to('uSand', s.sand ? 1 : 0); if (jets) jets.visible = u.uSand.value > 0.02 && !still;
      const which = B.twin ? (ev === 3 ? (T2.x < B.twin.gap ? 1 : 2) : s.lock ? (s.planes === 4 ? 3 : 2) : undefined) : (ev ?? (s.lock ? s.planes : undefined)), foc = which ? hyps[which - 1] : undefined; star.visible = dot.visible = !!foc; if (foc) { const [lo, la, km] = foc, k = still ? 0.4 : (clock * 0.6) % 1; dot.position.set(X(lo), Yk(km), Z(la)); star.position.copy(dot.position); star.scale.setScalar(0.05 + 0.3 * k); starM.opacity = 1 - k; }
      clouds.forEach((c) => { c.pts.visible = c.kind === s.quakes; }); balls.forEach((q) => { q.m.visible = q.l.visible = !!s.big && q.z <= u.uCut.value; });
      if (ready) renderer.render(scene, camera);

      p.marks.forEach((m, i) => {
        const n = marksEl.children[i] as HTMLElement | undefined; if (!n) return; const [lo, la, km] = m.at;
        v3.set(X(lo), m.up ? Yk(heightAt(lo, la)) + lifted + 0.008 : Yk(Math.max(B.deep, km)), Z(la)).project(camera); const x = (v3.x * 0.5 + 0.5) * W, y = (-v3.y * 0.5 + 0.5) * Hh, w = n.offsetWidth;
        const on = ready && p.labels && m.stages.includes(p.stage) && fly > 0.85 && v3.z < 1 && y > 12 && y < Hh - 12 && (!m.up || shown(la)) && (m.side === 'r' ? x > 0 && x + w < W : x - w > 0 && x < W);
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
