// Builds celebrations.html: 10 celebration screens (5 blue, 5 orange) on one review page.
// Characters are the client's ORIGINAL vectors; shapes (circles, stars, rays, balloons) are ours.
import fs from 'fs';
const D=new URL('./',import.meta.url),O=new URL('../brand-assets/original/',D);
const get=n=>{const s=fs.readFileSync(new URL(n+'.svg',O),'utf8');return{v:s.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number),b:s.match(/>(.*)<\/svg>/s)[1]}};
// put: bottom-centre of the drawing at (x,y), h tall
const put=(n,x,y,h)=>{const{v,b}=get(n);const k=h/v[3];return`<g transform="translate(${x} ${y}) scale(${k}) translate(${-(v[0]+v[2]/2)} ${-(v[1]+v[3])})">${b}</g>`};
const hole=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
const P=(d,f,a='')=>`<path d="${d}" fill="${f}" fill-rule="evenodd"${a}/>`,C=(x,y,r,f,a)=>P(hole(x,y,r),f,a),R=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const E=(x,y,rx,ry,f,a='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${a}/>`;
const L=(d,s,w)=>`<path d="${d}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
const c={or:'#E26B2F',ye:'#F6E089',bl:'#71B2F1',pu:'#705196',cr:'#FAF0E6',li:'#BCCE17',pi:'#F08F92',wh:'#FFFFFF',na:'#003F85'};
// rounded 5-point star
const star=(x,y,ro,f,k=.52)=>{let d='';for(let i=0;i<10;i++){const r=i%2?ro*k:ro,a=-Math.PI/2+i*Math.PI/5;d+=(i?'L':'M')+(x+r*Math.cos(a)).toFixed(1)+' '+(y+r*Math.sin(a)).toFixed(1)}return`<path d="${d}Z" fill="${f}" stroke="${f}" stroke-width="${ro*.16}" stroke-linejoin="round"/>`};
const spark=(x,y,s,f,d=0)=>`<g class="tw" style="animation-delay:${d}s"><path transform="translate(${x-s/2} ${y-s/2}) scale(${s/100})" d="M50 0C54 34 66 46 100 50C66 54 54 66 50 100C46 66 34 54 0 50C34 46 46 34 50 0Z" fill="${f}"/></g>`;
const tick=(x,y,r,bg,fg)=>`<g class="pop" style="animation-delay:.9s">${C(x,y,r,bg)}<path d="M${x-r*.42} ${y+r*.02}L${x-r*.1} ${y+r*.34}L${x+r*.45} ${y-r*.3}" stroke="${fg}" stroke-width="${r*.22}" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>`;
const fan=(x0,x1,y,f)=>{let d=`M${x0} ${y}`;const n=8,w=(x1-x0)/n;for(let i=1;i<=n;i++)d+=`L${x0+w*i} ${y+(i%2?-14:0)}`;return`<path d="${d}" stroke="${f}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round" fill="none"/>`};
const car=(x,y,f)=>R(x,y-16,30,12,f)+R(x+6,y-24,16,9,f)+C(x+7,y-2,5,c.na)+C(x+23,y-2,5,c.na);
// Bridge Builder badge, drawn in a 200 box, placed centred at (x,y) with size s
const badge=(x,y,s)=>`<g transform="translate(${x-s/2} ${y-s/2}) scale(${s/200})">${P('M70 120H96V192L83 180L70 192Z',c.or)+P('M104 120H130V192L117 180L104 192Z',c.bl)+C(100,92,72,c.or)+C(100,92,58,c.ye)+R(58,104,22,22,c.pi)+R(120,104,22,22,c.pi)+fan(56,144,96,c.na)+car(85,92,c.bl)}</g>`;
const rays=(x,y,n,r,f,op)=>`<g class="spin" opacity="${op}">${[...Array(n)].map((_,i)=>{const a=i*2*Math.PI/n,b=a+Math.PI/n,p=t=>(x+r*Math.cos(t)).toFixed(1)+' '+(y+r*Math.sin(t)).toFixed(1);return P(`M${x} ${y}L${p(a)}L${p(b)}Z`,f)}).join('')}</g>`;
// a character that rises in, then keeps cheering (hop)
const kid=(n,x,y,h,d=.25,cls='hop')=>`<g class="rise" style="animation-delay:${d}s"><g class="${cls}">${put(n,x,y,h)}</g></g>`;
const balloon=(x,y,r,f,tx,ty,d)=>`<g class="bob" style="animation-delay:-${d}s">${L(`M${x} ${y+r+10}Q${(x+tx)/2+20} ${(y+r+ty)/2} ${tx} ${ty}`,c.na,3)}${P(hole(x,y,r)+hole(x-r*.36,y-r*.36,r*.2),f)}${P(`M${x-8} ${y+r-2}H${x+8}L${x} ${y+r+12}Z`,f)}</g>`;

const W=1194,H=834,cx=597;
const S=[
// ---------- BLUE ----------
{id:'b1',set:'Blue',name:'Big circle',ref:['Me+','https://mobbin.com/screens/20ba2fcf-f312-486f-947a-9a338f3c2085'],
 why:'One friend inside one big circle, a tick on the corner. Nothing else on the screen.',
 bg:'#DFEFFF',t:'Wow! You did it!',s:'You built a paper bridge.',tc:c.na,sc:'#4A82B6',btn:[c.na,'#fff'],
 art:`<g class="pop">${C(cx,250,205,'#A0CCF8')}</g>`+kid('solver-cheer',cx,438,300)+tick(cx+150,92,40,c.na,'#fff')},
{id:'b2',set:'Blue',name:'Star behind',ref:['Deepstash','https://mobbin.com/screens/39f0f019-d670-4d45-98ba-11c30a2a3113'],
 why:'A giant warm star is the reward. The friend jumps in front of it, so the reward and the joy are one picture.',
 bg:'#F1F8FF',t:'Super star!',s:'Your paper bridge is done.',tc:c.na,sc:'#4A82B6',btn:['#356795','#fff'],
 art:`<g class="pop"><g class="wob">${star(cx,262,236,c.ye)}</g></g>`+kid('inventor-cheer',cx,452,300)+spark(cx-300,140,34,'#71B2F1',.2)+spark(cx+300,330,26,'#71B2F1',1.1)},
{id:'b3',set:'Blue',name:'Sprinkle rain',ref:['BitePal','https://mobbin.com/screens/b72074d3-9a06-4b05-91ed-0c8d5b354b46'],
 why:'The whole screen turns blue and sprinkles keep falling. A full colour field feels like a party without extra drawings.',
 bg:'#71B2F1',t:'You did it!',s:'Five steps, one bridge.',tc:c.na,sc:'#0E375B',btn:[c.na,'#fff'],rain:true,
 art:E(cx,446,150,18,'#619DD8')+kid('curious-arms',cx,446,330)},
{id:'b4',set:'Blue',name:'Badge for two',ref:['Duolingo ABC','https://mobbin.com/screens/9eeb2364-3c2c-4656-91ec-bb208e287dc1'],
 why:'Two friends look up at the badge they won, with little lines of light around it. Their pose tells the story.',
 bg:'#C4E0FD',t:'Bridge Builder!',s:'You earned a new badge.',tc:c.na,sc:'#356795',btn:[c.na,'#fff'],
 art:`<g class="pop" style="animation-delay:.6s"><g class="bob">${badge(cx,150,190)}</g></g>`+`<g class="burst">${[...Array(12)].map((_,i)=>{const a=i*Math.PI/6,p=r=>(cx+r*Math.cos(a)).toFixed(1)+' '+(146+r*Math.sin(a)).toFixed(1);return L(`M${p(118)}L${p(146)}`,'#4A82B6',9)}).join('')}</g>`
 +E(455,452,92,12,'#A0CCF8')+E(740,452,92,12,'#A0CCF8')+kid('solver-cheer',455,452,230,.2)+kid('inventor-cheer',740,452,236,.35,'hop two')},
{id:'b5',set:'Blue',name:'Spotlight',ref:['Runna','https://mobbin.com/screens/0e8a24e7-31ae-4657-bc16-6ace3abc70ea'],
 why:'Deep blue with one beam of light on the friend. Darkness around the hero makes the moment feel big.',
 bg:'#204D76',t:'You did it!',s:'Your bridge is ready for cars.',tc:'#fff',sc:'#C4E0FD',btn:[c.ye,c.na],
 art:`<defs><linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity=".04"/></linearGradient></defs><g class="fade"><path d="M${cx-70} 0H${cx+70}L${cx+250} 450H${cx-250}Z" fill="url(#beam)"/></g>`
 +`<g class="pop">${E(cx,450,250,38,'#356795')}</g>`+kid('solver-cheer',cx,448,300)
 +[[180,120,22,c.wh,0],[300,300,14,c.ye,.8],[930,150,26,c.ye,.4],[1010,360,16,c.wh,1.4],[120,420,12,c.wh,1.9],[1080,90,12,c.wh,1],[400,70,10,c.ye,2.2],[820,60,12,c.wh,1.6]].map(a=>spark(...a)).join('')},
// ---------- ORANGE ----------
{id:'o1',set:'Orange',name:'Big circle',ref:['Me+','https://mobbin.com/screens/20ba2fcf-f312-486f-947a-9a338f3c2085'],
 why:'The same calm idea in warm colours: one friend, one circle, one tick.',
 bg:'#FEE8DE',t:'Wow! You did it!',s:'You built a paper bridge.',tc:c.na,sc:'#A24106',btn:[c.na,'#fff'],
 art:`<g class="pop">${C(cx,250,205,'#F8B699')}</g>`+kid('curious-arms',cx,440,300)+tick(cx+150,92,40,c.na,'#fff')},
{id:'o2',set:'Orange',name:'Sunburst',ref:['Me+','https://mobbin.com/screens/7e18222c-0b0b-4277-83dc-c56745a3491c'],
 why:'Bold orange with slow-turning rays and a cream circle. The rays pull the eye straight to the friend.',
 bg:'#E26B2F',t:'Amazing!',s:'You finished all five steps.',tc:'#fff',sc:'#FEE8DE',btn:['#fff',c.na],
 art:rays(cx,250,18,1100,'#F09870',.55)+`<g class="pop">${C(cx,250,190,c.cr)}</g>`+kid('inventor-cheer',cx,425,290)
 +spark(cx-250,110,30,c.ye,.3)+spark(cx+260,380,22,'#fff',1.2)+spark(cx+230,90,16,'#fff',.8)},
{id:'o3',set:'Orange',name:'Leap of joy',ref:['Deepstash','https://mobbin.com/screens/39f0f019-d670-4d45-98ba-11c30a2a3113'],
 why:'An orange star and a friend leaping across it. Movement alone carries the excitement.',
 bg:'#FEF4F0',t:'Hooray!',s:'Your paper bridge is done.',tc:c.na,sc:'#A24106',btn:[c.or,'#fff'],
 art:`<g class="pop"><g class="wob">${star(cx,268,226,c.or)}</g></g>`+`<g class="rise" style="animation-delay:.3s"><g class="leap">${put('explorer-leap',cx+10,420,220)}</g></g>`+E(cx,452,140,14,'#FED1BE')},
{id:'o4',set:'Orange',name:'Balloon lift',ref:['Duolingo','https://mobbin.com/screens/a5edfc91-474c-4ff6-b1b2-e418bfe5a383'],
 why:'Three balloons tied to one friend who bounces with excitement. Simple objects, a lot of feeling.',
 bg:'#FED1BE',t:'You did it!',s:'Time to celebrate.',tc:c.na,sc:'#A24106',btn:[c.na,'#fff'],
 art:`<g class="rise" style="animation-delay:.5s">`+balloon(cx-130,120,62,c.or,cx-62,300,0)+balloon(cx+10,82,70,c.ye,cx-62,300,1.2)+balloon(cx+140,140,58,'#fff',cx-62,300,2.1)+'</g>'+E(cx,452,120,14,'#F8B699')+kid('curious-arms',cx-20,452,250)},
{id:'o5',set:'Orange',name:'Friends cheer',ref:['Flo','https://mobbin.com/screens/a1592b93-23d5-4a5f-baf2-3066dea8775d'],
 why:'Words on top, all the friends on a hill below. Everyone you met in the app is cheering for you.',
 bg:'#FEE8DE',t:'Everyone is cheering!',s:'You built a paper bridge.',tc:c.na,sc:'#A24106',btn:[c.or,'#fff'],top:true,
 art:`<g class="pop" style="animation-delay:.1s">${E(cx,980,900,300,'#F8B699')}</g>`+`<g class="rise" style="animation-delay:.35s"><g class="hop slow">${put('group-row',cx,720,300)}</g></g>`}
];

const arrow='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
const screen=s=>`<div class="scr${s.top?' top':''}" style="background:${s.bg}" data-id="${s.id}"><svg class="art" viewBox="0 0 ${W} ${H}" aria-hidden="true">${s.art}</svg><div class="txt"><h2 style="color:${s.tc}">${s.t}</h2><p style="color:${s.sc}">${s.s}</p><span class="btn" style="background:${s.btn[0]};color:${s.btn[1]}">Next${arrow}</span></div></div>`;
const card=(s,i)=>`<figure class="card"><button class="frame" data-i="${i}" aria-label="Open ${s.set} ${i%5+1}, ${s.name}, full size">${screen(s)}</button><figcaption><b>${s.set} ${i%5+1} · ${s.name}</b><span>${s.why}</span><a href="${s.ref[1]}" target="_blank" rel="noopener">Idea from ${s.ref[0]} on Mobbin</a></figcaption></figure>`;
const data=JSON.stringify(Object.fromEntries(S.map(s=>[s.id,{rain:!!s.rain,cf:s.set==='Blue'?['#E26B2F','#F6E089','#F08F92','#BCCE17','#705196','#FFFFFF']:['#71B2F1','#F6E089','#003F85','#BCCE17','#705196','#FFFFFF']}])));
const html=`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ICA OLA celebration screens</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@500&display=swap">
<style>
*{box-sizing:border-box;margin:0}body{background:#FAF0E6;color:#003F85;font:500 17px/1.45 Outfit,system-ui,sans-serif}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
header{max-width:1240px;margin:0 auto;padding:48px 24px 8px}
header h1{font-size:clamp(32px,4vw,48px);font-weight:500;line-height:1.1}
header>p{font-size:20px;margin-top:10px;max-width:46em;color:#5A7FB1}
.rules{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-top:28px;padding:0;list-style:none}
.rules li{background:#fff;border-radius:18px;padding:16px 18px}.rules b{display:block;font-weight:500;font-size:19px;margin-bottom:4px}.rules span{color:#5A7FB1}
section{max-width:1240px;margin:0 auto;padding:36px 24px 8px}section h2{font-size:30px;font-weight:500;margin-bottom:18px;display:flex;align-items:center;gap:12px}
section h2 i{width:22px;height:22px;border-radius:50%}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,520px),1fr));gap:28px}
.card{margin:0}.frame{display:block;width:100%;position:relative;aspect-ratio:${W}/${H};overflow:hidden;border-radius:22px;box-shadow:0 1px 0 rgba(0,63,133,.08);transition:transform .25s}
.frame:hover{transform:translateY(-3px)}.frame:focus-visible{outline:4px solid #003F85;outline-offset:4px}
figcaption{display:flex;flex-direction:column;gap:4px;padding:14px 4px 0}figcaption b{font-weight:500;font-size:20px}figcaption span{color:#5A7FB1}figcaption a{color:#E26B2F;text-decoration:none;font-size:15px}figcaption a:hover{text-decoration:underline}
footer{max-width:1240px;margin:0 auto;padding:40px 24px 60px;color:#5A7FB1}
/* the screen itself, designed at ${W}x${H} and scaled to fit */
.scr{position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform-origin:0 0;transform:scale(var(--k,.4));overflow:hidden;text-align:center}
.scr .art{position:absolute;inset:0;width:100%;height:100%}
.txt{position:absolute;left:0;right:0;top:498px;display:flex;flex-direction:column;align-items:center}
.scr.top .txt{top:70px}
.txt h2{font-size:64px;line-height:1.1;font-weight:500;animation:up .6s cubic-bezier(.3,1.4,.5,1) .55s both}
.txt p{font-size:28px;margin-top:12px;animation:up .6s ease .7s both}
.btn{display:inline-flex;align-items:center;gap:14px;height:78px;padding:0 40px 0 48px;border-radius:999px;font-size:30px;margin-top:34px;animation:up .6s ease .9s both}.btn svg{width:30px;height:30px}
.cf{position:absolute;top:-30px;animation:fall linear both;pointer-events:none}
@keyframes fall{to{transform:translate(var(--x),${H+80}px) rotate(var(--r))}}
@keyframes up{from{opacity:0;transform:translateY(26px)}}
.art .pop,.art .rise,.art .hop,.art .wob,.art .spin,.art .bob,.art .tw,.art .leap,.art .burst{transform-box:fill-box;transform-origin:50% 50%}
.art .pop{animation:pop .7s cubic-bezier(.3,1.6,.5,1) both}@keyframes pop{from{transform:scale(0)}}
.art .rise{transform-origin:50% 100%;animation:rise .8s cubic-bezier(.25,1.5,.45,1) both}@keyframes rise{from{transform:translateY(90px) scale(.6);opacity:0}}
.art .hop{transform-origin:50% 100%;animation:hop 1.3s ease-in-out 1.1s infinite}.art .hop.two{animation-delay:1.75s}.art .hop.slow{animation:sway 2.6s ease-in-out 1.1s infinite alternate}
@keyframes hop{0%,100%{transform:translateY(0)}28%{transform:translateY(-26px)}50%{transform:translateY(0) scaleY(.93)}62%{transform:none}}
@keyframes sway{from{transform:translateY(0)}to{transform:translateY(-12px)}}
.art .wob{animation:wob 4s ease-in-out infinite alternate}@keyframes wob{from{transform:rotate(-7deg) scale(.98)}to{transform:rotate(7deg) scale(1.02)}}
.art .spin{animation:spin 60s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
.art .bob{animation:bob 3.2s ease-in-out infinite alternate}@keyframes bob{from{transform:translateY(-9px)}to{transform:translateY(9px)}}
.art .tw{animation:tw 2.4s ease-in-out infinite both}@keyframes tw{0%,100%{transform:scale(.3);opacity:.3}50%{transform:scale(1) rotate(45deg);opacity:1}}
.art .leap{animation:leap 1.8s ease-in-out 1s infinite}@keyframes leap{0%,100%{transform:translate(-30px,0) rotate(-4deg)}45%{transform:translate(0,-60px) rotate(6deg)}80%{transform:translate(30px,0) rotate(0)}}
.art .burst{animation:burst 1.8s ease-in-out .9s infinite both}@keyframes burst{0%,100%{transform:scale(.88);opacity:.55}50%{transform:scale(1.06);opacity:1}}
.art .fade{animation:fade 1.2s ease both}@keyframes fade{from{opacity:0}}
/* full-size viewer */
.view{position:fixed;inset:0;z-index:9;background:rgba(0,35,65,.92);display:none;place-items:center}.view.on{display:grid}
.view .stage{position:relative;overflow:hidden;border-radius:18px}
.view .bar{position:absolute;top:14px;left:0;right:0;display:flex;justify-content:center;gap:10px;z-index:2}
.view .bar button{background:#fff;color:#003F85;border-radius:999px;padding:10px 20px;font-size:17px}.view .bar span{color:#fff;align-self:center;padding:0 10px;min-width:220px;text-align:center}
@media (prefers-reduced-motion:reduce){.art *,.txt *{animation:none!important}}
</style></head><body>
<header><h1>Celebration screens</h1>
<p>Ten versions of the “You did it!” moment, five in blue and five in orange. Each one is a full tablet screen. Tap a screen to see it full size and watch it play.</p>
<ul class="rules">
<li><b>One hero</b><span>One friend, big, in the middle. It fills about half the screen.</span></li>
<li><b>One shape behind it</b><span>A circle, a star, rays or light. It frames the hero, a deeper shade of the background.</span></li>
<li><b>One flat colour</b><span>The background is a single colour from our palette. No scenery.</span></li>
<li><b>Three things to read</b><span>A big title, one short line, one button. Nothing more.</span></li>
<li><b>The pose does the work</b><span>The joy comes from how the friend moves, not from extra drawings.</span></li>
</ul></header>
<section><h2><i style="background:#71B2F1"></i>Blue</h2><div class="grid">${S.slice(0,5).map(card).join('')}</div></section>
<section><h2><i style="background:#E26B2F"></i>Orange</h2><div class="grid">${S.slice(5).map((s,i)=>card(s,i+5)).join('')}</div></section>
<footer>Characters are the client’s original artwork. Circles, stars, rays, balloons and the badge are simple shapes drawn from the ICA OLA palette. Type is Outfit Medium.</footer>
<div class="view" role="dialog" aria-modal="true" aria-label="Celebration screen, full size"><div class="bar"><button data-v="-1">Back</button><span></span><button data-v="1">Next screen</button><button data-v="0">Close</button></div><div class="stage"></div></div>
<script>
const W=${W},H=${H},M=${data},still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fit=f=>f.style.setProperty('--k',f.clientWidth/W);
const ro=new ResizeObserver(es=>es.forEach(e=>{const s=e.target.querySelector('.scr');if(s)s.style.setProperty('--k',e.target.clientWidth/W)}));
const confetti=(scr,n,rain)=>{if(still)return;const m=M[scr.dataset.id];for(let j=0;j<n;j++){const i=document.createElement('i'),s=10+Math.random()*12,r=Math.random()<.45;i.className='cf';i.style.cssText='left:'+(Math.random()*100)+'%;width:'+(rain?9:s)+'px;height:'+(rain?28+Math.random()*14:r?s:s*2.2)+'px;border-radius:'+(rain?'5px':r?'50%':s/2+'px')+';background:'+m.cf[j%m.cf.length]+';animation-duration:'+(3+Math.random()*2.4)+'s;animation-delay:'+(rain?Math.random()*3:Math.random()*.8)+'s;--x:'+((Math.random()-.5)*220)+'px;--r:'+((Math.random()-.5)*720)+'deg';scr.insertBefore(i,scr.querySelector('.txt'));setTimeout(()=>i.remove(),7000)}};
const play=scr=>{const p=scr.parentNode,n=scr.cloneNode(true);n.querySelectorAll('.cf').forEach(x=>x.remove());p.replaceChild(n,scr);const m=M[n.dataset.id];setTimeout(()=>confetti(n,m.rain?50:30,m.rain),500);if(m.rain&&!still){const t=setInterval(()=>{if(!n.isConnected)return clearInterval(t);confetti(n,24,true)},2600)}return n};
const chime=()=>{try{const x=new(window.AudioContext||webkitAudioContext)();[523.25,659.25,783.99,1046.5].forEach((f,i)=>{const o=x.createOscillator(),g=x.createGain(),t=x.currentTime+i*.12;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.14,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.7);o.connect(g).connect(x.destination);o.start(t);o.stop(t+.75)})}catch(e){}};
const frames=[...document.querySelectorAll('.frame')];frames.forEach(f=>{ro.observe(f);fit(f)});
// play each card once when it scrolls into view
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){play(e.target.querySelector('.scr'));io.unobserve(e.target)}}),{threshold:.4});frames.forEach(f=>io.observe(f));
const view=document.querySelector('.view'),stage=view.querySelector('.stage'),label=view.querySelector('.bar span');let cur=0;
const size=()=>{const k=Math.min((innerWidth-40)/W,(innerHeight-90)/H);stage.style.width=W*k+'px';stage.style.height=H*k+'px';const s=stage.querySelector('.scr');if(s)s.style.setProperty('--k',k);stage.style.marginTop='40px'};
const open=i=>{cur=(i+frames.length)%frames.length;const f=frames[cur];stage.innerHTML='';const s=f.querySelector('.scr').cloneNode(true);stage.appendChild(s);view.classList.add('on');size();play(s);chime();label.textContent=f.closest('.card').querySelector('b').textContent;document.body.style.overflow='hidden'};
const close=()=>{view.classList.remove('on');stage.innerHTML='';document.body.style.overflow='';frames[cur].focus()};
frames.forEach((f,i)=>f.addEventListener('click',()=>open(i)));
view.querySelector('.bar').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const v=+b.dataset.v;v?open(cur+v):close()});
stage.addEventListener('click',()=>{const s=stage.querySelector('.scr');if(s){play(s);chime()}});
addEventListener('keydown',e=>{if(!view.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')open(cur+1);if(e.key==='ArrowLeft')open(cur-1)});
addEventListener('resize',()=>{if(view.classList.contains('on'))size()});
</script></body></html>`;
fs.writeFileSync(new URL('celebrations.html',D),html);
console.log('wrote celebrations.html',html.length);

// ---------- Chosen: Leap of joy on the Blue 1 background ----------
const putC=(n,x,y,h,map)=>{let{v,b}=get(n);for(const[a,z]of Object.entries(map))b=b.split(a).join(z);const k=h/v[3];return`<g transform="translate(${x} ${y}) scale(${k}) translate(${-(v[0]+v[2]/2)} ${-(v[1]+v[3])})">${b}</g>`};
// a new burst: long and short rounded rays that fade out, plus a soft white glow
const burst2=(x,y)=>{let d='';for(let i=0;i<24;i++){const long=i%2===0,a=i*Math.PI/12,w=long?Math.PI/30:Math.PI/42,r=long?760:470,r0=150,p=(rr,t)=>(x+rr*Math.cos(t)).toFixed(1)+' '+(y+rr*Math.sin(t)).toFixed(1);d+=`M${p(r0,a-w*.35)}L${p(r,a-w)}A${(r*w).toFixed(1)} ${(r*w).toFixed(1)} 0 0 1 ${p(r,a+w)}L${p(r0,a+w*.35)}Z`}
 return`<defs><radialGradient id="fadeR" cx="${x}" cy="${y}" r="640" gradientUnits="userSpaceOnUse"><stop offset=".18" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="fadeM" maskUnits="userSpaceOnUse" x="-1500" y="-1500" width="${W+3000}" height="${H+3000}"><rect x="-1500" y="-1500" width="${W+3000}" height="${H+3000}" fill="url(#fadeR)"/></mask><radialGradient id="glowR" cx="${x}" cy="${y}" r="230" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".6" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`
 +`<g mask="url(#fadeM)"><g class="fade"><g class="spin slow">${P(d,'#A0CCF8')}</g></g></g><g class="pop">${`<circle cx="${x}" cy="${y}" r="230" fill="url(#glowR)"/>`}</g>`};
const dogs={navy:{'#705196':'#705196','#71B2F1':c.na},orange:{'#705196':'#705196','#71B2F1':c.or}};
const finalArt=dog=>burst2(cx,282)+`<g class="pop" style="animation-delay:.2s">${E(cx,452,150,16,'#A0CCF8')}</g>`
 +`<g class="rise" style="animation-delay:.3s"><g class="leap">${putC('explorer-leap',cx+10,420,230,dogs[dog])}</g></g>`
 +spark(cx-330,150,30,'#71B2F1',.2)+spark(cx+320,120,22,c.or,.9)+spark(cx+360,360,28,'#71B2F1',1.5)+spark(cx-380,380,18,c.or,2)+spark(cx-170,60,14,'#71B2F1',2.4);
const fin=dog=>({id:'fin',set:'Blue',bg:'#DFEFFF',t:'Hooray!',s:'Your paper bridge is done.',tc:c.na,sc:'#356795',btn:[c.na,'#fff'],art:finalArt(dog)});
const style=html.match(/<style>[\s\S]*?<\/style>/)[0];
const page=`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ICA OLA · Leap of joy</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@500&display=swap">
${style}<style>
html,body{height:100%}body{background:#0E375B;display:grid;place-items:center;overflow:hidden}
.stage{position:relative;overflow:hidden;border-radius:18px;cursor:pointer}
.art .spin.slow{animation-duration:90s}
.opts{position:fixed;top:12px;left:50%;translate:-50% 0;display:flex;gap:4px;background:#fff;border-radius:999px;padding:4px;z-index:3;font-size:15px}
.opts button{padding:8px 16px;border-radius:999px;color:#003F85}.opts .on{background:#003F85;color:#fff}
</style></head><body>
<div class="opts" role="group" aria-label="Dog colour, for review"><button data-dog="orange" class="on">Orange legs</button><button data-dog="navy">Navy legs</button></div>
<div class="stage" title="Tap to play again">${screen(fin('orange'))}</div>
<template id="t-navy">${screen(fin('navy'))}</template><template id="t-orange">${screen(fin('orange'))}</template>
<script>
const W=${W},H=${H},M={fin:{rain:false,cf:['#E26B2F','#F6E089','#F08F92','#BCCE17','#705196','#003F85']}},still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const stage=document.querySelector('.stage');
const confetti=(scr,n)=>{if(still)return;const m=M.fin;for(let j=0;j<n;j++){const i=document.createElement('i'),s=10+Math.random()*12,r=Math.random()<.45;i.className='cf';i.style.cssText='left:'+(Math.random()*100)+'%;width:'+s+'px;height:'+(r?s:s*2.2)+'px;border-radius:'+(r?'50%':s/2+'px')+';background:'+m.cf[j%m.cf.length]+';animation-duration:'+(3+Math.random()*2.4)+'s;animation-delay:'+(Math.random()*.8)+'s;--x:'+((Math.random()-.5)*220)+'px;--r:'+((Math.random()-.5)*720)+'deg';scr.insertBefore(i,scr.querySelector('.txt'));setTimeout(()=>i.remove(),7000)}};
const chime=()=>{try{const x=new(window.AudioContext||webkitAudioContext)();[523.25,659.25,783.99,1046.5].forEach((f,i)=>{const o=x.createOscillator(),g=x.createGain(),t=x.currentTime+i*.12;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.14,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.7);o.connect(g).connect(x.destination);o.start(t);o.stop(t+.75)})}catch(e){}};
let dog='orange';
const size=()=>{const k=Math.min((innerWidth-24)/W,(innerHeight-24)/H);stage.style.width=W*k+'px';stage.style.height=H*k+'px';stage.querySelector('.scr').style.setProperty('--k',k)};
const play=sound=>{stage.innerHTML=document.getElementById('t-'+dog).innerHTML;size();setTimeout(()=>confetti(stage.querySelector('.scr'),30),500);if(sound)chime()};
stage.addEventListener('click',()=>play(true));
document.querySelector('.opts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;dog=b.dataset.dog;document.querySelectorAll('.opts button').forEach(x=>x.classList.toggle('on',x===b));play(false)});
addEventListener('resize',size);play(false);
</script></body></html>`;
fs.writeFileSync(new URL('leap-of-joy.html',D),page);console.log('wrote leap-of-joy.html',page.length);

export const leapArt=finalArt('orange');
