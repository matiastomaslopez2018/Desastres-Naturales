import { NextResponse } from 'next/server';
import { getWxAlerts } from '@/lib/server/wxAlerts';

export const dynamic = 'force-dynamic';
export const maxDuration = 30;

/** Alertas meteorológicas oficiales vigentes y próximas: SMN (Argentina), INMET (Brasil), DMC (Chile), INUMET (Uruguay) y DMH (Paraguay). */
export async function GET() {
  try {
    return NextResponse.json(await getWxAlerts(), { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' } });
  } catch (err) {
    console.error('[smn]', err);
    return NextResponse.json({ error: 'upstream' }, { status: 502 });
  }
}
