'use client';
/*
 * Terremoto de una falla que se corre de costado (three.js): bloque con el relieve real cuyo suelo se levanta para ver
 * las fallas como paredes. El suelo se corre de lado con lo calculado para cada lugar. Ejes en `geometry.ts`.
 */
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { QuakeStage, StrikeBlock } from '@/lib/quake/study/types';
import { makeGeo, type Shock, Y } from './geometry';
import { pixels, type QuakeSceneProps, smooth } from './QuakeScene';
import { DEEP, makeStrikeShaders } from './strikeShaders';

type Fault = { ev: 1 | 2; p: [number, number][]; t: number[]; slip: number[][] };
type Meta = { w: number; h: number; height: [number, number]; move: number; seconds: number; dist: number; depths: number[]; faults: Fault[]; after: Shock[]; modern: Shock[] };
type Props = Omit<QuakeSceneProps, 'block' | 'bars'> & { block: StrikeBlock };
const LIFT = 1.15, HOLD = 7;

/** Pared de la falla: cada tramo se parte en pedazos chicos y el deslizamiento se suaviza entre uno y otro. */
function faultWall(q: Fault, depths: number[], X: (lon: number) => number, Z: (lat: number) => number) {
  const n = q.p.length - 1, m = depths.length - 1, NS = 4, ND = 12, pos: number[] = [], info: number[] = [], idx: number[] = [], cols = n * NS + 1;
  const at = (s: number, d: number) => { const a = Math.max(0, Math.min(n - 1.001, s - 0.5)), b = Math.max(0, Math.min(m - 1.001, d - 0.5)), i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j, g = (x: number, y: number) => q.slip[Math.min(n - 1, x)][Math.min(m - 1, y)]; return (g(i, j) * (1 - u) + g(i + 1, j) * u) * (1 - v) + (g(i, j + 1) * (1 - u) + g(i + 1, j + 1) * u) * v; };
  for (let c = 0; c < cols; c++) {
    const s = c / NS, i = Math.min(n - 1, Math.floor(s)), u = s - i, mix = (a: number, b: number) => a + (b - a) * u, x = X(mix(q.p[i][0], q.p[i + 1][0])), z = Z(mix(q.p[i][1], q.p[i + 1][1])), t = mix(q.t[i], q.t[i + 1]);
    for (let r = 0; r <= ND; r++) { const d = (r / ND) * m; pos.push(x, Y(-(depths[m] * r) / ND), z); info.push(at(s, d) * (r === ND ? 0.3 : 1), t, q.ev - 1); if (c && r) { const k = c * (ND + 1) + r; idx.push(k, k - 1, k - ND - 1, k - 1, k - ND - 2, k - ND - 1); } }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aInfo', new THREE.Float32BufferAttribute(info, 3)); g.setIndex(idx); return g;
}

export default function StrikeScene(props: Props) {
  const box = useRef<HTMLDivElement>(null), hud = useRef<HTMLParagraphElement>(null), P = useRef(props);
  useEffect(() => { P.current = props; });
  useEffect(() => {
    const el = box.current!, p0 = P.current, B = p0.block, { HX, HZ, X, Z } = makeGeo(B), S = makeStrikeShaders(B); let alive = true, raf = 0, visible = true, ready = false;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch { p0.onFail(); return; }
    const trash: { dispose: () => void }[] = [renderer], keep = <T extends { dispose: () => void }>(x: T) => { trash.push(x); return x; };
    const small = el.clientWidth < 700, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.75 : 2)); renderer.setClearColor(0x000000, 0); renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    const dom = renderer.domElement; el.prepend(dom);
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(34, 1, 0.05, 120), controls = new OrbitControls(camera, dom);
    controls.enableDamping = true; controls.enablePan = false; controls.minDistance = 1.4; controls.maxDistance = 30; controls.maxPolarAngle = 1.62; controls.enableZoom = false; dom.style.touchAction = 'pan-y';
    // La rueda sola mueve la página; con Ctrl (o dos dedos) acerca el modelo.
    const onWheel = (e: WheelEvent) => { controls.enableZoom = e.ctrlKey || e.metaKey; }; dom.addEventListener('wheel', onWheel, { capture: true, passive: true });
    const fingers = new Set<number>(), fDown = (e: PointerEvent) => { if (e.pointerType === 'touch') { fingers.add(e.pointerId); controls.enableZoom = fingers.size > 1; } }, fUp = (e: PointerEvent) => { fingers.delete(e.pointerId); };
    dom.addEventListener('pointerdown', fDown, { capture: true }); addEventListener('pointerup', fUp); addEventListener('pointercancel', fUp);
    let touched = false; controls.addEventListener('start', () => { touched = true; });
    const onLost = () => { p0.onFail(); }; dom.addEventListener('webglcontextlost', onLost);

    const blank = keep(new THREE.DataTexture(new Uint8Array(4), 1, 1)); blank.needsUpdate = true;
    const T2 = new THREE.Vector2(-99, -99);
    const u: Record<string, THREE.IUniform> = {
      uA: { value: blank }, uB: { value: blank }, uC: { value: blank }, uMap: { value: blank }, uCut: { value: HZ }, uLift: { value: 0 }, uOpen: { value: 0 }, uTime: { value: 0 }, uLock: { value: 0 }, uShake: { value: 0 },
      uLines: { value: 0 }, uOther: { value: 0 }, uRing: { value: 0 }, uBend: { value: 0 }, uT: { value: T2 }, uScale: { value: 1 }, uSince: { value: 0 },
    };
    const mat = (v: string, f: string, extra: Record<string, unknown> = {}, o: Partial<THREE.ShaderMaterialParameters> = {}) => keep(new THREE.ShaderMaterial({ uniforms: { ...u, ...Object.fromEntries(Object.entries(extra).map(([k, value]) => [k, { value }])) }, vertexShader: v, fragmentShader: f, ...o }));
    const add = (g: THREE.BufferGeometry, m: THREE.Material, order = 0) => { const x = new THREE.Mesh(keep(g), m); x.frustumCulled = false; x.renderOrder = order; scene.add(x); return x; };
    const sheet = (a: number, b: number) => new THREE.PlaneGeometry(2 * HX, 2 * HZ, a, b).rotateX(-Math.PI / 2), two = { side: THREE.DoubleSide };
    add(sheet(small ? 260 : 460, small ? 250 : 440), mat(S.topVert, S.landFrag, {}, two)); add(sheet(1, 1), mat(S.floorVert, S.floorFrag, {}, two));
    /** Cara vertical: tira de 0 a 1 en alto, sobre un borde del bloque. */
    const wall = (along: 'x' | 'z', at: number) => { const g = new THREE.PlaneGeometry(1, 1, 320, 1), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const t = q.getX(i) * 2, b = q.getY(i) + 0.5; if (along === 'x') q.setXYZ(i, t * HX, b, at); else q.setXYZ(i, at, b, t * HZ); } return g; };
    for (const [g, at, shade] of [[wall('x', 0), 1, 0.62], [wall('x', -HZ), 0, 0.4], [wall('z', -HX), 0, 0.46], [wall('z', HX), 0, 0.46]] as [THREE.BufferGeometry, number, number][]) add(g, mat(S.wallVert, S.wallFrag, { uAt: at, uShade: shade }, two));

    // Flechas de las placas y foco de cada terremoto.
    const shape = new THREE.Shape(); ([[-0.4, -0.06], [0.12, -0.06], [0.12, -0.17], [0.42, 0], [0.12, 0.17], [0.12, 0.06], [-0.4, 0.06]] as [number, number][]).forEach(([a, b], i) => (i ? shape.lineTo(a, b) : shape.moveTo(a, b)));
    const arrowM = keep(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthTest: false, side: THREE.DoubleSide })), arrows = B.arrows.map(([lo, la, deg]) => { const m = add(new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2), arrowM, 6); m.rotation.y = (deg * Math.PI) / 180; m.userData = { x: X(lo), z: Z(la), a: (deg * Math.PI) / 180 }; return m; });
    const starM = keep(new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, depthTest: false, side: THREE.DoubleSide })), star = add(new THREE.RingGeometry(0.75, 1, 48).rotateX(-Math.PI / 2), starM, 7), dot = add(new THREE.SphereGeometry(0.03, 20, 14), keep(new THREE.MeshBasicMaterial({ color: 0xfff1c4, transparent: true, depthTest: false })), 7);

    const clouds: { pts: THREE.Points; kind: string }[] = [];
    const cloud = (list: Shock[], kind: 'modern' | 'after', color: number) => {
      const g = keep(new THREE.BufferGeometry()), n = list.length;
      g.setAttribute('position', new THREE.Float32BufferAttribute(list.flatMap((q) => [X(q[0]), Y(-q[2]), Z(q[1])]), 3));
      g.setAttribute('size', new THREE.Float32BufferAttribute(list.map((q) => 0.022 + Math.max(0, (q[3] ?? 4) - 4) * 0.022), 1));
      g.setAttribute('when', new THREE.Float32BufferAttribute(list.map((_, i) => 0.8 + (i / n) * 6), 1));
      const pts = new THREE.Points(g, mat(S.dotVert, S.dotFrag, { uCol: new THREE.Color(color) }, { transparent: true, depthWrite: false, depthTest: false })); pts.frustumCulled = false; pts.renderOrder = 5; pts.visible = false; scene.add(pts); clouds.push({ pts, kind });
    };

    let heightAt: (lo: number, la: number) => number = () => 0;
    (async () => {
      const get = (n: string) => pixels(`${p0.dataUrl}/${n}.png`);
      const [meta, a, m1, m2, q, map] = await Promise.all([fetch(`${p0.dataUrl}/block.json`).then((r) => { if (!r.ok) throw new Error('block.json'); return r.json() as Promise<Meta>; }), get('block'), get('move1'), get('move2'), get('faults'), new THREE.TextureLoader().loadAsync(`${p0.dataUrl}/block.jpg`)]);
      if (!alive) { map.dispose(); return; }
      const { w, h, move } = meta, n = w * h, half = THREE.DataUtils.toHalfFloat, hh = new Float32Array(n), A = new Uint16Array(n * 4), M = new Uint16Array(n * 4), C = new Uint16Array(n * 4), lin = (v: number, lo: number, hi: number) => half(lo + (v / 255) * (hi - lo));
      for (let k = 0; k < n; k++) {
        const i = k * 4; hh[k] = meta.height[0] + ((a[i] * 256 + a[i + 1]) / 65535) * (meta.height[1] - meta.height[0]);
        A[i] = half(hh[k]); A[i + 1] = lin(a[i + 2], -1, 1); A[i + 2] = lin(q[i], 0, meta.dist); A[i + 3] = lin(q[i + 1], 0, meta.dist);
        M[i] = lin(m1[i], -move, move); M[i + 1] = lin(m1[i + 1], -move, move); M[i + 2] = lin(m2[i], -move, move); M[i + 3] = lin(m2[i + 1], -move, move);
        C[i] = lin(m1[i + 2], 0, meta.seconds); C[i + 1] = lin(m2[i + 2], 0, meta.seconds); C[i + 2] = lin(q[i + 2], 2, 10); C[i + 3] = half(1);
      }
      const tex = (d: Uint16Array<ArrayBuffer>) => { const t = keep(new THREE.DataTexture(d, w, h, THREE.RGBAFormat, THREE.HalfFloatType)); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; };
      u.uA.value = tex(A); u.uB.value = tex(M); u.uC.value = tex(C); keep(map); map.flipY = false; map.anisotropy = 8; map.needsUpdate = true; u.uMap.value = map;
      heightAt = (lo, la) => { const i = Math.round(((X(lo) / HX) * 0.5 + 0.5) * (w - 1)), j = Math.round(((Z(la) / HZ) * 0.5 + 0.5) * (h - 1)); return hh[Math.max(0, Math.min(h - 1, j)) * w + Math.max(0, Math.min(w - 1, i))]; };
      const wallM = mat(S.faultVert, S.faultFrag, {}, two); meta.faults.forEach((x) => add(faultWall(x, meta.depths, X, Z), wallM));
      cloud(meta.modern, 'modern', 0xffb24a); cloud(meta.after, 'after', 0xffc46b);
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
      to('uCut', Z(p.cut)); to('uLift', p.lift * LIFT); to('uLock', s.lock ?? 0); to('uShake', s.shake ? 1 : 0); to('uLines', s.lines ? 1 : 0); to('uOther', s.others ? 1 : 0); u.uOpen.value = u.uLift.value > 0.015 ? 1 : 0;
      // El doblez crece despacio y vuelve a empezar.
      if (s.bend) u.uBend.value = s.bend * 0.13 * (still ? 1 : smooth(0.6, 7, since % 9.5)); else to('uBend', 0);

      // Rotura: el reloj corre en segundos reales, más rápido; al terminar espera y vuelve a empezar.
      let label = ''; const done = s.done ?? 0, ev = s.event;
      if (ev && s.rupture) { const all = B.seconds[ev - 1], k = still ? 9 : since % (s.rupture + HOLD), T = (k / s.rupture) * all; T2.set(ev === 1 ? T : 999, ev === 2 ? T : -99); u.uRing.value = still ? 0 : 1; label = p.hud.time.replace('#', String(Math.round(Math.min(T, all)))); }
      else { T2.set(done > 0 ? 999 : -99, done > 1 ? 999 : -99); u.uRing.value = 0; }
      if (hud.current && hud.current.textContent !== label) hud.current.textContent = label;

      const lifted = u.uLift.value as number, shown = (la: number) => Z(la) <= u.uCut.value + 0.01;
      arrowM.opacity += ((s.drift ? 0.9 : 0) - arrowM.opacity) * ease; arrows.forEach((m) => { const { x, z, a } = m.userData as { x: number; z: number; a: number }, k = still ? 0 : ((clock * 0.09) % 0.3) - 0.15; m.visible = arrowM.opacity > 0.02 && z < u.uCut.value; m.position.set(x + Math.cos(a) * k, 0.16 + lifted, z - Math.sin(a) * k); });
      star.visible = dot.visible = !!ev; if (ev) { const [lo, la, km] = B.stars[ev - 1], k = still ? 0.4 : (clock * 0.6) % 1; dot.position.set(X(lo), Y(km), Z(la)); star.position.copy(dot.position); star.scale.setScalar(0.05 + 0.3 * k); starM.opacity = 1 - k; }
      clouds.forEach((c) => { c.pts.visible = c.kind === s.quakes; });
      if (ready) renderer.render(scene, camera);

      p.marks.forEach((m, i) => {
        const n = marksEl.children[i] as HTMLElement | undefined; if (!n) return; const [lo, la, km] = m.at;
        v3.set(X(lo), m.up ? Y(heightAt(lo, la)) + lifted + 0.01 : Y(Math.max(DEEP, km)), Z(la)).project(camera); const x = (v3.x * 0.5 + 0.5) * W, y = (-v3.y * 0.5 + 0.5) * Hh, w = n.offsetWidth;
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
