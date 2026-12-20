'use client';

import { EventMessage } from '@/components/EventMessage';
import { useParams } from 'next/navigation';
import { T, isLang } from '@/lib/i18n';

/** Página 404 del sitio, en el idioma de la dirección pedida (antes salía la de Next.js, en inglés). */
export default function PageNotFound() {
  const { lang } = useParams<{ lang: string }>();
  const l = isLang(lang) ? lang : 'es';
  const t = T[l];
  return <EventMessage title={t.pageNotFoundTitle} text={t.pageNotFoundText} href={`/${l}`} back={t.backToMap} />;
}
