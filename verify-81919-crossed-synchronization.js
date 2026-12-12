// Synchronization along crossed edges, profile 81919.
// Run with Node.js. A hue set is a six-bit mask in increasing label order.
"use strict";
const check=(v,m)=>{if(!v)throw Error(m)};
const V=[1,2,4,8,16,32], el=s=>V.filter(a=>s&a);
const pop=Array.from({length:64},(_,s)=>el(s).length), n=s=>pop[s];
const E=V.flatMap(i=>V.filter(j=>i<j&&(j!==32||i>=8)).map(j=>i|j));
const L=V.concat(E,[56]), edge=[];
E.forEach((p,j)=>edge[p]=1<<j);
const induced=s=>E.reduce((g,p)=>(s&p)===p?g|edge[p]:g,0);
const close=(a,g)=>{for(let k=0;k<6;k++)for(let p of E)if((g&edge[p])&&(p&a))a|=p;return a};
const ok=t=>n(t)===3&&(!(t&32)||[3,5,6,9,17].includes(t^32));
const pairs=[];
for(let x of L)for(let y of L)if(!(x&y)){
  let host=0;
  for(let a of el(x))for(let b of el(y)){
    const support=V.reduce((r,i)=>ok(i|a|b)?r|i:r,0);
    host|=induced(support);
  }
  pairs.push({x,y,host});
}

// D(X,Y) is the permissible genuine hue set in a tangent sector for X.
const D=(X,Y)=>V.reduce((s,k)=>
  el(Y).some(y=>el(X).every(x=>ok(x|y|k)))?s|k:s,0);
const bad=(x,y)=>(x===9||x===17)&&(y&32);
const dc=Array.from({length:64},()=>Array(64).fill(0));
for(let r of pairs)dc[r.x][r.y]=D(r.x,r.y);
const txt=s=>el(s).map(v=>V.indexOf(v)+1).join("");
const cycle=(g,k)=>(g&edge[k])&&(close(1,g^edge[k])&(k^1));


const arc=(S,x)=>(x&1)&&n(x)===2&&!(x&~S);
const alt=W=>W.reduce((m,w)=>m&w.alt,63);
const col=(w,v)=>!(w[0]&v[3]||w[1]&v[4]||w[2]&v[5]||
                    w[3]&v[0]||w[4]&v[1]||w[5]&v[2]);

// All rotations, in lexicographic traversal. Store singleton tangent labels.
function words(S,rows){
 const out=Array.from({length:64},()=>[]),w=[],W=[];
 for(let r of rows)out[r.x].push(r.y);
 function rec(i,count){
  if(count>2)return;
  if(i<6){
    for(let x of (i?out[w[i-1]]:L)){
      w[i]=x;
      rec(i+1,count+(arc(S,x)?1:0));
    }
    return;
  }
  if(!out[w[5]].includes(w[0]))return;
  let single=0;
  for(let j=0;j<3;j++){
   let d=S;
   for(let k of [j,j+3])d&=dc[w[k]][w[(k+1)%6]]&dc[w[k]][w[(k+5)%6]];
   if(!d)return;
   if(n(d)===1)single|=d;
  }
  let z=w.slice();
  if(single&z.reduce((m,x)=>m|x,0))return;
  z.alt=z.reduce((m,x,j)=>m&(x|z[(j+1)%6]),63);
  z.count=count; W.push(z);
 }
 rec(0,0);return W;
}

// Keep unmerged crossed graphs. Key k is the hue paired with 1.
function states(k){
 const table=[];
 for(let S=1;S<64;S++)if(n(S&31)===4&&(S&(1|k))===(1|k)){
   const I=1|k,J=(S&31)^I;
   const d=induced(S)&~(edge[I]|edge[J]);
   const base=pairs.filter(r=>!(n(r.x)===1&&(r.x&S))&&!(n(r.y)===1&&(r.y&S))&&
                            !bad(r.x,r.y)&&!bad(r.y,r.x));
   for(let g=d;g;g=(g-1)&d){
     if(close(1,g)!==S||!el(J).every(x=>cycle(g,1|x)))continue;
     const rows=base.filter(r=>!(g&~r.host));
     if(!rows.length)continue;
     const W=words(S,rows);
     if(!W.some(w=>w[0]===I))continue;
     table.push({S,g,W});
   }
 }
 return table;
}
const U={};
for(let k of [2,4,8,16])U[k]=states(k);

// Apply the crossed-sector conclusions to each chart with an active slot.
const UALL=Object.keys(U).flatMap(k=>U[k].map(p=>({...p,j:+k,m:31&~p.S}))).map(p=>{
 const I=p.j|1,J=p.S&31&~I;
 const W=p.W.filter(w=>{
 if(!w.includes(I))return true;
 if(!w.some(x=>(x&J)===J))return false;
 const Dk=j=>[j,(j+3)%6].reduce((m,k)=>m&dc[w[k]][w[(k+1)%6]]&dc[w[k]][w[(k+5)%6]],p.S);
 return w.every((x,j)=>x!==I||Dk(j)===J)&&w.every((x,j)=>(x&J)!==J||Dk(j)===I);
 });
 return {...p,W};
}).filter(p=>p.W.some(w=>w.count));
// The q word starts three slots past the p word. Index all masks in the p frame.
const stats={states:UALL.length,pairs:0,same:0,different:0,sameWords:0,oppToOpp:0,otherToOpp:0,otherToOther:0};
const anti=W=>((W>>>3)|((W<<3)&63));
for(let p of UALL)for(let q of UALL)if(cycle(q.g,p.j|1)){
 stats.pairs++;
 if(p.m===q.m)stats.same++;else stats.different++;
 for(let w of p.W)for(let v of q.W)if(col(w,v)){
   if(p.m===q.m){
     stats.sameWords++;
     check((w.alt&v.alt&p.m)!==0,"same missing without common alternator");
     continue;
   }
   if(!v.count)continue;
   let P=0,Q=0,C=0;
   for(let m=0;m<6;m++){
      let x=w[m],y=v[(m+3)%6];
      if(x===(1|p.j))P|=1<<m;
      if(y===(1|q.j))Q|=1<<m;
      if(y&q.m)C|=1<<m;
   }
   check(n(P)===2&&n(Q)===2,"active multiplicities");
   check(!(w.alt&p.m)&&!(v.alt&q.m),"different missing propagation");
   check(C===P,"slot marker");
   check(!(P&Q),"common active slot");
   if(P===anti(P)){check(Q===anti(Q),"opposite fails to propagate");stats.oppToOpp++}
   else if(Q===anti(Q))stats.otherToOpp++;
   else {check(Q===anti(P),"not matched modulo pi");stats.otherToOther++}
 }
}
console.log(stats);
console.log("PASS 81919 crossed edge synchronization");
