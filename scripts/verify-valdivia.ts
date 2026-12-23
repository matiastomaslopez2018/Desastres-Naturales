import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { performance } from 'node:perf_hooks';
import { resolve } from 'node:path';
import { compareStations, displacementAtM, displacementGridM, releasedFaults, shiftFaultsEastKm, slipBudgetM, type Station, type SlipModel } from '../src/lib/quake/study/valdivia1960';

const dir=resolve('public/data/quake/valdivia1960');
const load=(f:string)=>JSON.parse(readFileSync(resolve(dir,f),'utf8'));
const modelData=load('slip-models.json') as {models:SlipModel[]};
const obs=load('observations.json') as {observations:Station[]};
const slab=load('slab2-contours.json') as {contours:[number,number[][][]][]};
const bytes=readdirSync(dir).filter(f=>f.endsWith('.json')).reduce((n,f)=>n+readFileSync(resolve(dir,f)).length,0);
assert.ok(bytes<300000);
assert.ok(slab.contours.length>0);
for(const [depth,segments] of slab.contours) {
 assert.ok(Number.isFinite(depth)&&depth>=0);
 for(const line of segments) {assert.ok(line.length>=2);for(const [lon,lat] of line) assert.ok(lon>=-80&&lon<=-65&&lat>=-48&&lat<=-35);}
}
assert.equal(new Set(obs.observations.map(s=>s.id)).size,obs.observations.length);
assert.deepEqual(slipBudgetM(300,66,1,20),{accumulatedM:19.8,releasedSlipM:20,residualM:19.8-20});
assert.equal(slipBudgetM(100,66,0,0).accumulatedM,0);
assert.throws(()=>slipBudgetM(1,66,1.1,0));
assert.throws(()=>slipBudgetM(-1,66,1,0));
assert.throws(()=>releasedFaults(modelData.models[0].faults,1.01));
assert.throws(()=>displacementAtM(modelData.models[0].faults,0,90));
assert.throws(()=>displacementAtM([{...modelData.models[0].faults[0],dip:90}],-73,-40));
const synthetic=compareStations([],[
 {id:'a',name:'a',lon:-74,lat:-40,dzM:-2,plusErrorM:1,minusErrorM:1,useForMetrics:true},
 {id:'b',name:'b',lon:-74,lat:-41,dzM:1,plusErrorM:0.1,minusErrorM:1,useForMetrics:true},
 {id:'excluded',name:'excluded',lon:-74,lat:-42,dzM:100,plusErrorM:0,minusErrorM:0,useForMetrics:false}
]);
assert.equal(synthetic.n,2);
assert.equal(synthetic.biasM,0.5);
assert.equal(synthetic.maeM,1.5);
assert.equal(synthetic.rmseM,Math.sqrt(2.5));
assert.equal(synthetic.withinRange,1);
assert.equal(synthetic.worst[0].id,'a');
assert.throws(()=>compareStations([],[]));
const lons=Array.from({length:100},(_,i)=>-80+15*i/99);
const lats=Array.from({length:100},(_,i)=>-48+13*i/99);
console.log(`JSON: ${bytes} bytes; ${slab.contours.length} contour levels; ${obs.observations.length} localities (not all eligible)`);
for(const model of modelData.models) {
 const base=displacementAtM(model.faults,-73.58,-39.95);
 assert.equal(displacementAtM(releasedFaults(model.faults,0),-73.58,-39.95),0);
 assert.ok(Math.abs(displacementAtM(releasedFaults(model.faults,0.5),-73.58,-39.95)-base*0.5)<1e-10);
 const times:number[]=[];
 let grid:Float32Array=new Float32Array(0);
 for(let i=0;i<5;i++){const t=performance.now();grid=displacementGridM(model.faults,lons,lats);times.push(performance.now()-t);}
 assert.equal(grid.length,10000);
 assert.ok(Math.abs(grid[37*100+62]-displacementAtM(model.faults,lons[62],lats[37]))<1e-5);
 const res=compareStations(model.faults,obs.observations);
 const ms=times.sort((a,b)=>a-b)[2];
 console.log(`\n${model.id}: 100 × 100 median ${ms.toFixed(2)} ms, ${ms<200?'under':'OVER'} 200 ms; range [${Math.min(...grid).toFixed(2)},${Math.max(...grid).toFixed(2)}] m`);
 console.log(`n=${res.n} (approximate locality positions); bias=${res.biasM.toFixed(3)} m MAE=${res.maeM.toFixed(3)} m RMSE=${res.rmseM.toFixed(3)} m, within reported observational ranges ${res.withinRange}/${res.rangeEligible}`);
 for(const s of res.worst) console.log(`  ${s.name}: observed ${s.dzM} m, predicted ${s.predictedM.toFixed(3)} m, residual ${s.residualM.toFixed(3)} m`);
 for(const s of res.rows.filter(x=>!x.useForMetrics)) console.log(`  contextual only: ${s.name}: observed ${s.dzM} m, predicted at representative locality ${s.predictedM.toFixed(3)} m`);
}
console.log('PASS structural, validation, zero/half-slip, cycle and grid consistency assertions. Residuals are reported, not optimized or accepted as validation.');
const surface=load('slab2-surface.json') as {grid:{nx:number;ny:number};depthKm:(number|null)[]};
assert.equal(surface.depthKm.length,surface.grid.nx*surface.grid.ny);
assert.ok(surface.depthKm.some(z=>z===null)&&surface.depthKm.some(z=>z!==null));
assert.ok(surface.depthKm.every(z=>z===null||(Number.isFinite(z)&&z>=0)));
console.log(`PASS masked slab surface: ${surface.depthKm.filter(z=>z!==null).length}/${surface.depthKm.length} supported cells (not native Slab2 grid).`);

const bw=modelData.models.find(m=>m.id==='bw1990-usp-figure4')!;
assert.ok(bw);
const original=bw.faults[0], e=shiftFaultsEastKm(bw.faults,50)[0], w=shiftFaultsEastKm(bw.faults,-50)[0];
assert.deepEqual(shiftFaultsEastKm(bw.faults,0),bw.faults);
assert.notEqual(e,original);
assert.ok(Math.abs((e.lon-original.lon)*6367.5*Math.PI/180*Math.cos(original.lat*Math.PI/180)-50)<1e-8);
assert.ok(Math.abs(e.lon+w.lon-2*original.lon)<1e-10);
assert.deepEqual({...e,lon:original.lon},original);
assert.throws(()=>shiftFaultsEastKm(bw.faults,NaN));
const unknown=compareStations([], [{id:'unknown',name:'unknown',lon:-74,lat:-40,dzM:1,plusErrorM:null,minusErrorM:null,useForMetrics:true}]);
assert.equal(unknown.rangeEligible,0); assert.equal(unknown.withinRange,0); assert.equal(unknown.rows[0].inObservedRange,null);
const primary=obs.observations.filter(s=>s.useForMetrics);
const islands=obs.observations.filter(s=>['guamblin','guafo'].includes(s.id)).map(s=>({...s,useForMetrics:true}));
assert.equal(islands.length,2);
assert.ok(islands.every(s=>s.dzM>0&&s.plusErrorM===null&&s.minusErrorM===null));
const f=(n:number)=>n.toFixed(3);
console.log('| Escenario | E km | Chaihuín r | Pucatrihue r | Llico r | Guamblin r | Guafo r | MAE costa | MAE islas* | Dentro costa |');
console.log('|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|');
for(const m of modelData.models) for(const offset of [-50,-25,0,25,50]){
  const faults=shiftFaultsEastKm(m.faults,offset);
  const c=compareStations(faults,primary), i=compareStations(faults,islands);
  assert.equal(i.rangeEligible,0);
  console.log('| '+[m.id,offset,...c.rows.map(s=>f(s.residualM)),...i.rows.map(s=>f(s.residualM)),f(c.maeM),f(i.maeM),c.withinRange+'/'+c.rangeEligible].join(' | ')+' |');
}
console.log('PASS east/west shifts, no mutation and unknown observational uncertainty; island values contextual, separate from coastal metrics.');
