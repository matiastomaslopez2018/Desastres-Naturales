import type { Lang } from '@/lib/types';
import type { Bi, VolcanoStudyData } from '@/lib/volcano/study/types';
import { cite, numberRefs } from '@/lib/volcano/study/cite';
import { InsideViewer } from './InsideViewer';
import { RangeChart } from './RangeChart';

const TX = {
  es: { h: (n: string) => `${n} por dentro`, basis: 'Qué es dato y qué es dibujo en el modelo', erup: 'Erupciones históricas destacadas', refs: 'Trabajos citados',
    kind: { measured: 'Medido', inferred: 'Deducido', schematic: 'Dibujo esquemático' }, full: 'texto completo', part: 'leído en parte', abs: 'resumen',
    note: (d: string) => `Modelo: relieve Copernicus DEM GLO-30, © DLR e.V. 2010-2014 y © Airbus Defence and Space GmbH 2014-2018, provisto por la UE y la ESA. Imagen: contiene datos modificados de Copernicus Sentinel-2 ${d}.`, on: (d: string) => `del ${d}`, mix: (n: number, a: number, b: number) => `de ${n} días distintos, de ${a} a ${b}`,
    read: 'Al lado de cada trabajo se indica si se leyó el texto completo, una parte o solo el resumen publicado.' },
  en: { h: (n: string) => `Inside ${n}`, basis: 'What is data and what is drawing in the model', erup: 'Notable historical eruptions', refs: 'Works cited',
    kind: { measured: 'Measured', inferred: 'Inferred', schematic: 'Schematic drawing' }, full: 'full text', part: 'read in part', abs: 'abstract',
    note: (d: string) => `Model: relief from Copernicus DEM GLO-30, © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018, provided by the EU and ESA. Image: contains modified Copernicus Sentinel-2 data from ${d}.`, on: (d: string) => d, mix: (n: number, a: number, b: number) => `${n} different days, ${a} to ${b}`,
    read: 'Each work states whether the full text, part of it or only the published abstract was read.' },
};

/** Estudio de un volcán: modelo 3D por etapas, texto con citas, erupciones y fuentes. */
export function VolcanoStudy({ lang, name, d }: { lang: Lang; name: string; d: VolcanoStudyData }) {
  const t = TX[lang], paras = d.sections.flatMap((s) => [...s.p, ...(s.charts ?? []).flatMap((g) => g.rows.map((r) => r.name))]);
  const nums = numberRefs([...d.stages.map((s) => s.text.es), ...paras.map((p) => p.es), ...d.eruptions.map((e) => e.what.es), ...d.basis.map((b) => b.text.es)], d.refs);
  const c = (x: string) => cite(x, nums);
  // Al visor (cliente) le llega solo el idioma de la página: lo que se le pasa queda escrito en la página guardada.
  const solo = (b: Bi) => ({ [lang]: b[lang] }) as Bi;
  const stages = d.stages.map((s) => ({ ...s, name: solo(s.name), text: solo(s.text) })), marks = d.marks.map((m) => ({ ...m, text: solo(m.text) }));
  const date = new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(d.imageDate));
  return (
    <section className="vst">
      <h2 className="ed-h3">{t.h(name)}</h2>
      <p className="vst-intro">{d.intro[lang]}</p>
      <InsideViewer lang={lang} dataUrl={d.dataUrl} model={d.model} stages={stages} marks={marks} nums={nums} />
      <details className="vst-basis">
        <summary>{t.basis}</summary>
        <dl>{d.basis.map((b) => <div key={b.kind}><dt><span className={`vin-kind k-${b.kind}`}>{t.kind[b.kind]}</span></dt><dd>{c(b.text[lang])}</dd></div>)}</dl>
        <p className="ed-note">{t.note(d.imageMix ? t.mix(d.imageMix.days, ...d.imageMix.years) : t.on(date))}</p>
      </details>
      <div className="vst-body">
        {d.sections.map((s) => <section key={s.id}><h3>{s.h[lang]}</h3>{s.p.map((p, i) => <p key={i}>{c(p[lang])}</p>)}{s.charts?.map((g) => <RangeChart key={g.title.es} d={g} lang={lang} c={c} />)}</section>)}
        <section>
          <h3>{t.erup}</h3>
          <dl className="vst-erup">{d.eruptions.map((e) => <div key={e.date.es}><dt>{e.date[lang]}</dt><dd>{c(e.what[lang])}</dd></div>)}</dl>
        </section>
      </div>
      <details className="vst-refs">
        <summary>{t.refs} ({Object.keys(nums).length})</summary>
        <p className="ed-note">{t.read}</p>
        <ol>{Object.entries(nums).sort((a, b) => a[1] - b[1]).map(([k, n]) => { const r = d.refs[k]; return (
          <li key={k} id={`ref-${n}`}>{r.authors}{r.year ? ` (${r.year})` : ''}. <a href={r.url} target="_blank" rel="noopener noreferrer">{r.title}</a>. <i>{r.journal}</i>.{k !== 'gvp' && <span> [{r.read === 'full' ? t.full : r.read === 'part' ? t.part : t.abs}]</span>}</li>
        ); })}</ol>
      </details>
    </section>
  );
}
