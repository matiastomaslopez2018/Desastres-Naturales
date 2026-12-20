'use client';

/*
 * Buscador del sitio. El índice (secciones, países, volcanes, artículos, historias y eventos de la semana) se baja una
 * sola vez al abrir el buscador y se filtra en el navegador: no le cuesta nada al servidor por cada letra que se escribe.
 * Los lugares del mundo (ciudades, pueblos) salen del geocodificador de Open-Meteo, el mismo de "Mi lugar", y llevan a
 * los peligros de ese lugar.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { routePath } from '@/lib/seo';
import type { Lang } from '@/lib/types';

type Kind = 'section' | 'country' | 'quakes' | 'learn' | 'story' | 'event' | 'volcano' | 'place';
type Entry = [title: string, sub: string, href: string, kind: Kind, alias?: string];
type Hit = { title: string; sub: string; href: string; kind: Kind };
type Geo = { name: string; latitude: number; longitude: number; country?: string; admin1?: string };

const TX = {
  es: {
    open: 'Buscar', label: 'Buscar en el sitio', ph: 'Buscá un país, un volcán, una ciudad, un tema…', close: 'Cerrar', loading: 'Cargando…',
    none: 'No encontramos nada con eso.', hint: 'Probá con un país (Chile), un volcán (Villarrica), una ciudad (Mendoza) o un tema (tsunami).',
    err: 'No se pudo cargar el buscador. Probá de nuevo en un rato.', keys: '↑ ↓ para moverte · Enter para abrir · Esc para cerrar',
    place: 'Peligros de este lugar', groups: { section: 'Secciones', country: 'Países', quakes: 'Sismos por país', learn: 'Aprender', story: 'Historias', event: 'Esta semana', volcano: 'Volcanes', place: 'Lugares' },
  },
  en: {
    open: 'Search', label: 'Search the site', ph: 'Search a country, a volcano, a city, a topic…', close: 'Close', loading: 'Loading…',
    none: 'Nothing found.', hint: 'Try a country (Chile), a volcano (Villarrica), a city (Mendoza) or a topic (tsunami).',
    err: 'The search could not be loaded. Try again later.', keys: '↑ ↓ to move · Enter to open · Esc to close',
    place: 'Hazards of this place', groups: { section: 'Sections', country: 'Countries', quakes: 'Earthquakes by country', learn: 'Learn', story: 'Stories', event: 'This week', volcano: 'Volcanoes', place: 'Places' },
  },
} as const;

/** Orden de los grupos y cuánto pesa cada tipo al ordenar. */
const ORDER: Kind[] = ['section', 'country', 'place', 'event', 'quakes', 'volcano', 'learn', 'story'];
const BOOST: Record<Kind, number> = { section: 6, country: 8, quakes: 2, learn: 4, story: 4, event: 5, volcano: 3, place: 0 };
const MAX_PER_KIND: Record<Kind, number> = { section: 4, country: 4, quakes: 3, learn: 4, story: 3, event: 5, volcano: 6, place: 4 };

/** Sin acentos ni mayúsculas, para que "japon" encuentre "Japón". */
const norm = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

const cache: Partial<Record<Lang, Promise<Entry[]>>> = {};
const loadIndex = (lang: Lang) =>
  (cache[lang] ??= fetch(`/api/search-index/${lang}`).then((r) => (r.ok ? r.json() : Promise.reject(r.status))).catch((e) => { delete cache[lang]; throw e; }));

function score(q: string[], title: string, rest: string): number {
  let s = 0;
  for (const w of q) {
    if (title.startsWith(w)) s += 30;
    else if (title.includes(` ${w}`) || title.includes(`(${w}`)) s += 20;
    else if (title.includes(w)) s += 10;
    else if (rest.includes(w)) s += 4;
    else return 0;
  }
  return s + (title === q.join(' ') ? 40 : 0) - title.length / 40;
}

export function SiteSearch({ lang, className }: { lang: Lang; className?: string }) {
  const t = TX[lang];
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [index, setIndex] = useState<{ norm: [string, string][]; raw: Entry[] } | 'err' | null>(null);
  const [places, setPlaces] = useState<Hit[]>([]);
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  const show = useCallback(() => {
    setOpen(true);
    if (!index || index === 'err') {
      setIndex(null);
      loadIndex(lang).then((raw: Entry[]) => setIndex({ raw, norm: raw.map((e): [string, string] => [norm(e[0]), norm(`${e[1]} ${e[4] ?? ''}`)]) })).catch(() => setIndex('err'));
    }
  }, [index, lang]);
  const hide = useCallback(() => { setOpen(false); setQ(''); setPlaces([]); opener.current?.focus(); }, []);

  // "/" o Ctrl+K abren el buscador desde cualquier parte (salvo mientras se escribe en otro campo).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName));
      if ((e.key === '/' && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) { e.preventDefault(); show(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [show]);

  useEffect(() => { if (open) input.current?.focus(); }, [open]);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  // Lugares del mundo (Open-Meteo), con una pausa para no pedir en cada letra.
  useEffect(() => {
    const s = q.trim();
    if (!open || s.length < 3) { setPlaces([]); return; }
    let ok = true;
    const id = setTimeout(() => {
      fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(s)}&count=4&language=${lang}&format=json`)
        .then((r) => r.json())
        .then((j: { results?: Geo[] }) => {
          if (!ok) return;
          setPlaces((j.results ?? []).map((g) => {
            const name = [g.name, g.country].filter(Boolean).join(', ');
            const u = new URLSearchParams({ [lang === 'es' ? 'lugar' : 'place']: name, lat: g.latitude.toFixed(2), lon: g.longitude.toFixed(2) });
            return { title: [g.name, g.admin1 && g.admin1 !== g.name ? g.admin1 : null, g.country].filter(Boolean).join(', '), sub: t.place, href: `${routePath(lang, 'myPlace')}?${u}`, kind: 'place' as const };
          }));
        })
        .catch(() => { if (ok) setPlaces([]); });
    }, 350);
    return () => { ok = false; clearTimeout(id); };
  }, [q, open, lang, t.place]);

  const hits = useMemo<Hit[]>(() => {
    const words = norm(q).trim().split(/\s+/).filter(Boolean);
    if (!words.length || !index || index === 'err') return [];
    const scored: { h: Hit; s: number }[] = [];
    index.raw.forEach((e, i) => {
      const s = score(words, index.norm[i][0], index.norm[i][1]);
      if (s > 0) scored.push({ h: { title: e[0], sub: e[1], href: e[2], kind: e[3] }, s: s + BOOST[e[3]] });
    });
    // Los lugares del geocodificador valen como una coincidencia a mitad de palabra: un volcán o país que empieza con lo
    // escrito queda antes que un pueblo homónimo.
    scored.push(...places.map((h) => ({ h, s: 25 })));
    scored.sort((a, b) => b.s - a.s);
    const per = new Map<Kind, number>();
    const best = new Map<Kind, number>();
    const kept = scored.filter(({ h, s }) => {
      const n = per.get(h.kind) ?? 0; per.set(h.kind, n + 1);
      if (!best.has(h.kind)) best.set(h.kind, s);
      return n < MAX_PER_KIND[h.kind];
    });
    // Grupos ordenados por su mejor resultado; dentro de cada grupo, por puntaje.
    return kept.sort((a, b) => (best.get(b.h.kind)! - best.get(a.h.kind)!) || (ORDER.indexOf(a.h.kind) - ORDER.indexOf(b.h.kind)) || b.s - a.s).map((x) => x.h);
  }, [q, index, places]);

  useEffect(() => setActive(0), [q]);

  const go = (h: Hit | undefined) => { if (!h) return; hide(); router.push(h.href); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { e.preventDefault(); hide(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, hits.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); go(hits[active]); }
  };
  useEffect(() => { document.getElementById(`ss-opt-${active}`)?.scrollIntoView({ block: 'nearest' }); }, [active]);

  return (
    <>
      <button ref={opener} type="button" className={`ss-open${className ? ` ${className}` : ''}`} onClick={show} aria-label={t.label} title={`${t.label} ( / )`}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M15.5 15.5L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        <span className="ss-open-text">{t.open}</span>
      </button>
      {open && (
        <div className="ss-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) hide(); }}>
          <div className="ss-dialog" role="dialog" aria-modal="true" aria-label={t.label}>
            <div className="ss-bar">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M15.5 15.5L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              <input ref={input} type="search" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} placeholder={t.ph} aria-label={t.label}
                role="combobox" aria-expanded={hits.length > 0} aria-controls="ss-list" aria-activedescendant={hits.length ? `ss-opt-${active}` : undefined} autoComplete="off" spellCheck={false} />
              <button type="button" className="ss-close" onClick={hide}>{t.close}</button>
            </div>
            <div className="ss-body">
              {index === 'err' ? <p className="ss-note">{t.err}</p>
                : !q.trim() ? <p className="ss-note">{t.hint}</p>
                : index === null && !hits.length ? <p className="ss-note">{t.loading}</p>
                : !hits.length ? <p className="ss-note">{t.none}</p>
                : (
                  <ul id="ss-list" role="listbox" className="ss-list">
                    {hits.map((h, i) => (
                      <li key={`${h.kind}:${h.href}`} id={`ss-opt-${i}`} role="option" aria-selected={i === active}>
                        {(i === 0 || hits[i - 1].kind !== h.kind) && <span className="ss-group">{t.groups[h.kind]}</span>}
                        <a href={h.href} className={`ss-hit${i === active ? ' is-active' : ''}`} onMouseMove={() => setActive(i)} onClick={(e) => { e.preventDefault(); go(h); }}>
                          <span className="ss-title">{h.title}</span>
                          <span className="ss-sub">{h.sub}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
            </div>
            <p className="ss-keys">{t.keys}</p>
          </div>
        </div>
      )}
    </>
  );
}
