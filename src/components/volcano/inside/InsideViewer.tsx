'use client';
/* Modelo 3D del volcán con sus etapas: botones, corte, pausa y explicación con citas. El 3D se descarga al acercarse. */
import dynamic from 'next/dynamic';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Lang } from '@/lib/types';
import type { Certainty, InsideMark, InsideStage } from '@/lib/volcano/study/types';
import { cite } from '@/lib/volcano/study/cite';

const Scene = dynamic(() => import('./Scene'), { ssr: false });

const TX = {
  es: { loading: 'Cargando el modelo 3D…', fail: 'Este dispositivo no pudo abrir el modelo 3D. La explicación de cada etapa sigue disponible abajo.', prev: 'Anterior', next: 'Siguiente', pause: 'Pausar', play: 'Reproducir', cut: 'Abrir el volcán', labels: 'Rótulos', stages: 'Etapas', of: (a: number, b: number) => `Etapa ${a} de ${b}`,
    help: 'Arrastrá para girar. Para acercarte, usá Ctrl + rueda o dos dedos.', kind: { measured: 'Medido', inferred: 'Deducido', schematic: 'Dibujo esquemático' } },
  en: { loading: 'Loading the 3D model…', fail: 'This device could not open the 3D model. The explanation of each stage is still available below.', prev: 'Previous', next: 'Next', pause: 'Pause', play: 'Play', cut: 'Open the volcano', labels: 'Labels', stages: 'Stages', of: (a: number, b: number) => `Stage ${a} of ${b}`,
    help: 'Drag to rotate. To zoom, use Ctrl + wheel or two fingers.', kind: { measured: 'Measured', inferred: 'Inferred', schematic: 'Schematic drawing' } },
} as const;

export const kindName = (lang: Lang, k: Certainty) => TX[lang].kind[k];

export function InsideViewer({ lang, dataUrl, model, stages, marks, nums }: { lang: Lang; dataUrl: string; model: string; stages: InsideStage[]; marks: InsideMark[]; nums: Record<string, number> }) {
  const t = TX[lang], [stage, setStage] = useState(0), [cut, setCut] = useState(stages[0].cut), [paused, setPaused] = useState(false), [labels, setLabels] = useState(true);
  const [near, setNear] = useState(false), [state, setState] = useState<'loading' | 'ready' | 'fail'>('loading');
  const box = useRef<HTMLDivElement>(null), chips = useRef<HTMLDivElement>(null), s = stages[stage];
  const localMarks = useMemo(() => marks.map((m) => ({ ...m, text: m.text[lang] })), [marks, lang]);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '400px' });
    io.observe(box.current!); return () => io.disconnect();
  }, []);
  const go = (k: number) => {
    setStage(k); setCut(stages[k].cut); setPaused(false);
    const c = chips.current, b = c?.children[k] as HTMLElement | undefined; if (c && b) c.scrollTo({ left: b.offsetLeft - (c.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
  };
  return (
    <div className="vin">
      <div className="vin-chips" ref={chips} role="group" aria-label={t.stages}>
        {stages.map((x, i) => <button key={x.id} type="button" aria-pressed={i === stage} onClick={() => go(i)}><span>{i + 1}</span>{x.name[lang]}</button>)}
      </div>
      <div className="vin-stage" ref={box}>
        {near && state !== 'fail' && <Scene dataUrl={dataUrl} model={model} stages={stages} stage={stage} cut={cut} paused={paused} labels={labels} marks={localMarks} onReady={() => setState('ready')} onFail={() => setState('fail')} />}
        {state !== 'ready' && <p className="vin-msg" role="status">{state === 'fail' ? t.fail : t.loading}</p>}
      </div>
      {state !== 'fail' && (
        <div className="vin-ctl">
          <button type="button" onClick={() => setPaused(!paused)}>{paused ? t.play : t.pause}</button>
          <label className="vin-cut">{t.cut}<input type="range" min={0} max={8} step={0.05} value={8 - cut} onChange={(e) => setCut(8 - Number(e.target.value))} /></label>
          <label><input type="checkbox" checked={labels} onChange={(e) => setLabels(e.target.checked)} /> {t.labels}</label>
        </div>
      )}
      <div className="vin-text">
        <div aria-live="polite">
          <p className="vin-step">{t.of(stage + 1, stages.length)} <span className={`vin-kind k-${s.kind}`}>{t.kind[s.kind]}</span></p>
          <h3>{s.name[lang]}</h3>
          <p>{cite(s.text[lang], nums)}</p>
        </div>
        <div className="vin-nav">
          <button type="button" disabled={stage === 0} onClick={() => go(stage - 1)}>← {t.prev}</button>
          <button type="button" className="main" disabled={stage === stages.length - 1} onClick={() => go(stage + 1)}>{t.next} →</button>
        </div>
      </div>
      <p className="vin-help">{t.help}</p>
    </div>
  );
}
