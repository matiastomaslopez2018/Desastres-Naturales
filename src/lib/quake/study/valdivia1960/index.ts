/** Valdivia 1960: cálculo puro, sin interfaz ni pronóstico.
 * Geometría externa; profundidad en m bajo la superficie, dz en m positivo hacia arriba.
 */
import { dzAt, dzGrid, prepare, type Subfault } from '../../../tsunami/okada';

export type { Subfault };
export type Station = { id: string; name: string; lon: number; lat: number; dzM: number; plusErrorM: number | null; minusErrorM: number | null; useForMetrics: boolean };
export type SlipModel = { id: string; faults: Subfault[] };

function checkFault(f: Subfault) {
  if (![f.lon,f.lat,f.depth,f.length,f.width,f.strike,f.dip,f.rake,f.slip].every(Number.isFinite)
      || Math.abs(f.lat)>=90 || Math.abs(f.lon)>180 || f.depth<=0 || f.length<=0 || f.width<=0
      || f.dip<=0 || f.dip>=90 || f.slip<0 || !['top center','centroid','bottom center','noaa sift'].includes(f.spec)) {
    throw new RangeError('Fault has invalid units, range or unsupported dip.');
  }
  const topDepth = f.depth - (f.spec === 'centroid' ? 0.5 : f.spec === 'top center' || f.spec === 'noaa sift' ? 0 : 1)*f.width*Math.sin(f.dip*Math.PI/180);
  if (topDepth<=0) throw new RangeError('Fault intersects surface; unsupported in this module.');
}
function checkPoint(lon: number, lat: number) {
  if (!Number.isFinite(lon)||!Number.isFinite(lat)||Math.abs(lon)>180||Math.abs(lat)>=90) throw new RangeError('Invalid longitude/latitude.');
}
const checked = (faults: readonly Subfault[]) => { faults.forEach(checkFault); return [...faults]; };

export function displacementAtM(faults: readonly Subfault[], lon: number, lat: number): number {
  checkPoint(lon,lat);
  const v=checked(faults).map(prepare).reduce((s,p)=>s+dzAt(p,lon,lat),0);
  if(!Number.isFinite(v)) throw new RangeError('Non-finite Okada result (singular point).');
  return v;
}
/** Filas de sur a norte si latitudes ascendentes; columnas según las longitudes de entrada. */
export function displacementGridM(faults: readonly Subfault[], lons: readonly number[], lats: readonly number[]): Float32Array {
  lons.forEach(lon=>checkPoint(lon,0)); lats.forEach(lat=>checkPoint(0,lat));
  const grid=dzGrid(checked(faults),[...lons],[...lats]);
  if(!grid.every(Number.isFinite)) throw new RangeError('Non-finite Okada grid.');
  return grid;
}
/** Déficit simple por trabamiento (NO deformación observada ni pronóstico).
 * El llamante suministra años, convergencia, fracción trabada y deslizamiento liberado.
 * Si la liberación supera el déficit modelado, el residual conserva el signo.
 */
export function slipBudgetM(years: number, convergenceMmYr: number, lockingFraction: number, releasedSlipM: number) {
  if(![years,convergenceMmYr,lockingFraction,releasedSlipM].every(Number.isFinite)
    || years<0 || convergenceMmYr<0 || lockingFraction<0 || lockingFraction>1 || releasedSlipM<0) throw new RangeError('Invalid cycle parameters.');
  const accumulatedM=years*convergenceMmYr*lockingFraction/1000;
  if (!Number.isFinite(accumulatedM)) throw new RangeError('Slip budget overflow.');
  return { accumulatedM, releasedSlipM, residualM: accumulatedM-releasedSlipM };
}
/** Superposición lineal: deformación vertical ilustrativa para una fracción liberada. */
export function releasedFaults(faults: readonly Subfault[], fraction: number): Subfault[] {
  if(!Number.isFinite(fraction)||fraction<0||fraction>1) throw new RangeError('Released fraction must be [0,1].');
  return checked(faults).map(f=>({...f,slip:f.slip*fraction}));
}
/** Traslación E (+) / O (−) en km, aproximación local a la latitud del anclaje.
 * Misma escala terrestre que Okada; no cambia el resto de parámetros ni ajusta datos.
 */
export function shiftFaultsEastKm(faults: readonly Subfault[], eastKm: number): Subfault[] {
  if(!Number.isFinite(eastKm)) throw new RangeError('Invalid east shift.');
  const shifted=checked(faults).map(f=>({...f,lon:f.lon+eastKm/(6367.5*Math.PI/180*Math.cos(f.lat*Math.PI/180))}));
  return checked(shifted);
}
/** Residual = calculado menos observado. La incertidumbre
 * observacional es asimétrica, no un intervalo de confianza del modelo.
 * Las localidades de georreferencia gruesa quedan fuera de las métricas.
 */
export function compareStations(faults: readonly Subfault[], stations: readonly Station[]) {
  const rows=stations.map(s=>{
    if(!Number.isFinite(s.dzM)||[s.plusErrorM,s.minusErrorM].some(e=>e!==null&&(!Number.isFinite(e)||e<0))) throw new RangeError('Invalid observed displacement/error');
    const predictedM=displacementAtM(faults,s.lon,s.lat), residualM=predictedM-s.dzM;
    return {...s,predictedM,residualM,inObservedRange:s.minusErrorM===null||s.plusErrorM===null?null:residualM>=-s.minusErrorM&&residualM<=s.plusErrorM};
  });
  const scored=rows.filter(s=>s.useForMetrics);
  if(!scored.length) throw new RangeError('No eligible observations.');
  const n=scored.length;
  return { rows, n, biasM:scored.reduce((a,s)=>a+s.residualM,0)/n,
    maeM:scored.reduce((a,s)=>a+Math.abs(s.residualM),0)/n,
    rmseM:Math.sqrt(scored.reduce((a,s)=>a+s.residualM**2,0)/n),
    withinRange:scored.filter(s=>s.inObservedRange===true).length,
    rangeEligible:scored.filter(s=>s.inObservedRange!==null).length,
    worst:[...scored].sort((a,b)=>Math.abs(b.residualM)-Math.abs(a.residualM)).slice(0,5) };
}
