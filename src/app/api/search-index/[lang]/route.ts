import { NextResponse } from 'next/server';
import { isLang } from '@/lib/i18n';
import { countryName, countryPath } from '@/lib/countries';
import { countryFromEnglish, localTitle } from '@/lib/localize';
import { fmtNum, fmtTime } from '@/lib/format';
import { ARTICLES } from '@/lib/learn';
import { STORIES } from '@/lib/stories';
import { QUAKE_COUNTRIES, routePath, type RouteKey } from '@/lib/seo';
import { SEO } from '@/lib/seoText';
import { ALERT_RANK, relevance } from '@/lib/symbols';
import { withDeadline } from '@/lib/server/cache';
import { recentEvents, volcanoIndex } from '@/lib/server/landing';
import { getRanking } from '@/lib/server/stats';
import type { Lang } from '@/lib/types';

// Se arma una vez por hora y queda guardado en la red de Vercel: el buscador lo baja entero y filtra en el navegador.
export const dynamic = 'force-static';
export const revalidate = 3600;
export const maxDuration = 60;
export const dynamicParams = true;

export const generateStaticParams = () => [{ lang: 'es' }, { lang: 'en' }];

/** Una entrada del buscador: [título, detalle, dirección, tipo, otros nombres para encontrarla]. */
type Entry = [title: string, sub: string, href: string, kind: Kind, alias?: string];
type Kind = 'section' | 'country' | 'quakes' | 'learn' | 'story' | 'event' | 'volcano';

const SECTIONS: Record<Lang, [RouteKey | 'map' | 'ranking' | 'countries' | 'method', string, string][]> = {
  es: [
    ['map', 'Mapa en vivo', 'mapa globo terremotos volcanes incendios huracanes'],
    ['myPlace', 'Mi lugar: los peligros naturales de tu lugar', 'mi ciudad ubicacion riesgo amenaza'],
    ['ranking', 'Ranking de países', 'paises mas afectados'],
    ['countries', 'Países', 'lista paises'],
    ['method', 'Metodología y fuentes', 'fuentes datos usgs nasa noaa'],
    ['quakesToday', 'Sismos de hoy en el mundo', 'terremotos temblores hoy'],
    ['volcanoesNow', 'Volcanes activos ahora', 'erupciones en curso'],
    ['fires', 'Incendios forestales en vivo', 'focos de calor fuego'],
    ['hurricanes', 'Huracanes y ciclones activos', 'tormentas tropicales tifones'],
    ['tsunami', 'Alerta de tsunami hoy', 'maremoto ola'],
    ['learn', 'Aprender sobre desastres', 'guias articulos'],
    ['simulator', 'Simulador de sismos', 'terremoto simulacion'],
    ['tsunamiSim', 'Simulador de tsunamis', 'maremoto ola simulacion'],
    ['volcanoSim', 'Simulador de volcanes', 'erupcion ceniza simulacion'],
    ['floodSim', 'Simulador de inundaciones', 'agua rio crecida simulacion'],
    ['whatToDo', 'Qué hacer en una emergencia', 'mochila preparacion guia'],
    ['quiz', '¿Qué harías? Test de emergencias', 'quiz juego preguntas'],
    ['thisDay', 'Un día como hoy', 'historia efemerides fecha'],
    ['whatIf', '¿Y si pasara acá?', 'comparar sismo historico en mi ciudad'],
    ['stories', 'Historias de grandes desastres', 'relatos historia'],
    ['widget', 'Widget para tu sitio', 'insertar embed'],
  ],
  en: [
    ['map', 'Live map', 'globe earthquakes volcanoes wildfires hurricanes'],
    ['myPlace', 'My place: natural hazards where you live', 'my city location risk hazard'],
    ['ranking', 'Country ranking', 'most affected countries'],
    ['countries', 'Countries', 'country list'],
    ['method', 'Methodology and sources', 'sources data usgs nasa noaa'],
    ['quakesToday', 'Earthquakes today worldwide', 'quakes tremors today'],
    ['volcanoesNow', 'Active volcanoes now', 'ongoing eruptions'],
    ['fires', 'Live wildfires', 'fire hotspots'],
    ['hurricanes', 'Active hurricanes and cyclones', 'tropical storms typhoons'],
    ['tsunami', 'Tsunami alert today', 'wave'],
    ['learn', 'Learn about disasters', 'guides articles'],
    ['simulator', 'Earthquake simulator', 'quake simulation'],
    ['tsunamiSim', 'Tsunami simulator', 'wave simulation'],
    ['volcanoSim', 'Volcano simulator', 'eruption ash simulation'],
    ['floodSim', 'Flood simulator', 'water river simulation'],
    ['whatToDo', 'What to do in an emergency', 'go bag preparedness guide'],
    ['quiz', 'What would you do? Emergency quiz', 'quiz game questions'],
    ['thisDay', 'On this day', 'history date'],
    ['whatIf', 'What if it happened here?', 'compare historic quake my city'],
    ['stories', 'Stories of great disasters', 'history'],
    ['widget', 'Widget for your site', 'embed'],
  ],
};

function sectionHref(lang: Lang, k: SectionKey): string {
  if (k === 'map') return `/${lang}`;
  if (k === 'ranking') return `/${lang}/ranking`;
  if (k === 'countries') return `/${lang}/paises`;
  if (k === 'method') return `/${lang}/metodologia`;
  return routePath(lang, k);
}
type SectionKey = (typeof SECTIONS)['es'][number][0];

const W = { es: { section: 'Sección', country: 'País', quakes: 'Sismos por país', learn: 'Aprender', story: 'Historia', volcano: 'Volcán' }, en: { section: 'Section', country: 'Country', quakes: 'Earthquakes by country', learn: 'Learn', story: 'Story', volcano: 'Volcano' } };

export async function GET(_req: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) return NextResponse.json({ error: 'lang' }, { status: 404 });
  const w = W[lang];
  const [ranking, volcanoes, week] = await Promise.all([
    withDeadline(getRanking('1y', new Date().getUTCFullYear()), 25000).catch(() => null),
    withDeadline(volcanoIndex(), 20000).catch(() => null),
    withDeadline(recentEvents('7d'), 20000).catch(() => null),
  ]);
  const out: Entry[] = [];

  for (const [k, title, alias] of SECTIONS[lang]) out.push([title, w.section, sectionHref(lang, k), 'section', alias]);

  for (const iso3 of [...(ranking?.stats.keys() ?? [])]) {
    const other = countryName(iso3, lang === 'es' ? 'en' : 'es');
    out.push([countryName(iso3, lang), w.country, countryPath(lang, iso3), 'country', `${other} ${iso3}`]);
  }

  for (const c of QUAKE_COUNTRIES) {
    out.push([SEO[lang].quakesIn.h1(countryName(c.iso3, lang)), w.quakes, routePath(lang, 'quakesIn', c[lang]), 'quakes', lang === 'es' ? 'terremotos temblores' : 'quakes']);
  }

  for (const a of ARTICLES) out.push([a[lang].title, w.learn, routePath(lang, 'learn', a[lang].slug), 'learn']);
  for (const s of STORIES[lang]) out.push([s.title, `${w.story} · ${s.kicker}`, routePath(lang, 'stories', s.slug), 'story']);

  // Eventos de la semana que importan: sismos desde M5 y cualquier evento con alerta oficial.
  const evs = (week?.events ?? [])
    .filter((e) => (e.type === 'eq' && (e.mag ?? 0) >= 5) || (e.alert ? ALERT_RANK[e.alert] : 0) >= 1 || (e.pager ? ALERT_RANK[e.pager] : 0) >= 1)
    .sort((a, b) => relevance(b) - relevance(a) || b.time - a.time)
    .slice(0, 150);
  for (const e of evs) {
    const what = e.type === 'eq' && e.mag != null ? `M ${fmtNum(lang, e.mag, 1)} · ` : '';
    const where = e.iso3 ? countryName(e.iso3, lang) : '';
    out.push([`${what}${localTitle(e, lang)}`, `${fmtTime(lang, e.start ?? e.time, 'UTC').split(' · ')[0]}${where ? ` · ${where}` : ''}`, `/${lang}/evento/${encodeURIComponent(e.id)}`, 'event', e.title]);
  }

  for (const [slug, v] of volcanoes?.bySlug ?? []) {
    const c = v.country ? countryFromEnglish(v.country, lang) : '';
    out.push([v.title, `${w.volcano}${c ? ` · ${c}` : ''}`, routePath(lang, 'volcano', slug), 'volcano', v.country && c !== v.country ? v.country : undefined]);
  }

  return NextResponse.json(out.map((e) => (e[4] ? e : e.slice(0, 4))), {
    headers: { 'Cache-Control': 'public, max-age=3600', 'Vercel-CDN-Cache-Control': 'max-age=3600, stale-while-revalidate=86400' },
  });
}
