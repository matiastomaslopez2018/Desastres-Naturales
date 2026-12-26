/*
 * Controla los estudios de volcanes antes de integrarlos: citas, idiomas, archivos, encuadres y geometría.
 *   npx tsx scripts/check-studies.ts          (o: npm run check-studies)
 * Sale con error si algo no cumple docs/estudios/VOLCANES.md.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { MODELS } from '../src/components/volcano/inside/models';
import { getStudy, STUDY_NUMS } from '../src/lib/volcano/study';
import type { Bi, VolcanoStudyData } from '../src/lib/volcano/study/types';
import { QUAKE_STUDIES } from '../src/lib/quake/study';
import type { QuakeStudyData } from '../src/lib/quake/study/types';

const cites = (s: string) => [...s.matchAll(/\{([a-z0-9,]+)\}/g)].flatMap((m) => m[1].split(','));

function check(d: VolcanoStudyData) {
  const bad: string[] = [], m = MODELS[d.model], used = new Set<string>();
  const text = (where: string, b: Bi, needsCite = false) => {
    if (!b.es || !b.en) bad.push(`${where}: falta un idioma`);
    const a = cites(b.es), e = cites(b.en);
    if ([...a].sort().join() !== [...e].sort().join()) bad.push(`${where}: las citas no coinciden entre idiomas (${a} / ${e})`);
    if (/[{}]/.test(b.es.replace(/\{[a-z0-9,]+\}/g, '')) || /[{}]/.test(b.en.replace(/\{[a-z0-9,]+\}/g, ''))) bad.push(`${where}: cita mal escrita`);
    if (needsCite && !a.length) bad.push(`${where}: sin cita`);
    for (const k of a) { used.add(k); if (!d.refs[k]) bad.push(`${where}: la cita ${k} no está en refs`); }
  };
  text('intro', d.intro);
  if (cites(d.intro.es).length) bad.push('intro: no muestra citas; van en las etapas y secciones');
  d.stages.forEach((s) => { text(`etapa ${s.id}`, s.text, true); if (s.cut < 0 || s.cut > 8) bad.push(`etapa ${s.id}: cut fuera de 0 a 8`); if (Math.hypot(...s.cam.map((x, i) => x - s.target[i])) > 90) bad.push(`etapa ${s.id}: cámara a más de 90 km`); });
  if (new Set(d.stages.map((s) => s.id)).size !== d.stages.length) bad.push('etapas con id repetido');
  d.marks.forEach((k) => { if (!k.text.es || !k.text.en) bad.push('rótulo sin traducir'); for (const i of k.stages) if (!d.stages[i]) bad.push(`rótulo "${k.text.es}": la etapa ${i} no existe`); });
  d.sections.forEach((s) => {
    if (!s.p.some((p) => cites(p.es).length)) bad.push(`sección ${s.id}: sin ninguna cita`);
    s.p.forEach((p, i) => text(`sección ${s.id}, párrafo ${i + 1}`, p));
    s.charts?.forEach((g) => { if (g.note && cites(g.note.es + g.note.en).length) bad.push(`gráfico "${g.title.es}": la nota no muestra citas; van en las filas o el texto`); });
    s.charts?.forEach((g) => g.rows.forEach((r) => { text(`gráfico "${g.title.es}", fila "${r.name.es}"`, r.name, true); if (r.from < g.domain[0] || (r.to ?? r.from) > g.domain[1] || (r.to ?? r.from) < r.from) bad.push(`gráfico "${g.title.es}": rango fuera del eje en "${r.name.es}"`); }));
  });
  d.eruptions.forEach((e) => text(`erupción ${e.date.es}`, e.what, true));
  d.basis.forEach((b) => text(`basis ${b.kind}`, b.text));
  for (const k of ['measured', 'inferred', 'schematic']) if (!d.basis.some((b) => b.kind === k)) bad.push(`falta aclarar qué es "${k}" en basis`);
  for (const [k, r] of Object.entries(d.refs)) { if (!/^(https:\/\/|http:\/\/kvert\.febras\.net\/)/.test(r.url)) /* El KVERT no tiene https. */ bad.push(`ref ${k}: url sin https`); if (!used.has(k)) bad.push(`ref ${k}: no se cita`); }
  for (const f of ['block.json', 'block.png', 'block.jpg', ...(d.stages.some((s) => s.lahar || s.flow) ? ['flows.json'] : []), ...(m?.dome ? ['before.png'] : [])]) if (!existsSync(join(process.cwd(), 'public', d.dataUrl, f))) bad.push(`falta ${d.dataUrl}/${f}`);
  if (!m) bad.push(`el modelo "${d.model}" no existe`);
  else {
    m.bodies.forEach((b, i) => { const a = ((b.tilt ?? 0) * Math.PI) / 180, hx = Math.hypot(b.s[0] * Math.cos(a), b.s[1] * Math.sin(a)), hy = Math.hypot(b.s[0] * Math.sin(a), b.s[1] * Math.cos(a)); if (b.c[1] - hy < m.bottom || b.c[1] + hy > m.top || Math.abs(b.c[0]) + hx > 8 || Math.abs(b.c[2]) + b.s[2] > 8) bad.push(`cuerpo de magma ${i}: se sale del bloque`); if (b.s.some((x) => x <= 0)) bad.push(`cuerpo de magma ${i}: semieje no positivo`); });
    m.dikes.forEach((k, i) => { if (k.y0 >= k.y1 || k.y0 < m.bottom) bad.push(`dique ${i}: alturas inválidas`); });
    if (!/vec3 strata\(/.test(m.strata) || !/float melt\(/.test(m.strata)) bad.push('strata debe definir strata() y melt()');
    for (const c of [m.crater, ...(m.craters ?? [])]) if (c && !(c.r0 < c.r1 && c.r1 < c.r && c.floor < c.rim && c.rim <= m.top)) bad.push('cráter: medidas incoherentes');
    const c = m.crater;
    for (const s of d.stages) {
      if (c && m.epochs && (s.epoch ?? 2) > 0) continue;
      // Un conducto que se vacía (lakeFrom más arriba que lake) puede quedar por debajo del cráter.
      if (c ? (s.lake < c.floor && !((s.lakeFrom ?? 0) > s.lake && s.lake >= m.conduit.bottom)) || s.lake > c.rim : s.lake < m.bottom || s.lake > m.top) bad.push(`etapa ${s.id}: el nivel del magma queda fuera del ${c ? 'cráter' : 'bloque'}`);
      if (!m.dome && (s.grow !== undefined || s.growFrom !== undefined || s.spine)) bad.push(`etapa ${s.id}: usa grow o spine, pero el modelo no tiene dome`);
      for (const [k, v] of Object.entries({ grow: s.grow, growFrom: s.growFrom, spine: s.spine, ashfall: s.ashfall })) if (v !== undefined && (v < 0 || v > 1)) bad.push(`etapa ${s.id}: ${k} fuera de 0 a 1`);
    }
  }
  return bad;
}

/** Lo mismo para los terremotos: citas, idiomas, archivos y que todo caiga dentro del bloque. */
function checkQuake(d: QuakeStudyData) {
  const bad: string[] = [], used = new Set<string>();
  const text = (where: string, b: Bi, needsCite = false) => {
    if (!b.es || !b.en) bad.push(`${where}: falta un idioma`);
    const a = cites(b.es), e = cites(b.en);
    if ([...a].sort().join() !== [...e].sort().join()) bad.push(`${where}: las citas no coinciden entre idiomas (${a} / ${e})`);
    if (/[{}]/.test((b.es + b.en).replace(/\{[a-z0-9,]+\}/g, ''))) bad.push(`${where}: cita mal escrita`);
    if (needsCite && !a.length) bad.push(`${where}: sin cita`);
    for (const k of a) { used.add(k); if (!d.refs[k]) bad.push(`${where}: la cita ${k} no está en refs`); }
  };
  const B = d.block, { center, half } = B, cutOf = (k: number) => ('tiles' in B ? B.tiles[d.stages[k].tile ?? 'near'].cutRange : B.cutRange), inside = (lo: number, la: number) => Math.abs(lo - center[0]) <= half[0] + 1e-6 && Math.abs(la - center[1]) <= half[1] + 1e-6;
  if (cites(d.intro.es + d.intro.en).length) bad.push('intro: no muestra citas');
  d.stages.forEach((s, k) => { text(`etapa ${s.id}`, s.text, true); if (!s.name.es || !s.name.en) bad.push(`etapa ${s.id}: nombre sin traducir`); const cutRange = cutOf(k); if (s.cut < cutRange[0] || s.cut > cutRange[1]) bad.push(`etapa ${s.id}: corte fuera del bloque`); });
  d.marks.forEach((k) => { if (!k.text.es || !k.text.en) bad.push('rótulo sin traducir'); if (!inside(k.at[0], k.at[1])) bad.push(`rótulo "${k.text.es}": fuera del bloque`); for (const i of k.stages) { if (!d.stages[i]) { bad.push(`rótulo "${k.text.es}": la etapa ${i} no existe`); continue; } if ('tiles' in B) { const [a, b, c, e] = B.tiles[d.stages[i].tile ?? 'near'].box; if (k.at[0] < a - 2e-3 || k.at[0] > c + 2e-3 || k.at[1] < b - 2e-3 || k.at[1] > e + 2e-3) bad.push(`rótulo "${k.text.es}": fuera de la vista de la etapa ${i}`); } } });
  d.bars.forEach((b) => { if (!inside(b[0], b[1])) bad.push(`flecha ${b}: fuera del bloque`); });
  d.sections.forEach((s) => {
    s.p.forEach((p, i) => text(`sección ${s.id}, párrafo ${i + 1}`, p, i === 0 && s.id !== 'wave'));
    s.charts?.forEach((g) => { if (g.note && cites(g.note.es + g.note.en).length) bad.push(`gráfico "${g.title.es}": la nota no muestra citas`); g.rows.forEach((r) => { text(`gráfico "${g.title.es}", fila "${r.name.es}"`, r.name, true); if (r.from < g.domain[0] || (r.to ?? r.from) > g.domain[1] || (r.to ?? r.from) < r.from) bad.push(`gráfico "${g.title.es}": rango fuera del eje en "${r.name.es}"`); }); });
  });
  d.timeline.rows.forEach((e) => text(`fecha ${e.date.es}`, e.what, true));
  d.basis.forEach((b) => text(`basis ${b.kind}`, b.text));
  for (const [k, r] of Object.entries(d.refs)) { if (!r.url.startsWith('https://')) bad.push(`ref ${k}: url sin https`); if (!used.has(k)) bad.push(`ref ${k}: no se cita`); }
  const files = 'tiles' in B ? ['near.png', 'near-dz.png', 'far.png', 'far-dz.png', 'flow1.png', 'flow2.png', 'flow-near.png', 'near-before.jpg', 'near-after.jpg', 'far-before.jpg', 'far-after.jpg'] : 'zero' in B ? ['block.png', 'block.jpg', 'near.png', 'near.jpg', 'move.png', 'layers.png', 'times.png', 'faults.png'] : ['block.png', 'block.jpg', ...('along' in B ? ['move1.png', 'move2.png', 'faults.png'] : ['slab.png'])];
  for (const f of ['block.json', ...files]) if (!existsSync(join(process.cwd(), 'public', d.dataUrl, f))) bad.push(`falta ${d.dataUrl}/${f}`);
  return bad;
}

async function main() {
  let fail = 0;
  for (const n of STUDY_NUMS) {
    const d = await getStudy(n); if (!d) { console.log(`${n}: reservado, sin estudio todavía`); continue; }
    const bad = check(d); fail += bad.length;
    console.log(`${n} ${d.model}: ${d.stages.length} etapas, ${Object.keys(d.refs).length} fuentes (${Object.values(d.refs).filter((r) => r.read === 'full').length} leídas completas), ${bad.length ? `${bad.length} problemas` : 'todo en orden'}`);
    bad.forEach((b) => console.log('  -', b));
  }
  for (const d of Object.values(QUAKE_STUDIES)) {
    const bad = checkQuake(d); fail += bad.length;
    console.log(`${d.slug}: ${d.stages.length} etapas, ${Object.keys(d.refs).length} fuentes, ${bad.length ? `${bad.length} problemas` : 'todo en orden'}`); bad.forEach((b) => console.log('  -', b));
  }
  if (fail) process.exit(1);
}
void main();
