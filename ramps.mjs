// ICA OLA colour ramps, 50 to 950. Each brand colour is kept EXACT at the step nearest its own lightness;
// the other steps are generated in OKLCH (same hue, chroma eased towards the light and dark ends).
import fs from 'fs';
export const brand={orange:'#E26B2F',yellow:'#F6E089',lime:'#BCCE17',green:'#2A856C',blue:'#71B2F1',navy:'#003F85',pink:'#F08F92',purple:'#705196',cream:'#FAF0E6'};
export const steps=[50,100,200,300,400,500,600,700,800,900,950];
const L=[.975,.945,.895,.83,.76,.68,.59,.5,.41,.33,.25];
const lin=c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4,gam=c=>c<=.0031308?12.92*c:1.055*c**(1/2.4)-.055;
const hex2ok=h=>{const [r,g,b]=[1,3,5].map(i=>lin(parseInt(h.substr(i,2),16)/255));
 const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
 const LL=.2104542553*l+.793617785*m-.0040720468*s,a=1.9779984951*l-2.428592205*m+.4505937099*s,bb=.0259040371*l+.7827717662*m-.808675766*s;return[LL,Math.hypot(a,bb),Math.atan2(bb,a)]};
const ok2rgb=(LL,C,H)=>{const a=C*Math.cos(H),b=C*Math.sin(H);const l=(LL+.3963377774*a+.2158037573*b)**3,m=(LL-.1055613458*a-.0638541728*b)**3,s=(LL-.0894841775*a-1.291485548*b)**3;
 return[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s]};
const inGamut=v=>v.every(x=>x>=-1e-4&&x<=1+1e-4);
const toHex=v=>'#'+v.map(x=>Math.round(Math.min(1,Math.max(0,gam(Math.min(1,Math.max(0,x)))))*255).toString(16).padStart(2,'0')).join('').toUpperCase();
export const ramps={},base={};
for(const [k,h] of Object.entries(brand)){const [l0,c0,h0]=hex2ok(h);
 let bi=0;L.forEach((x,i)=>{if(Math.abs(x-l0)<Math.abs(L[bi]-l0))bi=i});
 // shift the lightness curve so the brand colour lands exactly on its step
 const Ls=L.map((x,i)=>i===bi?l0:i<bi?x+(l0-L[bi])*(i/bi)*.0+(x>l0?0:0):x);
 ramps[k]={};base[k]=steps[bi];
 steps.forEach((s,i)=>{if(i===bi){ramps[k][s]=h.toUpperCase();return}
  let Li=L[i];if(i<bi&&Li<=l0)Li=l0+(bi-i)*.02;if(i>bi&&Li>=l0)Li=l0-(i-bi)*.03;
  const t=Math.abs(Li-l0)/Math.max(.05,(i<bi?1-l0:l0-.15));let C=c0*(1-Math.min(.92,t*(i<bi?.95:.45)));
  let v=ok2rgb(Li,C,h0);while(!inGamut(v)&&C>0){C-=.002;v=ok2rgb(Li,C,h0)}ramps[k][s]=toHex(v)})}
if(process.argv[1].endsWith('ramps.mjs')){fs.writeFileSync(new URL('./ramps.json',import.meta.url),JSON.stringify({ramps,base},null,1));for(const k in ramps)console.log(k.padEnd(7),'base',base[k],steps.map(s=>ramps[k][s]).join(' '))}
