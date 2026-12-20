import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { Atlas } from '@/components/Atlas';
import { SiteFooter } from '@/components/SiteHeader';
import { WeeklySummary } from '@/components/WeeklySummary';
import type { Metadata } from 'next';
import { T, isLang } from '@/lib/i18n';
import { parseRange, parseYear } from '@/lib/range';
import { getEvents } from '@/lib/server/ingest';
import { getVolcanoActivity } from '@/lib/server/volcanoes';
import type { Lang } from '@/lib/types';

// El período llega por la URL (?range=…&year=…), así que la página se renderiza por pedido.
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

type Props = {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ range?: string; year?: string; e?: string; tipo?: string }>;
};

/** Dirección canónica de la portada: los parámetros del mapa (?v, ?e, ?range) no crean páginas distintas para los buscadores. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return { alternates: { canonical: `/${lang}`, languages: { es: '/es', en: '/en', 'x-default': '/es' } } };
}

/** El resumen de la semana se transmite aparte para no demorar el globo. */
async function Week({ lang }: { lang: Lang }) {
  const [data, volc] = await Promise.all([
    getEvents('7d', new Date().getUTCFullYear()).catch(() => null),
    getVolcanoActivity().catch(() => null),
  ]);
  return data ? <WeeklySummary lang={lang} data={data} gvpVolcanoes={volc?.volcanoes.map((v) => v.title) ?? []} /> : null;
}

/** Home: globo 2a a pantalla completa; al hacer scroll, el resumen 2b de la semana. */
export default async function Home({ params, searchParams }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const sp = await searchParams;
  return (
    <>
      <h1 className="sr-only">{T[lang].homeTitle}</h1>
      <Atlas lang={lang} initialRange={parseRange(sp.range)} initialYear={parseYear(sp.year)} initialSel={sp.e} initialType={sp.tipo} />
      <div className="dusk" aria-hidden="true" />
      <Suspense fallback={null}>
        <Week lang={lang} />
      </Suspense>
      <div className="theme-paper"><SiteFooter lang={lang} /></div>
    </>
  );
}
