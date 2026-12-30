/* ICA OLA beagle cards, drawn in the reference style:
   thin even black lines, flat neon fills, flat darker shade shapes,
   white edge highlights, a neon rim peeking out from behind some shapes,
   half-lidded side-eye, long snout, soft light bands on a flat card. */
const K='#141414',W='#FFFFFF';
const P={orange:'#FF5A1F',org2:'#FF7A2E',amber:'#FFB020',amberD:'#EE8A00',ear:'#FF6A1F',earD:'#D9470C',
 yel:'#FFE53B',lime:'#E4FF1A',limeD:'#C2DB00',aqua:'#3DF0E6',aquaD:'#1FC6BD',blue:'#2F3BFF',blueL:'#2F8CFF',
 purp:'#8B4DFF',purpD:'#6A2FE0',purpL:'#B58CFF',pink:'#FF5C8A',pinkD:'#E23A6C',pinkL:'#FFC2DA',
 green:'#7FDC8A',greenD:'#4FB866',sky:'#8FC4FF',grey:'#D8D6E4',sand:'#FFD86B',tan:'#F2CF8F',tanD:'#C99A4E',brown:'#8A4A1E'};
const pth=(d,f,w=1.8,c=K)=>`<path d="${d}" fill="${f||'none'}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const fl=(d,f,op)=>`<path d="${d}" fill="${f}"${op?` opacity="${op}"`:''}/>`;
const ln=(d,w=1.4,c=K)=>pth(d,null,w,c);
const rim=(d,f,dx=6,dy=6)=>`<path d="${d}" fill="${f}" transform="translate(${dx} ${dy})"/>`;
const g=(t,s)=>`<g transform="${t}">${s}</g>`;
const el=(x,y,rx,ry=rx)=>`M${x-rx},${y}a${rx},${ry} 0 1,0 ${2*rx},0a${rx},${ry} 0 1,0 ${-2*rx},0Z`;
const dot=(x,y,r,f=K)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const ring=(x,y,r,w=1.3)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${K}" stroke-width="${w}"/>`;
let SEED=7;const rnd=()=>(SEED=SEED*16807%2147483647)/2147483647;

/* ---------- small things ---------- */
const star=(x,y,s,f=W,line=true)=>{const k=s*.18;const d=`M${x},${y-s}C${x+k},${y-k} ${x+k},${y-k} ${x+s},${y}C${x+k},${y+k} ${x+k},${y+k} ${x},${y+s}C${x-k},${y+k} ${x-k},${y+k} ${x-s},${y}C${x-k},${y-k} ${x-k},${y-k} ${x},${y-s}Z`;return line?pth(d,f,1.2):fl(d,f);};
const CL='M-70,20 C-92,20 -94,-4 -72,-8 C-74,-30 -46,-40 -30,-24 C-24,-50 14,-56 26,-30 C40,-44 66,-36 64,-14 C84,-12 88,20 66,20 Z';
const cloud=(x,y,s,r=P.aqua)=>g(`translate(${x} ${y}) scale(${s})`,rim(CL,r,7,6)+pth(CL,W,1.8/s)+ln('M-44,6 C-40,-4 -28,-8 -20,-2',1.3/s)+ln('M18,-18 C26,-24 36,-22 40,-14',1.3/s));
const HEART='M0,16 C-26,0 -34,-20 -22,-28 C-12,-34 -3,-27 0,-20 C3,-27 12,-34 22,-28 C34,-20 26,0 0,16 Z';
const heart=(x,y,s,f=P.pink,r=0)=>g(`translate(${x} ${y}) rotate(${r}) scale(${s})`,pth(HEART,f,1.6/s)+fl('M-20,-20 C-16,-26 -9,-26 -6,-21 C-12,-19 -16,-16 -18,-12 Z',W,.8));
const BONE='M-40,-9 L40,-9 C42,-24 64,-24 63,-9 C76,-10 77,10 63,10 C64,25 42,25 40,10 L-40,10 C-42,25 -64,25 -63,10 C-77,10 -76,-10 -63,-9 C-64,-24 -42,-24 -40,-9 Z';
const bone=(x,y,r,s,f=P.aqua)=>g(`translate(${x} ${y}) rotate(${r}) scale(${s})`,pth(BONE,f,1.7/s)+fl('M-38,-5 L34,-5 C30,-2 -30,-1 -38,-1 Z',W,.7));
const BAT='M0,-8 C5,-14 11,-12 13,-6 C23,-16 40,-14 52,-2 C42,0 38,8 36,14 C30,8 22,8 18,14 C14,8 7,6 0,10 C-7,6 -14,8 -18,14 C-22,8 -30,8 -36,14 C-38,8 -42,0 -52,-2 C-40,-14 -23,-16 -13,-6 C-11,-12 -5,-14 0,-8 Z';
const bat=(x,y,s,r=0)=>g(`translate(${x} ${y}) rotate(${r}) scale(${s})`,fl(BAT,K)+fl('M-7,-9 L-5,-17 L-2,-9 Z M7,-9 L5,-17 L2,-9 Z',K)+dot(-4,-3,1.6,P.lime)+dot(4,-3,1.6,P.lime)+fl('M-44,-4 C-34,-10 -24,-10 -17,-5 C-27,-7 -36,-5 -44,-4 Z',W,.25));
function daisy(x,y,r,pet=P.pinkL,mid=P.orange,n=11,rot=0){let s='';for(let i=0;i<n;i++){const a=rot+i*360/n;s+=g(`rotate(${a})`,pth(`M0,${-r*.28} C${r*.2},${-r*.55} ${r*.17},${-r*.98} 0,${-r} C${-r*.17},${-r*.98} ${-r*.2},${-r*.55} 0,${-r*.28} Z`,pet,1.3)+ln(`M0,${-r*.42} L0,${-r*.7}`,.9));}
 return g(`translate(${x} ${y})`,s+pth(el(0,0,r*.36),mid,1.4)+fl(el(-r*.08,-r*.1,r*.2),'#FF9A5A')+ring(0,0,r*.24,.9));}
const LEAF='M0,0 C18,-22 52,-30 84,-14 C60,8 26,14 0,0 Z';
const leaf=(x,y,r,s=1,f=P.green)=>g(`translate(${x} ${y}) rotate(${r}) scale(${s})`,rim(LEAF,P.lime,0,7)+pth(LEAF,f,1.6/s)+fl('M10,-2 C30,-6 56,-14 80,-14 C58,0 30,6 10,-2 Z',P.greenD)+ln('M4,-1 C30,-8 56,-12 80,-14',1.1/s)+ln('M24,-6 l8,-10 M44,-10 l8,-9 M34,-8 l6,8 M56,-12 l6,7',.9/s));
function pine(x,y,s,f=P.green,d=P.greenD){return g(`translate(${x} ${y}) scale(${s})`,fl('M-4,0 L4,0 L4,24 L-4,24 Z',P.orange)+pth('M-5,0 L5,0 L5,24 L-5,24 Z',P.orange,1.4)+pth('M0,-120 C10,-96 22,-74 30,-60 C24,-60 20,-58 18,-56 C28,-40 38,-24 44,-6 C26,-2 -26,-2 -44,-6 C-38,-24 -28,-40 -18,-56 C-20,-58 -24,-60 -30,-60 C-22,-74 -10,-96 0,-120 Z',f,1.6)+fl('M0,-112 C8,-92 18,-74 24,-62 L14,-58 C24,-40 32,-24 38,-8 L8,-6 C6,-40 4,-80 0,-112 Z',d)+ln('M-20,-30 l8,6 M10,-40 l8,6 M-8,-72 l6,5',1));}
function mountain(x,y,s,f=P.pinkL,d='#F39BC0'){return g(`translate(${x} ${y}) scale(${s})`,pth('M-140,0 L-40,-150 C-30,-162 -20,-162 -10,-150 L40,-80 L70,-110 C78,-118 86,-118 94,-110 L160,0 Z',f,1.8)+fl('M-25,-160 L40,-80 L10,-40 L-20,0 L-60,0 Z',d)+pth('M-62,-118 L-40,-150 C-30,-162 -20,-162 -10,-150 L8,-124 L-8,-112 L-22,-128 L-38,-108 Z',W,1.5)+pth('M60,-100 L70,-110 C78,-118 86,-118 94,-110 L108,-88 L92,-92 L80,-82 Z',W,1.4));}
const swoosh=(d,op=.15,w=70)=>`<path d="${d}" fill="none" stroke="#fff" stroke-opacity="${op}" stroke-width="${w}" stroke-linecap="round"/>`;
const bg=c=>`<rect width="600" height="780" rx="30" fill="${c}"/>`+swoosh('M-60,300 C110,150 260,60 470,-60',.16,80)+swoosh('M640,430 C520,520 470,660 470,860',.12,70);

/* ---------- the beagle: three-quarter, facing right, in dog space ---------- */
const HEAD='M200,362 C194,300 250,262 315,267 C350,270 372,290 386,318 C412,326 446,334 467,346 C483,356 485,385 471,397 C451,413 412,421 382,425 C352,441 312,453 272,449 L263,437 L254,447 L246,431 C216,419 203,394 200,362 Z';
const BLAZE='M318,269 C326,268 333,270 339,275 C342,296 351,313 369,327 L376,342 C358,337 345,328 336,316 C327,301 321,287 318,269 Z';
const MUZ='M382,323 C412,330 446,336 467,346 C483,356 485,385 471,397 C451,413 412,421 382,425 C360,429 342,421 338,405 C335,380 354,350 382,323 Z';
const NOSE='M452,347 C454,332 481,330 489,343 C495,356 487,370 472,370 C460,370 451,360 452,347 Z';
const EAR='M240,292 C199,285 171,320 169,380 C167,441 180,491 206,501 C227,509 241,489 245,461 C251,421 257,361 263,319 C263,303 255,293 240,292 Z';
const EAR2='M300,273 C316,255 345,252 354,266 C348,275 337,280 323,285 Z';
const BODY='M214,418 C188,470 168,545 158,700 L478,700 C470,580 446,494 400,430 C370,448 330,457 290,452 Z';
const CHEST='M296,452 C318,500 328,570 332,700 L430,700 C424,590 404,500 380,440 L372,452 L362,442 L352,456 L342,446 L330,458 L318,449 L308,460 Z';

function eye(x,y,rx,ry,kind,lid){
 if(kind==='happy')return ln(`M${x-rx},${y+3} C${x-rx/2},${y-ry*1.1} ${x+rx/2},${y-ry*1.1} ${x+rx},${y+3}`,2.4)+ln(`M${x-rx*.4},${y+ry+3} C${x},${y+ry+5} ${x+rx*.4},${y+ry+4} ${x+rx*.7},${y+ry+1}`,1.1);
 let s=pth(el(x,y,rx,ry),W,1.6)+dot(x+rx*.3,y+ry*.12,ry*.62)+dot(x+rx*.18,y-ry*.18,ry*.18,W);
 if(kind==='lid')s+=fl(`M${x-rx-3},${y-ry*.05} L${x+rx+3},${y-ry*.3} L${x+rx+3},${y-ry-5} L${x-rx-3},${y-ry-5} Z`,lid)+ln(`M${x-rx-3},${y} C${x-rx/3},${y-ry*.3} ${x+rx/2},${y-ry*.42} ${x+rx+3},${y-ry*.32}`,2);
 if(kind==='up')s=pth(el(x,y,rx,ry),W,1.6)+dot(x+rx*.25,y-ry*.35,ry*.6)+dot(x+rx*.12,y-ry*.55,ry*.18,W);
 return s+ln(`M${x-rx*.55},${y+ry+3} C${x-rx*.1},${y+ry+5} ${x+rx*.4},${y+ry+4} ${x+rx*.75},${y+ry+1}`,1.1);}

function mouth(t){let s=ln('M472,371 C471,380 469,386 465,392',1.6);
 if(t==='open')return s+pth('M465,392 C452,436 418,452 396,440 C384,432 384,416 392,404 C418,410 446,404 465,392 Z','#5A1630',1.7)+fl('M404,434 C410,420 432,416 446,424 C436,442 416,446 404,434 Z',P.pink);
 if(t==='hold')return s+ln('M465,392 C448,402 424,406 402,402 C396,401 391,397 389,391',1.8);
 s+=ln('M465,392 C448,402 424,406 402,402 C396,401 391,397 389,391',1.8);
 if(t==='tongue')s+=pth('M430,402 C426,438 438,464 452,462 C466,460 468,436 460,398 C450,404 440,404 430,402 Z',P.pinkL,1.6)+fl('M450,410 C452,430 454,446 452,456 C460,448 462,430 458,404 Z','#FF9EC0')+ln('M444,412 C445,428 446,442 447,452',1);
 return s;}

function beagle(o={}){let s='';const er=o.earRot||0,bodyC=P.amber;
 if(o.body==='suit'){s+=rim(BODY,P.purpL,-7,4)+pth(BODY,'#F4F2FA')+fl('M400,430 C446,494 470,580 478,700 L430,700 C424,600 410,520 380,446 Z',P.grey)+pth('M192,520 C260,548 380,548 462,512 L470,546 C380,586 256,586 184,556 Z',P.purpL,1.6)+ln('M196,600 C230,640 250,670 256,700 M420,600 C426,640 430,670 430,700',1.3)
   +pth(el(250,630,30),P.purp,1.6)+g('translate(250 630) scale(.36) rotate(-30)',pth(BONE,P.lime,4.4));}
 else if(o.body==='cape'){s+=pth('M206,428 C150,520 120,610 100,700 L520,700 C500,600 470,510 410,428 C380,450 330,460 290,456 C255,454 228,444 206,428 Z',P.purp)+fl('M410,428 C470,510 500,600 520,700 L470,700 C454,600 432,510 392,440 Z',P.purpD)+fl('M206,428 C150,520 120,610 100,700 L130,700 C150,610 176,530 220,446 Z','#A97DFF')
   +pth('M300,454 C318,520 326,600 330,700 L420,700 C414,600 398,520 380,446 Z',W)+pth('M206,426 C180,400 150,392 128,398 C150,420 176,440 210,450 Z M404,426 C440,396 476,390 500,398 C480,424 446,444 398,446 Z',P.pink,1.6);}
 else if(o.body!=='none'){s+=rim(BODY,P.lime,-7,4)+pth(BODY,bodyC)+fl('M400,430 C446,494 470,580 478,700 L436,700 C430,600 414,520 384,446 Z',P.amberD)+pth(CHEST,W,1.6)
   +fl('M396,470 C408,540 416,620 418,700 L430,700 C424,600 410,520 392,456 Z',P.grey)+ln('M330,520 C336,540 336,560 332,578 M356,610 C362,630 362,650 358,668 M226,520 C222,560 218,600 216,640',1.2)
   +fl('M196,470 C184,520 176,580 172,640 L180,640 C186,580 194,520 206,476 Z',W,.7);}
 if(o.collar)s+=pth('M222,434 C280,470 360,470 404,436 L410,462 C360,500 276,498 214,462 Z',o.collar,1.6)+fl('M228,444 C268,468 320,476 360,470 L360,477 C318,483 266,476 224,454 Z',W,.45)+pth(el(318,494,12),P.yel,1.5)+ln('M312,494 L324,494',1.2);
 if(o.bodyAcc)s+=o.bodyAcc;
 if(o.back)s+=o.back;
 let h=g(`rotate(${er} 300 270)`,pth(EAR2,P.ear)+fl('M310,270 C322,262 338,260 346,266 C336,272 324,276 314,278 Z',W,.6));
 h+=rim(HEAD,P.lime,-6,3)+pth(HEAD,bodyC,1.9);
 h+=fl('M205,372 C212,410 236,428 262,436 L250,412 C230,400 214,386 205,372 Z',P.amberD)+fl('M272,449 C312,453 352,441 382,425 C350,436 312,440 286,436 Z',P.amberD);
 h+=fl('M238,292 C262,276 292,268 318,270 C292,280 266,292 248,308 Z',W,.85)+fl('M372,300 C378,306 383,312 386,318 C380,316 376,312 372,300 Z',W,.7);
 h+=pth(BLAZE,W,1.6)+pth(MUZ,W,1.7)+fl('M346,410 C366,420 396,420 424,414 C400,426 368,428 350,420 Z',P.grey);
 for(const [x,y]of[[404,384],[416,393],[400,396],[428,384]])h+=ring(x,y,2.4,1.1);
 h+=ln('M408,346 C420,342 434,342 446,346',1.1)+ln('M262,300 l-6,-8 M276,292 l-4,-9',1.1)+ln('M232,412 l-10,6 M226,396 l-10,3',1.1);
 const e=o.eyes||'lid';
 if(e!=='none')h+=eye(312,328,15,10.5,e,bodyC)+eye(379,317,11,8,e,P.amber)+ln('M296,306 C306,300 318,300 326,304',1.3)+ln('M370,298 C377,295 384,296 389,300',1.2);
 h+=pth(NOSE,K,1.4)+fl('M460,341 C466,334 479,334 485,341 C477,341 468,343 460,347 Z',P.aqua);
 h+=mouth(o.mouth||'smile');
 h+=g(`rotate(${-er*.4} 250 300)`,rim(EAR,P.lime,-6,4)+pth(EAR,P.ear,1.8)+fl('M244,300 C252,306 256,314 257,322 C251,366 246,416 240,458 C238,478 232,494 222,500 C230,470 236,420 240,380 C242,350 244,320 244,300 Z',P.earD)+fl('M186,340 C180,370 178,410 182,450 L188,450 C186,410 188,372 194,344 Z',W,.85)+ln('M210,360 C206,400 206,440 212,470',1.1)+ln('M178,470 l-6,8 M190,488 l-4,10',1.1));
 if(o.acc)h+=o.acc;
 s+=g(`rotate(${o.tilt||0} 300 440)`,h);
 return g(o.t||'translate(-95 10) scale(1.3)',s);}

/* ---------- props, in dog space ---------- */
function heartGlasses(){return ln('M296,322 L246,318',3.4,P.pink)+ln('M296,322 L246,318',1.1)+g('translate(312 330) scale(1.15)',pth(HEART,P.pink,1.5)+fl('M0,9 C-17,-1 -22,-13 -14,-19 C-8,-23 -2,-18 0,-13 C2,-18 8,-23 14,-19 C22,-13 17,-1 0,9 Z',P.lime)+fl('M-12,-14 C-9,-18 -5,-18 -3,-15 C-7,-13 -9,-11 -10,-9 Z',W))
 +ln('M338,326 C346,318 356,316 364,318',3.4,P.pink)+ln('M338,326 C346,318 356,316 364,318',1.1)+g('translate(381 318) scale(.85) rotate(-6)',pth(HEART,P.pink,1.8)+fl('M0,9 C-17,-1 -22,-13 -14,-19 C-8,-23 -2,-18 0,-13 C2,-18 8,-23 14,-19 C22,-13 17,-1 0,9 Z',P.lime));}
function helmetBack(){return pth(el(330,360,168),W,2)+fl('M180,300 C200,240 250,206 310,196 C250,214 210,250 194,300 Z',P.grey)+pth(el(330,360,150),P.aqua,1.8)+fl(el(330,360,150),'#2FD7CE',.0)+fl('M470,330 C480,380 470,430 440,470 C470,430 478,380 470,330 Z',W,.6);}
function helmetFront(){return fl('M220,270 C250,232 300,216 352,220 C310,228 268,246 236,282 Z',W,.85)+fl('M452,300 C462,318 468,336 470,350 C462,340 456,324 452,300 Z',W,.85)+ln('M206,268 C236,226 290,198 350,196',1.2)
 +pth(el(176,380,34,56),W,1.8)+pth(el(178,380,22,38),P.grey,1.5)+ln('M168,350 C164,370 164,392 170,410',1.1)+pth('M206,486 C270,530 390,530 452,486 L462,510 C390,560 266,560 196,510 Z',W,1.7)+fl('M208,500 C270,536 390,536 454,500 L458,508 C390,548 270,548 204,510 Z',P.grey);}
function witchHat(){return g('translate(296 262) rotate(-8)',pth('M-118,6 C-80,-12 80,-14 122,4 C90,22 -80,24 -118,6 Z',P.purp,1.8)+fl('M-110,8 C-70,18 70,18 114,6 C80,20 -76,22 -110,8 Z',P.purpD)
 +pth('M-62,0 C-56,-60 -40,-120 -6,-180 C10,-200 40,-206 60,-190 C40,-188 26,-176 20,-160 C30,-110 52,-50 62,-2 Z',P.purp,1.8)+fl('M20,-160 C30,-110 50,-50 60,-2 L36,0 C30,-50 24,-110 20,-160 Z',P.purpD)+fl('M-50,-6 C-44,-60 -30,-110 -4,-160 C-24,-110 -36,-60 -40,-6 Z','#A97DFF')
 +pth('M-60,-6 C-20,4 30,4 62,-8 L60,-34 C28,-22 -20,-22 -58,-32 Z',P.lime,1.6)+pth('M-8,-34 L14,-34 L14,-8 L-8,-8 Z',P.yel,1.5)+pth('M-2,-28 L8,-28 L8,-14 L-2,-14 Z',P.purp,1.1));}
function daisyEyes(){return daisy(312,326,46,P.pinkL,P.orange,12,8)+daisy(390,312,34,P.pinkL,P.orange,11,-10);}
function headphones(){return pth('M218,330 C214,250 270,210 336,214 C392,218 420,258 418,302',null,14,K)+pth('M218,330 C214,250 270,210 336,214 C392,218 420,258 418,302',null,10.5,P.aqua)+ln('M226,300 C232,252 276,224 330,224',1.4,W)
 +pth('M404,286 C420,282 432,296 430,316 C428,332 416,338 404,330 Z',P.aqua,1.6)
 +g('translate(222 350) rotate(-8)',pth('M-26,-40 C-12,-46 12,-46 22,-38 L24,38 C12,46 -12,46 -26,40 Z',P.aqua,1.8)+fl('M8,-42 L22,-38 L24,38 L10,42 Z',P.aquaD)+pth('M22,-34 C36,-30 40,-14 40,0 C40,16 36,30 22,34 Z',P.pink,1.6)+fl('M-18,-32 L-10,-34 L-10,30 L-18,28 Z',W,.7));}
function shutterShades(){let s=pth('M282,312 C320,304 360,298 402,300 L404,334 C368,340 328,346 288,352 Z',P.aqua,1.8)+ln('M282,316 L244,312',3,P.aqua)+ln('M282,316 L244,312',1);
 for(let i=0;i<4;i++){const y=312+i*9;s+=ln(`M${292} ${y+3+i*.5} L${338} ${y-1}`,3.2,P.blue)+ln(`M${350} ${y-2} L${396} ${y-5}`,3.2,P.blue);}
 return s+ln('M343,306 L345,344',1.6);}
function partyHat(){return g('translate(328 254) rotate(14)',pth('M-46,10 L0,-120 L46,10 C20,20 -20,20 -46,10 Z',P.pink,1.8)+fl('M8,-96 L46,10 C34,14 22,16 12,17 Z',P.pinkD)+dot(-14,-20,6,P.aqua)+dot(14,-50,5,P.lime)+dot(-4,-74,4.5,P.aqua)+dot(18,-6,5,P.yel)+dot(-24,0,4,P.lime)
 +pth(el(0,-124,15),P.aqua,1.6)+fl(el(-4,-128,5),W,.8)+pth('M-50,8 C-20,22 20,22 50,8 L50,20 C20,34 -20,34 -50,20 Z',P.lime,1.5));}
function safariHat(){return g('translate(312 254) rotate(-6)',pth('M-150,22 C-100,-8 100,-8 150,22 C100,40 -100,40 -150,22 Z',P.tan,1.8)+fl('M-140,26 C-80,40 80,40 140,24 C100,44 -100,44 -140,26 Z',P.tanD)
 +pth('M-78,10 C-78,-50 -44,-88 0,-88 C44,-88 78,-50 78,10 C40,18 -40,18 -78,10 Z',P.tan,1.8)+fl('M30,-80 C60,-60 74,-30 78,10 L56,12 C56,-20 48,-56 30,-80 Z',P.tanD)+fl('M-56,-30 C-50,-56 -30,-74 -6,-80 C-30,-66 -44,-50 -50,-28 Z',W,.7)+ln('M0,-88 L0,-60',1.2)
 +pth('M-78,-8 C-40,4 40,4 78,-8 L78,10 C40,20 -40,20 -78,10 Z',P.brown,1.6));}
function binocs(){return ln('M246,452 C262,490 300,506 340,504',3,P.purp)+g('translate(352 506) rotate(-16)',pth('M-34,-22 L-2,-22 L-2,34 L-34,34 Z',P.purp,1.7)+pth('M6,-22 L38,-22 L38,34 L6,34 Z',P.purp,1.7)+pth('M-6,-4 L10,-4 L10,12 L-6,12 Z',P.purpD,1.4)
 +pth(el(-18,38,16,7),P.aqua,1.5)+pth(el(22,38,16,7),P.aqua,1.5)+fl('M-28,-16 L-24,-16 L-24,26 L-28,26 Z',W,.6)+fl('M12,-16 L16,-16 L16,26 L12,26 Z',W,.6));}

/* ---------- scene pieces, in card space ---------- */
function umbrella(x,y,s){return g(`translate(${x} ${y}) scale(${s})`,ln('M0,-110 L44,190',4.5)+ln('M0,-110 L44,190',2.6,W)
 +pth('M-150,-50 C-120,-150 80,-190 150,-110 C110,-110 80,-100 60,-80 C30,-110 -10,-110 -40,-80 C-70,-100 -110,-90 -150,-50 Z',W,1.8)
 +fl('M-150,-50 C-130,-110 -60,-150 -14,-158 C-40,-130 -50,-110 -40,-80 C-70,-100 -110,-90 -150,-50 Z',P.aqua)+fl('M-14,-158 C40,-168 110,-150 150,-110 C110,-110 80,-100 60,-80 C40,-104 0,-120 -14,-158 Z',P.pink)
 +ln('M-150,-50 C-120,-150 80,-190 150,-110 C110,-110 80,-100 60,-80 C30,-110 -10,-110 -40,-80 C-70,-100 -110,-90 -150,-50 Z',1.8)+ln('M-14,-158 C-40,-130 -50,-110 -40,-80 M-14,-158 C0,-120 40,-104 60,-80',1.4)+pth(el(-12,-160,7),P.yel,1.4));}
function icecream(x,y,s,r){return g(`translate(${x} ${y}) rotate(${r}) scale(${s})`,pth('M-40,0 L40,0 L4,120 C2,126 -2,126 -4,120 Z',P.amber,1.7)+fl('M10,0 L40,0 L6,112 Z',P.amberD)+ln('M-30,20 L26,58 M-20,46 L18,74 M24,16 L-26,54 M14,48 L-14,72',1.1)
 +pth('M-52,0 C-60,-30 -30,-56 -4,-50 C10,-80 54,-72 52,-36 C66,-20 56,4 40,2 C30,14 14,4 6,10 C-6,16 -20,6 -28,12 C-40,14 -50,10 -52,0 Z',P.pink,1.8)+fl('M-40,-20 C-36,-36 -20,-44 -8,-40 C-24,-36 -32,-28 -36,-14 Z',W,.8)
 +pth('M-30,-58 C-34,-90 4,-104 22,-82 C44,-92 62,-66 46,-48 C30,-40 -10,-40 -30,-58 Z',P.aqua,1.6)+dot(-20,-14,2.4,P.yel)+dot(14,-22,2.4,P.lime)+dot(30,-8,2.4,P.blue)+dot(-4,-28,2.4,W)
 +pth(el(10,-104,11),P.orange,1.5)+ln('M12,-114 C16,-128 26,-132 30,-134',1.4)+fl(el(6,-108,3.5),W,.8));}
function ufo(x,y,s){return g(`translate(${x} ${y}) scale(${s})`,fl('M-50,20 L50,20 L110,320 L-110,320 Z',P.lime)+fl('M-36,20 L36,20 L84,320 L-84,320 Z',W)+ln('M-50,20 L-110,320 M50,20 L110,320',1.4)+bone(-8,140,-24,.5)+bone(10,240,14,.62)
 +pth('M-40,-30 C-36,-70 36,-70 40,-30 Z',P.aqua,1.8)+fl('M-24,-48 C-16,-60 0,-62 10,-58 C-2,-54 -14,-48 -22,-40 Z',W,.8)
 +pth('M-130,-6 C-110,-40 110,-40 130,-6 C110,14 -110,14 -130,-6 Z',P.lime,1.8)+pth('M-128,0 C-100,22 100,22 128,0 L120,14 C90,30 -90,30 -120,14 Z',P.purp,1.6)+pth('M-34,18 L34,18 L28,34 L-28,34 Z',P.aqua,1.5)
 +[-84,-42,0,42,84].map(i=>pth(el(i,-10+Math.abs(i)*.04,7),P.aqua,1.3)).join(''));}
function planet(x,y,r){const B=`M${-r*2.1},0 A${r*2.1},${r*.55} 0 0,1 ${r*2.1},0`,F=`M${r*2.1},0 A${r*2.1},${r*.55} 0 0,1 ${-r*2.1},0`;
 return g(`translate(${x} ${y}) rotate(-16)`,pth(B,null,15,K)+pth(B,null,11,P.aqua)
 +pth(el(0,0,r),P.purp,1.8)+fl(`M${-r*.96},-16 C${-r/2},-36 0,-2 ${r*.98},-26 L${r},-8 C0,18 ${-r/2},-14 ${-r},6 Z`,P.purpL)+fl(`M${-r*.9},30 C${-r/2},16 0,42 ${r*.92},22 L${r*.82},40 C0,58 ${-r/2},36 ${-r*.76},50 Z`,P.purpL)
 +ln(`M${-r*.7},-14 C${-r*.3},-28 0,-4 ${r*.5},-22 M${-r*.6},30 C${-r*.2},20 ${r*.2},40 ${r*.7},26`,1.1)+fl(`M${-r*.6},${-r*.5} C${-r*.4},${-r*.75} ${-r*.1},${-r*.85} ${r*.1},${-r*.85} C${-r*.2},${-r*.7} ${-r*.4},${-r*.6} ${-r*.5},${-r*.38} Z`,W,.7)
 +pth(F,null,15,K)+pth(F,null,11,P.aqua)+ln(`M${r*1.8},${r*.22} A${r*2},${r*.46} 0 0,1 ${-r*1.2},${r*.42}`,1.3,W));}
function pumpkin(x,y,s){let lol=pth('M-64,-4 C-60,-90 60,-90 64,-4',null,5,K)+pth('M-64,-4 C-60,-90 60,-90 64,-4',null,2.6,P.purpL);[[-26,P.pink],[0,P.lime],[26,P.aqua]].forEach(([dx,c],i)=>{const h=-34-i%2*8;lol+=ln(`M${dx},-6 L${dx*.8},${h}`,3.4,W)+ln(`M${dx},-6 L${dx*.8},${h}`,1,K)+pth(el(dx*.8,h-10,12),c,1.6)+ln(`M${dx*.8-6},${h-12} C${dx*.8},${h-18} ${dx*.8+7},${h-13} ${dx*.8+4},${h-6}`,1.4,W);});
 return g(`translate(${x} ${y}) scale(${s})`,lol+pth('M-70,-6 C-86,30 -76,86 -30,96 C-10,100 10,100 30,96 C76,86 86,30 70,-6 C40,-16 -40,-16 -70,-6 Z',P.org2,1.8)+fl('M30,-12 C60,0 76,40 60,80 C50,90 40,94 30,96 C50,60 50,20 30,-12 Z','#E85512')
 +ln('M-26,-12 C-40,30 -40,70 -22,96 M26,-12 C40,30 40,70 22,96',1.2)+fl('M-50,26 L-24,22 L-36,44 Z M50,26 L24,22 L36,44 Z',K)+fl('M-50,58 C-30,82 30,82 50,58 C36,64 26,62 20,58 L14,68 L4,60 L-6,68 L-14,60 L-24,66 C-34,60 -42,62 -50,58 Z',K)+fl('M-54,-2 C-64,20 -66,50 -54,76 C-60,50 -58,22 -50,0 Z',W,.5));}
function giftBox(){return pth('M130,660 L470,660 L470,800 L130,800 Z',P.aqua,1.9)+fl('M400,660 L470,660 L470,800 L400,800 Z',P.aquaD)+pth('M272,660 L328,660 L328,800 L272,800 Z',P.orange,1.7)+fl('M138,672 L156,672 L156,790 L138,790 Z',W,.6)
 +pth('M110,624 L490,624 L490,668 L110,668 Z',P.aqua,1.9)+fl('M420,624 L490,624 L490,668 L420,668 Z',P.aquaD)+pth('M268,624 L332,624 L332,668 L268,668 Z',P.orange,1.7);}
function paws(){const p=x=>g(`translate(${x} 652)`,pth('M-30,10 C-32,-14 -16,-28 0,-28 C16,-28 32,-14 30,10 Z',W,1.7)+ln('M-10,10 L-10,-4 M10,10 L10,-4',1.2)+fl('M-24,-6 C-20,-18 -10,-24 -2,-24 C-12,-18 -18,-12 -20,-2 Z',P.grey));return p(214)+p(382);}
function starburst(x,y,R,r,n,f,rot=0){let d='';for(let i=0;i<n*2;i++){const a=(rot+i*180/n)*Math.PI/180,rr=i%2?r:R;d+=(i?'L':'M')+(x+Math.sin(a)*rr).toFixed(1)+','+(y-Math.cos(a)*rr).toFixed(1);}return pth(d+'Z',f,1.7);}
function confetti(x,y,c,r){return pth(`M${x},${y} l10,0 l0,20 l-10,0 Z`,c,1.3).replace('<path',`<path transform="rotate(${r} ${x} ${y})"`);}
function note(x,y,s,c=P.lime){return g(`translate(${x} ${y}) scale(${s})`,pth('M0,0 L0,-66 L46,-78 L46,-12',null,4.6)+pth('M0,-66 L46,-78 L46,-62 L0,-50 Z',c,1.6)+pth(el(-10,2,13,10),c,1.7)+pth(el(36,-10,13,10),c,1.7));}
function balloon(x,y,s){return g(`translate(${x} ${y}) scale(${s})`,ln('M-40,40 L-22,96 M40,40 L22,96 M-12,58 L-10,96 M12,58 L10,96',1.3)+pth('M-26,96 L26,96 L22,128 L-22,128 Z',P.brown,1.7)+fl('M-26,104 L26,104 L25,110 L-25,110 Z',W,.4)
 +pth('M0,-120 C70,-120 96,-60 80,-10 C70,22 40,48 20,58 L-20,58 C-40,48 -70,22 -80,-10 C-96,-60 -70,-120 0,-120 Z',P.blueL,1.8)+fl('M0,-120 C-36,-110 -50,-50 -40,0 C-34,30 -24,48 -20,58 C-40,48 -70,22 -80,-10 C-96,-60 -70,-120 0,-120 Z',P.lime)+fl('M0,-120 C36,-110 50,-50 40,0 C34,30 24,48 20,58 C40,48 70,22 80,-10 C96,-60 70,-120 0,-120 Z',P.lime)
 +ln('M0,-120 C-36,-110 -50,-50 -40,0 C-34,30 -24,48 -20,58 M0,-120 C36,-110 50,-50 40,0 C34,30 24,48 20,58',1.4)+fl('M-64,-60 C-60,-90 -40,-108 -20,-112 C-40,-96 -52,-80 -56,-56 Z',W,.75));}
function fence(y){let s='';for(let i=0;i<9;i++){const x=-6+i*70;s+=pth(`M${x},${y+180} L${x},${y+20} L${x+26},${y} L${x+52},${y+20} L${x+52},${y+180} Z`,P.purpL,1.7)+fl(`M${x+38},${y+12} L${x+52},${y+20} L${x+52},${y+180} L${x+38},${y+180} Z`,'#9A6CF0');}
 return pth(`M-10,${y+60} L610,${y+60} L610,${y+84} L-10,${y+84} Z`,P.purpL,1.7)+s;}
function rainbow(x,y,R){const cs=[P.pink,P.orange,P.yel,P.lime,P.aqua,P.blueL];let s='';cs.forEach((c,i)=>{const r=R-i*14;s+=pth(`M${x-r},${y} A${r},${r} 0 0,1 ${x+r},${y}`,null,15,K)+pth(`M${x-r},${y} A${r},${r} 0 0,1 ${x+r},${y}`,null,12,c);});return s;}

/* ---------- the seven cards ---------- */
function card(i,c){SEED=13+i*7;const id='c'+i;
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 780" width="600" height="780"><defs><clipPath id="${id}"><rect width="600" height="780" rx="30"/></clipPath></defs><g clip-path="url(#${id})">${bg(c.bg)}${c.back||''}${beagle(c.dog)}${c.front||''}</g>${c.out||''}</svg>`;}
const CARDS=[
 {name:'Beach day',bg:P.orange,
  back:cloud(130,170,1.1,P.lime)+cloud(470,120,.85,P.lime)+star(90,300,10)+star(540,250,8)+star(300,90,7)+umbrella(470,330,.9)
   +pth('M0,560 C80,548 140,566 210,556 C280,546 340,566 420,556 C500,546 560,562 600,556 L600,700 L0,700 Z',P.aqua,1.8)+ln('M30,600 C70,592 100,602 140,596 M440,604 C480,596 520,606 560,598',1.4,W)+pth('M0,650 C120,630 260,640 380,632 C470,626 540,640 600,632 L600,780 L0,780 Z',P.sand,1.8)+fl('M0,690 C160,676 320,684 600,672 L600,700 C320,712 160,704 0,716 Z','#FFC24A'),
  dog:{eyes:'none',mouth:'tongue',collar:P.aqua,tilt:-4,acc:heartGlasses()},front:icecream(118,600,1.15,-12)},
 {name:'Space trip',bg:P.blue,
  back:pth('M-20,250 C40,190 80,250 130,200 C180,150 220,230 280,180 C340,130 380,220 440,170 C500,120 560,190 620,150',null,46,P.aqua)+ln('M-20,240 C40,180 80,240 130,190 C180,140 220,220 280,170 C340,120 380,210 440,160 C500,110 560,180 620,140',2.4,P.lime)+ufo(140,90,.62)
   +[[60,330,10],[540,360,12],[320,60,9],[560,620,8],[40,640,9],[250,150,6]].map(a=>star(...a,W,false)).join('')+dot(80,120,8,P.purpL)+dot(520,520,9,P.aqua)+dot(480,60,6,P.lime)+dot(30,460,7,W),
  dog:{eyes:'lid',mouth:'smile',body:'suit',back:helmetBack(),acc:helmetFront(),tilt:-3},out:planet(468,140,58)},
 {name:'Halloween',bg:P.orange,
  back:pth('M500,70 C440,80 410,150 440,200 C470,250 540,250 570,210 C530,220 490,190 486,150 C482,110 510,80 500,70 Z',P.lime,1.8)+fl('M496,90 C470,110 462,150 476,180 C468,150 474,116 496,90 Z',W,.6)+bat(110,120,1.2,-10)+bat(240,60,.8,12)+bat(530,330,.9,-6)+bat(70,380,.7,8)+star(400,60,8)+star(60,250,7),
  dog:{eyes:'lid',mouth:'smile',body:'cape',acc:witchHat(),tilt:-2},front:pumpkin(400,660,1.3),out:bat(560,40,.9,-14)},
 {name:'Nature',bg:P.sky,
  back:rainbow(150,300,120)+cloud(90,300,.9,P.aqua)+cloud(220,300,.75,P.aqua)+pth(el(500,110,46),P.yel,1.8)+fl(el(486,96,18),W,.6)+mountain(160,560,1.4)+mountain(460,560,1.2,'#FFD3E6')
   +pine(60,560,1)+pine(120,580,.8)+pine(540,570,.95)+pine(480,590,.7)+fl('M0,540 C150,520 450,520 600,540 L600,780 L0,780 Z',P.green)+ln('M0,540 C150,520 450,520 600,540',1.8),
  dog:{eyes:'none',mouth:'tongue',collar:P.orange,tilt:3,acc:daisyEyes()},
  front:leaf(40,700,-40,1.3)+leaf(110,760,-70,1.4)+leaf(560,700,-140,1.3)+leaf(480,770,-110,1.4)+daisy(90,650,40,P.blueL,P.yel,9,6)+daisy(520,640,34,P.blueL,P.yel,9,-8)+daisy(250,740,26,W,P.yel,9,0)},
 {name:'Music',bg:P.purp,
  back:rainbow(300,300,170)+note(90,150,1)+note(500,110,.8,P.aqua)+note(530,330,.7)+heart(110,330,.9)+heart(480,230,.7,P.pinkL,10)+star(300,70,9)+star(60,500,7)+star(560,480,8),
  dog:{eyes:'happy',mouth:'open',collar:P.lime,tilt:-6,earRot:-8,acc:headphones()},out:note(560,40,.7,P.aqua)},
 {name:'Surprise gift',bg:P.lime,
  back:starburst(300,330,300,190,14,P.purp,6)+starburst(300,330,220,150,14,P.aqua,18)+star(80,90,10)+star(520,80,9)+[[100,200,P.pink,20],[480,180,P.blue,-30],[60,420,P.purp,40],[540,420,P.pink,-10],[200,90,P.aqua,60],[400,60,P.purp,-40]].map(a=>confetti(...a)).join(''),
  dog:{eyes:'none',mouth:'smile',collar:P.purp,tilt:3,acc:shutterShades()+partyHat()},front:paws()+giftBox(),out:bone(520,40,-20,.8,W)+g('translate(92 640) rotate(-24)',pth('M-80,-20 L80,-20 L80,20 L-80,20 Z',P.aqua,1.8)+pth('M-14,-20 L14,-20 L14,20 L-14,20 Z',P.orange,1.6)+pth('M0,-20 C-20,-50 -44,-40 -34,-20 Z M0,-20 C20,-50 44,-40 34,-20 Z',P.orange,1.6))},
 {name:'Explorer',bg:P.pink,
  back:cloud(110,150,1,P.lime)+cloud(420,330,.6,P.lime)+balloon(470,180,.9)+star(300,80,9)+star(60,330,7)+star(560,420,8)+heart(70,520,.8,P.lime),
  dog:{eyes:'up',mouth:'smile',tilt:-6,bodyAcc:binocs(),acc:safariHat()},front:fence(650)+daisy(90,740,24,W,P.yel)+daisy(520,740,26,W,P.yel)+leaf(20,690,-60,.8)+leaf(560,700,-120,.8)}
];
const SVGS=CARDS.map((c,i)=>({name:c.name,svg:card(i,c)}));
if(typeof module!=='undefined')module.exports=SVGS;
