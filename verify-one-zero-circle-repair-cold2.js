// Independent exact bounded regressions for the real-lift construction.
// rhs is measured in thirds. Bezout coefficients are reconstructed, not assumed.
const test=(ok,msg)=>{if(!ok)throw Error(msg)};
function euclid(a,b){if(!b)return [a,1,0];let [g,x,y]=euclid(b,a%b);return [g,y,x-Math.floor(a/b)*y]}
function prim(c){let v=[1],g=c[0];for(const d of c.slice(1)){let [h,a,b]=euclid(g,d);v=v.map(x=>a*x).concat(b);g=h}return [g,v]}
function verifyLift(max,phases){let blocks=0,targets=0;function gen(rem,min,c){if(!rem){if(c.length<=1)return;const [g,bez]=prim(c);if(g!==1)return;
 const t=c.reduce((a,b)=>a+b);test(bez.reduce((s,v,i)=>s+v*c[i],0)===1,"Bezout");
 for(const rhs of phases){const num=Array.from({length:t+1},(_,i)=>t+i).find(n=>(n-rhs)%3===0); 
 test(num!==undefined,"central numerator");const step=(rhs-num)/3;
 // The exact real xi are (num+3*t*step*bez[i])/(3*t).
 test(c.reduce((s,a,i)=>s+a*(num+3*t*step*bez[i]),0)===rhs*t,"exact target");targets++}
 blocks++;return}for(let x=min;x<=rem;x++)gen(rem-x,x,c.concat(x))}
 for(let total=2;total<=max;total++)gen(total,1,[]);return {blocks,targets}}

const q=24;let configs=0,exceptions=0,twoPair=0;
for(let b=0;b<q;b++)for(let c=b;c<q;c++)for(let d=c;d<q;d++){
 const as=[0,b,c,d];configs++;const counts=as.reduce((m,a)=>(m[a]=(m[a]||0)+1,m),{});const vals=Object.keys(counts).map(Number);
 const isExc=vals.length===2&&counts[0]===2&&counts[vals[1]]===2&&Math.min(vals[1],q-vals[1])>q/3;
 let works=false;
 // Both endpoints of every closed central-time interval lie in this grid;
 // each adjacent open component is covered by its midpoint on a doubled grid.
 for(let a=0;a<2*q;a++){const bad=as.map(x=>(2*x+a)%(2*q)).filter(x=>x<2*q/3||x>4*q/3);
 if(bad.length<2||(bad.length===2&&bad[0]!==bad[1]))works=true}
 test((!works)===isExc,"equal-height shift comparison");exceptions+=+!works;twoPair+=+isExc}
console.log(JSON.stringify({lift:verifyLift(17,[-6,0,9]),circle:{q,configs,exceptions,twoPair}}));
