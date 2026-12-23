/*
 * Busca los días más despejados de Sentinel-2 sobre un volcán y arma una hoja con los 20 mejores recuadros de 16 × 16 km, para elegir la foto a ojo.
 *   npx tsx scripts/volcano-scenes.mts <lon> <lat> <salida.jpg> <nubes máximas de la tesela, %> <desde, AAAA-MM-DD>
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { fromUrl } from 'geotiff'; import sharp from 'sharp';
const [lon,lat,out,maxc,from]=[+process.argv[2],+process.argv[3],process.argv[4],+process.argv[5],process.argv[6]];
const r=0.075; const body:any={collections:['sentinel-2-c1-l2a'],bbox:[lon-r,lat-r,lon+r,lat+r],datetime:`${from}T00:00:00Z/${new Date().toISOString().slice(0,10)}T00:00:00Z`,limit:250,query:{'eo:cloud_cover':{lt:maxc}},sortby:[{field:'properties.eo:cloud_cover',direction:'asc'}]};
const j:any=await (await fetch('https://earth-search.aws.element84.com/v1/search',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)})).json(); const feats:any[]=j.features;
console.log(j.numberMatched??j.context?.matched, feats.length);
const a=6378137,e2=0.00669438;
const utm=(lo:number,la:number,z:number)=>{const l=(lo-((z-1)*6-177))*Math.PI/180,p=la*Math.PI/180,n=a/Math.sqrt(1-e2*Math.sin(p)**2),A=l*Math.cos(p);const M=a*((1-e2/4-3*e2*e2/64)*p-(3*e2/8+3*e2*e2/32)*Math.sin(2*p));return [500000+.9996*n*(A+A**3/6),.9996*(M+n*Math.tan(p)*A*A/2)+(la<0?1e7:0)]};
const res:any[]=[];
const one=async(f:any)=>{try{const t=await fromUrl(f.assets.visual.href);const full=await t.getImage(0);const [ox,oy]=full.getOrigin();const z=+(f.properties['proj:code']??'EPSG:32618').slice(-2);const [E,N]=utm(lon,lat,z);
 const n=await t.getImageCount();const im=await t.getImage(Math.min(2,n-1));const s=full.getWidth()/im.getWidth()*10;const w=[(E-8000-ox)/s,(oy-N-8000)/s,(E+8000-ox)/s,(oy-N+8000)/s].map(Math.round);
 if(w[0]<0||w[1]<0||w[2]>im.getWidth()||w[3]>im.getHeight())return;const d:any=await im.readRasters({window:w as any,interleave:true});let c=0;for(let i=0;i<d.length;i+=3)if(Math.min(d[i],d[i+1],d[i+2])>150||d[i]+d[i+1]+d[i+2]===0)c++;
 res.push({id:f.id,c:c/(d.length/3),d:Buffer.from(d),w:w[2]-w[0],h:w[3]-w[1],cc:f.properties['eo:cloud_cover']})}catch(e:any){console.log(f.id,e.message)}};
for(let i=0;i<feats.length;i+=10)await Promise.all(feats.slice(i,i+10).map(one));
res.sort((p,q)=>p.c-q.c);const top=res.slice(0,20);const comp:any[]=[];
for(const [i,t] of top.entries()){comp.push({input:await sharp(t.d,{raw:{width:t.w,height:t.h,channels:3}}).resize(380,380).png().toBuffer(),left:(i%5)*385,top:Math.floor(i/5)*385});console.log(i,t.id,t.c.toFixed(3),t.cc.toFixed(0))}
await sharp({create:{width:1925,height:1540,channels:3,background:'#000'}}).composite(comp).jpeg().toFile(out);
