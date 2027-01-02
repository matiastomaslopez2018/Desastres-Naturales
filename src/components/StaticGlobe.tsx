import { GLOBE_SIZE, globeTrack, roundCenter } from '@/lib/globeSvg';
import { PAPER, SHAPE, paperStyle, shapeD } from '@/lib/symbols';
import type { DisasterEvent } from '@/lib/types';

/**
 * Globo SVG estático (2b, papel) centrado en el evento, sin JS. Las costas, los países y las placas vienen como imagen
 * de /api/globo: escritos en la página pesaban más que todo lo demás y se guardaban de nuevo en cada regeneración.
 */
export function StaticGlobe({ e, label }: { e: DisasterEvent; label: string }) {
  const size = GLOBE_SIZE, [lon, lat] = roundCenter(e.lon, e.lat);
  const track = globeTrack(lon, lat, size, e.track);
  const st = paperStyle(e);
  const sh = SHAPE[e.type];
  const r = 9, x = size / 2, y = size / 2;
  return (
    <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label} style={{ width: '100%', height: 'auto', display: 'block' }}>
      <circle cx={x} cy={y} r={(size / 2) * 0.9} fill={PAPER.sphere} />
      <image href={`/api/globo?lon=${lon}&lat=${lat}`} width={size} height={size} />
      {track && <path d={track} fill="none" stroke={PAPER.ink} strokeOpacity={0.6} />}
      <path d={shapeD(sh, x, y, r)} fill={sh === 'cross' ? 'none' : st.fill === 'none' ? PAPER.sphere : st.fill}
        fillOpacity={st.fill === 'none' ? 1 : st.fillOpacity} stroke={st.stroke} strokeWidth={sh === 'cross' ? 1.8 : 1.4} />
      <circle cx={x} cy={y} r={r + 10} fill="none" stroke={PAPER.ink} strokeWidth={1} />
      <path d={`M${x + r + 10} ${y}H${x + r + 34}`} stroke={PAPER.ink} />
    </svg>
  );
}
