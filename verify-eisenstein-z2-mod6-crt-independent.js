"use strict";
// Third implementation: direct coordinate even-parity band lift check;
// CRT coefficient enumeration, memoized paired coefficient actions.
const mod=(x,n)=>((x%n)+n)%n,assert=(x,s)=>{if(!x)throw Error(s)},pair=i=>[i%6,(i/6)|0],code=(x,y)=>mod(x,6)+6*mod(y,6),add=(a,b)=>{let x=pair(a),y=pair(b);return code(x[0]+y[0],x[1]+y[1]);};
let lim=x=>{x=mod(x,12);return x>=2&&x<=10};
let good=Array.from({length:36},(_,t)=>Array.from({length:36},(_,d)=>{
 let T=pair(t),D=pair(d);T.push(-T[0]-T[1]);D.push(-D[0]-D[1]);
 let masks=T.map((x,j)=>[0,1].filter(z=>lim(x+D[j]+6*z)&&lim(x-D[j]+6*z)));
 return masks[0].some(a=>masks[1].some(b=>masks[2].includes(a^b)));
}));
assert(good.flat().filter(Boolean).length===610,"exact target table");
let phases=[];for(let x=0;x<6;x++)for(let y=0;y<6;y++){let z=mod(-x-y,6);if(x&&y&&z)phases.push([x,y,z]);}assert(phases.length===20,"deep phases");
// use explicit CRT: a=3*(mod2)+4*(mod3) mod6.
let A=[];for(let pa=0;pa<2;pa++)for(let pb=0;pb<2;pb++)for(let ra=0;ra<3;ra++)for(let rb=0;rb<3;rb++){let a=mod(3*pa+4*ra,6),b=mod(3*pb+4*rb,6);A.push({a,b,par:pa+2*pb,pi:mod(ra+rb,3),id:a+6*b});}
assert(new Set(A.map(x=>x.id)).size===36,"CRT");
const action=Array.from({length:36},()=>Array(20));for(let c of A)for(let i=0;i<20;i++){let [x,y,z]=phases[i];action[c.id][i]=code(c.a*x+c.b*y,c.a*y+c.b*z);}
const one=A.filter(c=>c.pi),zero=A.filter(c=>!c.pi);
const pcache=Array.from({length:36},(_,a)=>Array.from({length:36},(_,b)=>Array.from({length:20},(_,i)=>[action[a][i],action[b][i]])));
function feasible(A,C,B,D){
 for(let [t,d] of pcache[A.id][C.id])for(let [u,v] of pcache[B.id][D.id])if(good[add(t,u)][add(d,v)])return true;
 return false;
}
// Full single-axis classes. Cross group deliberately test both axis orders.
let group=[one.flatMap(a=>zero.map(b=>[a,b])),zero.flatMap(a=>one.map(b=>[a,b]))];
let same=0,cross=0,samebad=0,crossbad=0;
for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let [A,B] of group[i])for(let [C,D] of group[j]){
 if(A.par===C.par&&B.par===D.par)continue;
 let hit=feasible(A,C,B,D);
 if(i===j){same++;if(!hit)samebad++;}else{cross++;if(!hit)crossbad++;}
}
assert(same===155520&&cross===155520&&samebad===432&&crossbad===0,"full case counts");
console.log(JSON.stringify({same,cross,samebad,crossbad}));
// Independent binary action: F4 code low bit constant, high bit omega.
// omega*(a+b omega)=b+(a+b)omega modulo2.
const omg=c=>((c>>1)&1)|(((c&1)^((c>>1)&1))<<1),evalbit=(c,f)=>((c&1)&(f&1))^(((c>>1)&1)&((f>>1)&1));
const half=(c,f)=>code(3*evalbit(c,f),3*evalbit(omg(c),f));
let cases=0,min=1000;
for(let a of one)for(let c of one)for(let b=0;b<4;b++)for(let d=0;d<4;d++){
 if(!(b|d)||a.par===c.par&&b===d)continue;
 let goodCount=0;
 for(let [t,v] of pcache[a.id][c.id])for(let f=0;f<4;f++)if(good[add(t,half(b,f))][add(v,half(d,f))])goodCount++;
 assert(goodCount>0,"dyadic normalized failure");min=Math.min(min,goodCount);cases++;
}
assert(cases===8208&&min===12,"normalized counts");
console.log(JSON.stringify({cases,min}));
console.log("PASS third independent CRT and even-shift character replay");
