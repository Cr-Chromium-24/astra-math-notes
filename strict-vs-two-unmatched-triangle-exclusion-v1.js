// Pure ES2022. Labels 0,...,4 around the true robust ring of X. X omits 5, Y omits 0.
// Axis and tangent angles below are units of 30 degrees.
const edges=[[0,1],[1,2],[2,3],[3,4],[4,0]], axes=[0,2,10];
const bits=a=>a.reduce((n,h)=>n|(1<<h),0), has=(m,h)=>!!(m&(1<<h)), sub=(a,b)=>!(a&~b);
const pop=m=>{let n=0;for(;m;m&=m-1)++n;return n};
const proj=(u,v)=>{let d=(u-v+12)%12;return d===3||d===9?0:d<3||d>9?1:-1};
const rim=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]], ctr=[[0,0],[1,0],[0,1],[1,-1]];
const at=Array.from({length:24},(_,i)=>{let c=i/6|0,j=i%6;return ctr.findIndex(p=>p.every((v,d)=>v===ctr[c][d]+rim[j][d]))});
const ring=edges.map(bits), items=Array.from({length:63},(_,i)=>i+1).filter(m=>pop(m)<=3), pairs=items.filter(m=>pop(m)===2);
const adj=Array.from({length:24},()=>[]);
function join(i,j){adj[i].push(j);adj[j].push(i)}
for(let c=0;c<4;c++)for(let j=0;j<6;j++){
 join(6*c+j,6*c+(j+1)%6);
 for(let b=c+1;b<4;b++)if(c!==2||b!==3)join(6*c+j,6*b+j);
}
function packsYY(missZ){
 const result=[];
 for(const th of [3,9])for(const tz of [5,11])for(let iy=0;iy<5;iy++)for(let iz=0;iz<5;iz++){
  if(iy===iz||edges[iy].includes(0)||edges[iz].includes(missZ))continue;
  let t=Array(5).fill(-1);t[iy]=th;t[iz]=tz;
  function roles(c,miss,k){
   return Array.from({length:32},(_,i)=>i).filter(r=>!has(r,miss)&&edges.every((e,j)=>e.includes(miss)||((has(r,e[0])!==has(r,e[1]))===(j===k)))&&
     edges.every((e,j)=>t[j]<0||!proj(t[j],axes[c])||e.every(h=>h===miss||has(r,h)===(proj(t[j],axes[c])>0))));
  }
  for(const r of roles(0,0,iy))for(const s of roles(1,missZ,iz))result.push({t,rs:[r,s],miss:[0,missZ],iy,iz,th,tz});
 }
 return result;
}
function hs(k,miss){
 const [a,b]=edges[k],e=ring[k],out=[[e]];
 for(const h of [0,1,2,3,4,5].filter(h=>h!==a&&h!==b&&h!==miss)){let p=bits([h,a]),q=bits([h,b]);out.push([e,p],[e,q],[e,p,q]);}
 return out;
}

const dot=(v,w)=>2*v[0]*w[0]+v[0]*w[1]+v[1]*w[0]+2*v[1]*w[1];
function chart(P,iso,Y,Z,t){
 const L=[31,62,63^(1<<P.miss[1])],A=[pairs.filter(e=>sub(e,31)&&!ring.includes(e)&&!has(e,iso)),Y,Z],ad=adj.slice(0,18).map(row=>row.filter(v=>v<18));
 const D=at.slice(0,18).map((a,i)=>items.filter(m=>{
  if(a===3)a=-1;
  const c=i/6|0,j=i%6,b=(2*j+3*t+12)%12;
  if(a>=0&&!sub(m,L[a]))return false;
  if(a>=0&&(A[a].some(e=>sub(e,m))||a===0&&pairs.some(e=>sub(e,m)&&!ring.includes(e))))return false;
  if(sub(m,L[c])&&(pop(m)===1||pop(m)===2&&!A[c].includes(m)))return false;
  if(c===0&&sub(m,31)&&pop(m)===3&&ring.filter(e=>sub(e,m)).length>=2)return false;
  if(a===0){let k=P.t.indexOf(b);if(k>=0&&m!==ring[k])return false;
   let kk=c===1?P.iy:P.iz;if(k<0&&(m&ring[kk]&~(1<<iso)))return false;
  }
  if(a>0){
   let r=P.rs[a-1],Q=ctr[a],jv=rim[(j+1)%6].map((d,k)=>d-rim[(j+5)%6][k]);
   let g=Math.sign(dot(Q,jv))*t;if(!g)g=Math.sign(2-dot(Q,rim[j]));
   if(g&&[0,1,2,3,4].some(h=>has(m,h)&&has(r,h)!==(g<0)))return false;
   let k=a===1?P.iy:P.iz;
   for(const h of edges[k])if(has(m,h)&&b===(P.t[k]+(has(r,h)?6:0))%12)return false;
  }
  return true;
 }));
 return {D,L,ad};
}
function localSat(dom,ad,L){
 let q=dom.map((_,i)=>i);for(let n=0;n<q.length;n++){
 let i=q[n],c=i/6|0;if(!dom[i].length)return false;
 for(const j of ad[i].concat(6*c+(i%6+3)%6)){
 let op=(i/6|0)===(j/6|0)&&(i%6+3)%6===j%6;
 let z=dom[j].filter(b=>dom[i].some(a=>op?pop((b|a)&L[c])<=3:!(a&b)));if(!z.length)return false;
 if(z.length<dom[j].length){dom[j]=z;q.push(j)}
 }}
 let i=-1;for(let j=0;j<dom.length;j++)if(dom[j].length>1&&(i<0||dom[i].length>dom[j].length))i=j;
 if(i<0)return true;return dom[i].some(m=>{let w=dom.slice();w[i]=[m];return localSat(w,ad,L)});
}

const pl=(a,b)=>a.map((v,i)=>v+b[i]);
const qq=Array.from({length:36},(_,i)=>{let c=(i%18)/6|0,j=i%6,t=i<18?-1:1,Q=pl(ctr[c],rim[j]);return {c,j,t,Q,o:ctr.slice(0,3).findIndex(q=>q.every((v,k)=>v===Q[k])),b:(2*j+3*t+12)%12}});
function fix(row){
 const {p,iso,Y,Z}=row,neg=chart(p,iso,Y,Z,-1),pos=chart(p,iso,Y,Z,1),D=[...neg.D,...pos.D];let again=true,steps=0;
 while(again){
  if(D.some(a=>!a.length))return false;again=false;steps++;
  const F=D.map(l=>l.reduce((a,b)=>a&b,63)),rays=Array.from({length:3},()=>Array.from({length:6},()=>new Set()));
  for(let i=0;i<36;i++)if(qq[i].o>=0)for(let h=0;h<6;h++)if(has(F[i],h))rays[qq[i].o][h].add(qq[i].b);
  for(let i=0;i<36;i++){
   let {c,j,t}=qq[i];
   const sign=h=>[...rays[c][h]].map(b=>{let s=proj(b,2*j);return s?s:((b-2*j+12)%12===3?t:-t)});
   const li=D[i].filter(m=>{
    
    let P=[0,1,2,3,4,5].filter(h=>has(m,h)).map(sign);
    if(P.some(z=>z.includes(1)&&z.includes(-1)))return false;
    if(pop(m)===2&&sub(m,neg.L[c])&&P.every(z=>z.length&&z[0]===P[0][0]))return false;
    const off=i<18?0:18,d=D.slice(off,off+18);d[i%18]=[m];return localSat(d,neg.ad,neg.L);
   });
   if(!li.length)return false;if(li.length<D[i].length){D[i]=li;again=true;}
  }
 }
 return {F:D.map(z=>z.reduce((a,b)=>a&b,63)),D,steps};
}
const results=[];
for(let m of [0,1,2]){
 let ps=packsYY(m),nc=0,nn=0,out=0,all=0;
 for(const p of ps){
  for(let iso=0;iso<5;iso++)for(let Y of hs(p.iy,0))for(let Z of hs(p.iz,m)){
    all++;const row={p,iso,Y,Z},ch=[-1,1].map(t=>chart(p,iso,Y,Z,t));
    if(!ch.every(({D,L,ad})=>localSat(D.slice(),ad,L)))continue;
    nc++;let z=fix(row);if(!z)continue;nn++;
    const {F}=z;const A=F[7]|F[25]|F[12]|F[30],un=F[9]|F[15];
    if(A!==63||!sub(63&~(1<<m)&~un,1<<4))throw Error("residual not covered by full-A veto");
    if(p.iy!==1||p.iz!==4||p.th!==9||p.tz!==5||iso!==3||F[7]!==6||F[25]!==56||F[12]!==44||F[30]!==17||F[9]!==1||F[15]!==44)throw Error("residual not in reported row");
  }
 }
 results.push([m,ps.length,all,nc,nn,out]);
}
const expected=[[0,24,12000,0,0,0],[1,28,14000,66,16,0],[2,32,16000,0,0,0]];
if(JSON.stringify(results)!==JSON.stringify(expected))throw Error("incorrect counts "+JSON.stringify(results));
console.log(JSON.stringify(results));