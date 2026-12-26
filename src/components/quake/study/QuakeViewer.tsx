'use client';
/* Modelo 3D del terremoto con sus etapas: corte, continente que se levanta, pausa y explicación con citas. */
import dynamic from 'next/dynamic';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Lang } from '@/lib/types';
import type { GeoAt, QuakeBlock, QuakeMark, QuakeStage, SlideBlock, StrikeBlock, ThrustBlock } from '@/lib/quake/study/types';
import { cite } from '@/lib/volcano/study/cite';
import { kindName } from '@/components/volcano/inside/InsideViewer';

const Scene = dynamic(() => import('./QuakeScene'), { ssr: false }), Strike = dynamic(() => import('./StrikeScene'), { ssr: false }), Slide = dynamic(() => import('./SlideScene'), { ssr: false }), Thrust = dynamic(() => import('./ThrustScene'), { ssr: false });

const TX = {
  es: { loading: 'Cargando el modelo 3D…', fail: 'Este dispositivo no pudo abrir el modelo 3D. La explicación de cada etapa sigue disponible abajo.', prev: 'Anterior', next: 'Siguiente', pause: 'Pausar', play: 'Reproducir', cut: 'Cortar el bloque', lift: 'Levantar la placa de arriba', ground: 'Levantar el suelo', piece: 'Levantar el bloque que cayó', labels: 'Rótulos', stages: 'Etapas', of: (a: number, b: number) => `Etapa ${a} de ${b}`,
    help: 'Arrastrá para girar. Para acercarte, usá Ctrl + rueda o dos dedos.', hud: { broke: '# km de falla rotos', time: 'Segundo # del terremoto', wave: 'Minuto # después del terremoto', fall: '# desde el derrumbe' } },
  en: { loading: 'Loading the 3D model…', fail: 'This device could not open the 3D model. The explanation of each stage is still available below.', prev: 'Previous', next: 'Next', pause: 'Pause', play: 'Play', cut: 'Slice the block', lift: 'Lift the upper plate', ground: 'Lift the ground', piece: 'Lift the block that fell', labels: 'Labels', stages: 'Stages', of: (a: number, b: number) => `Stage ${a} of ${b}`,
    help: 'Drag to rotate. To zoom, use Ctrl + wheel or two fingers.', hud: { broke: '# km of fault broken', time: 'Second # of the earthquake', wave: 'Minute # after the earthquake', fall: '# since the collapse' } },
} as const;

export function QuakeViewer({ lang, dataUrl, block, stages, marks, bars, nums }: { lang: Lang; dataUrl: string; block: QuakeBlock | StrikeBlock | ThrustBlock | SlideBlock; stages: QuakeStage[]; marks: QuakeMark[]; bars: GeoAt[]; nums: Record<string, number> }) {
  const t = TX[lang], [stage, setStage] = useState(0), [S0, N0] = 'tiles' in block ? block.tiles[stages[stage].tile ?? 'near'].cutRange : block.cutRange, [cut, setCut] = useState(stages[0].cut), [lift, setLift] = useState(stages[0].lift), [paused, setPaused] = useState(false), [labels, setLabels] = useState(true);
  const [near, setNear] = useState(false), [state, setState] = useState<'loading' | 'ready' | 'fail'>('loading');
  const box = useRef<HTMLDivElement>(null), chips = useRef<HTMLDivElement>(null), s = stages[stage];
  const localMarks = useMemo(() => marks.map((m) => ({ ...m, text: m.text[lang] })), [marks, lang]);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '400px' });
    io.observe(box.current!); return () => io.disconnect();
  }, []);
  const go = (k: number) => {
    setStage(k); setCut(stages[k].cut); setLift(stages[k].lift); setPaused(false);
    const c = chips.current, b = c?.children[k] as HTMLElement | undefined; if (c && b) c.scrollTo({ left: b.offsetLeft - (c.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
  };
  const common = { dataUrl, stages, stage, cut, lift, paused, labels, marks: localMarks, hud: t.hud, onReady: () => setState('ready'), onFail: () => setState('fail') };
  return (
    <div className="vin">
      <div className="vin-chips" ref={chips} role="group" aria-label={t.stages}>
        {stages.map((x, i) => <button key={x.id} type="button" aria-pressed={i === stage} onClick={() => go(i)}><span>{i + 1}</span>{x.name[lang]}</button>)}
      </div>
      <div className="vin-stage" ref={box}>
        {near && state !== 'fail' && ('tiles' in block ? <Slide block={block} {...common} /> : 'zero' in block ? <Thrust block={block} {...common} /> : 'along' in block ? <Strike block={block} {...common} /> : <Scene block={block} bars={bars} {...common} />)}
        {state !== 'ready' && <p className="vin-msg" role="status">{state === 'fail' ? t.fail : t.loading}</p>}
      </div>
      {state !== 'fail' && (
        <div className="vin-ctl">
          <button type="button" onClick={() => setPaused(!paused)}>{paused ? t.play : t.pause}</button>
          <label className="vin-cut">{t.cut}<input type="range" min={0} max={N0 - S0} step={(N0 - S0) / 200} value={cut - S0} onChange={(e) => setCut(S0 + Number(e.target.value))} /></label>
          {!('tiles' in block && (s.run || s.later || s.tile === 'far')) && <label className="vin-cut">{'tiles' in block ? t.piece : 'along' in block || 'zero' in block ? t.ground : t.lift}<input type="range" min={0} max={1} step={0.01} value={lift} onChange={(e) => setLift(Number(e.target.value))} /></label>}
          <label><input type="checkbox" checked={labels} onChange={(e) => setLabels(e.target.checked)} /> {t.labels}</label>
        </div>
      )}
      <div className="vin-text">
        <div aria-live="polite">
          <p className="vin-step">{t.of(stage + 1, stages.length)} <span className={`vin-kind k-${s.kind}`}>{kindName(lang, s.kind)}</span></p>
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
