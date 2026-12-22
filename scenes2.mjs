// Pictures and scenes for the rest of Explorers. Wide = tablet 1194x834, tall = phone 640x1136. Characters are the client's originals.
import {get,put,hole,P,C,R,deck,floor,spark,cloud,rays,c,S,badge,f1,car} from './flow.mjs';
const E=(x,y,a,b,f,t='')=>`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(a)}" ry="${f1(b)}" fill="${f}"${t}/>`;
const L=(d,f,w,t='')=>`<path d="${d}" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"${t}/>`;
const G=(x,y,s,b,r=0)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})${r?` rotate(${r})`:''}">${b}</g>`;
const bob=(b,two)=>`<g class="bobb${two?' two':''}">${b}</g>`;
const RR=(x,y,w,h,r,f,t='')=>R(x,y,w,h,f,` rx="${r}"${t}`);
const tint=(n,x,y,h,f)=>put(n,x,y,h).replace(/#[0-9A-F]{6}/g,f);
// ---- small things, drawn around (0,0) standing on y=0 ----
const leafRound=f=>P('M0 0C-62 -18 -84 -78 -58 -128C-40 -162 40 -162 58 -128C84 -78 62 -18 0 0Z',f)+L('M0 26V-118M0 -40L30 -66M0 -40L-30 -66M0 -78L22 -98M0 -78L-22 -98',c.wh,6);
const leafLong=f=>P('M0 0C-38 -40 -40 -130 0 -190C40 -130 38 -40 0 0Z',f)+L('M0 26V-150',c.wh,6);
const leafSpiky=f=>P('M0 0L-30 -14L-78 2L-66 -34L-100 -62L-64 -74L-72 -116L-34 -98L0 -164L34 -98L72 -116L64 -74L100 -62L66 -34L78 2L30 -14Z',f)+L('M0 26V-116M0 -30L48 -48M0 -30L-48 -48',c.wh,6);
const stone=(x,y,w,h,f)=>P(`M${x-w/2} ${y}C${x-w/2} ${y-h*.9} ${x-w*.25} ${y-h} ${x} ${y-h}S${x+w/2} ${y-h*.7} ${x+w/2} ${y}Z`,f);
const flask=(f,l)=>P('M-22 -190H22V-120L78 -22Q86 0 62 0H-62Q-86 0 -78 -22L-22 -120Z',c.wh)+P(`M-${l} -${(l-0)>50?70:90}H${l}L78 -22Q86 0 62 0H-62Q-86 0 -78 -22Z`.replace(/M-\S+ -\S+H\S+L/,'M-50 -70H50L'),f)+RR(-32,-204,64,20,8,c.na);
const tube=(f,h)=>P('M-20 -170H20V-20A20 20 0 0 1 -20 -20Z',c.wh)+P(`M-20 ${-h}H20V-20A20 20 0 0 1 -20 -20Z`,f)+RR(-28,-180,56,16,7,c.na);
const plant=(f,h,lf=c.gr)=>R(-6,-h,12,h,lf)+P(`M0 -${h*.3}C-44 -${h*.32} -64 -${h*.5} -66 -${h*.64}C-34 -${h*.66} -4 -${h*.54} 0 -${h*.3}Z`,lf)+P(`M0 -${h*.18}C40 -${h*.2} 58 -${h*.36} 60 -${h*.5}C30 -${h*.52} 4 -${h*.4} 0 -${h*.18}Z`,lf)+put('flower',0,-h+44,96,f).replace(/#BCCE17/g,f)+C(0,-h-4,17,c.wh);
const pine=(h,f=c.gr)=>P(`M0 ${-h}L${h*.26} ${-h*.62}H${h*.14}L${h*.36} ${-h*.3}H${h*.2}L${h*.44} 0H${-h*.44}L${-h*.2} ${-h*.3}H${-h*.36}L${-h*.14} ${-h*.62}H${-h*.26}Z`,f);
const lolly=(h,f)=>R(-h*.05,-h*.6,h*.1,h*.6,c.gr)+P(hole(0,-h*.7,h*.3)+hole(0,-h*.7,h*.11),f);
const pebble=(x,y,s,f)=>E(x,y,18*s,9*s,f);
const clip=(f)=>`<path d="M-26 -30V-128A26 26 0 0 1 26 -128V-24A40 40 0 0 1 -54 -24V-110" stroke="${f}" stroke-width="13" stroke-linecap="round" fill="none"/>`;
const camera=P('M-66 -96H-34L-22 -116H22L34 -96H66V0H-66Z',c.na)+C(0,-48,34,c.wh)+C(0,-48,20,c.bl)+C(48,-80,7,c.ye);
const dog=(x,y,h,flip)=>put('explorer-leap',x,y,h,flip);
// ---- activity cards, 200x200 ----
const bgd=f=>R(0,0,200,200,f),gd=(f=c.li)=>R(0,172,200,28,f);
export const acts2={
volcano:bgd('#C4E0FD')+gd()+P('M30 172L82 78H118L170 172Z',c.pu)+P('M82 78H118L128 96L112 90L104 112L94 92L74 96Z',c.or)+C(100,56,18,c.or)+C(74,46,11,c.pi)+C(126,40,13,c.ye)+C(100,24,8,c.pi),
stream:bgd('#C4E0FD')+R(0,128,200,72,c.bl)+P('M0 112H48C58 130 54 160 64 200H0Z',c.li)+P('M200 112H152C142 130 146 160 136 200H200Z',c.li)+[78,100,122].map((x,i)=>stone(x,150+(i%2)*10,26,18,c.wh)).join('')+dog(100,112,62),
shadow:bgd(c.pu)+P('M200 40L58 96V128L200 184Z','#896FAA')+G(140,166,.62,get('rascal').b?'':'')+tint('rascal',150,166,96,c.na)+RR(14,96,40,30,6,c.ye)+P('M54 92L70 84V138L54 130Z',c.or),
rainbow:bgd('#C4E0FD')+gd(c.ye)+[[42,c.or],[100,c.ye],[158,c.bl]].map(([x,f])=>P(`M${x-24} 96H${x+24}L${x+18} 172H${x-18}Z`,c.wh)+P(`M${x-21} 122H${x+21}L${x+18} 172H${x-18}Z`,f)).join('')+L('M42 118V84Q71 56 100 84V118',c.pi,11)+L('M100 118V84Q129 56 158 84V118',c.li,11),
shapes:bgd('#FECFCF')+C(62,66,34,c.bl)+R(108,34,60,60,c.or)+P('M100 166L36 166L68 110Z',c.gr)+P('M140 108L172 131L160 168H120L108 131Z',c.pu),
beads:bgd('#FECFCF')+L('M20 66Q100 150 180 66',c.na,5)+[0,1,2,3,4,5,6].map(i=>{const t=.06+i*.147,x=20+160*t,y=(1-t)*(1-t)*66+2*t*(1-t)*150+t*t*66;return i%2?R(x-11,y-11,22,22,c.ye):C(x,y,13,c.pu)}).join('')+[60,100,140].map((x,i)=>C(x,156,12,[c.or,c.bl,c.or][i])).join(''),
puzzle:bgd('#FECFCF')+P('M44 40H156L100 96Z',c.bl)+P('M44 40L100 96L44 152Z',c.or)+P('M156 40V96L128 68Z',c.ye)+P('M100 96L128 68L156 96L128 124Z',c.pi)+P('M44 152L72 124L100 152Z',c.li)+P('M72 124L100 96L128 124L100 152Z',c.wh)+P('M156 96V152H100Z',c.gr),
scales:bgd('#FECFCF')+R(94,60,12,104,c.na)+RR(66,158,68,14,6,c.na)+`<g transform="rotate(-12 100 62)">${RR(30,56,140,11,5,c.na)}</g>`+P('M14 100H74A30 30 0 0 1 14 100Z',c.or)+P('M126 76H186A30 30 0 0 1 126 76Z',c.bl)+C(44,84,17,c.ye)+C(156,64,10,c.pi),
lantern:bgd('#F6E089')+R(97,14,6,30,c.na)+RR(70,40,60,14,6,c.na)+P('M70 54H130Q164 98 130 142H70Q36 98 70 54Z',c.or)+[84,100,116].map(x=>R(x-3,54,6,88,'#F8B699')).join('')+RR(70,142,60,14,6,c.na)+[86,100,114].map(x=>R(x-2,156,4,26,c.pi)).join(''),
bread:bgd('#F6E089')+gd(c.or)+P('M28 172V120C10 88 52 70 72 84C92 62 122 62 132 82C160 66 192 92 172 122V172Z','#F09870')+P('M42 164V116C34 98 58 88 74 100C92 78 118 80 130 98C152 86 168 104 158 120V164Z','#FEE8DE'),
drum:bgd('#F6E089')+P('M40 78H160L150 164H50Z',c.pi)+E(100,164,50,12,c.pi)+[0,1,2,3].map(i=>P(`M${46+i*28} 92L${60+i*28} 150L${74+i*28} 92`,'none')+L(`M${46+i*27} 92L${59+i*27} 152L${72+i*27} 92`,c.wh,5)).join('')+E(100,78,60,18,c.wh)+L('M62 24L92 70',c.na,8)+L('M146 20L112 70',c.na,8)+C(92,70,9,c.or)+C(112,70,9,c.or),
map:bgd('#F6E089')+P('M24 50L74 34V154L24 170Z',c.wh)+P('M74 34L126 50V170L74 154Z','#C4E0FD')+P('M126 50L176 34V154L126 170Z',c.wh)+L('M42 140Q70 96 100 112T158 72',c.or,7,' stroke-dasharray="2 16"')+P('M158 74C136 52 142 26 158 26S180 52 158 74Z',c.pu)+C(158,45,7,c.wh),
leaves:bgd('#D8E595')+G(62,150,.62,leafRound(c.or),-14)+G(132,164,.6,leafSpiky(c.gr),12)+G(104,92,.4,leafLong(c.pi),60),
bugs:bgd('#D8E595')+gd(c.gr)+P('M30 84L100 34L170 84Z',c.or)+R(42,84,116,88,c.pu)+[[62,108],[92,108],[122,108],[77,136],[107,136],[137,136],[62,154]].map(([x,y])=>C(x+6,y,11,'#CDC1DE')).join('')+put('discoverer-crawl',100,34,34),
bean:bgd('#D8E595')+P('M58 116H142L130 178H70Z',c.or)+R(50,104,100,18,'#F09870')+R(96,58,8,48,c.gr)+P('M100 82C70 82 54 64 52 42C80 42 98 56 100 82Z',c.gr)+P('M100 72C126 70 142 54 144 34C118 34 102 48 100 72Z',c.gr),
rain:bgd('#D8E595')+gd(c.gr)+tint('cloud',100,72,56,c.wh)+[[70,92],[100,102],[130,92]].map(([x,y])=>P(`M${x} ${y-12}C${x+12} ${y+4} ${x+8} ${y+14} ${x} ${y+14}S${x-12} ${y+4} ${x} ${y-12}Z`,c.bl)).join('')+P('M62 122H138L130 176H70Z',c.wh)+P('M65 144H135L130 176H70Z',c.bl),
taste:bgd('#FED1BE')+E(100,150,84,20,c.wh)+C(62,122,26,c.or)+C(118,126,24,c.ye)+P('M104 60C142 48 168 84 160 112C146 92 126 82 100 84Z',c.ye).replace('#F6E089',c.gr)+R(59,88,6,16,c.gr),
heart:bgd('#FED1BE')+P('M100 166C20 112 24 48 66 44C86 42 98 58 100 68C102 58 114 42 134 44C176 48 180 112 100 166Z',c.or)+L('M26 106H70L84 78L104 132L118 106H174',c.wh,8),
tall:bgd('#FED1BE')+gd(c.pu)+R(142,24,28,148,c.ye)+[0,1,2,3,4,5,6].map(i=>R(142,34+i*20,i%2?10:17,4,c.na)).join('')+put('solver-stand',80,172,118).replaceAll(c.ye,c.bl)+R(56,48,86,5,c.na),
smell:bgd('#FED1BE')+gd(c.or)+[[58,c.li],[142,c.pi]].map(([x,f])=>RR(x-32,96,64,76,10,c.wh)+RR(x-32,128,64,44,10,f)+R(x-26,82,52,16,c.na)).join('')+L('M58 66q-12 -12 0 -24t0 -22M142 66q-12 -12 0 -24t0 -22',c.pu,7)};
// ---- things to collect, 200x200 ----
const water=(y)=>P(`M22 ${y}H178L166 176H34Z`,c.bl);
export const items2={
ruler:S(`<g transform="rotate(-24 100 120)">${R(6,96,188,44,c.ye)}${[0,1,2,3,4,5,6,7].map(i=>R(20+i*22,96,5,i%2?14:24,c.na)).join('')}</g>`),
clips:S(G(82,186,.92,clip(c.or),-14)+G(138,186,.8,clip(c.bl),12)),
news:S([0,1].map(i=>`<g transform="rotate(${[-6,3][i]} 100 190)">${R(36,48,128,142,i?'#E4DBD1':'#CFC6BD')}</g>`).join('')+`<g transform="rotate(3 100 190)">${R(50,62,100,20,c.na)+R(50,94,44,42,c.pi)}${[96,112,128,148,164].map((y,i)=>RR(i<3?104:50,y,i<3?46:100,7,3,'#9F978F')).join('')}</g>`),
boxes:S(R(22,112,96,78,c.or)+R(62,112,16,30,'#F8B699')+R(84,54,82,58,'#F09870')+R(118,54,14,24,'#FEE8DE')+R(122,134,58,56,'#F8B699')),
coins:S([0,1,2,3].map(i=>E(66,176-i*18,46,15,i%2?c.ye:'#DCC775')+R(20,162-i*18,92,14,i%2?c.ye:'#DCC775')+E(66,162-i*18,46,15,i%2?'#FAEDBB':c.ye)).join('')+P(hole(148,146,42),c.ye)+P(hole(148,146,28)+hole(148,146,20),'#C4B164')),
tray:S(P('M12 112H188L170 184H30Z',c.or)+P('M24 122H176L170 146H30Z',c.bl)),
toy:S(dog(100,188,150)),
stones:S(stone(66,188,92,66,'#B8A9CF')+stone(142,188,76,50,c.pu)+stone(104,140,70,46,'#896FAA')),
foil:S(`<g transform="rotate(-8 100 120)">${R(26,62,120,116,'#E5EEF9')+L('M48 84L82 108L58 138M96 78L112 112L88 156','#B7C9E2',7)+RR(138,50,36,140,16,c.na)}</g>`),
sticks:S([[-16,c.ye],[-4,'#F8B699'],[9,c.ye]].map(([a,f],i)=>`<g transform="rotate(${a} ${100} 200)">${RR(50+i*36,26,26,160,13,f)}</g>`).join(''))};
// ---- helpers for scenes ----
const Z={wide:{W:1194,H:834},tall:{W:640,H:1136}};
const waves=(W,y,f,amp=16,n=0)=>{let d=`M${-1600} ${y}`;for(let i=0;i<(W+3200)/80;i++)d+=`q20 ${-amp} 40 0t40 0`;return P(d+`V${y+1700}H-1600Z`,f,' class="wave80"')};
const table=(W,y,top,f)=>R(-1600,y,W+3200,16,top)+floor(W,y+16,f);
const bankL=(x,y,f)=>P(`M-1600 ${y}H${x}C${x+26} ${y+60} ${x+6} ${y+130} ${x+60} ${y+1500}H-1600Z`,f);
const bankR=(W,x,y,f)=>P(`M${W+1600} ${y}H${x}C${x-26} ${y+60} ${x-6} ${y+130} ${x-60} ${y+1500}H${W+1600}Z`,f);
const planks=(x0,x1,y)=>{let s='';const n=5,w=(x1-x0)/n;for(let i=0;i<n;i++)s+=RR(x0+i*w-4,y-10,w+8,24,10,i%2?c.or:'#F8B699');return s};
export const bgs2={tscience:'#C4E0FD',tmath:'#FECFCF',tworld:'#F6E089',tnature:'#BCCE17',tbody:'#FED1BE',all:'#E0D8EC',none:'#FED1BE',ready:'#A0CCF8',print:'#C4E0FD',pause:'#705196',saw:'#A0CCF8',swap:'#FED1BE',draw:'#A0CCF8',find:'#E0D8EC',mstory:'#C4E0FD',midea:'#F6E089',mtest:'#A0CCF8',mres:'#FECFCF',again:'#BCCE17',lmeet:'#D8E595',out:'#2A856C',back:'#F6E089',why:'#F6E089',tidy:'#FED1BE',photo:'#C4E0FD',approve:'#FAF0E6',fact:'#2A856C'};
const sc={
tscience:k=>{const w=k==='wide',{W,H}=Z[k],y=w?722:1032,s=w?1.08:.92;return table(W,y,c.na,'#A0CCF8')
 +G(w?92:62,y,s,flask(c.li,60))+G(w?236:0,y,w?1:.01,tube(c.pi,80))+G(w?1090:572,y,s*1.05,flask(c.or,60))+G(w?948:0,y,w?.95:.01,tube(c.pu,110))
 +C(w?92:62,y-(w?262:230),w?14:11,c.wh)+C(w?128:86,y-(w?300:262),w?9:7,c.wh)+C(w?1062:556,y-(w?274:244),w?12:9,c.wh)+bob(put('inventor-wave',w?640:320,y,w?118:112))+put('rascal',w?430:190,y,w?74:64)},
tmath:k=>{const w=k==='wide',{W}=Z[k],y=w?722:1032;const ab=(x,s)=>G(x,y,s,`<rect x="-86" y="-236" width="172" height="222" stroke="${c.na}" stroke-width="14" fill="none"/>`+[-190,-130,-70].map((yy,i)=>R(-80,yy-3,160,6,c.na)+[0,1,2,3].slice(0,4-i%2).map(j=>C(-54+j*30+(i===1?18:0),yy,14,[c.or,c.bl,c.li][i])).join('')).join('')+R(-100,-14,200,14,c.na));
 return floor(W,y,c.pi)+ab(w?116:72,w?.94:.66)+(w?G(1070,y,1,R(-70,-70,70,70,c.bl)+R(0,-70,70,70,c.ye)+R(-35,-140,70,70,c.pu)+P('M-35 -140L0 -196L35 -140Z',c.or)):G(566,y,.72,R(-70,-70,70,70,c.bl)+R(0,-70,70,70,c.ye)+R(-35,-140,70,70,c.pu)+P('M-35 -140L0 -196L35 -140Z',c.or)))
 +bob(put('curious-stand',w?480:250,y,w?122:112))+G(w?720:400,y,w?.8:.7,C(0,-52,52,c.or)+C(0,-52,19,c.pi))+(w?P(`M870 ${y}L910 ${y-76}L950 ${y}Z`,c.gr):'')},
tworld:k=>{const w=k==='wide',{W}=Z[k],x=W/2,r=w?760:560,y=w?1330:1500;return `<g class="drift">${cloud(w?120:80,w?150:250,w?70:50,c.wh)}</g><g class="drift two">${cloud(w?1040:560,w?220:290,w?52:42,c.wh)}</g>`
 +C(x,y,r,c.bl)+(w?P(`M190 690C300 600 440 580 470 650S380 760 330 900H60Z`,c.li)+P('M700 640C800 560 960 600 1040 680S1000 820 900 820S640 720 700 640Z',c.li):P('M40 1040C130 960 250 960 260 1020S180 1120 170 1200H0Z',c.li)+P('M380 1010C450 950 560 980 620 1050S560 1140 500 1140S330 1070 380 1010Z',c.li))
 +G(w?300:140,w?660:1012,w?.72:.52,R(-46,-120,92,120,c.or)+P('M-66 -120L0 -186L66 -120Z',c.pu)+P('M-18 0V-46A18 18 0 0 1 18 -46V0Z',c.ye))+G(w?400:206,w?650:1002,w?.8:.6,pine(120))
 +G(w?842:470,w?620:998,w?.8:.55,P('M-90 0L0 -130L90 0Z',c.or)+P('M0 -130L90 0H22Z','#C5581F'))+G(w?964:556,w?664:1026,w?.8:.55,lolly(130,c.pi))
 +bob(put('solver-wave',w?600:318,w?574:946,w?96:92).replaceAll(c.ye,c.pu))+(w?put('balloon',1128,640,150):'')},
tnature:k=>{const w=k==='wide',{W}=Z[k],y=w?724:1032;return E(w?300:120,y+130,w?560:380,w?220:190,'#ACBD05')+E(w?960:560,y+150,w?600:380,w?260:210,'#ACBD05')+floor(W,y+30,c.gr)
 +G(w?74:44,y+40,w?1.25:.95,plant(c.or,214))+G(w?196:0,y+40,w?1:.01,plant(c.pi,170))+G(w?1126:600,y+40,w?1.25:.95,plant(c.pu,208))+G(w?1000:0,y+40,w?1:.01,plant(c.wh,150)).replaceAll(`<circle`,`<circle`)
 +`<g class="crawl">${put('discoverer-crawl',w?620:320,y+34,w?96:92)}</g>`+C(w?1010:540,w?150:240,w?0.01:.01,c.ye)},
tbody:k=>{const w=k==='wide',{W}=Z[k],y=w?722:1032;return floor(W,y,'#F09870')+E(W/2,y,w?520:310,w?64:46,'#F8B699')
 +bob(put('solver-cheer',w?250:96,y+14,w?150:118).replaceAll(c.ye,c.bl))+bob(put('inventor-cheer',w?600:322,y+24,w?150:122),1)+bob(put('curious-arms',w?940:540,y+14,w?150:118))
 +(w?G(90,y,1.1,P('M0 0C-58 -40 -56 -88 -26 -92C-12 -94 -2 -82 0 -74C2 -82 12 -94 26 -92C56 -88 58 -40 0 0Z',c.or))+G(1110,y,1.2,C(0,-44,44,c.li)+R(-4,-108,8,26,c.gr)+P('M2 -96C28 -108 44 -94 48 -80C28 -76 10 -82 2 -96Z',c.gr)):'')},
all:k=>{const w=k==='wide',{W,H}=Z[k];return floor(W,H-(w?46:60),'#CDC1DE')},
none:k=>{const w=k==='wide',{W}=Z[k],x=w?392:320,y=w?640:610,s=w?1.3:1.05;return C(x,y-170*s,w?250:220,'#FEE8DE')+table(W,y,'#F09870','#F8B699')
 +G(x,y,s,P('M-150 -150H150V0H-150Z',c.or)+P('M-150 -150L-206 -84L-168 -70L-122 -122Z','#C5581F')+P('M150 -150L206 -84L168 -70L122 -122Z','#C5581F')+R(-150,-150,300,26,'#C5581F'))+bob(put('rascal',x,y-150*s+18,w?150:120))
 +`<g class="bobb two">${C(x+(w?206:150),y-(w?330:300),12,c.wh)}</g>`+C(x+(w?236:176),y-(w?372:336),18,c.wh)},
ready:k=>{const w=k==='wide',{W}=Z[k];return w?[0,1,2].map(i=>C(277+i*320,398,140,c.wh)).join('')+table(W,560,c.na,c.bl)
 +`<g class="dt">${G(277,470,1,R(-104,-40,208,16,c.or)+R(-88,-24,16,60,c.or)+R(72,-24,16,60,c.or)+G(0,-40,.5,spark(0,-70,90,c.ye).replace(' class="tw"','')) )}</g><g class="dl">${G(277,410,1,P('M-92 10V-50H-52C-44 -26 -14 -22 -8 10Z',c.or)+R(-94,10,90,14,c.na)+P('M8 30V-30H48C56 -6 86 -2 92 30Z',c.or)+R(6,30,90,14,c.na))}</g>`
 +put('solver-stand',560,492,168).replaceAll(c.ye,c.pu)+put('solver-wave',664,492,104)
 +`<g class="db">${G(917,470,1,car(-28,20,c.or,.9)+car(40,-26,c.li,.7)+`<rect x="-92" y="-100" width="184" height="136" rx="16" stroke="${c.na}" stroke-width="12" fill="none"/>`)}</g><g class="ds">${G(917,408,1,P('M0 -112C34 -66 46 -42 46 -18A46 46 0 0 1 -46 -18C-46 -42 -34 -66 0 -112Z',c.bl)+R(-92,34,184,18,c.or)+R(-92,20,184,14,c.wh)+R(-92,20,184,14,'#F8B699'))}</g><g class="dl">${G(917,408,1,G(0,56,.86,leafSpiky(c.gr))+L('M-70 50L70 -90',c.or,18))}</g>`
 :[0,1,2].map(i=>C(150,370+i*216,92,c.wh)).join('')+table(W,926,c.na,c.bl)
 +`<g class="dt">${G(150,404,.66,R(-104,-40,208,16,c.or)+R(-88,-24,16,60,c.or)+R(72,-24,16,60,c.or)+G(0,-40,.5,spark(0,-70,90,c.ye).replace(' class="tw"','')))}</g><g class="dl">${G(150,372,0.66,P('M-92 10V-50H-52C-44 -26 -14 -22 -8 10Z',c.or)+R(-94,10,90,14,c.na)+P('M8 30V-30H48C56 -6 86 -2 92 30Z',c.or)+R(6,30,90,14,c.na))}</g>`
 +put('solver-stand',126,650,116).replaceAll(c.ye,c.pu)+put('solver-wave',196,650,72)+`<g class="db">${G(150,834,.66,car(-28,20,c.or,.9)+car(40,-26,c.li,.7)+`<rect x="-92" y="-100" width="184" height="136" rx="16" stroke="${c.na}" stroke-width="12" fill="none"/>`)}</g><g class="ds">${G(150,812,.66,P('M0 -112C34 -66 46 -42 46 -18A46 46 0 0 1 -46 -18C-46 -42 -34 -66 0 -112Z',c.bl)+R(-92,34,184,18,c.or)+R(-92,20,184,14,c.wh)+R(-92,20,184,14,'#F8B699'))}</g><g class="dl">${G(150,812,.66,G(0,56,.86,leafSpiky(c.gr))+L('M-70 50L70 -90',c.or,18))}</g>`},
print:k=>{const w=k==='wide',{W}=Z[k],x=w?350:320,y=w?610:640,s=w?1:.82;return table(W,y+70,c.na,'#A0CCF8')+G(x,y+70,s,RR(-230,-190,460,190,30,c.wh)+RR(-230,-60,460,60,24,c.na)+C(184,-142,11,c.gr)+C(148,-142,11,c.ye)
 +R(-176,-196,352,16,c.na)+P('M-156 -188V-520H156V-188Z',c.wh)+R(-126,-488,252,26,c.na)
 +G(0,-372,.9,G(0,-6,.6,deck(-200,200,0,14))+R(-150,-6,44,50,c.pi)+R(106,-6,44,50,c.bl)+car(-40,0,c.or,.55)+car(34,0,c.bl,.55))
 +[0,1,2].map(i=>[0,1,2,3,4].map(j=>`<rect x="${-124+j*51}" y="${-302+i*34}" width="44" height="27" stroke="${c.bl}" stroke-width="4" fill="none"/>`).join('')).join(''))},
pause:k=>{const w=k==='wide',{W}=Z[k],x=W/2,y=w?470:610;return C(x,y-(w?130:150),w?210:190,'#896FAA')+C(x,y-(w?130:150),w?150:136,c.ye)
 +spark(x-(w?360:220),w?150:290,26,c.wh,.2)+spark(x+(w?380:236),w?120:330,34,c.ye,1.1)+spark(x+(w?300:210),w?300:520,18,c.wh,1.7)+spark(x-(w?440:250),w?330:500,20,c.ye,.7)
 +E(x,y+(w?600:760),w?1000:760,w?600:760,'#563B76')+bob(put('curious-lie',x,y+14,w?186:160))+G(x-(w?330:220),y+(w?40:44),w?1:.8,pine(150,c.gr))+G(x+(w?350:226),y+(w?46:46),w?1.1:.8,lolly(140,c.pi))},
saw:k=>{const w=k==='wide',{W,H}=Z[k];return floor(W,w?700:996,c.bl)+bob(put('curious-point',w?92:66,w?714:1010,w?170:120))+bob(put('rascal',w?1104:584,w?714:1010,w?140:94),1)},
mstory:k=>{const w=k==='wide',{W}=Z[k],y=w?566:772;return C(w?1040:540,w?150:330,w?66:54,c.ye)+`<g class="drift">${cloud(w?180:96,w?190:370,w?78:54,c.wh)}</g>`+waves(W,y+44,'#A0CCF8',14)+waves(W,y+74,c.bl,16)
 +bankL(w?330:150,y,c.li)+bankR(W,w?864:490,y,c.li)+G(w?70:20,y+4,w?1.2:.8,pine(200))+G(w?1130:622,y+4,w?1.2:.85,lolly(190,c.or))
 +bob(dog(w?232:92,y+2,w?170:112))+bob(put('rascal-ball',w?944:548,y+2,w?120:88),1)},
midea:k=>{const w=k==='wide',{W}=Z[k],y=w?724:1010;return floor(W,y,'#DCC775')+bob(dog(w?120:80,y+6,w?130:96))+put('bulb',w?1070:556,y-(w?0:4),w?122:100).replaceAll('#F6E089',c.wh)},
mtest:k=>{const w=k==='wide',{W}=Z[k],x=w?330:320,y=w?560:470,s=w?1:.86;return C(x,y-110*s,w?270:236,'#C4E0FD')+table(W,y+90*s,c.na,c.bl)+G(x,y,s,P('M-250 -40H250L214 90H-214Z',c.or)
 +P('M-228 -14H228L214 40H-214Z',c.bl)+P('M-250 -40H-150C-140 -10 -146 20 -136 40H-228Z',c.li)+P('M250 -40H150C140 -10 146 20 136 40H228Z',c.li)
 +`<g class="i0">${[-88,-30,30,88].map((xx,i)=>stone(xx,30,46,54+i%2*6,i%2?c.pu:'#CDC1DE')).join('')}</g><g class="i1">${P('M-76 -34H76L58 6H-58Z','#E5EEF9')+P('M-76 -34H76L70 -22H-70Z','#B7C9E2')}</g><g class="i2">${planks(-164,164,-40)}</g>`
 +`<g class="bobb">${dog(0,-34,128)}</g>`)},
mres:k=>{const w=k==='wide',{W}=Z[k],y=w?460:560;return waves(W,y+40,'#A0CCF8',12)+waves(W,y+66,c.bl,14)+bankL(w?300:130,y,c.li)+bankR(W,w?894:510,y,c.li)+G(w?90:30,y+4,w?1:.7,pine(180))
 +`<g class="yes">${bob(dog(w?1040:566,y+2,w?150:104))+spark(w?940:480,y-150,26,c.wh,.2)+spark(w?1130:612,y-190,30,c.ye,.9)}</g>`
 +`<g class="i0">${[0,1,2,3].map(i=>stone((w?370:170)+i*(w?152:100),y+76,w?96:62,w?88:70,i%2?c.pu:'#CDC1DE')).join('')}</g><g class="i1">${P(`M${W/2-130} ${y-6}H${W/2+130}L${W/2+96} ${y+70}H${W/2-96}Z`,'#E5EEF9')+P(`M${W/2-130} ${y-6}H${W/2+130}L${W/2+118} ${y+18}H${W/2-118}Z`,'#B7C9E2')}</g><g class="i2">${planks(w?280:112,w?914:528,y)}</g>`
 +`<g class="not">${bob(dog(W/2,y-(w?10:6),w?140:96))}</g>`+bob(put('rascal-ball',w?184:66,y+2,w?100:70),1)},
again:k=>{const w=k==='wide',{W}=Z[k],y=w?724:1010;return floor(W,y,'#94A302')+bob(put('rascal-ball',w?100:70,y+6,w?160:112))+bob(put('solver-wave',w?1096:572,y+6,w?160:112).replaceAll(c.ye,c.wh),1)},
lmeet:k=>{const w=k==='wide',{W}=Z[k],y=w?690:940;return E(w?240:100,y+140,w?620:400,w?240:220,c.li)+E(w?1000:560,y+150,w?620:400,w?270:240,c.li)+floor(W,y+70,c.gr)
 +G(w?40:10,y+76,w?2.3:1.4,pine(200))+G(w?210:104,y+80,w?1.5:.95,pine(200,'#6BA693'))+G(w?1150:626,y+76,w?2.2:1.35,lolly(210,c.or))+G(w?990:0,y+76,w?1.4:.01,lolly(190,c.pi))
 +`<g class="sway">${G(w?300:150,w?440:720,w?.62:.5,leafSpiky(c.or),-24)}</g><g class="sway two">${G(w?860:500,w?430:730,w?.6:.5,leafRound(c.pu),22)}</g>`
 +bob(put('curious-carry',w?600:330,y+84,w?210:180).replaceAll(c.li,c.bl))},
out:k=>{const w=k==='wide',{W}=Z[k],y=w?730:1040;return E(w?200:80,y+150,w?640:420,w?220:200,'#1D735C')+E(w?1040:580,y+150,w?640:420,w?250:220,'#1D735C')+floor(W,y+60,'#055845')
 +(w?[0,1,2].map(i=>C(277+i*320,374,136,'#6BA693')).join(''):[0,1,2].map(i=>C(150,390+i*206,88,'#6BA693')).join(''))
 +(w?G(277,430,.92,leafRound(c.or))+G(597,456,.92,leafLong(c.ye),12)+G(917,436,.92,leafSpiky(c.li)):G(150,424,.6,leafRound(c.or))+G(150,646,.6,leafLong(c.ye),12)+G(150,842,.6,leafSpiky(c.li)))
 +bob(put('explorer-long',w?600:320,y+66,w?66:60))},
back:k=>{const w=k==='wide',{W}=Z[k],y=w?716:1010;return table(W,y,c.or,'#F8B699')+bob(put('solver-cheer',w?92:66,y+2,w?160:104).replaceAll(c.ye,c.pu))+bob(put('discoverer-baby',w?1104:578,y+2,w?140:94),1)},
why:k=>{const w=k==='wide',{W}=Z[k],y=w?420:560,sd=(x,f)=>R(x-(w?160:122),y+14,w?56:42,w?116:96,f)+R(x+(w?104:80),y+14,w?56:42,w?116:96,f),X=w?[322,872]:[164,476],a=w?142:108;
 return `<g class="kb">${X.map((x,i)=>C(x,y+8,w?210:148,i?'#FAEDBB':'#FAEDBB')).join('')}${sd(X[0],c.bl)}${L(`M${X[0]-a} ${y+8}Q${X[0]} ${y+(w?150:112)} ${X[0]+a} ${y+8}`,c.wh,14)}${G(X[0],y+(w?74:56),w?1:.8,car(0,0,c.pi),0)}${sd(X[1],c.bl)}${deck(X[1]-a,X[1]+a,y-10,w?12:10)}${bob(car(X[1],y-4,c.or,w?1:.8))}`
 +G(X[0]+(w?150:104),y-(w?150:106),w?1:.75,C(0,0,34,c.or)+L('M-12 -12L12 12M12 -12L-12 12',c.wh,9))+G(X[1]+(w?150:104),y-(w?150:106),w?1:.75,C(0,0,34,c.gr)+L('M-15 1L-4 13L16 -11',c.wh,9))+'</g>'
 +`<g class="ks">${G(W/2,w?380:540,w?1.35:1,R(-330,0,660,150,c.bl)+P('M-330 -30H-190C-176 10 -186 60 -170 150H-330Z',c.li)+P('M330 -30H190C176 10 186 60 170 150H330Z',c.li)
 +`<g class="i0">${[-120,-40,40,120].map((x,i)=>stone(x,150,64,158,i%2?c.pu:'#CDC1DE')).join('')}</g><g class="i1">${P('M-120 -26H120L88 70H-88Z','#E5EEF9')+P('M-108 -12H108L88 52H-88Z','#C4E0FD')+[-60,0,60].map(x=>L(`M${x} 128V92M${x-13} 106L${x} 92L${x+13} 106`,c.wh,9)).join('')}</g><g class="i2">${planks(-214,214,-30)+[-250,250].map(x=>L(`M${x} 60V8M${x-13} 22L${x} 8L${x+13} 22`,c.wh,9)).join('')}</g>`+bob(dog(0,-26,96)))}</g>`},
tidy:k=>{const w=k==='wide',{W}=Z[k],x=W/2,y=w?600:800,s=w?1:.86;return E(x,y+8,w?520:310,w?60:50,'#F8B699')+G(x,y,s,P('M-210 -170H210L186 20H-186Z',c.pu)+R(-226,-190,452,34,'#563B76')+put('flower',0,-22,96).replace(/#BCCE17/g,c.ye)+C(0,-70,18,c.pu))},
photo:k=>{const w=k==='wide',{W}=Z[k],y=w?700:1000;return floor(W,y,c.bl)+bob(put('explorer-front',w?110:62,y+10,w?180:112))+bob(put('inventor-wave',w?1080:574,y+10,w?180:112),1)},
approve:k=>{const w=k==='wide',{W,H}=Z[k];return floor(W,w?726:1040,'#E0D8EC')+put('group-row',w?900:320,w?750:1066,w?112:110)},
fact:k=>{const w=k==='wide',{W}=Z[k],x=w?390:320,y=w?600:620,s=w?1:.84;return `<g class="kb">${C(x,y-190*s,w?290:246,'#6BA693')+table(W,y,'#055845','#1D735C')}${G(x,y,s,R(-210,-240,420,240,c.or)+R(-34,-240,68,90,'#F8B699')+P('M-210 -240L-270 -170L-228 -150L-176 -204Z','#C5581F')+P('M210 -240L270 -170L228 -150L176 -204Z','#C5581F'))
 +G(x+(w?110:80),y-86*s,s,C(0,0,116,c.wh)+C(0,0,102,'#FEE8DE')+R(-96,-46,192,16,c.or)+R(-96,34,192,16,c.or)+L('M-92 26L-69 -22L-46 26L-23 -22L0 26L23 -22L46 26L69 -22L92 26',c.or,13)+`<g transform="rotate(42)">${RR(112,-14,96,28,14,c.na)}</g>`)}</g>`
 +`<g class="ks">${C(x,y-190*s,w?290:246,'#6BA693')}${floor(W,y,'#1D735C')}${C(x-(w?170:140),y-(w?390:350),w?70:56,c.ye)}${[0,1,2].map(i=>L(`M${x-(w?100:86)+i*26} ${y-(w?350:316)+i*-22}l${w?56:44} ${w?46:36}`,c.ye,11)).join('')}${G(x+30,y+10,s*2.1,leafRound(c.li),8)}</g>`+bob(put('discoverer-stand',w?120:86,y+(w?84:70),w?100:80))}
};
export const stage2=Object.fromEntries(Object.keys(sc).map(s=>[s,{wide:sc[s]('wide'),tall:sc[s]('tall')}]));
// Badge variants: Problem Solver and Leaf Finder
const medal=(x,y,r,b)=>`<g transform="translate(${x} ${y}) scale(${r/100})">`+P('M-46 62H-6V160L-26 142L-46 160Z',c.or)+P('M6 62H46V160L26 142L6 160Z',c.bl)+C(0,0,100,c.wh)+C(0,0,84,c.ye)+b+'</g>';
const solo=dog(0,36,96)+[-44,0,44].map((x,i)=>stone(x,58,34,18,i%2?c.pu:c.bl)).join(''),leafy=G(-22,46,.52,leafRound(c.or),-14)+G(30,52,.42,leafSpiky(c.gr),14);
export const medals={bstream:solo,bleaf:leafy};
export const badgeStage=(s,b)=>s.replace(badge(597,202,122),medal(597,202,122,b)).replace(badge(320,290,136),medal(320,290,136,b));
export const optArt={
flat:S(R(16,96,30,84,c.pi)+R(154,96,30,84,c.pi)+deck(30,170,78,8).replace(/#FFFFFF/g,c.bl)+car(100,78,c.or,.7)),
bent:S(R(16,96,30,84,c.pi)+R(154,96,30,84,c.pi)+deck(30,170,78,8,44).replace(/#FFFFFF/g,c.bl)+car(100,126,c.or,.7)),
fell:S(R(16,96,30,84,c.pi)+R(154,96,30,84,c.pi)+`<g transform="rotate(32 60 100)">${deck(34,112,92,4).replace(/#FFFFFF/g,c.bl)}</g><g transform="rotate(-32 140 100)">${deck(88,166,92,4).replace(/#FFFFFF/g,c.bl)}</g>`+`<g transform="rotate(160 100 158)">${car(100,176,c.or,.7)}</g>`),
folds:S(deck(16,184,88,16).replace(/#FFFFFF/g,c.bl)),
two:S(deck(24,176,60,8).replace(/#FFFFFF/g,c.bl)+deck(24,176,106,8).replace(/#FFFFFF/g,c.or).replace(/#C4E0FD/g,'#F8B699')),
gap:S(R(6,84,34,92,c.pi)+R(160,84,34,92,c.pi)+deck(20,180,62,10).replace(/#FFFFFF/g,c.bl)+L('M58 146H142M72 132L58 146L72 160M128 132L142 146L128 160',c.na,9)),
stones:S(R(0,120,200,60,c.bl)+[34,100,166].map((x,i)=>stone(x,166,52,72,i%2?c.pu:'#CDC1DE')).join('')+dog(100,98,64)),
raft:S(R(0,120,200,60,c.bl)+P('M34 104H166L142 150H58Z','#E5EEF9')+P('M34 104H166L158 118H42Z','#B7C9E2')+dog(100,106,66)),
plank:S(R(0,120,200,60,c.bl)+R(0,104,40,76,c.li)+R(160,104,40,76,c.li)+planks(20,180,96)+dog(100,88,64)),
closer:S(R(0,120,200,60,c.bl)+[46,82,118,154].map((x,i)=>stone(x,166,40,70,i%2?c.pu:'#CDC1DE')).join('')),
bigger:S(R(0,120,200,60,c.bl)+P('M10 92H190L156 156H44Z','#E5EEF9')+P('M10 92H190L182 108H18Z','#B7C9E2')),
swap:S(`<path d="M52 82A54 54 0 0 1 148 70M148 118A54 54 0 0 1 52 130" stroke="${c.or}" stroke-width="16" fill="none" stroke-linecap="round"/>`+P('M160 34V88H108Z',c.or)+P('M40 166V112H92Z',c.or)),
lround:S(G(100,170,.94,leafRound(c.or))),llong:S(G(108,180,.88,leafLong(c.pu),8)),lspiky:S(G(100,168,.9,leafSpiky(c.gr))),
bridgephoto:S(R(0,0,200,200,'#C4E0FD')+R(0,160,200,40,c.ye)+R(10,104,40,56,c.pi)+R(150,104,40,56,c.or)+G(100,86,.42,deck(-166,166,0,12))+car(70,90,c.or,.42)+car(100,90,c.bl,.42)+car(130,90,c.li,.42)),
camera:S(G(100,166,1,camera))};
