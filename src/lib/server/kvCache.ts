import 'server-only';
import { cached, withDeadline } from './cache';
import { kvGet, kvSet } from './db';

/** Con un valor viejo guardado, a la fuente se la espera como mucho este tiempo antes de servir el viejo. */
const STALE_WAIT_MS = 8000;

/**
 * Caché persistente en la base (tabla kv) con TTL: sirve para fuentes que cambian poco o
 * son caras de pedir (FIRMS, NCEI, NHC) y así no se piden de nuevo en cada instancia.
 * Si la fuente falla o tarda más de 8 s y hay un valor viejo, se devuelve el viejo con `stale: true`
 * (el pedido sigue en segundo plano y guarda el valor nuevo cuando llega).
 */
export async function kvCached<T>(key: string, ttlMs: number, load: () => Promise<T>): Promise<{ value: T; at: number; stale: boolean }> {
  return cached(`kv:${key}`, Math.min(ttlMs, 60_000), async () => {
    const hit = await kvGet<T>(key).catch(() => null);
    if (hit && Date.now() - hit.updatedAt < ttlMs) return { value: hit.value, at: hit.updatedAt, stale: false };
    const fresh = load().then(async (value) => {
      await kvSet(key, value).catch(() => {});
      return { value, at: Date.now(), stale: false };
    });
    try {
      return await (hit ? withDeadline(fresh, STALE_WAIT_MS) : fresh);
    } catch (err) {
      if (hit) return { value: hit.value, at: hit.updatedAt, stale: true };
      throw err;
    }
  });
}
