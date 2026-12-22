// Builds index.html. Characters, crayon tower, flower and logo are the client's ORIGINAL vectors; simple objects are ours.
import fs from 'fs';import {leapArt} from './gallery.mjs';import {stage,items,bgs,css as sixCss,js as sixJs} from './flow.mjs';import {stage2,bgs2,acts2,items2,optArt,medals,badgeStage} from './scenes2.mjs';
const D=new URL('./',import.meta.url),O=new URL('../brand-assets/original/',D);
const c={or:'#E26B2F',ye:'#F6E089',bl:'#71B2F1',pu:'#705196',cr:'#FAF0E6',li:'#BCCE17',lb:'#ACCEEF',pi:'#F08F92',wh:'#FFFFFF',na:'#003F85',gr:'#2A856C'};
const get=n=>{const s=fs.readFileSync(new URL(n+'.svg',O),'utf8');return{v:s.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number),b:s.match(/>(.*)<\/svg>/s)[1]}};
const put=(n,x,y,h,re)=>{let{v,b}=get(n);if(re)b=b.replace(/#[0-9A-F]{6}/g,re);const k=h/v[3];return`<g transform="translate(${x} ${y}) scale(${k}) translate(${-(v[0]+v[2]/2)} ${-(v[1]+v[3])})">${b}</g>`};
const hole=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`,P=(d,f)=>`<path d="${d}" fill="${f}" fill-rule="evenodd"/>`,C=(x,y,r,f)=>P(hole(x,y,r),f),R=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const svg=b=>`<svg viewBox="0 0 200 200" fill="none" aria-hidden="true">${b}</svg>`;
export const obj={
explorers:R(84,36,32,50,c.bl)+R(73,28,54,14,c.na)+C(100,120,50,c.bl)+P('M50 120A50 50 0 0 0 150 120Z',c.ye)+C(88,142,8,c.or)+C(113,136,5,c.or),
discover:`<g transform="rotate(-45 90 88)">${R(79,130,22,52,c.na)}</g>`+P(hole(90,88,48)+hole(90,88,30),c.pu)+C(90,88,30,c.wh),
create:put('crayon-tower',100,180,160),
stories:P('M30 62L100 82V158L30 138Z',c.wh)+P('M170 62L100 82V158L170 138Z',c.ye)+C(65,108,14,c.bl)+put('flower',135,128,36),
club:put('head-flower',100,104,74,c.li)+put('head-drop',62,164,84)+put('head-ring',142,162,74),
roam:`<path d="M72 78V62A28 28 0 0 1 128 62V78" stroke="${c.na}" stroke-width="11"/>`+R(50,76,100,90,c.or)+put('flower',100,146,48,c.ye)+C(100,121,9,c.or)};
const books=(x)=>R(x,126,52,46,c.pi)+R(x+4,104,44,22,c.bl)+R(x-2,92,56,12,c.or);
const fan=(x0,x1,y,f)=>{let d=`M${x0} ${y}`;const n=8,w=(x1-x0)/n;for(let i=1;i<=n;i++)d+=`L${x0+w*i} ${y+(i%2?-14:0)}`;return`<path d="${d}" stroke="${f}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>`};
const car=(x,y,f)=>R(x,y-16,30,12,f)+R(x+6,y-24,16,9,f)+C(x+7,y-2,5,c.na)+C(x+23,y-2,5,c.na);
const ground=R(0,172,200,28,c.li);
Object.assign(obj,{
science:`<g transform="rotate(-24 100 100)">${P('M82 44H118V138A18 18 0 0 1 82 138Z',c.wh)+P('M82 100H118V138A18 18 0 0 1 82 138Z',c.li)+R(74,34,52,14,c.na)}</g>`+P(hole(142,60,10)+hole(142,60,5),c.wh)+C(152,92,6,c.wh),
build:R(46,120,54,54,c.or)+R(100,120,54,54,c.bl)+R(73,66,54,54,c.li)+P('M73 66L100 28L127 66Z',c.pi),
math:`<rect x="42" y="52" width="116" height="104" stroke="${c.na}" stroke-width="9" fill="none"/>`+[78,104,130].map(y=>R(46,y-2,108,4,c.na)).join('')+[[78,[66,88,110],c.or],[104,[66,88],c.bl],[130,[66,88,110,132],c.li]].map(([y,xs,f])=>xs.map(x=>C(x,y,10,f)).join('')).join(''),
world:C(100,100,60,c.bl)+P('M66 70c16-12 40-6 40 10s-18 14-14 30-24 10-34-4-6-28 8-36Z',c.li)+P('M118 118c12-6 26 0 24 12s-16 16-26 10-8-16 2-22Z',c.li)+R(96,160,8,12,c.na)+R(74,170,52,10,c.na),
nature:R(95,92,10,90,c.gr)+P('M100 150C76 150 60 134 58 112C80 112 98 126 100 150Z',c.gr)+put('flower',100,118,96,c.or),
body:P('M70 96H134V146A22 22 0 0 1 112 168H92A22 22 0 0 1 70 146Z',c.pi)+[70,87,104,121].map((x,i)=>`<rect x="${x}" y="${[58,48,50,62][i]}" width="14" height="60" rx="7" fill="${c.pi}"/>`).join('')+`<rect x="44" y="104" width="14" height="44" rx="7" fill="${c.pi}" transform="rotate(-40 51 126)"/>`,
'act-bridge':R(0,0,200,200,c.lb)+ground+books(22)+books(126)+fan(30,170,92,c.wh),
'act-boat':R(0,0,200,200,c.lb)+R(0,140,200,60,c.bl)+P('M52 120H148L132 148H68Z',c.or)+P('M100 40V116H56Z',c.wh)+R(98,40,5,80,c.na),
'act-tower':R(0,0,200,200,c.lb)+ground+[[70,148,60,c.or],[76,124,48,c.ye],[66,100,68,c.pi],[78,76,44,c.wh],[72,52,56,c.bl]].map(([x,y,w,f])=>R(x,y,w,24,f)).join('')+put('rascal',100,52,30),
'act-marble':R(0,0,200,200,c.lb)+[[40,60,150,80],[160,104,50,124],[40,148,150,168]].map(([a,b,cc,d])=>`<path d="M${a} ${b}L${cc} ${d}" stroke="${c.na}" stroke-width="10" stroke-linecap="round"/>`).join('')+C(56,46,11,c.pi),
'step-1':R(0,0,200,200,c.lb)+ground+[0,1,2].map(i=>R(34+i*5,92-i*7,64,80,c.wh)).join('')+P(hole(140,138,26)+hole(140,138,12),c.ye)+C(140,82,20,c.pi)+`<path d="M124 96C110 120 96 128 80 176" stroke="${c.pi}" stroke-width="4"/>`,
'step-2':R(0,0,200,200,c.lb)+ground+books(22)+books(126),
'step-3':R(0,0,200,200,c.lb)+ground+R(34,96,132,72,c.wh)+fan(42,158,70,c.or)+`<path d="M100 104V146M86 132L100 146L114 132" stroke="${c.bl}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
'step-4':R(0,0,200,200,c.lb)+ground+books(22)+books(126)+fan(30,170,92,c.wh)+R(66,74,10,24,c.ye)+R(124,74,10,24,c.ye),
'step-5':R(0,0,200,200,c.lb)+ground+books(22)+books(126)+fan(30,170,92,c.wh)+car(44,74,c.or)+car(84,74,c.pi)+car(124,74,c.li)+car(64,48,c.bl)+car(104,48,c.ye),
home:P('M52 96L100 54L148 96V160H52Z'+'M88 160V124H112V160Z',c.or)+R(80,30,0,0,c.or)+P('M40 100L100 46L160 100',c.na).replace('fill="'+c.na+'"','fill="none" stroke="'+c.na+'" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"')});
export const bg={science:c.lb,build:c.ye,math:c.pi,world:'#F5A442',nature:c.li,body:c.bl,home:c.lb,explorers:c.or,discover:c.li,create:c.bl,stories:c.pi,club:c.na,roam:c.ye};
const kid=(n,x,y,h)=>put(n,x,y,h);
export const face={vivi:kid('solver-cheer',100,262,236),lala:kid('curious-arms',100,262,236),kamsi:kid('inventor-cheer',100,290,276)};
export const fbg={vivi:c.lb,lala:c.ye,kamsi:c.pi};
const flaskFix=obj.explorers.replace(C(88,142,8,c.or)+C(113,136,5,c.or),C(88,142,8,c.or)+C(113,138,5,c.or));obj.explorers=flaskFix;
const bridge=R(0,0,200,200,c.lb)+P('M0 88H200V150H0ZM24 150A30 30 0 0 1 84 150ZM116 150A30 30 0 0 1 176 150Z',c.or)+R(0,150,200,50,c.bl);
const logo=fs.readFileSync(new URL('logo.svg',O),'utf8').replace(/width="[^"]*" height="[^"]*"/,'role="img" aria-label="ICA OLA"');
const green=get('tree').b.split(/(?=<path)/).filter(p=>/2A856C/.test(p)).join(''),tv=get('tree').v;
const pine=(x,y,h)=>{const k=h/tv[3];return`<g transform="translate(${x} ${y}) scale(${k}) translate(${-(tv[0]+tv[2]*.5)} ${-(tv[1]+tv[3])})">${green}</g>`};
const lolly=(x,y,h,f)=>R(x-h*.05,y-h*.6,h*.1,h*.6,c.gr)+P(hole(x,y-h*.7,h*.3)+hole(x,y-h*.7,h*.11),f);
const bloom=(x,y,h,f)=>R(x-h*.05,y-h*.6,h*.1,h*.6,c.gr)+put('flower',x,y-h*.45,h*.55,f);
const sv=(w,h,b,k)=>`<svg ${k||''} viewBox="0 0 ${w} ${h}" fill="none" aria-hidden="true">${b}</svg>`;
const friend=n=>{const v=get(n).v;return sv(Math.ceil(v[2]/v[3]*100),100,put(n,Math.ceil(v[2]/v[3]*100)/2,100,100))};
export const scene={left:sv(200,217,pine(62,204,184)+lolly(150,217,96,c.li)),right:sv(200,217,lolly(146,200,160,c.li)+pine(68,215,96)+bloom(188,217,52,c.pi)),cloud:sv(88,59,put('cloud',44,59,59,c.lb)),dog:friend('explorer-leap'),rascal:friend('rascal'),baby:friend('discoverer-crawl'),carry:friend('curious-carry')};
// Scenes: each part of the flow gets its own world, drawn as a wide band that crops at the sides on narrow screens.
const mix=(h,a)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.substr(i,2),16)*a+parseInt('FAF0E6'.substr(i-1,2),16)*(1-a)).toString(16).padStart(2,'0')).join('').toUpperCase();
const band=(w,h,b,k)=>sv(w,h,b,`class="band ${k}" preserveAspectRatio="xMidYMax slice"`);
const E=(cx,cy,rx,ry,f)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}"/>`;
const L=(d,f,w,k)=>`<path ${k||''} d="${d}" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const pile=(x,y)=>R(x,y-22,58,22,c.pi)+R(x+5,y-40,48,18,c.bl)+R(x-3,y-52,64,12,c.or);
Object.assign(scene,{
// Explorers: an adventure trail climbing to a flag on a far hill, a tent at the start.
trail:band(1600,300,E(250,345,420,160,mix(c.lb,.45))+E(1300,345,430,190,mix(c.lb,.45))
 +L('M1300 160V86',c.na,6)+`<g class="flag">${P('M1303 88L1354 103L1303 118Z',c.or)}</g>`
 +E(800,432,1150,200,mix(c.li,.35))
 +L('M330 296C390 268 520 262 640 274S900 292 1030 258S1210 188 1294 164',c.wh,9,'class="path" stroke-dasharray="18 18"')
 +C(560,262,18,mix(c.li,.8))+C(592,266,12,mix(c.li,.8))+C(1068,252,16,mix(c.li,.8))
 +P('M226 258L292 166L358 258Z',c.or)+P('M276 258L292 220L308 258Z',c.na)+pine(185,262,170)+lolly(1392,246,124,c.li),'trail'),
// Build: a building yard. A little crane swings a block; a block house and a cone on the right.
yard:band(1600,220,R(0,180,1600,40,c.ye)
 +`<g transform="translate(70 0)"><rect x="226" y="34" width="24" height="146" stroke="${c.na}" stroke-width="6" fill="none"/>`+L('M226 180L250 154L226 128L250 102L226 76L250 50',c.na,4)
 +`<rect x="186" y="22" width="296" height="18" stroke="${c.na}" stroke-width="6" fill="none"/>`+L('M226 40L246 22L266 40L286 22L306 40L326 22L346 40L366 22L386 40L406 22L426 40L446 22L466 40',c.na,4)
 +R(186,40,36,26,c.or)+R(252,48,38,32,c.bl)
 +`<g class="swing">${L('M452 40V104',c.na,4)+R(430,104,44,40,c.or)+R(440,114,24,20,mix(c.or,.6))}</g></g>`
 +R(690,154,26,26,c.pi)+R(716,154,26,26,c.bl)+R(703,128,26,26,c.li)+R(930,162,18,18,c.bl)
 +`<g transform="translate(-50 0)">`+R(1226,140,52,40,c.bl)+R(1278,140,52,40,c.or)+R(1252,100,52,40,c.li)+P('M1252 100L1278 62L1304 100Z',c.pi)
 +P('M1376 180L1392 128L1408 180Z',c.or)+R(1368,174,48,8,c.or)+R(1383,148,18,8,c.wh)+'</g>','yard'),
// Steps: a craft table. Crayon pot and tape on the left, paper and a ruler on the right.
desk:band(1600,150,R(0,52,1600,66,mix(c.or,.28))+R(0,118,1600,32,mix(c.or,.5))
 +put('crayon-tower',236,92,190)+P(hole(372,58,34)+hole(372,58,15),c.lb)+`<g transform="rotate(-10 478 80)">${R(432,70,92,16,c.wh)}</g>`+C(532,96,9,c.pi)
 +`<g transform="rotate(-4 1150 92)">`+R(1040,80,230,26,c.ye)+[0,1,2,3,4,5,6,7,8].map(i=>R(1052+i*25,80,5,i%2?9:15,c.na)).join('')+'</g>'
 +[0,1,2].map(i=>R(1296+i*5,70-i*12,140,12,c.wh)).join('')+fan(1300,1430,30,c.or),'desk'),
// Finish: two hills with the paper bridge between them, toy cars crossing, two cheering friends.
party:band(1600,260,R(520,196,560,64,c.bl)
 +E(300,335,420,175,mix(c.li,.38))+E(1300,335,420,175,mix(c.li,.38))
 +pile(526,232)+pile(1016,232)+fan(556,1046,182,c.wh)
 +`<g class="cars">${car(560,170,c.or)+car(600,170,c.pi)+car(640,170,c.li)}</g>`
 +`<g class="hop">${put('solver-cheer',330,168,112)}</g><g class="hop two">${put('inventor-cheer',1268,164,118)}</g>`
 +put('explorer-leap',470,178,58)+put('rascal',1150,178,46)+lolly(250,176,120,c.li)+pine(1400,186,160),'party'),
balloon:sv(145,247,put('balloon',72.5,247,247)),
bunting:sv(1600,120,(()=>{const f=[c.or,c.ye,c.bl,c.pi,c.li,c.pu];let s=L('M0 14Q400 96 800 14Q1200 96 1600 14',c.na,4),k=0;for(const [x0,x1] of [[0,800],[800,1600]])for(let t=.06;t<1;t+=.11){const x=x0+(x1-x0)*t,y=14+(1-Math.pow(2*t-1,2))*41;s+=`<g class="fl" style="animation-delay:${-(k*.37).toFixed(2)}s">${P(`M${x-18} ${y}H${x+18}L${x} ${y+44}Z`,f[k++%6])}</g>`}return s})(),'class="bunt" preserveAspectRatio="xMidYMin slice"'),
rays:svg([...Array(12)].map((_,i)=>{const a=i*Math.PI/6,b=a+Math.PI/12,p=(r,t)=>(100+r*Math.cos(t)).toFixed(1)+' '+(100+r*Math.sin(t)).toFixed(1);return P(`M100 100L${p(100,a)}L${p(100,b)}Z`,c.ye)}).join('')),
bundle:sv(200,150,[[58,50,30,c.or],[100,34,32,c.ye],[142,52,30,c.pi],[76,90,26,c.li],[126,92,26,c.pu]].map(([x,y,r,f])=>L(`M${x} ${y+r}Q${(x+100)/2} ${y+r+30} 100 150`,c.na,2.5)).join('')+[[58,50,30,c.or],[100,34,32,c.ye],[142,52,30,c.pi],[76,90,26,c.li],[126,92,26,c.pu]].map(([x,y,r,f])=>P(hole(x,y,r)+hole(x-r*.34,y-r*.34,r*.26),f)).join('')),
edgeB:band(1600,160,[...Array(14)].map((_,i)=>C(i*125+30,122+(i%2)*14,80+(i*53%4)*10,'#C4E0FD')).join('')+R(0,130,1600,30,'#C4E0FD'),'edgeB'),
edgeF:band(1600,160,[...Array(18)].map((_,i)=>C(i*98+20,150-(i%3)*12,58+(i*37%4)*9,c.wh)).join('')+R(0,140,1600,20,c.wh),'edgeF'),
raysW:svg([...Array(20)].map((_,i)=>{const a=i*Math.PI/10,b=a+Math.PI/20,p=(r,t)=>(100+r*Math.cos(t)).toFixed(1)+' '+(100+r*Math.sin(t)).toFixed(1);return P(`M100 100L${p(142,a)}L${p(142,b)}Z`,c.wh)}).join('')),
spark:'<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 0C54 34 66 46 100 50C66 54 54 66 50 100C46 66 34 54 0 50C34 46 46 34 50 0Z" fill="currentColor"/></svg>',
star5:'<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 6L62 36L95 38L70 59L78 92L50 74L22 92L30 59L5 38L38 36Z" fill="currentColor" stroke="currentColor" stroke-width="8" stroke-linejoin="round"/></svg>',
bank:band(1600,170,[...Array(16)].map((_,i)=>C(i*106+20,150-(i%3)*14,72+(i*37%5)*8,c.wh)).join('')+R(0,140,1600,30,c.wh),'bank'),
cloudW:sv(88,59,put('cloud',44,59,59,c.wh)),
...Object.fromEntries([['or',c.or],['pi',c.pi],['li',c.li],['pu',c.pu],['ye',c.ye],['bl',c.wh]].map(([k,f])=>['rb_'+k,sv(60,130,L('M30 60C22 78 38 92 30 110S24 124 30 130',c.na,2)+P(hole(30,30,28)+hole(21,21,7),f)+P('M25 57H35L30 64Z',f))])),
group:friend('group-row'),ball:friend('rascal-ball'),
raysO:svg([...Array(16)].map((_,i)=>{const a=i*Math.PI/8,b=a+Math.PI/16,p=(r,t)=>(100+r*Math.cos(t)).toFixed(1)+' '+(100+r*Math.sin(t)).toFixed(1);return P(`M100 100L${p(142,a)}L${p(142,b)}Z`,'#F09870')}).join('')),
beams:`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M6 0H15L38 62H18Z" fill="#FAF0E6" opacity=".16"/><path d="M50 0H58L46 62H26Z" fill="#FAF0E6" opacity=".12"/></svg>`,
...Object.fromEntries([['vivi','solver-cheer'],['lala','curious-arms'],['kamsi','inventor-cheer']].map(([k,f])=>['pod_'+k,sv(400,400,E(200,398,220,22,'#C5581F')+C(200,118,112,c.cr)+R(140,230,120,170,c.cr)+R(20,290,120,110,c.ye)+R(260,320,120,80,'#F9B2B3')+P(`M200 268L208 286L228 288L213 301L218 321L200 310L182 321L187 301L172 288L192 286Z`,c.or)+C(80,330,14,c.or)+P(hole(320,352,14)+hole(320,352,6),c.or)+`<g class="hop">${put(f,200,230,170)}</g><g class="hop two">${put('explorer-leap',80,290,62)}</g><g class="hop">${put('rascal',320,320,58)}</g>`)])),
badge:svg(P('M70 120H96V192L83 180L70 192Z',c.or)+P('M104 120H130V192L117 180L104 192Z',c.bl)+C(100,92,72,c.or)+C(100,92,58,c.ye)+R(58,104,22,22,c.pi)+R(120,104,22,22,c.pi)+fan(56,144,96,c.na)+car(85,92,c.bl))});
for(const k in acts2)obj['act-'+k]=acts2[k];Object.assign(items,items2);Object.assign(bgs,bgs2);Object.assign(stage,stage2);for(const k in medals)stage[k]={wide:badgeStage(stage.badge.wide,medals[k]),tall:badgeStage(stage.badge.tall,medals[k])};
const page2=n=>fs.readFileSync(new URL(n,D),'utf8');
const data={opt:optArt,leap:leapArt,stage,items,bgs,scene,obj:Object.fromEntries(Object.entries(obj).map(([k,v])=>[k,svg(v)])),bg,face:Object.fromEntries(Object.entries(face).map(([k,v])=>[k,svg(v)])),fbg,bridge:svg(bridge),
 star:svg(P((()=>{let d='';for(let i=0;i<10;i++){const r=i%2?38:74,a=-Math.PI/2+i*Math.PI/5;d+=(i?'L':'M')+(100+r*Math.cos(a)).toFixed(1)+' '+(106+r*Math.sin(a)).toFixed(1)}return d+'Z'})()+hole(100,104,20),c.or)),swap:svg(put('head-flower',76,118,74)+put('head-ring',128,160,70))};
fs.writeFileSync(new URL('index.html',D),`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>ICA OLA tablet app</title><meta name="claude:search" content="Clickable prototype of the ICA OLA kids tablet app: who is playing, home with six places.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@500&display=swap">
<style>
:root{color-scheme:light;--cream:${c.cr};--navy:${c.na};--blue:${c.lb}}
*{box-sizing:border-box;margin:0}html,body{height:100%}
body{background:var(--cream);color:var(--navy);font:500 26px/1.25 Outfit,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;touch-action:manipulation}
button:focus-visible{outline:4px solid var(--navy);outline-offset:6px;border-radius:28px}
h1{font-size:clamp(30px,4.2vw,48px);font-weight:500;text-wrap:balance}h1:focus{outline:0}
.app{min-height:100%;display:flex;flex-direction:column;padding:clamp(18px,3.4vw,40px) clamp(18px,4.2vw,56px)}
.app{position:relative;overflow:hidden;isolation:isolate}
.world{position:absolute;inset:0;z-index:-1;pointer-events:none}.world>*{position:absolute}.world svg{display:block;width:100%;height:100%}
.hill{left:-15%;width:130%;bottom:0;height:17vh;background:#E6E7A6;border-radius:50% 50% 0 0/100% 100% 0 0}
.wl,.wr{height:24vh;aspect-ratio:200/217;bottom:7vh}.wl{left:0}.wr{right:0}
.c1,.c2{aspect-ratio:88/59;animation:drift 14s ease-in-out infinite alternate}.c1{height:6.4vh;left:32%;top:4.5vh}.c2{height:4.8vh;left:71%;top:6.5vh;animation-duration:19s;animation-direction:alternate-reverse}
@keyframes drift{from{transform:translateX(-14px)}to{transform:translateX(14px)}}
.pal{pointer-events:auto;position:absolute;z-index:0;bottom:6vh;left:75%;height:9vh}.pal svg{height:100%;width:auto;display:block}.pal.hop{animation:hop .5s}.pal.yard{bottom:2.6vh;left:60%}
@keyframes hop{40%{transform:translateY(-32%) rotate(-5deg)}70%{transform:translateY(0) scaleY(.92)}}
.bar{display:flex;align-items:center;justify-content:space-between;min-height:64px}
.bar .logo svg{height:72px;display:block}
.round{width:64px;height:64px;border-radius:50%;background:#fff;display:grid;place-items:center}.round svg{width:30px}
.me{display:flex;align-items:center;gap:16px;font-size:34px}.me .disc{width:64px}
.mid{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(24px,4.5vh,48px);padding:12px 0}
.disc{display:block;aspect-ratio:1;border-radius:50%;overflow:hidden;transition:transform .25s cubic-bezier(.3,1.6,.5,1)}.disc svg{display:block;width:100%;height:100%;transition:transform .25s cubic-bezier(.3,1.8,.5,1)}
.pick{display:flex;flex-direction:column;align-items:center;gap:14px}.pick .disc{width:var(--d)}
.pick:hover .disc svg{transform:translateY(-3%)}.pick:active .disc,.pick.hit .disc{transform:scale(1.07)}.pick:active .disc svg,.pick.hit .disc svg{transform:rotate(-6deg) scale(1.06)}
.places{--d:min(200px,27vw,23.5vh);display:grid;grid-template-columns:repeat(3,auto);gap:clamp(20px,3.6vh,32px) clamp(24px,9vw,120px)}
.home.fresh,.lift{padding-bottom:13vh}
.kids{--d:min(232px,38vw);display:flex;flex-wrap:wrap;justify-content:center;gap:28px clamp(24px,4.4vw,56px)}
.add .disc{background:#fff;display:grid;place-items:center}.add .disc svg{width:38%;height:38%}
.go{display:flex;align-items:center;gap:20px;background:#fff;border-radius:999px;padding:10px 12px 10px 10px;align-self:center}.go .disc{width:68px}.go .play{width:64px;height:64px;border-radius:50%;background:var(--navy);display:grid;place-items:center;margin-left:20px}.go:active .play{transform:scale(1.1)}.play svg{width:26px;margin-left:5px}
.one{--d:min(340px,60vw,44vh);text-align:center}.one .big{width:var(--d)}.one p{font-size:26px;max-width:22em}
.tbar{display:grid;grid-template-columns:64px 1fr 64px;align-items:center;gap:16px;min-height:64px}.tbar h1{text-align:center;font-size:clamp(28px,3.6vw,40px)}
.acts{display:flex;flex-wrap:wrap;justify-content:center;gap:24px}
.act{width:min(236px,42vw);background:#fff;border-radius:28px;padding:12px 12px 18px;text-align:left;display:flex;flex-direction:column;gap:10px;transition:transform .25s cubic-bezier(.3,1.6,.5,1)}.act:active,.act.hit{transform:scale(1.05)}
.act .pic{border-radius:18px;overflow:hidden;aspect-ratio:1}.act .pic svg{display:block;width:100%;height:100%}.act b{font-weight:500;padding:0 6px}
.meta{display:flex;align-items:center;gap:8px;font-size:20px;padding:0 6px;min-height:28px}.dots{display:flex;gap:5px}.dots i{width:12px;height:8px;border-radius:4px;background:var(--blue)}.dots i.on{background:#E26B2F}
.tick{width:28px;height:28px;border-radius:50%;background:#2A856C;display:grid;place-items:center}.tick svg{width:16px}
.step{flex:1;display:grid;grid-template-columns:auto minmax(0,520px);justify-content:center;padding-bottom:18vh!important;align-items:center;gap:clamp(24px,5vw,64px);padding:16px clamp(0px,3vw,40px)}
.step .big{width:min(40vw,44vh);aspect-ratio:1;border-radius:36px;overflow:hidden;background:#fff}.step .big svg{display:block;width:100%;height:100%}
.step .say{display:flex;flex-direction:column;gap:28px;align-items:flex-start}.step p{font-size:clamp(28px,3.4vw,40px);line-height:1.2;text-wrap:balance}
.listen{display:flex;align-items:center;gap:12px;background:#fff;border-radius:999px;padding:8px 22px 8px 8px}.listen .round{width:52px;height:52px;background:var(--blue)}
.foot{display:flex;align-items:center;gap:20px}.foot .dots i{width:28px;height:12px;border-radius:6px}
.next{width:88px;height:88px;border-radius:50%;background:var(--navy);display:grid;place-items:center;transition:transform .2s}.next:active{transform:scale(1.1)}.next svg{width:34px}
.did{background:var(--navy);color:#fff;border-radius:999px;padding:22px 40px;font-size:30px}
.sheet{background:#fff;border-radius:999px;padding:16px 36px;min-height:64px}
.world>svg.band{left:0;bottom:0;width:100%;overflow:visible}.band.trail{height:34vh}.band.yard{height:26vh}.band.desk{height:18vh}.band.party{height:33vh}
.world .path{animation:march 2.4s linear infinite}@keyframes march{to{stroke-dashoffset:-36}}
.world .flag{transform-origin:1303px 103px;animation:wave 1.6s ease-in-out infinite alternate}@keyframes wave{from{transform:scaleX(.82) skewY(4deg)}to{transform:scaleX(1) skewY(-3deg)}}
.world .swing{transform-origin:452px 40px;animation:swing 3.2s ease-in-out infinite alternate}@keyframes swing{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
.bal{aspect-ratio:145/247;height:20vh;left:2.5%;top:16vh;animation:bob 5s ease-in-out infinite alternate}.bal svg{display:block;width:100%;height:100%}@keyframes bob{from{transform:translateY(-10px) rotate(-2deg)}to{transform:translateY(10px) rotate(2deg)}}
.world.party{background:radial-gradient(circle at 50% 36%,#FCE9A6 0,#FAF0E6 62%)}
.world>svg.bunt{top:0;left:0;width:100%;height:12vh}.bunt .fl{transform-box:fill-box;transform-origin:50% 0;animation:flap 2.2s ease-in-out infinite alternate}@keyframes flap{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
.party .cars{animation:cross 5.5s ease-in-out infinite}@keyframes cross{0%{transform:translateX(-10px);opacity:0}12%{opacity:1}80%{opacity:1}100%{transform:translateX(420px);opacity:0}}
.party .hop{transform-box:fill-box;transform-origin:50% 100%;animation:cheer 1.1s ease-in-out infinite}.party .hop.two{animation-delay:-.55s}@keyframes cheer{0%,100%{transform:translateY(0)}30%{transform:translateY(-16px)}55%{transform:translateY(0) scaleY(.94)}}
.bal.up{left:auto;right:3%;top:auto;bottom:0;height:22vh;animation:rise 26s linear infinite;animation-delay:-9s}@keyframes rise{from{transform:translateY(30vh)}to{transform:translateY(-120vh)}}
.cf{position:absolute;top:-5vh;animation:fall linear both}@keyframes fall{to{transform:translate(var(--x),112vh) rotate(var(--r))}}
.medal{position:relative;width:min(230px,40vw,28vh);aspect-ratio:1;display:block}.medal .badge{display:block;width:100%;height:100%;animation:pop .8s cubic-bezier(.3,1.7,.5,1) .1s both}.medal .badge svg,.medal .rays svg{display:block;width:100%;height:100%}
.medal .rays{position:absolute;left:50%;top:50%;width:300%;aspect-ratio:1;translate:-50% -50%;z-index:-1;opacity:.75;-webkit-mask:radial-gradient(circle,#000 22%,transparent 66%);mask:radial-gradient(circle,#000 22%,transparent 66%);animation:spin 50s linear infinite}
@keyframes spin{to{rotate:360deg}}@keyframes pop{from{transform:scale(0) rotate(-40deg)}}
.cheer h1,.cheer>p{animation:up .6s cubic-bezier(.3,1.4,.5,1) .45s both}.cheer>p{animation-delay:.55s}.cheer .kids{animation:up .6s ease .9s both}@keyframes up{from{opacity:0;transform:translateY(24px)}}
.cheer{gap:clamp(14px,2.6vh,28px);padding-bottom:20vh!important}.cheer>p{margin-top:-10px}
.pin .big{display:block}
.world.leap{background:#DFEFFF}
.fit{position:absolute;inset:0;overflow:hidden}.box{position:absolute;left:50%;top:50%;translate:-50% -50%;width:calc(1194px*var(--k,1));height:calc(834px*var(--k,1))}
.lscr{position:absolute;left:0;top:0;width:1194px;height:834px;transform-origin:0 0;transform:scale(var(--k,1))}
.lart{position:absolute;inset:0;cursor:pointer;border-radius:0}.lart svg{display:block;width:100%;height:100%;overflow:visible}
.ltxt{position:absolute;left:0;right:0;top:498px;display:flex;flex-direction:column;align-items:center;text-align:center;pointer-events:none}.ltxt>*{pointer-events:auto}
.ltxt h1{font-size:64px;line-height:1.1;animation:g-up .6s cubic-bezier(.3,1.4,.5,1) .55s both}.ltxt p{font-size:28px;margin-top:12px;color:#356795;animation:g-up .6s ease .7s both}
.lbtn{display:inline-flex;align-items:center;gap:14px;height:78px;padding:0 40px 0 48px;border-radius:999px;font-size:30px;margin-top:34px;background:#003F85;color:#fff;animation:g-up .6s ease .9s both;transition:transform .2s}.lbtn:active{transform:scale(1.06)}.lbtn svg{width:30px;height:30px}
@keyframes g-up{from{opacity:0;transform:translateY(26px)}}
.lart .pop,.lart .rise,.lart .spin,.lart .tw,.lart .leap,.lart .fade{transform-box:fill-box;transform-origin:50% 50%}
.lart .pop{animation:g-pop .7s cubic-bezier(.3,1.6,.5,1) both}@keyframes g-pop{from{transform:scale(0)}}
.lart .rise{transform-origin:50% 100%;animation:g-rise .8s cubic-bezier(.25,1.5,.45,1) both}@keyframes g-rise{from{transform:translateY(90px) scale(.6);opacity:0}}
.lart .spin{animation:g-spin 90s linear infinite}@keyframes g-spin{to{transform:rotate(360deg)}}
.lart .tw{animation:g-tw 2.4s ease-in-out infinite both}@keyframes g-tw{0%,100%{transform:scale(.3);opacity:.3}50%{transform:scale(1) rotate(45deg);opacity:1}}
.lart .leap{animation:g-leap 1.8s ease-in-out 1s infinite}@keyframes g-leap{0%,100%{transform:translate(-30px,0) rotate(-4deg)}45%{transform:translate(0,-60px) rotate(6deg)}80%{transform:translate(30px,0) rotate(0)}}
.lart .fade{animation:g-fade 1.2s ease both}@keyframes g-fade{from{opacity:0}}

.vers{position:absolute;z-index:3;top:clamp(18px,3.4vw,40px);right:clamp(18px,4.2vw,56px);display:flex;gap:2px;background:rgba(255,255,255,.9);border-radius:999px;padding:4px;font-size:17px}.vers button{padding:9px 16px;border-radius:999px}.vers .on{background:var(--navy);color:#fff}
.world.sky{background:linear-gradient(#4A82B6,#619DD8 30%,#71B2F1 60%,#A0CCF8)}
.world .puff{aspect-ratio:88/59;animation:drift 16s ease-in-out infinite alternate}.world .hab{aspect-ratio:145/247;height:17vh;left:6%;top:9vh;animation:bob 5s ease-in-out infinite alternate}
.sp{position:absolute;aspect-ratio:1;animation:twinkle 2.6s ease-in-out infinite both}.sp svg{display:block;width:100%;height:100%}@keyframes twinkle{0%,100%{transform:scale(.35);opacity:.3}50%{transform:scale(1) rotate(45deg);opacity:1}}
.skyup{position:absolute;inset:0;z-index:1;display:flex;flex-direction:column}
.hero{flex:1;min-height:0;display:grid;place-items:center;padding-top:3vh}
.orb{--o:min(380px,45vh,70vw);position:relative;width:var(--o);aspect-ratio:1;display:block}.orb>*{position:absolute;left:50%;top:50%;translate:-50% -50%}
.orb .glow{width:200%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(246,224,137,.7),rgba(246,224,137,0) 60%);animation:fadein 1.2s ease .5s both}
.orb .rw{width:260%;aspect-ratio:1;opacity:.2;-webkit-mask:radial-gradient(circle,#000 22%,transparent 66%);mask:radial-gradient(circle,#000 22%,transparent 66%);animation:fadein 1s ease .9s both,spin 70s linear infinite}.orb .rw svg{display:block;width:100%;height:100%}
.orb .ring{border-radius:50%;background:#fff;aspect-ratio:1;animation:ringin .8s cubic-bezier(.3,1.6,.5,1) .35s both}.orb .r1{width:100%;opacity:.16}.orb .r2{width:80%;opacity:.3;animation-delay:.45s}
.orb .coin{width:64%;aspect-ratio:1;border-radius:50%;background:#fff;display:grid;place-items:center;animation:coinup 1.1s cubic-bezier(.25,1.3,.4,1) .4s both;transition:scale .25s cubic-bezier(.3,1.6,.5,1)}.orb:active .coin{scale:1.08}
.orb .coin .badge{display:block;width:86%;margin-top:6%;animation:sway 3s ease-in-out 1.6s infinite alternate}.orb .coin svg{display:block;width:100%;height:auto}
@keyframes sway{from{rotate:-4deg}to{rotate:4deg}}@keyframes ringin{from{transform:scale(0)}}@keyframes coinup{from{transform:translateY(60vh) scale(.7)}}@keyframes fadein{from{opacity:0}}
.sheet2{position:relative;background:#fff;padding:0 16px clamp(18px,3vh,34px);animation:sheetup .9s cubic-bezier(.2,.9,.3,1) both}@keyframes sheetup{from{transform:translateY(70%)}}
.sheet2 .edge{position:absolute;left:0;right:0;bottom:calc(100% - 2px);height:12vh;pointer-events:none}.sheet2 .edge svg{display:block;width:100%;height:100%}.sheet2 .edge.b{bottom:calc(100% + 2.5vh)}
.sheet2 .grp{position:absolute;left:3%;bottom:calc(100% + 6.5vh);height:13vh;aspect-ratio:308/101;animation:up .7s cubic-bezier(.3,1.4,.5,1) .9s both}.sheet2 .ballr{position:absolute;right:7%;bottom:calc(100% + 6vh);height:9.5vh;animation:hop 1.4s ease-in-out 1.2s infinite}.sheet2 .grp svg,.sheet2 .ballr svg{display:block;height:100%;width:auto}
.sheet2 .sky-mid{position:relative;z-index:2;flex:none;padding:0!important;gap:clamp(8px,1.5vh,16px)}.sky-mid h1{font-size:clamp(40px,5.4vw,64px);line-height:1.1;animation-delay:1s}.sky-mid>p{color:#5A7FB1;margin-top:-6px;animation-delay:1.1s}.sky-mid .kids{animation-delay:1.7s;--d:min(100px,24vw)!important;gap:16px 48px}.sky-mid .pick{gap:8px}
.chip{display:flex;gap:8px;background:var(--navy);border-radius:999px;padding:9px 18px;animation:up .5s ease 1.2s both}.chip i{width:30px;aspect-ratio:1;color:#F6E089;animation:pop .5s cubic-bezier(.3,1.7,.5,1) both}.chip svg{display:block;width:100%;height:100%}
.chip i:nth-child(1){animation-delay:1.35s}.chip i:nth-child(2){animation-delay:1.47s}.chip i:nth-child(3){animation-delay:1.59s}.chip i:nth-child(4){animation-delay:1.71s}.chip i:nth-child(5){animation-delay:1.83s}
.world.stage{background:#E26B2F}.burst{left:30%;top:58%;width:190vmax;aspect-ratio:1;translate:-50% -50%;animation:spin 90s linear infinite;opacity:.42}.burst svg,.beams svg{display:block;width:100%;height:100%}.beams{inset:0}
.champ{flex:1;display:grid;grid-template-columns:auto minmax(0,440px);align-items:center;justify-content:center;gap:clamp(24px,6vw,96px);color:#fff;padding-top:4vh}.champ .cheer{padding-bottom:0!important}
.podbox{position:relative;display:block;width:min(42vw,60vh);aspect-ratio:1}.podbox .podium svg{display:block;width:100%;height:100%}
.podbox .hop{transform-box:fill-box;transform-origin:50% 100%;animation:cheer 1.1s ease-in-out infinite}.podbox .hop.two{animation-delay:-.55s}
.award{position:absolute;left:36%;width:28%;top:-20%;animation:award 1.3s cubic-bezier(.3,1.4,.5,1) .3s both}.award svg{display:block;width:100%}@keyframes award{from{transform:translateY(-70vh) rotate(-540deg) scale(.6)}}
.champ h1{font-size:clamp(40px,5.4vw,64px)}.cf.sq{background:none!important;width:18px!important;height:48px!important}.cf.sq svg{display:block;width:100%;height:100%}.pin{position:relative;display:block;animation:slidein .5s cubic-bezier(.3,1.3,.5,1)}@keyframes slidein{from{opacity:0;transform:translateX(48px) rotate(3deg)}}
.pin::before,.pin::after{content:"";position:absolute;z-index:1;width:30%;height:9%;background:${mix(c.pi,.75)};opacity:.9;top:-3%;left:-5%;rotate:-14deg}.pin::after{left:auto;right:-5%;rotate:12deg;background:${mix(c.bl,.7)}}
.foot .dots i.now{animation:grow .5s cubic-bezier(.3,1.8,.5,1)}@keyframes grow{from{transform:scaleX(.2)}}
@media (max-width:700px){.step{grid-template-columns:1fr;justify-items:center;text-align:center}.step .say{align-items:center}.step .big{width:min(78vw,40vh)}.step{padding-bottom:0!important}.act{width:calc(50% - 12px)}.tbar{grid-template-columns:52px 1fr 52px}.app{padding-bottom:110px}.hill{height:100px}.wl,.wr{height:92px;bottom:36px}.c1,.c2{display:none}.pal{height:52px;bottom:26px;left:56%}body{font-size:22px}.home.fresh,.lift{padding-bottom:0}.band.trail{height:20vh}.band.yard{height:15vh}.band.desk{height:11vh}.band.party{height:20vh}.bal{display:none}.world>svg.bunt{height:8vh}.cheer{padding-bottom:12vh!important}.sheet2{padding-bottom:64px}.sheet2 .edge{height:7vh}.sheet2 .edge.b{bottom:calc(100% + 1.2vh)}.sheet2 .grp{height:8vh;left:3%;bottom:calc(100% + 3vh)}.hab{display:none}.orb{--o:min(64vw,32vh)}.sky-mid h1{font-size:40px}.champ{grid-template-columns:1fr;justify-items:center;text-align:center;gap:8px;padding-top:6vh}.podbox{width:min(70vw,34vh)}.burst{left:50%;top:30%}.beams{display:none}.grp{height:9vh;bottom:5vh}.ballr{display:none}.vers{font-size:15px;top:auto;bottom:10px;right:50%;translate:50% 0}.places{--d:min(36vw,16.5vh);grid-template-columns:repeat(2,auto);gap:16px 10vw}.kids{--d:36vw}.me{font-size:28px}.go .play{margin-left:4px}}
${sixCss}
${page2('page2.css')}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
</style></head><body><main class="app" id="app"></main>
<script>
const A=${JSON.stringify(data)};
const ic={lock:'<svg viewBox="0 0 28 28" fill="none" aria-hidden="true"><path fill-rule="evenodd" d="M5 12H23V25H5ZM11.5 18.500a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0 -5 0Z" fill="#003F85"/><path d="M9 12V9a5 5 0 0 1 10 0v3" stroke="#003F85" stroke-width="3"/></svg>',back:'<svg viewBox="0 0 28 28" fill="none" aria-hidden="true"><path d="M17 5l-9 9 9 9" stroke="#003F85" stroke-width="4"/></svg>',play:'<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M5 3L25 14L5 25Z" fill="#fff"/></svg>',tick:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10l4 4 8-8" stroke="#fff" stroke-width="3.4" fill="none"/></svg>',ear:'<svg viewBox="0 0 28 28" fill="none" aria-hidden="true"><path d="M3 10v8h5l7 6V4l-7 6z" fill="#003F85"/><path d="M18 10a5 5 0 0 1 0 8M21 6a10 10 0 0 1 0 16" stroke="#003F85" stroke-width="2.8"/></svg>',next:'<svg viewBox="0 0 28 28" fill="none" aria-hidden="true"><path d="M4 14h18M15 6l8 8-8 8" stroke="#fff" stroke-width="4"/></svg>',plus:'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M16 2h8v14h14v8H24v14h-8V24H2v-8h14Z" fill="#003F85"/></svg>'};
const logo=${JSON.stringify(logo)};
const cols={science:'Science Lab',build:'Build',math:'Math & Logic',world:'World',nature:'Nature',body:'Body & Me'};
const acts={bridge:['Paper bridge','30 min'],boat:['Floating boat','20 min'],tower:['Tallest tower','15 min'],marble:['Marble run','25 min']};
const steps=['Make two piles of books, a little apart.','Fold one sheet like a fan.','Lay the fan across the gap. Tape the ends.','Put your cars on, one at a time.'];
const prog={vivi:{tower:9,saved:{rainbow:1,bean:1}},lala:{bridge:3},kamsi:{}};
const places={explorers:'Explorers',discover:'Discover',create:'Create',stories:'Stories',club:'Club',roam:'ROAM'},kids={vivi:'Vivi',lala:'Lala',kamsi:'Kamsi'};
let kid='vivi';const app=document.getElementById('app');
const disc=(s,b)=>'<span class="disc" style="background:'+b+'">'+s+'</span>';
const tbar=(b,t,l)=>'<div class="tbar'+(l===2?' two':'')+'">'+back(b)+'<h1 tabindex="-1">'+t+'</h1>'+(l===2?'<span class="rt"><button class="round" data-go="pause" aria-label="Take a break"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M7 5h5v18H7zM16 5h5v18h-5z" fill="#003F85"/></svg></button>'+lock+'</span>':l?lock:'<span></span>')+'</div>';
const lock='<button class="round" data-go="grown" aria-label="Grown-ups">'+ic.lock+'</button>',back=t=>'<button class="round" data-go="'+t+'" aria-label="Back">'+ic.back+'</button>';
const pick=(go,s,b,n)=>'<button class="pick" data-go="'+go+'">'+disc(s,b)+'<span>'+n+'</span></button>';
const say=t=>{try{if('speechSynthesis'in window){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(t==='ROAM'?'Roam':t))}}catch(e){}};
const V={
who:()=>'<div class="bar"><span class="logo">'+logo+'</span>'+lock+'</div><div class="mid"><h1 tabindex="-1">Who’s playing?</h1><div class="kids">'+Object.keys(kids).map(k=>pick('kid:'+k,A.face[k],A.fbg[k],kids[k])).join('')+'<button class="pick add" data-go="grown"><span class="disc">'+ic.plus+'</span><span>Add</span></button></div></div>',
home:()=>{const f=!(prog[kid].bridge>0&&prog[kid].bridge<9);return '<div class="bar"><button class="me" data-go="me" aria-label="'+kids[kid]+', my page">'+disc(A.face[kid],A.fbg[kid])+'<h1 tabindex="-1" style="font-size:inherit">Hi, '+kids[kid]+'!</h1></button>'+lock+'</div><div class="mid home'+(f?' fresh':'')+'"><div class="places">'+Object.keys(places).map(k=>pick('place:'+k,A.obj[k],A.bg[k],places[k])).join('')+'</div>'+(f?'':'<button class="go" data-go="act:'+prog[kid].bridge+'" aria-label="Carry on with your paper bridge">'+disc(A.bridge,'#fff')+'<span>Paper bridge</span><span class="play">'+ic.play+'</span></button>')+'</div>'},
me:()=>'<div class="bar">'+back('home')+lock+'</div><div class="mid"><h1 tabindex="-1">'+kids[kid]+'</h1><div class="kids">'+pick('journey',A.star,A.bg.roam,'My Journey')+pick('who',A.swap,'#ACCEEF','Switch')+'</div></div>',
place:k=>k==='explorers'?tbar('home','Explorers',1)+'<div class="mid lift"><div class="places">'+Object.keys(cols).map(c=>pick('col:'+c,A.obj[c],A.bg[c],cols[c])).join('')+'</div></div>':'<div class="bar">'+back('home')+'</div><div class="mid one"><span class="big">'+disc(A.obj[k],A.bg[k])+'</span><h1 tabindex="-1">'+places[k]+'</h1><p>We’re designing this place next.</p></div>',
col:k=>k!=='build'?tbar('place:explorers',cols[k],1)+'<div class="mid one"><span class="big">'+disc(A.obj[k],A.bg[k])+'</span><p>We’re designing these activities next.</p></div>':tbar('place:explorers','Build',1)+'<div class="mid"><div class="acts">'+Object.keys(acts).map(a=>{const p=prog[kid][a]||0;const m=p>5?'<span class="tick">'+ic.tick+'</span>Done':p?'<span class="dots">'+[1,2,3,4].map(i=>'<i class="'+(i<p?'on':'')+'"></i>').join('')+'</span>'+p+' of 4':acts[a][1];return '<button class="act" data-go="'+(a==='bridge'?'meet':'soon:'+a)+'"><span class="pic">'+A.obj['act-'+a]+'</span><b>'+acts[a][0]+'</b><span class="meta">'+m+'</span></button>'}).join('')+'</div></div>',
soon:k=>tbar('col:'+INFO[k].t,INFO[k].n,0)+'<div class="mid one"><span class="big" style="border-radius:36px;overflow:hidden;display:block">'+A.obj['act-'+k]+'</span><p>We’re designing this activity next.</p></div>',
act:n=>{n=+n;prog[kid].bridge=n;return tbar(n>1?'act:'+(n-1):'guess','Paper bridge',2)+'<div class="step"><span class="pin"><span class="big" role="img" aria-label="Step '+n+' picture">'+A.obj['step-'+(n+1)]+'</span></span><div class="say"><p id="line">'+steps[n-1]+'</p><button class="listen" data-say="1"><span class="round">'+ic.ear+'</span>Listen</button>'+(n===2?'<button class="listen" data-go="watch"><span class="round">'+ic.play.replace('#fff','#003F85')+'</span>Watch how</button>':'')+(n===3?'<span class="warn">'+i2.adult+'Ask a grown-up to help with the tape</span>':'')+'<div class="foot"><span class="dots" aria-label="Step '+n+' of 4">'+[1,2,3,4].map(i=>'<i class="'+(i<=n?'on':'')+(i===n?' now':'')+'"></i>').join('')+'</span>'+(n<4?'<button class="next" data-go="act:'+(n+1)+'" aria-label="Next step">'+ic.next+'</button>':'<button class="did" data-go="saw">I did it!</button>')+'</div></div></div>'},
done:()=>{prog[kid][doing]=9;ver='blue';return '<div class="fit"><div class="box"><div class="lscr"><button class="lart" data-party="1" aria-label="Tap to celebrate again"><svg viewBox="0 0 1194 834" aria-hidden="true">'+A.leap+'</svg></button><div class="ltxt"><h1 tabindex="-1">Hooray!</h1><p>'+DO[doing].done+'</p><button class="lbtn" data-go="badge">Next<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></button></div></div></div></div>'},
journey:()=>'<div class="bar">'+back('me')+'</div><div class="mid one"><span class="big">'+disc(A.star,A.bg.roam)+'</span><h1 tabindex="-1">My Journey</h1><p>We’re designing this next.</p></div>',
grown:()=>'<div class="bar">'+back(last)+'</div><div class="mid one"><h1 tabindex="-1">Ask a grown-up</h1><p>The grown-up check will go here.</p></div>'};
const sk=(a,b)=>a==='col'?'t'+b:a;
const pals={who:'dog',home:'rascal',me:'baby',place:'dog',journey:'baby',grown:'rascal',trail:'dog',yard:'carry'};
const kind=(a,b)=>A.bgs[sk(a,b)]&&a==='col'?'six':a==='place'&&b==='explorers'||a==='col'&&b!=='build'?'trail':a==='col'||a==='soon'?'yard':a==='act'||a==='watch'?'desk':a==='done'?'leap':A.bgs[a]?'six':'';
const world=(a,b)=>{const k=kind(a,b),S=A.scene,cl='<i class="c1">'+S.cloud+'</i><i class="c2">'+S.cloud+'</i>';
const w=k==='trail'?cl+'<i class="bal">'+S.balloon+'</i>'+S.trail:k==='yard'?cl+S.yard:k==='desk'?S.desk
:k==='sky'?[[72,9,7,16],[84,24,5,22],[18,30,5.5,19]].map(([l,t,h,d])=>'<i class="puff" style="left:'+l+'%;top:'+t+'vh;height:'+h+'vh;animation-duration:'+d+'s">'+S.cloudW+'</i>').join('')+'<i class="hab">'+S.balloon+'</i>'+[[30,8,10,0],[62,5,8,.8],[90,40,9,1.6],[12,52,8,.4],[40,30,7,1.2],[66,36,10,2],[52,12,6,2.4],[8,18,7,1.8]].map(([l,t,w,d])=>'<i class="sp" style="left:'+l+'%;top:'+t+'vh;width:'+w+'px;color:#fff;animation-delay:'+d+'s">'+S.spark+'</i>').join('')
:k==='leap'||k==='six'?'':k==='stage'?'<i class="burst">'+S.raysO+'</i><i class="beams">'+S.beams+'</i>'
:k==='party'?S.bunting+'<i class="bal up">'+S.balloon+'</i>'+S.party:'<i class="hill"></i>'+cl+'<i class="wl">'+S.left+'</i><i class="wr">'+S.right+'</i>';
const p=k?pals[k]:pals[a];return '<div class="world '+k+'"'+(k==='six'?' style="background:'+A.bgs[sk(a,b)]+'"':'')+'>'+w+'</div>'+(p?'<span class="pal '+k+'" aria-hidden="true">'+S[p]+'</span>':'')};
const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const chime=()=>{try{const x=new(window.AudioContext||webkitAudioContext)();[523.25,659.25,783.99,1046.5].forEach((f,i)=>{const o=x.createOscillator(),g=x.createGain(),t=x.currentTime+i*.12;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.7);o.connect(g).connect(x.destination);o.start(t);o.stop(t+.75)})}catch(e){}};
const sq=c=>'<svg viewBox="0 0 18 48" fill="none"><path d="M9 2C2 8 16 14 9 20S2 32 9 38 16 44 9 46" stroke="'+c+'" stroke-width="5" stroke-linecap="round"/></svg>';
const confetti=n=>{if(still())return;const w=app.querySelector('.world'),f=ver==='orange'?['#FAF0E6','#F6E089','#71B2F1','#F08F92','#BCCE17','#FFFFFF','#003F85']:ver==='blue'?['#E26B2F','#F6E089','#F08F92','#BCCE17','#705196','#FFFFFF','#003F85']:['#E26B2F','#F6E089','#71B2F1','#F08F92','#BCCE17','#705196','#FFFFFF'];for(let j=0;j<n;j++){const i=document.createElement('i'),s=8+Math.random()*10,r=Math.random()<.5;i.className='cf';i.style.cssText='left:'+(Math.random()*100)+'%;width:'+s+'px;height:'+(r?s:s*2.2)+'px;border-radius:'+(r?'50%':s/2+'px')+';background:'+f[j%7]+';animation-duration:'+(2.6+Math.random()*2.2)+'s;animation-delay:'+(Math.random()*.7)+'s;--x:'+((Math.random()-.5)*160)+'px;--r:'+((Math.random()-.5)*900)+'deg';if(ver==='orange'&&j%3===0){i.className='cf sq';i.innerHTML=sq(f[j%7])}w.appendChild(i);setTimeout(()=>i.remove(),5800)}};
const party=()=>{confetti(ver==='blue'?50:80);chime();setTimeout(()=>say('Hooray! '+DO[doing].done),700)};
let last='who',cur='who',ver='cream';
function go(t){const[a,b]=t.split(':');if(a==='kid'){kid=b;return go('home')}if(a==='grown')last=cur;cur=t;app.innerHTML=world(a,b)+V[a](b);scrollTo(0,0);const h=app.querySelector('h1');if(h)h.focus({preventScroll:true});if(a==='done'){fitLeap();party()}if(A.bgs[sk(a,b)])enterSix(a);enter2(a,b)}
function fitLeap(){const f=app.querySelector('.fit');if(!f)return;const w=f.clientWidth,h=f.clientHeight;f.style.setProperty('--k',Math.min(h/834,Math.max(w/1194,w/640)))}addEventListener('resize',fitLeap);
app.addEventListener('click',e=>{if(tap2(e)||tapSix(e))return;if(e.target.closest('[data-party]')){party();return}if(e.target.closest('[data-say]')){say(document.getElementById('line').textContent);return}const p=e.target.closest('.pal');if(p){p.classList.remove('hop');void p.offsetWidth;p.classList.add('hop');return}const b=e.target.closest('[data-go]');if(!b)return;if(b.dataset.say){say(document.getElementById('line').textContent);return}const t=b.dataset.go;if(b.classList.contains('pick')){const[x,y]=t.split(':');const w=x==='place'?places[y]:x==='col'?cols[y]:null;if(w)say(w)}if((b.classList.contains('pick')||b.classList.contains('act'))&&!matchMedia('(prefers-reduced-motion:reduce)').matches){b.classList.add('hit');setTimeout(()=>go(t),260)}else go(t)});
${sixJs}
${page2('page2.js')}
go('who');
</script></body></html>`);
fs.mkdirSync(new URL('art/',D),{recursive:true});for(const g of ['obj','face'])for(const k in data[g])fs.writeFileSync(new URL(`art/${k}.svg`,D),data[g][k].replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" '));for(const k of ['bridge','star','swap'])fs.writeFileSync(new URL(`art/${k}.svg`,D),data[k].replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" '));

for(const k in scene){const m=scene[k].match(/viewBox="0 0 (\S+) (\S+)"/);fs.writeFileSync(new URL(`art/scene-${k}.svg`,D),scene[k].replace('<svg ',`<svg xmlns="http://www.w3.org/2000/svg" width="${m[1]}" height="${m[2]}" `))}
