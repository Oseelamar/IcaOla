// The six screens around the paper bridge steps: meet, need, guess, result, badge, next.
// Each scene is drawn twice: wide 1194x834 (tablet) and tall 640x1136 (phone / upright). Characters are the client's ORIGINAL vectors.
import fs from 'fs';
const D=new URL('./',import.meta.url),O=new URL('../brand-assets/original/',D);
const c={or:'#E26B2F',ye:'#F6E089',bl:'#71B2F1',pu:'#705196',cr:'#FAF0E6',li:'#BCCE17',pi:'#F08F92',wh:'#FFFFFF',na:'#003F85',gr:'#2A856C'};
export const bgs={meet:'#F6E089',need:'#FED1BE',guess:'#BCCE17',result:'#FECFCF',badge:'#705196',next:'#C4E0FD'};
const get=n=>{const s=fs.readFileSync(new URL(n+'.svg',O),'utf8');return{v:s.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number),b:s.match(/>(.*)<\/svg>/s)[1]}};
const put=(n,x,y,h,flip)=>{const{v,b}=get(n),k=h/v[3];return`<g transform="translate(${x} ${y}) scale(${flip?-k:k} ${k}) translate(${-(v[0]+v[2]/2)} ${-(v[1]+v[3])})">${b}</g>`};
const f1=n=>+n.toFixed(1);
const hole=(x,y,r)=>`M${f1(x-r)} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
const P=(d,f,a='')=>`<path d="${d}" fill="${f}" fill-rule="evenodd"${a}/>`,C=(x,y,r,f,a)=>P(hole(x,y,r),f,a),R=(x,y,w,h,f,a='')=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${f}"${a}/>`;
// Toy car standing on (x,y), about 96 wide at s=1
export const car=(x,y,f,s=1)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">`+P('M-26 -40A26 26 0 0 1 26 -40Z',f)+P('M-17 -42A17 17 0 0 1 -2 -58V-42ZM2 -42V-58A17 17 0 0 1 17 -42Z',c.wh)+R(-48,-40,96,28,f)+R(38,-34,10,9,c.wh)+P(hole(-26,-13,13)+hole(-26,-13,5),c.na)+P(hole(26,-13,13)+hole(26,-13,5),c.na)+'</g>';
const carCols=[c.or,c.bl,c.pi,c.pu,c.wh];
// Folded-paper deck; sag bends it in the middle
const deck=(x0,x1,y,n,sag=0)=>{let s='';const w=(x1-x0)/n,Y=i=>y+(i%2?20:0)+sag*Math.sin(Math.PI*i/n);for(let i=0;i<n;i++){const a=x0+i*w,b=a+w;s+=P(`M${f1(a)} ${f1(Y(i))}L${f1(b)} ${f1(Y(i+1))}V${f1(Y(i+1)+26)}L${f1(a)} ${f1(Y(i)+26)}Z`,i%2?'#C4E0FD':c.wh)}return s};
// A tall pile of books whose outer side runs off the screen
const pile=(side,edge,W,y,floor,cols)=>{const n=cols.length,h=(floor-y)/n,nudge=[0,-16,6,-8,-20,0];return cols.map((f,i)=>{const e=edge+(i?nudge[i%6]:0);return side<0?R(-1600,y+i*h,1600+e,h+.6,f)+R(e-34,y+i*h+h*.28,12,h*.44,c.wh):R(W-e,y+i*h,1600+e,h+.6,f)+R(W-e+22,y+i*h+h*.28,12,h*.44,c.wh)}).join('')};
const floor=(W,y,f)=>R(-1600,y,W+3200,1600,f);
const spark=(x,y,s,f,d=0)=>`<g class="tw" style="animation-delay:${d}s"><path transform="translate(${x-s/2} ${y-s/2}) scale(${s/100})" d="M50 0C54 34 66 46 100 50C66 54 54 66 50 100C46 66 34 54 0 50C34 46 46 34 50 0Z" fill="${f}"/></g>`;
const cloud=(x,y,h,f)=>put('cloud',x,y,h).replace(/#[0-9A-F]{6}/g,f);
const rays=(x,y,f)=>{let d='';for(let i=0;i<24;i++){const long=i%2===0,a=i*Math.PI/12,w=long?Math.PI/30:Math.PI/42,r=long?760:480,p=(q,t)=>f1(x+q*Math.cos(t))+' '+f1(y+q*Math.sin(t));d+=`M${p(150,a-w*.35)}L${p(r,a-w)}A${f1(r*w)} ${f1(r*w)} 0 0 1 ${p(r,a+w)}L${p(150,a+w*.35)}Z`}
 return`<defs><radialGradient id="bray" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="700"><stop offset=".2" stop-color="${f}" stop-opacity=".6"/><stop offset="1" stop-color="${f}" stop-opacity="0"/></radialGradient></defs><g class="spin"><circle cx="${x}" cy="${y}" r="760" fill="none"/><path d="${d}" fill="url(#bray)"/></g>`};
// Bridge Builder badge, centred on (x,y), r = radius
const badge=(x,y,r)=>`<g transform="translate(${x} ${y}) scale(${r/100})">`+P('M-46 62H-6V160L-26 142L-46 160Z',c.or)+P('M6 62H46V160L26 142L6 160Z',c.bl)+C(0,0,100,c.wh)+C(0,0,84,c.ye)
 +R(-68,20,30,30,c.pi)+R(38,20,30,30,c.pi)+R(-62,50,24,14,c.or)+R(38,50,24,14,c.or)+deck(-64,64,2,8).replace(/#C4E0FD/g,'#A0CCF8')+car(0,2,c.or,.72)+'</g>';
const bridge=(o)=>{const{W,y,edge,fl,n,s,cols}=o,x0=edge-24,x1=W-edge+24,gap=W-2*edge,step=gap/5;
 return{ground:floor(W,fl,o.fc),piles:pile(-1,edge,W,y+8,fl,cols[0])+pile(1,edge,W,y+8,fl,cols[1]),deck:deck(x0,x1,y,n),sag:deck(x0,x1,y,n,o.sag||60),cars:[0,1,2,3,4].map(i=>`<g class="cr v${i+1}">${car(edge+step*(i+.5),y+6,o.cc?.[i]||carCols[i],s)}</g>`).join('')}};
const G={wide:{W:1194,H:834},tall:{W:640,H:1136}};
const scenes={
meet:k=>{const w=k==='wide',W=G[k].W,b=bridge({W,y:w?566:800,edge:w?232:104,fl:w?776:1050,n:w?18:12,s:w?1:.86,fc:'#DCC775',cols:[[c.pi,c.bl,c.or],[c.bl,c.or,c.pu]]});
 const cs=w?[430,597,764]:[210,320,430];
 return b.ground+put('discoverer-crawl',w?640:320,w?778:1052,w?104:112).replace(/^/,'<g class="crawl">')+'</g>'+b.piles+b.deck+`<g class="roll">${cs.map((x,i)=>car(x,w?572:806,[c.or,c.bl,c.pi][i],w?1:.86)).join('')}</g>`
 +`<g class="bobb">${put('solver-cheer',w?112:52,w?574:808,w?190:100).replaceAll(c.ye,c.bl)/* yellow body vanishes on the yellow ground */}</g><g class="bobb two">${put('inventor-cheer',w?1082:588,w?574:808,w?200:108)}</g>`},
need:k=>{const w=k==='wide',W=G[k].W;return w?floor(W,486,'#F8B699')+R(-1600,486,W+3200,14,'#F09870')
 :R(-1600,508,W+3200,14,'#F09870')+R(-1600,522,W+3200,84,'#F8B699')+floor(W,830,'#F8B699')+R(-1600,830,W+3200,14,'#F09870')+`<g class="ds">${floor(W,522,'#F8B699')}</g>`},
guess:k=>{const w=k==='wide',b=bridge({W:G[k].W,y:w?404:470,edge:w?232:78,fl:w?784:1070,n:w?18:12,s:w?1.12:.86,fc:'#94A302',cols:[[c.or,c.ye,c.bl,c.pi],[c.bl,c.pi,c.or,c.ye]],cc:[c.or,c.bl,c.pi,c.pu,c.wh]});
 return b.ground+b.piles+`<g class="ok">${b.deck}</g><g class="sag">${b.sag}</g>`+b.cars+`<g class="bobb">${put('explorer-front',w?112:39,w?412:478,w?176:78)}</g><g class="bobb two">${put('rascal',w?1086:601,w?412:478,w?150:72)}</g>`},
result:k=>{const w=k==='wide',b=bridge({W:G[k].W,y:w?404:470,edge:w?232:78,fl:w?784:1070,n:w?18:12,s:w?1.12:.86,fc:'#F9B2B3',cols:[[c.bl,c.or,c.ye,c.pu],[c.ye,c.pu,c.bl,c.or]],cc:[c.or,c.bl,c.li,c.pu,c.pi]});
 return b.ground+b.piles+`<g class="ok">${b.deck}</g><g class="sag">${b.sag}</g>`+b.cars+`<g class="bobb">${put('curious-arms',w?112:39,w?412:478,w?186:84)}</g><g class="bobb two">${put('inventor-lean',w?1086:601,w?412:478,w?190:84)}</g>`},
badge:k=>{const w=k==='wide',x=G[k].W/2,y=w?212:300;return rays(x,y,'#A18EBE')+`<g class="pop">${C(x,y,w?178:190,'#896FAA')}</g><g class="pop" style="animation-delay:.25s"><g class="sway">${badge(x,y-10,w?122:136)}</g></g>`
 +spark(x-(w?330:220),y-90,30,c.ye,.2)+spark(x+(w?320:230),y-110,22,c.wh,.9)+spark(x+(w?300:215),y+110,26,c.ye,1.5)+spark(x-(w?290:210),y+130,18,c.wh,2)},
next:k=>{const w=k==='wide',W=G[k].W,x=W/2,y=w?500:640,s=w?1:1.02;let wave='';const n=60,ww=110;for(let i=0;i<n;i++)wave+=`a${ww/2} 26 0 0 0 ${ww} 0`;
 const wv=(yy,f,cl)=>`<g class="${cl}">${P(`M${x-n*ww/2} ${yy}${wave}V${yy+1700}H${x-n*ww/2}Z`,f)}</g>`;
 return C(w?985:548,w?150:318,w?74:64,c.ye)+`<g class="drift">${cloud(w?210:110,w?210:330,w?84:62,c.wh)}</g><g class="drift two">${cloud(w?930:560,w?330:500,w?58:44,c.wh)}</g>`
 +wv(y-22,'#A0CCF8','wave b')+`<g class="boat"><g transform="translate(${x} ${y+26}) scale(${s})">`+put('curious-arms',74,-84,172)+R(-34,-342,12,262,c.na)+P('M-46 -330V-104H-196Z',c.wh)+P('M-22 -342L34 -320L-22 -298Z',c.or)+P('M-190 -92H190L142 10H-142Z',c.or)+C(-84,-46,14,c.ye)+C(-28,-46,14,c.ye)+'</g></g>'+wv(y,c.bl,'wave')}};
export const stage=Object.fromEntries(Object.keys(scenes).map(s=>[s,{wide:scenes[s]('wide'),tall:scenes[s]('tall').replace(/bray/g,'brayT')}]));
// Things to collect, 200x200, standing on y=190
const S=b=>`<svg viewBox="0 0 200 200" fill="none" aria-hidden="true">${b}</svg>`;
export const items={
paper:S([0,1,2,3].map(i=>`<g transform="rotate(${[-7,4,-2,2][i]} 100 190)">${R(38+i*3,44,122,146,i%2?'#C4E0FD':c.wh)}</g>`).join('')+[74,98,122].map(y=>R(66,y,72,8,'#A0CCF8',' rx="4"')).join('')),
books:S(R(22,144,156,46,c.pi)+R(36,156,12,22,c.wh)+R(34,100,140,44,c.bl)+R(48,112,12,20,c.wh)+R(18,58,150,42,c.pu)+R(32,69,12,20,c.wh)),
tape:S(P(hole(94,112,78)+hole(94,112,40),c.ye)+P(hole(94,112,52)+hole(94,112,40),c.or)+P('M94 172H184L176 181L184 190H94Z',c.ye)),
cars:S(car(66,190,c.or,1.1)+car(142,190,c.bl,.98)+car(98,128,c.li,1).replace(/$/,''))};
const badgeSmall=S(badge(100,82,70));
export const badgeArt=badgeSmall;

export {get,put,hole,P,C,R,deck,pile,floor,spark,cloud,rays,c,S,badge,f1};
export const css=`
.world.six{transition:background .3s}
.sx{position:absolute;inset:0;overflow:hidden}.sx .cv{position:absolute;left:50%;top:50%;translate:-50% -50%;width:calc(var(--w)*var(--k,1));height:calc(var(--h)*var(--k,1))}
.sx .in{position:absolute;left:0;top:0;width:var(--w);height:var(--h);transform-origin:0 0;transform:scale(var(--k,1))}
.sx{--w:1194px;--h:834px}.sx.tall{--w:640px;--h:1136px}
.sx .st{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.sx .st.t,.sx.tall .st.w{display:none}.sx.tall .st.t{display:block}
.sx .bx{position:absolute;left:0;right:0;top:var(--t);display:flex;flex-direction:column;align-items:center;text-align:center;gap:18px}.sx.tall .bx{top:var(--tt)}
.sx h1{font-size:64px;line-height:1.08;max-width:15em}.sx.tall h1{font-size:62px;max-width:9.5em}.sx p{font-size:30px;line-height:1.25;max-width:22em}.sx.tall p{font-size:34px;max-width:16em}
.sx .row{display:flex;align-items:center;justify-content:center;gap:16px}.sx.tall .row{flex-wrap:wrap;max-width:600px}
.sx .fact{display:flex;align-items:center;gap:12px;background:rgba(255,255,255,.72);border-radius:999px;height:60px;padding:0 24px 0 16px;font-size:26px}.sx.tall .fact{font-size:29px}.sx .fact svg{width:34px;height:34px}
.sx .pill{display:inline-flex;align-items:center;justify-content:center;gap:14px;height:78px;padding:0 44px;border-radius:999px;font-size:30px;background:#003F85;color:#fff;transition:transform .2s cubic-bezier(.3,1.8,.5,1)}.sx .pill.q{background:#fff;color:#003F85;padding:0 34px 0 26px}.sx.tall .pill{height:88px;font-size:34px}.sx.tall[data-s=result] .pill{padding:0 32px}.sx.tall[data-s=result] .pill.q{padding:0 26px 0 20px}.sx.tall[data-s=result] .row{gap:12px;flex-wrap:nowrap}.sx .pill:active{transform:scale(1.06)}.sx .pill svg{width:32px;height:32px}
.sx[data-s=next] .pill.q{height:68px;font-size:27px}.sx.tall[data-s=next] .pill.q{height:78px;font-size:30px}
.sx.dark{color:#fff}.sx.dark .pill{background:#F6E089;color:#003F85}
.sixbar{position:relative;z-index:3;display:flex;justify-content:space-between}
.sx .it{position:absolute;width:220px;height:292px;left:var(--x);top:var(--y);display:flex;flex-direction:column;align-items:center}.sx.tall .it{left:var(--xt);top:var(--yt)}
.sx .it svg.a,.sx .it .a svg{display:block;width:190px;height:190px}.sx .it .a{transform-origin:50% 100%;transition:transform .25s}.sx .it.on .a{animation:s-hop .55s cubic-bezier(.3,1.4,.5,1)}
.sx .it b{font-weight:500;font-size:30px;margin-top:22px;line-height:1.1}.sx .it small{font-size:23px;margin-top:4px}
.sx .it .ck{position:absolute;right:4px;top:-14px;width:58px;height:58px;border-radius:50%;background:#fff;border:5px solid #F09870;display:grid;place-items:center}.sx .it .ck svg{width:30px;height:30px;transform:scale(0);transition:transform .3s cubic-bezier(.3,1.9,.5,1)}
.sx .it.on .ck{background:#2A856C;border-color:#2A856C}.sx .it.on .ck svg{transform:none}
.sx .nums{display:grid;grid-template-columns:repeat(6,92px);gap:22px}.sx.tall .nums{grid-template-columns:repeat(3,116px);gap:26px 30px}
.sx .n{position:relative;width:100%;aspect-ratio:1;border-radius:50%;background:#fff;font-size:44px;display:grid;place-items:center;transition:transform .25s cubic-bezier(.3,1.8,.5,1)}.sx .n.on{background:#003F85;color:#fff;transform:scale(1.12)}
.sx .n i{position:absolute;bottom:-20px;left:50%;translate:-50% 0;font-style:normal;font-size:20px;line-height:1;background:#F6E089;color:#003F85;border-radius:99px;padding:7px 13px;white-space:nowrap}
.sx .wait{visibility:hidden}.sx .pop1{animation:s-pop .45s cubic-bezier(.3,1.7,.5,1)}
.sx .cr{opacity:0;transform:translateY(-190px);transition:transform .5s cubic-bezier(.4,0,.7,1),opacity .15s}.sx .sag{display:none}
${[1,2,3,4,5].map(n=>`.sx[data-n="${n}"] :is(${[1,2,3,4,5].slice(0,n).map(i=>'.v'+i).join(',')})`).join(',')}{opacity:1;transform:none;transition-timing-function:cubic-bezier(.3,1.5,.5,1)}
.sx .v2{transition-delay:.07s}.sx .v3{transition-delay:.14s}.sx .v4{transition-delay:.21s}.sx .v5{transition-delay:.28s}
.sx[data-n="0"] .sag{display:block}.sx[data-n="0"] .ok{display:none}
.sx .shot{height:78px;width:104px;border:6px solid #fff;border-radius:14px;overflow:hidden;rotate:-4deg;background:#fff}.sx .shot img{width:100%;height:100%;object-fit:cover;display:block}
.sx .set{display:flex;gap:20px}.sx .set span{position:relative;width:96px;height:96px;border-radius:50%;overflow:hidden;border:6px solid #F6E089;background:#C4E0FD}.sx .set span svg{display:block;width:100%;height:100%}.sx .set span.no{border-color:#896FAA;background:#896FAA}.sx .set span.no svg{opacity:.28}.sx .set span.new{animation:s-pop .6s cubic-bezier(.3,1.7,.5,1) 1.1s both}
.st :is(.pop,.spin,.sway,.tw,.bobb,.boat){transform-box:fill-box;transform-origin:50% 50%}
.st .pop{animation:g-pop .7s cubic-bezier(.3,1.6,.5,1) both}.st .spin{animation:g-spin 90s linear infinite}.st .tw{animation:g-tw 2.4s ease-in-out infinite both}
.st .sway{transform-origin:50% 0;animation:s-sway 3s ease-in-out infinite alternate}@keyframes s-sway{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
.st .bobb{transform-origin:50% 100%;animation:s-bob 1.7s ease-in-out infinite}.st .bobb.two{animation-delay:-.8s}@keyframes s-bob{0%,100%{transform:none}50%{transform:translateY(-7px) scaleY(1.02)}}
.st .roll{animation:s-roll 4.5s ease-in-out infinite alternate}@keyframes s-roll{from{transform:translateX(-60px)}to{transform:translateX(60px)}}.sx.tall .st .roll{animation-name:s-rollt}@keyframes s-rollt{from{transform:translateX(-24px)}to{transform:translateX(24px)}}
.st .crawl{animation:s-crawl 7s ease-in-out infinite alternate}@keyframes s-crawl{from{transform:translateX(-120px)}to{transform:translateX(90px)}}.sx.tall .st .crawl{animation-name:s-rollt}
.st .boat{transform-origin:50% 90%;animation:s-boat 3.2s ease-in-out infinite alternate}@keyframes s-boat{from{transform:rotate(-3.5deg) translateY(4px)}to{transform:rotate(3.5deg) translateY(-8px)}}
.st .wave{animation:s-wave 5s linear infinite}.st .wave.b{animation-duration:8s;animation-direction:reverse}@keyframes s-wave{to{transform:translateX(110px)}}
.st .drift{animation:drift 14s ease-in-out infinite alternate}.st .drift.two{animation-direction:alternate-reverse}
@keyframes s-hop{40%{transform:translateY(-34px) rotate(-5deg)}75%{transform:scaleY(.94)}}@keyframes s-pop{from{transform:scale(0)}}
`;
// Runs in the page. A.stage / A.items come from the data above.
export const js=`
const i2={clock:'<svg viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="15" fill="#E26B2F"/><path d="M17 8v9l6 4" stroke="#fff" stroke-width="3.6" fill="none"/></svg>',easy:'<svg viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="15" fill="#2A856C"/><path d="M10 17.500l5 5 9-10" stroke="#fff" stroke-width="3.6" fill="none"/></svg>',adult:'<svg viewBox="0 0 34 34" aria-hidden="true"><circle cx="12" cy="8" r="6" fill="#705196"/><path d="M2 32V24a10 10 0 0 1 20 0v8Z" fill="#705196"/><circle cx="26" cy="17" r="4.500" fill="#E26B2F"/><path d="M20 32v-3a6 6 0 0 1 12 0v3Z" fill="#E26B2F"/></svg>',cam:'<svg viewBox="0 0 34 34" aria-hidden="true"><path fill-rule="evenodd" d="M11 5h12l3 5h6v20H2V10h6ZM10 19a7 7 0 1 0 14 0a7 7 0 1 0-14 0Z" fill="#003F85"/><circle cx="17" cy="19" r="3.500" fill="#E26B2F"/></svg>',home:'<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M3 17L17 4L31 17H27V31H20V21H14V31H7V17Z" fill="#003F85"/></svg>',heart:'<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M17 31L4 17a8 8 0 0 1 13-9a8 8 0 0 1 13 9Z" fill="#E26B2F"/></svg>'};
const arrow='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
const LINES={meet:'Paper bridge. Can paper hold toy cars?',need:'Get these things. Ask a grown-up to help with the tape.',guess:'How many cars will your bridge hold?',result:'What happened? How many cars did it hold?',badge:'You are a Bridge Builder! You earned a new badge.',next:'What next? Try the floating boat.'};
const mem=()=>prog[kid];
const sx=(s,b,inner,o)=>'<div class="sx '+(o||'')+'" data-s="'+s+'"><div class="cv"><div class="in"><svg class="st w" viewBox="0 0 1194 834" fill="none" aria-hidden="true">'+A.stage[s].wide+'</svg><svg class="st t" viewBox="0 0 640 1136" fill="none" aria-hidden="true">'+A.stage[s].tall+'</svg>'+inner+'</div></div></div><div class="sixbar">'+(b?back(b):'<span></span>')+'<button class="round" data-hear="'+s+'" aria-label="Listen">'+ic.ear+'</button></div>';
const bx=(t,tt,h)=>'<div class="bx" style="--t:'+t+'px;--tt:'+tt+'px">'+h+'</div>';
const nums=(sel,g)=>'<div class="nums" role="group" aria-label="Number of cars">'+[0,1,2,3,4,5].map(n=>'<button class="n'+(sel===n?' on':'')+'" data-n="'+n+'" aria-pressed="'+(sel===n)+'">'+n+(g===n?'<i>My guess</i>':'')+'</button>').join('')+'</div>';
const THINGS=[['paper','Paper','10 sheets'],['books','Books','2 piles'],['tape','Tape','1 roll'],['cars','Toy cars','5 small ones']];
Object.assign(V,{
meet:()=>{const p=mem().bridge||0,on=p>0&&p<9;return sx('meet','col:build',bx(84,150,'<h1 tabindex="-1">Paper bridge</h1><p>Can paper hold toy cars?</p><div class="row"><span class="fact">'+i2.clock+'30 min</span><span class="fact">'+i2.easy+'Easy</span><span class="fact">'+i2.adult+'With a grown-up</span></div><div class="row" style="margin-top:14px">'+(on?'<button class="pill" data-go="act:'+p+'">Carry on'+arrow+'</button><button class="pill q" data-go="need" style="padding:0 34px">Start again</button>':'<button class="pill" data-go="need">Start'+arrow+'</button>')+'</div>'))},
need:()=>{const h=mem().have||(mem().have={});return sx('need','meet',bx(66,130,'<h1 tabindex="-1">Get these things</h1><span class="fact">'+i2.adult+'Ask a grown-up to help with the tape</span>')+THINGS.map(([k,n,q],i)=>'<button class="it'+(h[k]?' on':'')+'" data-have="'+k+'" aria-pressed="'+!!h[k]+'" style="--x:'+(112+i*250)+'px;--y:300px;--xt:'+(70+(i%2)*280)+'px;--yt:'+(i<2?322:644)+'px"><span class="a">'+A.items[k]+'</span><b>'+n+'</b><small>'+q+'</small><span class="ck">'+ic.tick+'</span></button>').join('')+bx(686,990,'<button class="pill" data-go="guess">Got them'+arrow+'</button>'))},
guess:()=>{const g=mem().guess;return sx('guess','need',bx(92,150,'<h1 tabindex="-1">How many cars will it hold?</h1>')+bx(486,630,nums(g))+bx(664,934,'<button class="pill'+(g==null?' wait':'')+'" data-go="act:1" id="ok">That’s my guess'+arrow+'</button>'))},
result:()=>{const g=mem().guess,r=mem().held;return sx('result','act:4',bx(66,130,'<h1 tabindex="-1">What happened?</h1><p id="line2">'+resLine()+'</p>')+bx(486,630,nums(r,g))+bx(664,934,'<div class="row"><label class="pill q" id="cam" style="cursor:pointer">'+camIn()+'</label><button class="pill'+(r==null?' wait':'')+'" data-go="why" id="ok">Next'+arrow+'</button></div>'))},
badge:()=>{const got=Object.keys(acts).filter(a=>(prog[kid][a]||0)>5),n=got.length;return sx('badge','',bx(412,560,'<h1 tabindex="-1">Bridge Builder</h1><p>You earned a new badge!</p>')+bx(558,730,'<div class="set" role="img" aria-label="'+n+' of 4 Build badges">'+Object.keys(acts).sort((a,b)=>got.includes(b)-got.includes(a)||(a==='bridge')-(b==='bridge')).map(a=>'<span class="'+(got.includes(a)?a==='bridge'?'new':'':'no')+'">'+A.obj['act-'+a]+'</span>').join('')+'</div><p style="margin-top:-6px">'+n+' of 4 Build badges</p>')+bx(724,954,'<button class="pill" data-go="next">Next'+arrow+'</button>'),'dark')},
next:()=>{const s=mem().ask;return sx('next','',bx(44,130,'<h1 tabindex="-1">What next?</h1>')+bx(556,716,'<h1 style="font-size:46px">Floating boat</h1><button class="pill" data-go="soon:boat">Let’s go'+arrow+'</button><div class="row" style="margin-top:2px"><button class="pill q" data-go="home">'+i2.home+'Home</button><button class="pill q" data-ask="1">'+i2.heart+'<span>'+(s?'Asking your grown-up':'Show my family')+'</span></button></div>'))}
});
const resLine=()=>{const g=mem().guess,r=mem().held;return r!=null&&mem().change?mem().change+'. It held '+r+'!': r==null?'How many cars did it hold?':r===0?'It fell down. Good try!':g==null?'It held '+r+'!':g===r?'It held '+r+'. Just like you guessed!':'You guessed '+g+'. It held '+r+'!'};
const camIn=()=>(mem().photo?'<span class="shot"><img alt="Your bridge" src="'+mem().photo+'"></span>Change':i2.cam+'Add a photo')+'<input type="file" accept="image/*" capture="environment" id="photo" style="position:absolute;opacity:0;width:1px;height:1px">';
const fitSix=()=>{const s=app.querySelector('.sx');if(!s)return;const w=s.clientWidth,h=s.clientHeight,t=w<h*.9;s.classList.toggle('tall',t);s.style.setProperty('--k',t?Math.min(w/640,h/1136):Math.min(w/1194,h/834))};addEventListener('resize',fitSix);
const setN=n=>{const s=app.querySelector('.sx');if(n==null)delete s.dataset.n;else s.dataset.n=n};
const enterSix=a=>{fitSix();if(a==='guess'||a==='result')setTimeout(()=>{const v=mem()[a==='guess'?'guess':'held'];if(cur===a&&v!=null)setN(v)},60);if(a==='badge')chime()};
const tapSix=e=>{const q=x=>e.target.closest(x);let b;
if(b=q('[data-hear]')){const s=b.dataset.hear;say(s==='result'&&mem().held!=null?resLine():LINES[s]);return true}
if(b=q('.it')){const k=b.dataset.have,h=mem().have;h[k]=!h[k];b.classList.toggle('on',h[k]);b.setAttribute('aria-pressed',h[k]);if(h[k])say(THINGS.find(t=>t[0]===k)[1]);if(THINGS.every(t=>h[t[0]])){const p=app.querySelector('.pill');p.classList.remove('pop1');void p.offsetWidth;p.classList.add('pop1')}return true}
if(b=q('.n')){const n=+b.dataset.n,r=cur==='result';mem()[r?'held':'guess']=n;app.querySelectorAll('.n').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});setN(n);const o=document.getElementById('ok');if(o.classList.contains('wait')){o.classList.remove('wait');o.classList.add('pop1')}if(r)document.getElementById('line2').textContent=resLine();say(r?resLine():String(n));return true}
if(b=q('[data-ask]')){mem().ask=1;b.querySelector('span').textContent='Asking your grown-up';say('We are asking your grown-up.');return true}
return !!q('#cam')};
app.addEventListener('change',e=>{if(e.target.id==='photo'&&e.target.files[0]){const m=mem(),fr=new FileReader();fr.onload=()=>{m.photo=fr.result;const l=document.getElementById('cam');if(l)l.innerHTML=camIn()};fr.readAsDataURL(e.target.files[0])}});
`;
