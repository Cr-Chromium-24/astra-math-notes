"use strict";
// Exact middle-width normal-orbit support/sign classification, including equality endpoints.
// Integer angular categories and finite cyclic palette constraints.
const mod=x=>(x%6+6)%6, M=4,H=5;
const SIGNS=[[0,0,0],[0,0,1],[1,0,1],[1,1,1],[1,1,0],[0,1,0]];
function near(a,b,alpha,closed){
 const B=[0,a,180,180+b,360],A=Array.from({length:6},()=>[]);
 for(let j=0;j<6;j++)for(let h=0;h<4;h++)for(let k=-2;k<=2;k++){
  const lo=alpha+60*j,hi=lo+180,l=B[h]+360*k,r=B[h+1]+360*k;
  if(closed?(l>=lo&&r<=hi):(l>lo&&r<hi)){A[j].push(h);break;}
 }
 return A;
}
function states(a,b,alpha){
 const A=near(a,b,alpha,false),O=A.map((list,j)=>[[M],...list.flatMap(h=>A[mod(j+3)].filter(k=>k!==h).map(k=>[h,k]))]);
 const out=[],seq=[];
 function rec(j){if(j===6){if(seq[0].every(x=>!seq[5].includes(x)))out.push(seq.map(x=>x.slice()));return;}for(const o of O[j])if(j===0||o.every(x=>!seq[j-1].includes(x))){seq.push(o);rec(j+1);seq.pop();}}
 rec(0);return out;
}
function allowed(a,b,alpha,L,R){
 const N=near(a,b,alpha,true), F=N.map((_,j)=>N[mod(j+3)].slice());
 for(let i=0;i<6;i++){
  const U=[...new Set([...N[i],...F[i],M])], prev=mod(i-1),next=mod(i+1);
  if((alpha+60*i)%180===0){U.push(H);F[i].push(H);} // witnessed repeated hue only here, FAR to p.
  const rules=[];
  for(const h of U){
   let P=null,V=null,W=null;
   if(h!==M){
    if(N[i].includes(h)&&F[i].includes(h))throw Error("positive sector unexpectedly both signs");
    P=N[i].includes(h)?1:0;
   }
   for(const S of [L,R])if(S[i].length===2){
    if(S[i][0]===h&&P!==1)return false;
    if(S[i][1]===h&&P!==0)return false;
   }
   // Signs to previous rim center (near if our earlier and its later half-arcs overlap hue).
   if(L[i].includes(h)&&R[prev].includes(h))V=1;
   if(R[i].includes(h)&&L[prev].includes(h)){if(V===1)return false;V=0;}
   // Signs to next rim center (far if our earlier and its later half-arcs overlap hue).
   if(L[i].includes(h)&&R[next].includes(h))W=0;
   if(R[i].includes(h)&&L[next].includes(h)){if(W===0)return false;W=1;}
   rules.push([h,P,V,W]);
  }
  if([...L[i],...R[i]].some(h=>!U.includes(h)))return false;
  if(SIGNS.some(bits=>!rules.some(([h,P,V,W])=>[P,V,W].every((s,k)=>s===null||s===bits[k]))))return false;
 }
 return true;
}



const mask=a=>a.reduce((n,h)=>n|1<<h,0),pop=m=>m.toString(2).replace(/0/g,"").length,list=m=>[0,1,2,3,4,5].filter(h=>m>>h&1);
const NEAR12=[[0,1],[0,1,2],[1,2],[1,2,3],[2,3],[2,3,4],[3,4],[3,4,5],[4,5],[4,5,0],[5,0],[5,0,1]];
function supports(a,b,L,R,mode=0){
 const N=near(a,b,0,true),opts=[];
 for(let i=0;i<6;i++){
  const normal=i===0||i===3,pn=mask(N[i]),pf=mask(N[mod(i+3)])|(normal?1<<H:0),avail=pn|pf|1<<M,must=mask(L[i])|mask(R[i])|(normal?1<<H:0);
  let A=[];
  for(let sub=avail;;sub=(sub-1)&avail){
   if((sub&must)===must){
    if(normal){
     if(L[i].length===1&&R[i].length===1&&(sub&pn)){if(!sub)break;continue;}
     
    }
    A.push({sub,pN:sub&pn,pF:sub&pf});
   }
   if(!sub)break;
  }
  opts.push(A);
 }
 if(opts.some(A=>!A.length))return [];
 const E=opts.map((A,i)=>{
  const j=mod(i+1),out=[];
  for(let ix=0;ix<A.length;ix++)for(let iy=0;iy<opts[j].length;iy++){
   const common=A[ix].sub&opts[j][iy].sub;
   const n=(mask(R[i])|mask(L[j]))&common,f=(mask(L[i])|mask(R[j]))&common;
   if(n&f)continue;const free=common&~(n|f);
   for(let b=free;;b=(b-1)&free){out.push({ix,iy,common,n:n|b});if(!b)break;}
  }
  return out;
 });
 function local(opt,prev,next){
  let av=SIGNS.map(([P,V,W])=>list(opt.sub).filter(h=>
   (h===M||Number(opt.pN>>h&1)===P)&&
   (!(prev.common>>h&1)||Number(prev.n>>h&1)===V)&&
   (!(next.common>>h&1)||Number(next.n>>h&1)===W)));
  if(av.some(x=>!x.length))return false;
  // Any actual hue must occupy at least one strict cell.
  if(mode>=1&&list(opt.sub).some(h=>!av.some(x=>x.includes(h))))return false;
  return true;
 }
 const compat=E.map((A,i)=>{const j=mod(i+1);return A.map(e=>E[j].map((f,k)=>e.iy===f.ix&&local(opts[j][e.iy],e,f)?k:-1).filter(k=>k>=0));});
 const all=15|(1<<H);
 function add(masks,i,opt){
  let a=masks.map((m,k)=>m&~(NEAR12[k].includes(i)?opt.pF:opt.pN));
  return a.some(m=>!m)||a.reduce((s,m)=>s|m,0)!==all?null:a;
 }
 let ans=[];
 for(let j0=0;j0<E[0].length;j0++){
  const first=E[0][j0],a=add(Array(12).fill(all),0,opts[0][first.ix]);if(!a)continue;
  let path=[j0];
  function rec(i,k,masks){
   if(i===6){
    if(compat[5][k].includes(j0)){
     let S=path.map((e,j)=>({opt:opts[j][E[j][e].ix],nearNext:E[j][e].n,commonNext:E[j][e].common}));
     if(((S[0].opt.sub|S[3].opt.sub)&15)!==15)return;
     if(pop(S[0].opt.sub)<5&&pop(S[3].opt.sub)<5)return; // prior all-simple witness already checked
     ans.push(S);
    }
    return;
   }
   for(const j of compat[i-1][k]){
    const b=add(masks,i,opts[i][E[i][j].ix]);if(b){path.push(j);rec(i+1,j,b);path.pop();}
   }
  }
  rec(1,j0,a);
 }
 return ans;
}

let rows=[],cyclesByCase={},statuses={},exceptions=[];
for(const a of [60,90,120])for(const b of [60,90,120]){
 const left=states(a,b,-1),right=states(a,b,1);let cut=0,trans=0,cycles=0,bb=0,fullOnly=0;
 for(const L of left)for(const R of right)if(allowed(a,b,0,L,R)){
  cut++;const S=supports(a,b,L,R,0);if(S.length)trans++;
  for(const s of S){
   cycles++;let key=[0,3].map(i=>[L[i].length,R[i].length].join("")).join("/");
   statuses[key]=(statuses[key]||0)+1;
   const normals=[0,3],hasBB=normals.some(i=>L[i].length===2&&R[i].length===2);
   if(hasBB){bb++;continue;}
   fullOnly++;let f=normals.find(i=>s[i].opt.sub===63);if(f===undefined||a!==90||b!==90||
       L[f].length+R[f].length!==3)throw Error("no-BB cycle not full B/M");
   let k=3-f;if(L[k].length!==1||R[k].length!==1||s[k].opt.sub!==48)throw Error("wrong opposite support");
   exceptions.push({a,b,L,R,supports:s.map(z=>list(z.opt.sub)),nearSource:s.map(z=>list(z.opt.pN)),nearNext:s.map(z=>list(z.nearNext)),full:f});
  }
 }
 rows.push({a,b,left:left.length,right:right.length,cut,trans,cycles,bb,fullOnly});
}
if(rows.reduce((s,r)=>s+r.cycles,0)!==120||rows.reduce((s,r)=>s+r.trans,0)!==20||
 rows.reduce((s,r)=>s+r.bb,0)!==116||exceptions.length!==4||
 JSON.stringify(rows.map(r=>r.cycles))!=="[32,0,0,0,56,0,0,0,32]")throw Error("unexpected normal witness table");
console.log(JSON.stringify({rows,statuses,exceptions},null,2));