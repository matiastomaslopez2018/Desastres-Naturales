import { NextResponse } from 'next/server';
import { getWxAlerts } from '@/lib/server/wxAlerts';

export const dynamic = 'force-dynamic';
export const maxDuration = 30;

/** Alertas meteorológicas oficiales vigentes y próximas: SMN (Argentina), INMET (Brasil), DMC (Chile), INUMET (Uruguay) y DMH (Paraguay). */
export async function GET() {
  try {
    const r = await getWxAlerts();
    // Coordenadas a 3 decimales (~100 m): alcanza para una zona de alerta y la respuesta pesa bastante menos.
    const q = (x: number) => Math.round(x * 1000) / 1000;
    const alerts = r.alerts.map((a) => ({ ...a, lon: q(a.lon), lat: q(a.lat), polygons: a.polygons.map((ring) => ring.map(([lo, la]) => [q(lo), q(la)] as [number, number])) }));
    return NextResponse.json({ ...r, alerts }, { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' } });
  } catch (err) {
    console.error('[smn]', err);
    return NextResponse.json({ error: 'upstream' }, { status: 502 });
  }
}
