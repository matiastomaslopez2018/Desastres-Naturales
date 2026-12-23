import type { Lang } from '@/lib/types';
import type { VolcanoStudyData } from '@/lib/volcano/study/types';

const TX = {
  es: { alt: (n: string) => `${n} visto desde el satélite`, cap: (d: string, km: number) => `Desde el satélite, en un día despejado: ${d}. La foto abarca ${km} km de ancho.`, mix: (n: number, a: number, b: number, km: number) => `Desde el satélite. Casi siempre hay nubes, así que la foto junta lo que se vio despejado en ${n} días distintos, de ${a} a ${b}. Abarca ${km} km de ancho.`, credit: 'Contiene datos modificados de Copernicus Sentinel-2.' },
  en: { alt: (n: string) => `${n} seen from the satellite`, cap: (d: string, km: number) => `From the satellite, on a clear day: ${d}. The photo is ${km} km wide.`, mix: (n: number, a: number, b: number, km: number) => `From the satellite. It is almost always cloudy, so the photo combines what was seen clear on ${n} different days, from ${a} to ${b}. It is ${km} km wide.`, credit: 'Contains modified Copernicus Sentinel-2 data.' },
};

/** Foto despejada del volcán, la misma que cubre el modelo 3D (no se descarga dos veces). Reemplaza a la imagen diaria, que suele salir con nubes. */
export function StudyPhoto({ lang, name, d }: { lang: Lang; name: string; d: VolcanoStudyData }) {
  const t = TX[lang], zoom = d.photoZoom ?? 1, date = new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(d.imageDate));
  return (
    <figure className="media">
      <div className="media-frame vst-photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${d.dataUrl}/${d.photoFile ?? 'block.jpg'}`} alt={t.alt(name)} decoding="async" style={zoom > 1 ? { transform: `scale(${zoom})` } : undefined} />
      </div>
      <figcaption className="media-credit"><span className="media-cap">{d.imageMix && !d.photoFile ? t.mix(d.imageMix.days, ...d.imageMix.years, Math.round(16 / zoom)) : t.cap(date, Math.round(16 / zoom))}</span><span>{t.credit}</span></figcaption>
    </figure>
  );
}
