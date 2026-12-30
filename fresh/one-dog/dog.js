/* ICA OLA – the one beagle. Built on the Surprise gift dog: round head, long floppy ears
   that reach just below the chin, white blaze into a cream muzzle, small black nose.
   Head is 196 units wide in dog space; every card only scales it.
   Line style from the reference: thin even dark lines, flat fills, flat shade shapes,
   white glints, jagged fur edges. */
const K='#1B1B1D';
const C={tan:'#E5A451',tanH:'#FFC779',tanD:'#C8843A',ear:'#935033',earH:'#BF794B',earD:'#6E3720',
 cream:'#FFFCED',creamD:'#EADFC4',wh:'#FFFFFF',nose:'#19191B',noseH:'#61616B',pink:'#FF779D',pinkL:'#FFB3C8',mouth:'#3A2324'};
let SW=2.2;
const pth=(d,f,w=SW,c=K)=>`<path d="${d}" fill="${f||'none'}" stroke="${c}" stroke-width="${+w.toFixed(2)}" stroke-linejoin="round" stroke-linecap="round"/>`;
const fl=(d,f,op)=>`<path d="${d}" fill="${f}"${op?` opacity="${op}"`:''}/>`;
const ln=(d,w=SW*.62,c=K)=>pth(d,null,w,c);
const g=(t,s)=>`<g transform="${t}">${s}</g>`;
const el=(x,y,rx,ry=rx)=>`M${x-rx},${y}a${rx},${ry} 0 1,0 ${2*rx},0a${rx},${ry} 0 1,0 ${-2*rx},0Z`;
const dot=(x,y,r,f=K)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;

/* ---------- front view parts ---------- */
const HEAD='M0,-98 C60,-98 98,-60 98,-4 C98,30 88,58 70,76 L77,85 L61,85 C44,94 22,98 0,98 C-22,98 -44,94 -61,85 L-77,85 L-70,76 C-88,58 -98,30 -98,-4 C-98,-60 -60,-98 0,-98 Z';
const FACE='M-9,-97 C-3,-98 3,-98 9,-97 C11,-62 14,-34 22,-18 C50,-16 78,2 84,32 C88,62 56,92 0,94 C-56,92 -88,62 -84,32 C-78,2 -50,-16 -22,-18 C-14,-34 -11,-62 -9,-97 Z';
const EAR='M-68,-74 C-108,-82 -138,-52 -146,-2 C-152,44 -142,90 -114,104 C-94,112 -78,98 -76,72 C-74,32 -72,-18 -62,-54 Z';
const NOSE='M-21,8 C-21,-2 21,-2 21,8 C21,20 9,29 0,29 C-9,29 -21,20 -21,8 Z';
const HEART='M0,16 C-26,0 -34,-20 -22,-28 C-12,-34 -3,-27 0,-20 C3,-27 12,-34 22,-28 C34,-20 26,0 0,16 Z';

function ear(side,rot=0){ // side -1 = viewer's left, 1 = right
  const inner=fl('M-120,-40 C-130,0 -130,50 -118,88 C-110,96 -100,92 -98,84 C-110,46 -112,0 -106,-36 Z',C.earH)
   +fl('M-77,70 C-79,30 -77,-16 -67,-52 L-62,-54 C-72,-18 -74,32 -76,72 Z',C.earD)
   +ln('M-96,-18 C-104,22 -104,60 -96,92')+ln('M-134,-12 C-138,12 -138,38 -134,58',SW*.8,'#E6B386')
   +ln('M-128,92 l-6,8 M-112,104 l-2,9',SW*.55);
  return g(`scale(${side<0?1:-1} 1) rotate(${rot} -68 -66)`,pth(EAR,C.ear)+inner);}

function eyes(kind,look=0){
  if(kind==='none')return '';
  let s='';
  for(const x of[-40,40]){const cx=x+look;
    if(kind==='happy'){s+=ln(`M${x-13},${-20} C${x-8},${-34} ${x+8},${-34} ${x+13},${-20}`,SW*1.35);continue;}
    s+=pth(el(cx,-26,10.5,12.5),K,SW*.7)+dot(cx-3.5,-31,3.6,C.wh)+dot(cx+3,-21,1.6,C.wh);
    if(kind==='side')s+=fl(`M${x-14},-41 L${x+14},-41 L${x+14},-27 C${x+6},-30 ${x-6},-30 ${x-14},-26 Z`,C.tan)+ln(`M${x-13},-26 C${x-6},-30 ${x+6},-30 ${x+13},-27`,SW*.9);
  }
  s+=ln('M-52,-48 C-46,-52 -36,-52 -30,-49')+ln('M30,-49 C36,-52 46,-52 52,-48');
  return s;}

function mouth(kind){
  let s='';
  if(kind==='sing')return pth('M-30,34 C-28,74 28,74 30,34 C18,43 6,43 0,37 C-6,43 -18,43 -30,34 Z',C.mouth)
     +fl('M-19,60 C-10,51 10,51 19,60 C11,69 -11,69 -19,60 Z',C.pink)+ln('M0,29 L0,37');
  s+=ln('M0,29 L0,37')+ln('M-28,33 C-20,45 -6,45 0,37 C6,45 20,45 28,33',SW*.85);
  if(kind==='tongue')s+=pth('M-11,40 C-12,60 -6,70 0,70 C6,70 12,60 11,40 C6,43 -6,43 -11,40 Z',C.pink,SW*.8)
     +fl('M-7,46 C-8,56 -5,63 -2,65 C-3,56 -3,50 -2,44 Z',C.pinkL)+ln('M0,45 L0,60',SW*.5);
  return s;}

function freckles(){return [[-34,22],[-43,30],[-31,35],[34,22],[43,30],[31,35]].map(([x,y])=>dot(x,y,1.9)).join('');}

function head(o){
  let s='';
  s+=pth(HEAD,C.tan);
  s+=fl('M-70,-60 C-60,-84 -34,-94 -14,-94 C-40,-84 -58,-68 -64,-48 Z',C.tanH)+fl('M70,-56 C90,-30 94,10 86,40 C80,18 76,-20 62,-50 Z',C.tanD);
  s+=ln('M-56,-78 C-46,-88 -32,-93 -20,-95',SW*.9,C.wh);
  s+=pth(FACE,C.cream);
  s+=fl('M-5,-90 C-2,-91 1,-91 3,-90 C4,-62 6,-40 10,-26 L-12,-24 C-9,-42 -7,-64 -5,-90 Z',C.wh);
  s+=fl('M-72,58 C-40,84 40,84 72,58 C52,86 26,93 0,93 C-26,93 -52,86 -72,58 Z',C.creamD);
  s+=ln('M-86,62 l-9,6 M-80,72 l-6,8 M86,62 l9,6 M80,72 l6,8',SW*.55)+ln('M-30,-84 l-2,-7 M30,-84 l2,-7',SW*.5);
  s+=eyes(o.eyes||'dot',o.look||0);
  s+=freckles();
  s+=pth(NOSE,C.nose,SW*.8)+fl(el(-6,5,7,3),C.noseH);
  s+=mouth(o.mouth||'smile');
  return s;}

function body(b,bib=true){
  return pth(`M-58,70 C-84,104 -100,150 -102,${b} L102,${b} C100,150 84,104 58,70 Z`,C.tan)
   +fl(`M70,92 C90,132 100,182 102,${b} L86,${b} C86,182 80,132 62,98 Z`,C.tanD)
   +fl(`M-76,112 C-90,152 -95,202 -95,${b} L-85,${b} C-85,202 -81,152 -69,118 Z`,C.tanH)
   +(bib?pth('M-38,84 C-47,122 -47,162 -37,202 L-25,188 L-20,228 L-8,208 L0,242 L8,208 L20,228 L25,188 L37,202 C47,162 47,122 38,84 Z',C.cream,SW*.85)
   +fl('M-28,96 C-34,126 -34,160 -28,186 L-22,180 C-26,156 -26,126 -22,100 Z',C.wh)
   +fl('M26,100 C32,130 32,164 28,190 L34,196 C40,166 40,128 32,98 Z',C.creamD)
   :'')+ln('M-70,160 l-6,10 M-64,182 l-5,9 M68,170 l6,10',SW*.55);}

/* the whole dog, front view. o: cx,cy,s,tilt,b(body bottom in dog units),eyes,mouth,look,earRot,acc,under,over */
function beagle(o){
  SW=2.2/o.s;
  const er=o.earRot||0;
  const F=v=>typeof v==='function'?v():(v||'');
  let h=(o.noEars?'':ear(-1,er)+ear(1,er))+F(o.under)+head(o)+F(o.acc);
  let s=(o.b?body(o.b):'')+g(`rotate(${o.tilt||0} 0 80)`,h)+F(o.over);
  return g(`translate(${o.cx} ${o.cy}) scale(${o.s})`,s);}

/* paw seen from the front, toes down; used for resting and holding */
function paw(x,y,r=0,sc=1){return g(`translate(${x} ${y}) rotate(${r}) scale(${sc})`,
  pth('M-27,10 C-29,-14 -15,-26 0,-26 C15,-26 29,-14 27,10 C18,17 -18,17 -27,10 Z',C.cream)
  +fl('M12,-20 C22,-12 26,0 24,10 C20,12 16,13 12,14 C16,4 16,-8 12,-20 Z',C.creamD)
  +ln('M-9,14 L-9,1 M9,14 L9,1',SW*.7)+fl('M-20,-8 C-18,-16 -12,-21 -5,-22 C-12,-16 -16,-10 -17,-4 Z',C.wh));}
/* a tan foreleg from (x1,y1) to (x2,y2) */
function leg(x1,y1,x2,y2,w=40){const a=Math.atan2(y2-y1,x2-x1)*180/Math.PI,L=Math.hypot(x2-x1,y2-y1),r=w/2;
  return g(`translate(${x1} ${y1}) rotate(${a.toFixed(1)})`,pth(`M0,${-r} L${L},${-r} A${r},${r} 0 0,1 ${L},${r} L0,${r} A${r},${r} 0 0,1 0,${-r} Z`,C.tan)
   +fl(`M6,${r-9} L${L-4},${r-9} L${L-4},${r-2} L6,${r-2} Z`,C.tanD)+fl(`M8,${-r+4} L${L-10},${-r+4} L${L-10},${-r+9} L8,${-r+9} Z`,C.tanH));}

/* ---------- other views, for the model sheet ---------- */
function threeQuarter(){ // turned towards viewer's right
  let s=g('translate(-34 4) scale(.84)',ear(1,0));
  s+=g('translate(14 0)',body(250));
  s+=`<clipPath id="qh"><path d="${HEAD}"/></clipPath>`+pth(HEAD,C.tan)+fl('M-70,-60 C-60,-84 -34,-94 -14,-94 C-40,-84 -58,-68 -64,-48 Z',C.tanH);
  s+=`<g clip-path="url(#qh)">${g('translate(20 0)',pth(FACE,C.cream)+fl('M-5,-90 C-2,-91 1,-91 3,-90 C4,-62 6,-40 10,-26 L-12,-24 C-9,-42 -7,-64 -5,-90 Z',C.wh)+fl('M-72,58 C-40,84 40,84 72,58 C52,86 26,93 0,93 C-26,93 -52,86 -72,58 Z',C.creamD))}</g>`+pth(HEAD,null);
  s+=pth(el(-18,-26,10.5,12.5),K,SW*.7)+dot(-21.5,-31,3.6,C.wh)+pth(el(58,-26,8.5,11.5),K,SW*.7)+dot(55.5,-31,3,C.wh)+ln('M-30,-48 C-24,-52 -14,-52 -8,-49')+ln('M48,-49 C53,-52 61,-51 66,-47');
  s+=g('translate(26 0)',freckles()+pth(NOSE,C.nose,SW*.8)+fl(el(-6,5,7,3),C.noseH)+mouth('smile'));
  s+=ear(-1,0);
  return s;}
function side(){ // profile facing right, short muzzle
  let s=pth('M-128,236 C-168,206 -186,148 -170,96 C-164,84 -150,86 -152,100 C-162,146 -148,194 -114,220 Z',C.tan)+pth('M-170,96 C-178,74 -166,58 -154,64 C-146,70 -147,86 -152,100 C-156,92 -162,90 -170,96 Z',C.wh,SW*.8);
  s+=pth('M-30,70 C-96,96 -138,170 -140,250 C-142,300 -116,330 -80,330 L84,330 C94,288 86,196 74,124 C66,96 48,80 26,76 Z',C.tan)+fl('M-122,280 C-110,250 -80,236 -46,240 C-80,250 -104,266 -112,300 Z',C.tanD)+ln('M-96,300 C-80,262 -50,246 -20,250');
  s+=pth('M26,76 C48,80 66,96 74,124 C80,164 84,204 84,244 L66,232 L70,208 L54,214 L58,182 L40,188 C44,150 42,108 26,76 Z',C.cream,SW*.85);
  s+=leg(54,200,56,312,38)+paw(56,318,0,.9);
  s+=pth('M-92,2 C-92,-60 -50,-98 6,-98 C50,-98 78,-74 86,-40 C108,-36 128,-20 132,4 C136,30 122,48 98,52 C84,72 56,86 20,90 C-30,94 -92,64 -92,2 Z',C.tan)+fl('M-70,-50 C-60,-76 -34,-92 -10,-94 C-36,-82 -54,-66 -62,-44 Z',C.tanH);
  s+=pth('M58,-34 C90,-38 124,-22 132,4 C136,30 122,48 98,52 C84,72 56,86 24,90 C34,56 40,16 58,-34 Z',C.cream);
  s+=fl('M18,-97 C30,-97 40,-94 46,-90 C58,-64 66,-48 86,-40 L74,-28 C56,-40 40,-60 18,-97 Z',C.wh)+ln('M18,-97 C40,-60 56,-40 74,-28');
  s+=pth(el(40,-28,9,11.5),K,SW*.7)+dot(37,-33,3.2,C.wh)+ln('M30,-48 C36,-52 46,-52 52,-48');
  s+=pth('M120,-12 C130,-20 146,-14 146,0 C146,12 136,17 126,13 C116,7 114,-6 120,-12 Z',C.nose,SW*.8)+fl(el(132,-8,6,2.5),C.noseH);
  s+=ln('M140,15 C132,30 116,36 100,32 C96,31 93,28 92,24',SW*.85)+[[100,10],[110,18],[96,22]].map(([x,y])=>dot(x,y,1.9)).join('');
  s+=pth('M-6,-78 C-40,-84 -62,-56 -62,-10 C-62,40 -52,90 -26,104 C-6,114 10,98 10,74 C10,30 12,-20 18,-60 C16,-72 8,-78 -6,-78 Z',C.ear)+fl('M-50,-30 C-56,10 -54,56 -40,90 C-34,94 -28,90 -28,84 C-38,50 -40,10 -36,-26 Z',C.earH)+ln('M-14,-20 C-20,20 -20,60 -12,92');
  return s;}
function back(){
  let s=body(250,false)+ln('M0,90 L0,240',SW*.7)+fl('M4,92 C10,140 12,190 10,250 L30,250 C30,190 24,140 14,96 Z',C.tanD);
  s+=pth('M-8,250 C-60,244 -96,220 -110,186 C-114,174 -100,168 -96,178 C-84,206 -54,226 -4,232 Z',C.tan)+pth('M-110,186 C-122,170 -114,152 -100,156 C-92,160 -92,172 -96,178 C-100,174 -104,178 -110,186 Z',C.wh,SW*.8);
  s+=pth(HEAD,C.tan)+fl('M-70,-60 C-60,-84 -34,-94 -14,-94 C-40,-84 -58,-68 -64,-48 Z',C.tanH)+fl('M70,-56 C90,-30 94,10 86,40 C80,18 76,-20 62,-50 Z',C.tanD);
  s+=g('scale(-1 1)',g('scale(-1 1)',ear(-1,0)))+ear(1,0);
  return s;}

if(typeof module!=='undefined')module.exports={beagle,paw,leg,threeQuarter,side,back,C,HEART,el,pth,fl,ln,g,dot};
