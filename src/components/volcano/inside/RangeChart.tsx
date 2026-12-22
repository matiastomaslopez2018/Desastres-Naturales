import type { ReactNode } from 'react';
import type { Lang } from '@/lib/types';
import type { StudyChart } from '@/lib/volcano/study/types';

/** Gráfico de rangos: una fila por dato, sobre un eje común. Un punto si es un solo valor. Cada fila lleva su valor escrito y su cita. */
export function RangeChart({ d, lang, c }: { d: StudyChart; lang: Lang; c: (x: string) => ReactNode }) {
  const [a, b] = d.domain, pc = (x: number) => ((Math.max(a, Math.min(b, x)) - a) / (b - a)) * 100;
  const grid = d.ticks.map((t) => <i key={t.at} style={{ left: `${pc(t.at)}%` }} />);
  return (
    <figure className="vrc">
      <figcaption><b>{d.title[lang]}</b>{d.note && <span>{d.note[lang]}</span>}</figcaption>
      <div className="vrc-axis" aria-hidden="true"><div /><div>{d.ticks.map((t) => <span key={t.at} style={{ left: `${pc(t.at)}%` }}>{t.text[lang]}</span>)}</div></div>
      <ul>
        {d.rows.map((r) => { const dot = r.to === undefined, l = pc(r.from), e = pc(r.to ?? r.from); return (
          <li key={r.name.es} className={r.strong ? 'strong' : undefined}>
            <div className="vrc-name">{c(r.name[lang])}</div>
            <div className="vrc-plot">
              <div aria-hidden="true">{grid}{dot ? <em className="dot" style={{ left: `${l}%` }} /> : <em style={{ left: `${l}%`, width: `max(${e - l}%, 6px)` }} />}</div>
              {/* El valor va a la derecha de la barra, o a la izquierda si no entra. */}
              {r.value[lang] && <span style={e > 62 && l > 25 ? { right: `calc(${100 - l}% + 9px)` } : { left: `calc(${e}% + 9px)` }}>{r.value[lang]}</span>}
            </div>
          </li>
        ); })}
      </ul>
    </figure>
  );
}
