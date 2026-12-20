import 'server-only';
import { withDeadline } from './cache';
import { kvCached } from './kvCache';
import { SMN_ISSUER, getSmnAlerts, parseCap, type Issuer, type SmnAlert, type SmnLevel } from './smn';

/*
 * Alertas meteorológicas oficiales de la Argentina y sus vecinos, todas en la misma escala amarilla/naranja/roja:
 *   - Argentina: SMN (smn.ts), archivos CAP.
 *   - Chile: Dirección Meteorológica de Chile. RSS con un archivo CAP por aviso. Su escala es aviso / alerta / alarma,
 *     que en CAP marca Minor / Moderate / Severe: se lleva a amarilla / naranja / roja.
 *   - Uruguay: INUMET. RSS con archivos CAP (prefijo cap:), escala estándar (Moderate / Severe / Extreme).
 *   - Paraguay: Dirección de Meteorología e Hidrología, publicada en el repositorio CAP de la OMM (escala estándar).
 *   - Brasil: INMET. JSON de avisos activos con el polígono de cada uno; "Perigo potencial / Perigo / Grande perigo".
 * Se muestran tal como las emite cada servicio, con su nombre y un enlace a su página: el sitio no emite alertas propias.
 * Cada fuente se guarda 15 minutos; si una está caída o lenta, las demás igual salen.
 */

const UA = 'Mozilla/5.0 (compatible; MapaDeDesastres/1.0; +https://desastres-naturales-rho.vercel.app)';
const TTL = 15 * 6e4;

const ISSUERS = {
  CHL: { src: 'DMC', iso3: 'CHL', web: 'https://www.meteochile.gob.cl/PortalDMC-web/index.xhtml', levels: { Minor: 'yellow', Moderate: 'orange', Severe: 'red', Extreme: 'red' } },
  URY: { src: 'INUMET', iso3: 'URY', web: 'https://www.inumet.gub.uy/alerta' },
  PRY: { src: 'DMH', iso3: 'PRY', web: 'https://www.meteorologia.gov.py/' },
  BRA: { src: 'INMET', iso3: 'BRA', web: 'https://alertas2.inmet.gov.br/' },
} satisfies Record<string, Issuer>;

const FEEDS: { key: keyof typeof ISSUERS; rss: string }[] = [
  { key: 'CHL', rss: 'https://archivos.meteochile.gob.cl/portaldmc/rss/rss.php' },
  { key: 'URY', rss: 'https://www.inumet.gub.uy/reportes/riesgo/rss.xml' },
  { key: 'PRY', rss: 'https://cap-sources.s3.amazonaws.com/py-dmh-es/rss.xml' },
];

async function get(url: string) {
  const r = await fetch(url, { headers: { 'User-Agent': UA }, cache: 'no-store', signal: AbortSignal.timeout(12000) });
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
  return r.text();
}

/** Un RSS de avisos con un enlace CAP por ítem → alertas vigentes, sin las que fueron reemplazadas por una actualización. */
async function fromCapRss(rss: string, issuer: Issuer): Promise<SmnAlert[]> {
  const xml = await get(rss);
  const now = Date.now();
  const links = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
    .map((m) => ({ link: /<link>\s*([^<\s]+)\s*<\/link>/.exec(m[1])?.[1], date: Date.parse(/<pubDate>([^<]+)<\/pubDate>/.exec(m[1])?.[1] ?? '') }))
    // Solo lo publicado en los últimos 10 días: lo anterior ya venció.
    .filter((x): x is { link: string; date: number } => !!x.link && (!Number.isFinite(x.date) || now - x.date < 10 * 864e5))
    .map((x) => x.link.replace(/&amp;/g, '&'))
    .slice(0, 40);
  const parsed: (SmnAlert & { refs: string[] })[] = [];
  for (let i = 0; i < links.length; i += 6) {
    const r = await Promise.allSettled(links.slice(i, i + 6).map(async (u) => parseCap(await get(u), u, issuer)));
    for (const x of r) if (x.status === 'fulfilled' && x.value) parsed.push(x.value);
  }
  const replaced = new Set(parsed.flatMap((a) => a.refs));
  return parsed.filter((a) => a.expires > now && !replaced.has(a.id)).map(({ refs: _refs, ...a }) => { void _refs; return a; });
}

/* ───────────── Brasil (INMET) ───────────── */

type InmetAviso = {
  codigo: string; descricao: string; severidade: string; inicio: string; fim: string; poligono: string;
  riscos?: string[] | string; instrucoes?: string[] | string; encerrado?: string | boolean; estados?: string;
};
const INMET_LEVEL: Record<string, SmnLevel> = { 'perigo potencial': 'yellow', perigo: 'orange', 'grande perigo': 'red' };
/** Riesgos e instrucciones: llegan como lista o, en algunos avisos, como texto "['Beba líquido.', 'Evite…']". */
const pyList = (s?: string[] | string): string[] => (Array.isArray(s) ? s : [...(s ?? '').matchAll(/'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1] ?? m[2]))
  .map((x) => String(x).trim().replace(/\s+/g, ' ')).filter(Boolean);
/** "2026-12-20 08:35" en hora de Brasilia (UTC−3, sin horario de verano desde 2019). */
const brt = (s: string) => Date.parse(`${s.replace(' ', 'T')}:00-03:00`);

async function fromInmet(): Promise<SmnAlert[]> {
  const j = JSON.parse(await get('https://apiprevmet3.inmet.gov.br/avisos/ativos')) as { hoje?: InmetAviso[]; futuro?: InmetAviso[] };
  const now = Date.now();
  const seen = new Set<string>();
  const out: SmnAlert[] = [];
  for (const a of [...(j.hoje ?? []), ...(j.futuro ?? [])]) {
    if (seen.has(a.codigo) || String(a.encerrado).toLowerCase() === 'true') continue;
    seen.add(a.codigo);
    const level = INMET_LEVEL[a.severidade.trim().toLowerCase()];
    let geom: GeoJSON.Polygon | GeoJSON.MultiPolygon | null = null;
    try { geom = JSON.parse(a.poligono); } catch { geom = null; }
    const polygons = !geom ? [] : geom.type === 'Polygon' ? [geom.coordinates[0]] : geom.type === 'MultiPolygon' ? geom.coordinates.map((p) => p[0]) : [];
    const rings = polygons.map((r) => r.map(([lo, la]) => [lo, la] as [number, number])).filter((r) => r.length >= 4);
    const onset = brt(a.inicio), expires = brt(a.fim);
    if (!level || !rings.length || !Number.isFinite(expires) || expires <= now) continue;
    const pts = rings.flat();
    out.push({
      id: a.codigo, event: a.descricao, level, sent: onset, onset, expires,
      description: [pyList(a.riscos).join(' '), a.estados ? `Estados: ${a.estados.split(',').join(', ')}.` : ''].filter(Boolean).join(' '),
      instruction: pyList(a.instrucoes).map((x) => x.replace(/\.$/, '')),
      polygons: rings, lon: pts.reduce((s, p) => s + p[0], 0) / pts.length, lat: pts.reduce((s, p) => s + p[1], 0) / pts.length,
      url: ISSUERS.BRA.web, ...ISSUERS.BRA,
    });
  }
  return out;
}

/** Una fuente con su propia caché; si falla o tarda, devuelve lo último guardado o nada. */
const neighbor = (key: string, load: () => Promise<SmnAlert[]>) =>
  withDeadline(kvCached(`wx:${key}`, TTL, load), 15000)
    .then((r) => ({ key, ok: !r.stale, alerts: r.value.filter((a) => a.expires > Date.now()), at: r.at }))
    .catch((err) => { console.warn(`[wx] ${key}`, err instanceof Error ? err.message : err); return { key, ok: false, alerts: [] as SmnAlert[], at: 0 }; });

/** Alertas vigentes y próximas de la Argentina (SMN) y de Brasil, Chile, Uruguay y Paraguay. */
export async function getWxAlerts() {
  const parts = await Promise.all([
    withDeadline(getSmnAlerts(), 20000).then((r) => ({ key: 'ARG', ok: !r.stale, at: r.fetchedAt,
      // Las guardadas antes de sumar otros países no traen el emisor.
      alerts: r.alerts.map((a) => ({ ...a, src: a.src ?? SMN_ISSUER.src, iso3: a.iso3 ?? SMN_ISSUER.iso3, web: a.web ?? SMN_ISSUER.web })) }))
      .catch((err) => { console.warn('[wx] ARG', err instanceof Error ? err.message : err); return { key: 'ARG', ok: false, alerts: [] as SmnAlert[], at: 0 }; }),
    ...FEEDS.map((f) => neighbor(f.key, () => fromCapRss(f.rss, ISSUERS[f.key]))),
    neighbor('BRA', fromInmet),
  ]);
  return {
    alerts: parts.flatMap((p) => p.alerts).sort((a, b) => a.onset - b.onset),
    sources: Object.fromEntries(parts.map((p) => [p.key, { ok: p.ok, n: p.alerts.length, at: p.at }])),
    fetchedAt: Math.max(...parts.map((p) => p.at)),
  };
}

/** Caja que contiene a la Argentina y sus vecinos con alertas (para no consultar puntos de otros continentes). */
export const inWxRegion = (lon: number, lat: number) => lon > -82 && lon < -28 && lat > -56 && lat < 6;
