import { NextResponse, type NextRequest } from 'next/server';
import { getPlates } from '@/lib/server/ingest';
import { GLOBE_SIZE, globePaths, roundCenter } from '@/lib/globeSvg';
import { PAPER } from '@/lib/symbols';

export const dynamic = 'force-dynamic';

/** Fondo del globo de las fichas (esfera, costas, países y placas) como imagen SVG. Depende solo del centro, así que la red la guarda un mes. */
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams, lon0 = Number(q.get('lon') ?? NaN), lat0 = Number(q.get('lat') ?? NaN);
  if (!(Math.abs(lon0) <= 180 && Math.abs(lat0) <= 90)) return NextResponse.json({ error: 'lon/lat' }, { status: 400 });
  const [lon, lat] = roundCenter(lon0, lat0), plates = await getPlates().catch(() => undefined), s = GLOBE_SIZE;
  const g = globePaths(lon, lat, s, plates, null, 1);
  const line = (d: string, stroke: string, w: number, extra = '') => (d ? `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}"${extra}/>` : '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${s}" width="${s}" height="${s}"><path d="${g.sphere}" fill="${PAPER.sphere}"/>${line(g.grat, PAPER.grat, 0.6)}`
    + `<path d="${g.land}" fill="${PAPER.land}"/>${line(g.borders, PAPER.borders, 0.7)}${line(g.plates, PAPER.plates, 0.8, ' stroke-dasharray="3 3"')}${line(g.sphere, PAPER.ink, 1, ' stroke-opacity="0.6"')}</svg>`;
  // Sin placas (la fuente no respondió) la imagen sirve igual, pero se vuelve a pedir en una hora.
  const cache = plates ? 'public, max-age=604800, s-maxage=2592000, stale-while-revalidate=86400' : 'public, max-age=3600, s-maxage=3600';
  return new NextResponse(svg, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8', 'Cache-Control': cache } });
}
