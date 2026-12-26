/* Subida y bajada del suelo por muchas subfallas en una grilla. Lo llama scripts/subduction_block.py: entrada.json salida.json */
import { readFileSync, writeFileSync } from 'node:fs';
import { dzGrid, type Subfault } from '../src/lib/tsunami/okada';

const [, , from, to] = process.argv, q = JSON.parse(readFileSync(from, 'utf8')) as { faults: Subfault[]; lons: number[]; lats: number[] };
writeFileSync(to, JSON.stringify([...dzGrid(q.faults, q.lons, q.lats)].map((v) => Math.round(v * 1000) / 1000)));
