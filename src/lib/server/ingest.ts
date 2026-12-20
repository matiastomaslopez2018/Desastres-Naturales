import 'server-only';
import { geoDistance } from 'd3-geo';
import { HttpError, cached, withDeadline } from './cache';
import { withCountry } from './countries';
import { compactCoverage, getStoredEvent, kvGet, lastRuns, queryEvents, queryLocalQuakes } from './db';
import { EVENT_SOURCES, ensureCovered, migrateData, refreshReference } from './jobs';
import { fetchEonetEvent, fetchGdacsEvent, fetchUsgsDetail, mapUsgs, parseEqDetail } from './sources';
import { rangeInfo } from '../range';
import { mergeLocal, refreshLocal } from './localQuakes';
import type { DisasterEvent, EqDetail, EventsResponse, GvpVolcano, RangeKey, SourceKey, SourceStatus } from '../types';

/*
 * Lectura para la web: todo sale de la base que llena la ingesta (jobs.ts).
 * Si un período todavía no está ingerido, se completa en el momento.
 */

const KM = 6371;
const SRC_LABEL: Record<string, DisasterEvent['src']> = { usgs: 'USGS', eonet: 'NASA EONET', gdacs: 'GDACS' };
const DAY = 864e5;

/* ───────────── Merge GDACS → eventos existentes (README §3) ───────────── */

export function mergeGdacs(base: DisasterEvent[], gdacs: DisasterEvent[]): DisasterEvent[] {
  const out = base.slice();
  for (const a of gdacs) {
    const isEq = a.type === 'eq';
    const cands = base
      .filter((b) => b.type === a.type && Math.abs(b.time - a.time) < (isEq ? 2 * 36e5 : 5 * 864e5))
      .map((b) => ({
        b,
        km: geoDistance([a.lon, a.lat], [b.lon, b.lat]) * KM,
        dm: isEq && a.mag != null && b.mag != null ? Math.abs(a.mag - b.mag) : 0,
        dt: Math.abs(b.time - a.time),
      }))
      .filter((c) => c.km < (isEq ? 100 : 250) && (!isEq || a.mag == null || c.dm < 0.5))
      .sort((x, y) => (isEq ? x.dm - y.dm || x.dt - y.dt : x.km - y.km));
    const m = cands[0]?.b;
    if (m) {
      m.alert = a.alert;
      m.gdacsUrl = a.url;
      m.severity = a.severity;
      m.country = m.country || a.country;
      m.iso3 = m.iso3 || a.iso3;
      m.glide = m.glide || a.glide;
    } else out.push(a);
  }
  return out;
}

const splitGdacs = (rows: DisasterEvent[]) => mergeGdacs(rows.filter((e) => e.src !== 'GDACS'), rows.filter((e) => e.src === 'GDACS'));

/**
 * EONET a veces publica el mismo incendio dos veces (mismo título, posición y día,
 * distinto id): ~0,2 % de los registros. Se queda el más reciente.
 */
function dedupeEonet(rows: DisasterEvent[]): DisasterEvent[] {
  const seen = new Map<string, DisasterEvent>();
  const out: DisasterEvent[] = [];
  for (const e of rows) {
    if (e.src !== 'NASA EONET') { out.push(e); continue; }
    const key = `${e.type}|${e.title.replace(/\s\d{6,}$/, '')}|${e.lon.toFixed(2)}|${e.lat.toFixed(2)}|${new Date(e.start ?? e.time).toISOString().slice(0, 10)}`;
    const prev = seen.get(key);
    if (!prev) { seen.set(key, e); out.push(e); }
    else if (e.time > prev.time) { out[out.indexOf(prev)] = e; seen.set(key, e); }
  }
  return out;
}

/* ───────────── Eventos de un período ───────────── */

export async function getEvents(range: RangeKey, year: number): Promise<EventsResponse> {
  const { s, e, floor } = rangeInfo(range, year);
  await migrateData();
  const failed = new Set<string>();
  await Promise.all(
    EVENT_SOURCES.map((src) =>
      // Como mucho 20 s por fuente: si una está lenta o caída, la página sale con lo que ya hay en la base
      // (la fuente queda marcada con error) y la descarga termina en segundo plano.
      withDeadline(ensureCovered(src, +s, +e, floor), 20000).catch((err) => {
        console.error(`[events] ${src}`, err instanceof Error ? err.message : err);
        failed.add(src);
      }),
    ),
  );
  compactCoverage().catch(() => {});
  // Sismos de INPRES y del CSN: solo para los últimos 30 días (es lo que publican en línea).
  if (+e > Date.now() - 31 * DAY) await withDeadline(refreshLocal(), 15000).catch((err) => console.error('[events] local', err instanceof Error ? err.message : err));

  const [base, local, runs] = await Promise.all([queryEvents(+s, +e, floor), +e > Date.now() - 31 * DAY ? queryLocalQuakes(+s, +e, floor).catch(() => []) : [], lastRuns()]);
  const rows = [...base, ...local];
  const sources: Partial<Record<SourceKey, SourceStatus>> = {};
  let fetchedAt = 0;
  for (const src of EVENT_SOURCES) {
    const run = runs[src];
    const count = rows.filter((r) => r.src === SRC_LABEL[src]).length;
    const ok = !failed.has(src) && run?.last.ok !== false;
    sources[src] = { state: ok ? 'ok' : 'err', count, at: run?.lastOkAt ?? undefined };
    if (run?.lastOkAt) fetchedAt = Math.max(fetchedAt, run.lastOkAt);
  }
  return {
    events: mergeLocal(splitGdacs(dedupeEonet(rows))), sources, fetchedAt: fetchedAt || Date.now(),
    range: { start: s.toISOString(), end: e.toISOString(), floor },
  };
}

/* ───────────── Capas de referencia ───────────── */

async function reference<T>(key: 'gvp' | 'plates'): Promise<T> {
  let hit = await kvGet<T>(key);
  // Datos de GVP guardados antes de agregar el ambiente tectónico: se vuelven a pedir.
  if (key === 'gvp' && hit && Array.isArray(hit.value) && hit.value.length && !('setting' in (hit.value[0] as object))) {
    await refreshReference(true).catch(() => {});
    hit = await kvGet<T>(key);
  }
  if (!hit) {
    const r = await refreshReference();
    hit = await kvGet<T>(key);
    if (!hit) throw new Error(r[key]?.error ?? `${key}: sin datos`);
  }
  return hit.value;
}

export const getGvp = () => reference<GvpVolcano[]>('gvp');
export const getPlates = () => reference<unknown>('plates');

/* ───────────── Detalle de sismo (incertidumbres, en vivo) ───────────── */

const usgsDetail = (id: string) => cached('usgs:' + id, 10 * 6e4, () => fetchUsgsDetail(id));

export async function getEqDetail(id: string): Promise<EqDetail> {
  return parseEqDetail(await usgsDetail(id));
}

/* ───────────── Un evento por id (ficha permalink) ───────────── */

export const USGS_ID = /^[a-z0-9]{2,30}$/i;
const EONET_ID = /^eonet-(EONET_\d{1,9})$/;
const GDACS_ID = /^gdacs-(EQ|TC|FL|VO|WF|DR)(\d{1,10})$/;
const LOCAL_ID = /^(inpres-\d{14}|csn-\d{1,10})$/;
export const isEventId = (id: string) => USGS_ID.test(id) || EONET_ID.test(id) || GDACS_ID.test(id) || LOCAL_ID.test(id);

const notFound = (err: unknown) => err instanceof HttpError && (err.status === 404 || err.status === 400 || err.status === 204);

/** Sismo del USGS que es el mismo que uno de INPRES o del CSN (como en la lista: mergeLocal). */
async function usgsTwin(e: DisasterEvent): Promise<string | null> {
  const rows = await queryEvents(e.time - 3 * 6e4, e.time + 3 * 6e4, 0);
  const twin = mergeLocal([...rows.filter((r) => r.src === 'USGS' && r.type === 'eq'), e]).find((r) => r.src === 'USGS' && r.local?.some((l) => `${l.agency.toLowerCase()}-${l.id}` === e.id));
  return twin?.id ?? null;
}

/** Adjunta la alerta GDACS que corresponda, igual que en la lista. */
async function withGdacs(e: DisasterEvent): Promise<DisasterEvent> {
  if (e.src === 'GDACS') return e;
  const near = await queryEvents(e.time - 6 * 864e5, e.time + 6 * 864e5, 0);
  const copy = { ...e };
  mergeGdacs([copy], near.filter((x) => x.src === 'GDACS'));
  return copy;
}

export type EventWithDetail = { event: DisasterEvent; detail: EqDetail | null };

/** Busca un evento por id: base primero, fuente después. `null` si no existe; lanza si la fuente falla. */
export async function getEventById(id: string): Promise<EventWithDetail | null> {
  if (!isEventId(id)) return null;
  try {
    let event = await getStoredEvent(id);
    let detail: EqDetail | null = null;
    const g = GDACS_ID.exec(id);
    const n = EONET_ID.exec(id);
    if (LOCAL_ID.test(id)) {
      // INPRES o CSN: solo lo guardado (si el USGS tiene el mismo sismo, se muestra el del USGS con este dato).
      if (!event) return null;
      const twin = await usgsTwin(event);
      if (twin) return getEventById(twin);
    } else if (g) {
      event ??= await cached('gdacs:' + id, 10 * 6e4, () => fetchGdacsEvent(g[1], g[2]));
    } else if (n) {
      event ??= await cached('eonet:' + id, 10 * 6e4, () => fetchEonetEvent(n[1]));
    } else {
      // Sismos: el detalle de USGS trae incertidumbres y la versión más fresca del evento.
      const j = await usgsDetail(id);
      if (!j.properties) return null;
      detail = parseEqDetail(j);
      event = { ...mapUsgs(j), country: event?.country, iso3: event?.iso3 };
    }
    if (!event) return null;
    if (!event.iso3) event = withCountry(event);
    // Sismos del USGS: lo que informaron INPRES o el CSN del mismo evento.
    if (event.type === 'eq' && event.src === 'USGS') {
      const id0 = event.id, near = await queryLocalQuakes(event.time - 3 * 6e4, event.time + 3 * 6e4, 0).catch(() => []);
      if (near.length) event = mergeLocal([event, ...near]).find((r) => r.id === id0) ?? event;
    }
    return { event: await withGdacs(event), detail };
  } catch (err) {
    if (notFound(err)) return null;
    throw err;
  }
}
