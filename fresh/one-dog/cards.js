/* the seven cards: which old dog layers go, and the new dog that replaces them (card coords 720x900) */
const svg=inner=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 900" width="720" height="900">${inner}</svg>`;
const lc=(d,w,c)=>pth(d,null,w+2.4)+pth(d,null,w,c); // coloured line with a dark outline
function heartGlasses(){let s=lc('M-14,-36 C-6,-42 6,-42 14,-36',3,'#FF3A9D')+lc('M-76,-38 L-100,-44',3,'#FF3A9D')+lc('M76,-38 L100,-44',3,'#FF3A9D');
 for(const x of[-40,40])s+=g(`translate(${x} -28) scale(1.15)`,pth(HEART,'#FF3A9D',SW/1.15)+fl('M0,9 C-17,-1 -22,-13 -14,-19 C-8,-23 -2,-18 0,-13 C2,-18 8,-23 14,-19 C22,-13 17,-1 0,9 Z','#C8F139')+fl('M-12,-14 C-9,-18 -5,-18 -3,-15 C-7,-13 -9,-11 -10,-9 Z','#E9FF92')+fl('M-19,-22 C-15,-27 -9,-27 -6,-23 C-11,-22 -15,-19 -17,-16 Z','#FFFFFF',.8));
 return s;}
function flower(x,y,r){let s='';for(let i=0;i<8;i++)s+=g(`translate(${x} ${y}) rotate(${i*45+10})`,pth(el(0,-r*.62,r*.3,r*.42),'#FF81B6',SW*.8)+fl(el(-r*.06,-r*.7,r*.13,r*.22),'#FFB7D6'));
 return s+pth(el(x,y,r*.34),'#FF922F',SW*.8)+fl(el(x-r*.08,y-r*.1,r*.16,r*.1),'#FFD06E')+[[-.12,.08],[.1,.12],[.02,-.02]].map(([a,b])=>dot(x+a*r,y+b*r,1.6,'#B85A10')).join('');}
function shades(){const lens=x=>{let s=fl(`M${x-42},-46 L${x+42},-46 L${x+40},-8 C${x+40},-4 ${x+36},-2 ${x+32},-2 L${x-32},-2 C${x-36},-2 ${x-40},-4 ${x-40},-8 Z`,'#246BDD');
  for(let i=0;i<4;i++)s+=fl(`M${x-40},${-42+i*10} L${x+40},${-42+i*10} L${x+40},${-37+i*10} L${x-40},${-37+i*10} Z`,'#86EDC2');return s;};
 return lc('M-104,-38 L-122,-44',3,'#86EDC2')+lc('M104,-38 L122,-44',3,'#86EDC2')
  +pth('M-106,-52 L106,-52 C110,-52 112,-50 111,-46 L107,-6 C106,0 102,3 96,3 L14,3 C8,3 6,-1 4,-7 L0,-14 L-4,-7 C-6,-1 -8,3 -14,3 L-96,3 C-102,3 -106,0 -107,-6 L-111,-46 C-112,-50 -110,-52 -106,-52 Z','#86EDC2')
  +lens(-52)+lens(52)+pth('M-94,-46 L-10,-46 L-12,-4 L-92,-4 Z M10,-46 L94,-46 L92,-4 L12,-4 Z',null,SW*.7)+fl('M-100,-49 L100,-49 L99,-47 L-99,-47 Z','#C9FFE6');}
function headphones(){return lc('M-104,-6 C-112,-96 -60,-128 0,-128 C60,-128 112,-96 104,-6',13,'#3DE6E0')+ln('M-90,-50 C-80,-100 -44,-118 0,-118',SW*1.6,'#A4FFF1')
 +[-1,1].map(sd=>g(`translate(${sd*106} 6) scale(${sd} 1)`,pth('M-22,-42 C-22,-50 22,-50 22,-42 L22,42 C22,50 -22,50 -22,42 Z','#3DE6E0')+fl('M8,-46 C16,-46 22,-44 22,-38 L22,40 C22,46 16,48 8,48 Z','#207D88')+fl('M-14,-36 L-8,-38 L-8,34 L-14,32 Z','#A4FFF1')+pth('M22,-30 C32,-28 36,-14 36,0 C36,14 32,28 22,30 Z','#207D88',SW*.8))).join('');}
function hat(){return g('rotate(-4)',pth(el(0,-86,148,28),'#D9AB69')+fl('M-140,-80 C-80,-64 80,-64 140,-80 C110,-62 -110,-62 -140,-80 Z','#B88A4E')
 +pth('M-80,-90 C-84,-150 -46,-184 0,-184 C46,-184 84,-150 80,-90 C40,-82 -40,-82 -80,-90 Z','#D9AB69')+fl('M-62,-120 C-58,-152 -34,-172 -8,-176 C-34,-162 -50,-142 -54,-114 Z','#F3D296')+ln('M0,-184 C-6,-164 -6,-140 0,-120')
 +pth('M-80,-108 C-40,-100 40,-100 80,-108 L81,-90 C40,-82 -40,-82 -81,-90 Z','#98633C')+fl('M-78,-104 C-40,-97 40,-97 78,-104 L78,-100 C40,-93 -40,-93 -78,-100 Z','#C28B51')
 +pth('M-148,-86 C-148,-58 148,-58 148,-86 C112,-70 -112,-70 -148,-86 Z','#D9AB69')+fl('M-120,-74 C-60,-64 60,-64 120,-74 C80,-64 -80,-64 -120,-74 Z','#F3D296'));}
function binocs(){let s=pth('M-16,-44 L16,-44 L16,-10 L-16,-10 Z','#269B9A')+fl('M-12,-40 L12,-40 L12,-34 L-12,-34 Z','#86EBDE');
 for(const x of[-40,40])s+=pth(`M${x-32},-46 C${x-32},-58 ${x+32},-58 ${x+32},-46 L${x+32},6 C${x+32},16 ${x-32},16 ${x-32},6 Z`,'#39C8C0')+fl(`M${x-32},-14 L${x+32},-14 L${x+32},6 C${x+32},16 ${x-32},16 ${x-32},6 Z`,'#2CACAA')+fl(`M${x-26},-50 L${x-18},-52 L${x-18},-20 L${x-26},-20 Z`,'#90F0DD')
   +pth(el(x,-14,23,22),'#203F49',SW*.9)+fl(el(x-2,-16,15,14),'#5EADC0')+fl(el(x-8,-22,6,5),'#B2F4EB');
 return s;}
function explorerArms(){return leg(-86,150,-88,-4,42)+leg(86,150,88,-4,42)+paw(-80,-14,-100,1)+paw(80,-14,100,1);}
function sleeve(x1,y1,x2,y2,w){const a=Math.atan2(y2-y1,x2-x1)*180/Math.PI,L=Math.hypot(x2-x1,y2-y1),r=w/2;
 return g(`translate(${x1} ${y1}) rotate(${a.toFixed(1)})`,pth(`M0,${-r} L${L},${-r} C${L+6},${-r} ${L+6},${r} ${L},${r} L0,${r} Z`,'#FFFDF3')+fl(`M4,${r-8} L${L},${r-8} L${L},${r-2} L4,${r-2} Z`,'#DFE9DF')+ln(`M${L*.4},${-r+3} C${L*.5},0 ${L*.45},${r-6} ${L*.4},${r-2}`,1.2));}
function ghostScene(){SW=2.2;let s='';
 const SHEET='M360,256 C440,256 494,300 506,370 C522,382 530,412 516,442 C522,520 548,640 590,760 C598,792 596,826 580,850 C560,836 540,836 520,852 C500,836 478,836 458,852 C438,836 414,836 394,852 C374,836 350,836 330,852 C310,836 286,836 266,852 C246,836 224,836 204,852 C184,836 160,838 140,850 C124,826 122,792 130,760 C172,640 198,520 204,442 C190,412 198,382 214,370 C226,300 280,256 360,256 Z';
 s+=pth(SHEET,'#FFFDF3')+fl('M474,330 C502,380 520,520 556,660 C572,720 586,786 580,848 C566,840 548,840 530,850 C536,760 522,640 496,520 C486,450 484,380 474,330 Z','#DFE9DF')+fl('M252,300 C232,330 226,370 230,402 C240,362 254,332 278,306 Z','#FFFFFF')
  +ln('M246,560 C236,650 232,740 238,836',1.3)+ln('M478,560 C490,650 498,740 498,836',1.3)+ln('M214,372 C222,392 220,420 210,436 M506,372 C498,392 500,420 510,436',1.3);
 s+=pth(el(360,428,116,110),'#302727')+fl('M252,410 C262,350 458,350 468,410 C450,368 270,368 252,410 Z','#655047');
 s+=beagle({cx:360,cy:432,s:1,noEars:true,eyes:'dot',mouth:'smile'});SW=2.2;
 s+=ln('M246,420 C246,360 300,318 360,318 C420,318 474,360 474,420',1.3,'#DFE9DF');
 s+=sleeve(256,560,330,626,46)+sleeve(464,560,390,626,46);
 // bucket: back rim, candies inside, handle, front
 s+=pth(el(360,694,96,20),'#5A2410');
 s+=lc('M298,706 L284,650',2.6,'#FFFFFF')+pth(el(282,640,17),'#FF72AE')+ln('M272,636 C276,628 288,628 290,638 C290,646 280,648 278,640',1.6,'#FFB6D4');
 s+=lc('M422,706 L438,652',2.6,'#FFFFFF')+pth(el(440,642,16),'#46D6CF')+ln('M430,638 C434,630 446,630 448,640 C448,648 438,650 436,642',1.6,'#A0F5E7');
 s+=pth('M340,676 L326,664 L328,690 Z M380,676 L394,664 L392,690 Z','#C5EC45',1.6)+pth(el(360,678,22,14),'#C5EC45')+fl(el(354,673,9,4),'#E4FF8A');
 s+=pth(el(316,688,13,10),'#FF72AE')+pth(el(404,688,12),'#46D6CF')+fl(el(401,684,5,3),'#A0F5E7');
 s+=lc('M266,696 C266,604 454,604 454,696',3,'#FFE2AB');
 s+=pth('M264,694 C264,721 456,721 456,694 C470,744 452,814 360,820 C268,814 250,744 264,694 Z','#FF8A28')
  +fl('M400,712 C440,712 454,700 456,696 C466,746 450,808 380,818 C420,790 428,750 400,712 Z','#E0601C')+fl('M276,714 C266,750 274,790 300,808 C286,780 282,748 288,716 Z','#FFB34D')
  +ln('M310,716 C300,756 304,792 322,814 M410,716 C420,756 416,792 398,814',1.3)+fl('M268,700 C300,712 420,712 452,700 L452,706 C420,718 300,718 268,706 Z','#FFD183')
  +fl('M310,740 L338,736 L324,758 Z M410,740 L382,736 L396,758 Z M352,758 L368,758 L360,768 Z','#272323')
  +fl('M306,778 C330,804 390,804 414,778 C402,782 392,782 386,780 L380,790 L370,782 L360,792 L350,782 L340,790 L334,780 C326,782 316,782 306,778 Z','#272323');
 s+=paw(338,630,-14)+paw(382,630,14);
 return s;}
const CARDS=[
 {id:'3:2',name:'Beach day',rm:['beagle-chest','left-floppy-ear','right-floppy-ear','beagle-head','heart-sunglasses','muzzle-and-smile'],
  dog:()=>beagle({cx:378,cy:272,s:1.28,b:452,eyes:'none',mouth:'tongue',acc:heartGlasses}),
  extra:[{after:'ice-cream-cone',svg:()=>{SW=2.2;return leg(492,648,574,742,46)+paw(586,752,-38,1.28);}}]},
 {id:'3:93',name:'Space trip',parent:'Group 1',rm:['beagle-ears','beagle-head'],
  dog:()=>beagle({cx:375,cy:486,s:1.15,b:150,eyes:'side',look:4,mouth:'smile'})},
 {id:'3:190',name:'Halloween',rm:['ghost-sheet','face-opening','beagle-face','left-ear','right-ear','sleepy-eyes','bucket-handle','beagle-muzzle','candy-sticks','pink-lollipop','aqua-lollipop','lime-lollipop','left-wrapped-candy','right-wrapped-candy','center-sweet','pumpkin-bucket','playful-accents'],
  dog:ghostScene},
 {id:'3:295',name:'Nature',rm:['dog-body','dog-ears','dog-head','left-flower-glasses','right-flower-glasses','dog-smile'],
  dog:()=>beagle({cx:356,cy:427,s:1.34,b:312,eyes:'none',mouth:'tongue',acc:()=>flower(-42,-28,42)+flower(42,-28,42)})},
 {id:'3:402',name:'Music',rm:['dog-body','flying-ears','headphone-band','dog-head','headphone-earcups','headphone-cable'],
  dog:()=>beagle({cx:318,cy:408,s:1.24,b:378,eyes:'happy',mouth:'sing',tilt:-8,earRot:35,acc:headphones}),
  extra:[{after:'retro-microphone',svg:()=>{SW=2.2;return leg(428,650,500,618,44)+paw(514,614,-96,1.24);}}]},
 {id:'3:490',name:'Surprise gift',rm:['dog-body','dog-ears','dog-head','party-sunglasses','resting-paws'],
  dog:()=>beagle({cx:348,cy:380,s:.985,b:240,eyes:'none',mouth:'smile',acc:shades}),
  extra:[{after:'open-box-flaps',svg:()=>{SW=2.2;return paw(262,572,-4,1)+paw(414,568,4,1);}}]},
 {id:'3:575',name:'Explorer',rm:['dog-torso','dog-head','explorer-hat','binocular-bridge','left-binocular','right-binocular','raised-paws'],
  dog:()=>beagle({cx:346,cy:438,s:1.38,b:300,eyes:'none',mouth:'smile',acc:()=>hat()+binocs()+explorerArms()})}
];
const BUILT=CARDS.map(c=>({id:c.id,name:c.name,parent:c.parent,rm:c.rm,dog:svg(c.dog()),extra:(c.extra||[]).map(e=>({after:e.after,svg:svg(e.svg())}))}));
if(typeof module!=='undefined')module.exports=BUILT;
