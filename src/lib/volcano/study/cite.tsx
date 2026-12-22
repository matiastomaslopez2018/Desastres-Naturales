import { Fragment, type ReactNode } from 'react';

const RX = /\s*\{([a-z0-9,]+)\}/g;

/** Numera los trabajos por orden de aparición. Falla al compilar la página si una cita no existe en la lista. */
export function numberRefs(texts: string[], known: Record<string, unknown>) {
  const n: Record<string, number> = {}; let k = 0;
  for (const t of texts) for (const m of t.matchAll(RX)) for (const id of m[1].split(',')) {
    if (!known[id]) throw new Error(`Cita sin referencia: ${id}`);
    if (!n[id]) n[id] = ++k;
  }
  return n;
}

/** Reemplaza "{clave}" por el número con enlace a la lista de fuentes. */
export function cite(text: string, nums: Record<string, number>): ReactNode {
  const out: ReactNode[] = []; let last = 0;
  for (const m of text.matchAll(RX)) {
    out.push(<Fragment key={last}>{text.slice(last, m.index)}</Fragment>,
      <sup key={`c${last}`} className="vst-cite">{m[1].split(',').map((id) => nums[id]).sort((a, b) => a - b).map((x, i) => <Fragment key={x}>{i ? ',' : ''}<a href={`#ref-${x}`}>{x}</a></Fragment>)}</sup>);
    last = m.index + m[0].length;
  }
  out.push(<Fragment key="z">{text.slice(last)}</Fragment>);
  return out;
}
