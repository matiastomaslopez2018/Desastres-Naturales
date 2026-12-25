import type { Lang } from '@/lib/types';
import type { QuakeStudyData } from '@/lib/quake/study/types';
import { cite, numberRefs } from '@/lib/volcano/study/cite';
import { RangeChart } from '@/components/volcano/inside/RangeChart';
import { QuakeViewer } from './QuakeViewer';

const TX = {
  es: { basis: 'Qué es dato y qué es dibujo en el modelo', refs: 'Trabajos citados', kind: { measured: 'Medido', inferred: 'Deducido', schematic: 'Dibujo esquemático' }, read: { full: 'texto completo', part: 'leído en parte', abstract: 'resumen' }, note: 'Al lado de cada trabajo se indica si se leyó el texto completo, una parte o solo el resumen publicado.', local: 'Horas de Chile.' },
  en: { basis: 'What is data and what is drawing in the model', refs: 'Works cited', kind: { measured: 'Measured', inferred: 'Inferred', schematic: 'Schematic drawing' }, read: { full: 'full text', part: 'read in part', abstract: 'abstract' }, note: 'Each work states whether the full text, part of it or only the published abstract was read.', local: 'Local time in Chile.' },
};

/** Estudio de un terremoto: modelo 3D por etapas, texto con citas, línea de tiempo y fuentes. */
export function QuakeStudy({ lang, d }: { lang: Lang; d: QuakeStudyData }) {
  const t = TX[lang], paras = d.sections.flatMap((s) => [...s.p, ...(s.charts ?? []).flatMap((g) => g.rows.map((r) => r.name))]);
  const nums = numberRefs([...d.stages.map((s) => s.text.es), ...paras.map((p) => p.es), ...d.timeline.rows.map((e) => e.what.es), ...d.basis.map((b) => b.text.es)], d.refs), c = (x: string) => cite(x, nums);
  return (
    <section className="vst qk-study">
      <h2 className="ed-h3">{d.title[lang]}</h2>
      <p className="vst-intro">{d.intro[lang]}</p>
      <QuakeViewer lang={lang} dataUrl={d.dataUrl} stages={d.stages} marks={d.marks} bars={d.bars} nums={nums} />
      <details className="vst-basis">
        <summary>{t.basis}</summary>
        <dl>{d.basis.map((b) => <div key={b.kind}><dt><span className={`vin-kind k-${b.kind}`}>{t.kind[b.kind]}</span></dt><dd>{c(b.text[lang])}</dd></div>)}</dl>
        <p className="ed-note">{d.credit[lang]}</p>
      </details>
      <div className="vst-body">
        {d.sections.map((s) => <section key={s.id}><h3>{s.h[lang]}</h3>{s.p.map((p, i) => <p key={i}>{c(p[lang])}</p>)}{s.charts?.map((g) => <RangeChart key={g.title.es} d={g} lang={lang} c={c} />)}</section>)}
        <section>
          <h3>{d.timeline.title[lang]}</h3>
          <p className="ed-note">{t.local}</p>
          <dl className="vst-erup">{d.timeline.rows.map((e) => <div key={e.date.es}><dt>{e.date[lang]}</dt><dd>{c(e.what[lang])}</dd></div>)}</dl>
        </section>
      </div>
      <details className="vst-refs">
        <summary>{t.refs} ({Object.keys(nums).length})</summary>
        <p className="ed-note">{t.note}</p>
        <ol>{Object.entries(nums).sort((a, b) => a[1] - b[1]).map(([k, n]) => { const r = d.refs[k]; return (
          <li key={k} id={`ref-${n}`}>{r.authors}{r.year ? ` (${r.year})` : ''}. <a href={r.url} target="_blank" rel="noopener noreferrer">{r.title}</a>. <i>{r.journal}</i>. <span>[{t.read[r.read]}]</span></li>
        ); })}</ol>
      </details>
    </section>
  );
}
