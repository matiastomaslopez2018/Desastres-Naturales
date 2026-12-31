import 'server-only';
import { unstable_cache } from 'next/cache';

/*
 * Las fichas (evento, volcán) se rehacen una vez por día para no gastar el cupo gratuito de Vercel. Cuando muestran algo
 * en curso, o cuando una fuente falló, la página llama a renovarPronto() y esa copia vence en una hora: Next toma el menor
 * de los tiempos que se usan al generarla. El valor guardado no cambia nunca, así que no suma escrituras.
 */
export const renovarPronto = unstable_cache(async () => true, ['renovar-pronto'], { revalidate: 3600 });
