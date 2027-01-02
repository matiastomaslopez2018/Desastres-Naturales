import { geoGraticule10, geoOrthographic, geoPath } from 'd3-geo';
import { feature, mesh } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import world from 'world-atlas/countries-110m.json';

const topo = world as unknown as Topology<{ countries: GeometryCollection; land: GeometryCollection }>;
const LAND = feature(topo, topo.objects.land);
const BORDERS = mesh(topo, topo.objects.countries, (a, b) => a !== b);
const GRAT = geoGraticule10();

/** Lado del globo de las fichas (unidades del viewBox). */
export const GLOBE_SIZE = 520;

/** Centro redondeado a 0,1° (menos de medio píxel): eventos vecinos comparten la misma imagen de fondo. */
export const roundCenter = (lon: number, lat: number): [number, number] => [Math.round(lon * 10) / 10 || 0, Math.round(lat * 10) / 10 || 0];

const projection = (lon: number, lat: number, size: number) =>
  geoOrthographic().clipAngle(90).precision(0.5).scale((size / 2) * 0.9).translate([size / 2, size / 2]).rotate([-lon, -lat]);

/** Solo la trayectoria (huracanes), para dibujarla arriba de la imagen de fondo. */
export const globeTrack = (lon: number, lat: number, size: number, track?: [number, number][] | null) =>
  track && track.length > 1 ? (geoPath(projection(lon, lat, size)).digits(1)({ type: 'LineString', coordinates: track }) ?? '') : '';

/**
 * Trazados SVG de un globo ortográfico centrado en (lon, lat), para render
 * estático (fondo de la ficha, imagen OG). Mismo orden y estilo que el canvas. `digits`: decimales de los trazados.
 */
export function globePaths(lon: number, lat: number, size: number, plates?: unknown, track?: [number, number][] | null, digits = 3) {
  const R = (size / 2) * 0.9;
  const proj = projection(lon, lat, size);
  const path = geoPath(proj).digits(digits);
  const [x, y] = proj([lon, lat]) ?? [size / 2, size / 2];
  return {
    R, x, y,
    sphere: path({ type: 'Sphere' }) ?? '',
    grat: path(GRAT) ?? '',
    land: path(LAND) ?? '',
    borders: path(BORDERS) ?? '',
    plates: plates ? (path(plates as GeoJSON.FeatureCollection) ?? '') : '',
    track: track && track.length > 1 ? (path({ type: 'LineString', coordinates: track }) ?? '') : '',
  };
}
