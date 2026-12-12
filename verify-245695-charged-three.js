// No three-active angular chart at a charged 1-center in the prepared M+ (245695) sample.
// Run with Node.js. A hue set is a six-bit mask in increasing label order.
"use strict";
const check=(v,m)=>{if(!v)throw Error(m)};
const V=[1,2,4,8,16,32], el=s=>V.filter(a=>s&a);
const pop=Array.from({length:64},(_,s)=>el(s).length), n=s=>pop[s];
const E=V.flatMap(i=>V.filter(j=>i<j&&(j!==32||i>=8)).map(j=>i|j));
const L=V.concat(E), edge=[];
E.forEach((p,j)=>edge[p]=1<<j);
const induced=s=>E.reduce((g,p)=>(s&p)===p?g|edge[p]:g,0);
const close=(a,g)=>{for(let k=0;k<6;k++)for(let p of E)if((g&edge[p])&&(p&a))a|=p;return a};
const ok=t=>n(t)===3&&(!(t&32)||[3,5,6,10,17,24].includes(t^32));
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
const required=s=>((s&32)?31:0)|((s&4)?3:0)|((s&8)?1:0)|((s&16)?2:0);
const D=(X,Y)=>V.reduce((s,k)=>
  el(Y).some(y=>el(X).every(x=>ok(x|y|k)))?s|k:s,0);
const bad=(x,y)=>(x===10||x===17||x===24)&&(y&32);
const dc=Array.from({length:64},()=>Array(64).fill(0));
for(let r of pairs)dc[r.x][r.y]=D(r.x,r.y);
const txt=s=>el(s).map(v=>V.indexOf(v)+1).join("");
const cycle=(g,k)=>(g&edge[k])&&(close(1,g^edge[k])&(k^1));


const fit=(t,x)=>!(x&~t.S)&&!(induced(x)&~t.g);
const arc=(S,x)=>(x&1)&&n(x)===2&&!(x&~S);
const alt=W=>W.reduce((m,w)=>m&w.alt,63);
const compatible=Array.from({length:64},(_,x)=>Array.from({length:64},(_,y)=>!(x&y||bad(x,y)||bad(y,x))));
const pack=(x,rev)=>(x | ((x&32)?(rev?64:128):0) | (bad(x,32)?(rev?128:64):0));
const code=(w,i,r)=>pack(w[i],r)|(pack(w[i+1],r)<<8)|(pack(w[i+2],r)<<16);
const col=(w,v)=>!(w.a&v.c||w.b&v.d);

// All rotations, in lexicographic traversal. Store singleton tangent labels.
function words(S,rows){
 const out=Array.from({length:64},()=>[]),w=[],W=[];
 for(let r of rows)out[r.x].push(r.y);
 function rec(i,count){
  if(count>3)return;
  if(i<6){
    for(let x of (i?out[w[i-1]]:L)){
      w[i]=x;
      rec(i+1,count+(arc(S,x)?1:0));
    }
    return;
  }
  if(!out[w[5]].includes(w[0]))return;
  let single=0,tt=[];
  for(let j=0;j<3;j++){
   let d=S;
   for(let k of [j,j+3])d&=dc[w[k]][w[(k+1)%6]]&dc[w[k]][w[(k+5)%6]];
   if(!d)return;tt.push(d);
   if(n(d)===1)single|=d;
  }
  let z=w.slice();
  z.hues=z.reduce((m,x)=>m|x,0);
  if(single&z.hues)return;
  if((S&32)&&(single&31))return;
  z.a=code(z,0,0);z.b=code(z,3,0);z.c=code(z,3,1);z.d=code(z,0,1);z.t=tt;z.single=single;z.count=count;z.ac=w.filter(x=>arc(S,x));
  z.alt=z.reduce((m,x,j)=>m&(x|z[(j+1)%6]),63);
  W.push(z);
 }
 rec(0,0);return W;
}
function states(){
 const table=new Map();
 for(let S=1;S<64;S++)if(n(S)>=3&&(S&1)){
   const d=induced(S);
   const banned=x=>n(x)===1&&(x&S);
   const base=pairs.filter(r=>!banned(r.x)&&!banned(r.y)&&!bad(r.x,r.y)&&!bad(r.y,r.x)&&el(r.x).every(x=>dc[r.y][x]&S)&&el(r.y).every(y=>dc[r.x][y]&S));
   for(let g=d;g;g=(g-1)&d)if(close(1,g)===S&&[3,5,9,17].some(k=>cycle(g,k))){
     const rows=base.filter(r=>!(g&~r.host));if(!rows.length)continue;
     const key=S+":"+rows.map(r=>64*r.x+r.y).join(",");
     if(table.has(key))table.get(key).g|=g;
     else table.set(key,{S,g,rows});
   }
 }
 const U=new Map();
 for(let {S,g,rows} of table.values()){
   let W=words(S,rows);if(!W.length)continue;
   const key=S+":"+W.map(w=>w.join(".")).join(",");
   if(U.has(key))U.get(key).g|=g;
   else U.set(key,{S,g,W});
 }
 return [...U.values()];
}

function compress(V){
 let m=new Map();
 for(let p of V)if(p.W.length){
  let key=p.S+':'+p.W.map(w=>w.join('.')).join(',');
  if(!m.has(key))m.set(key,{...p});
  else m.get(key).g|=p.g;
 }
 return [...m.values()];
}



const good=(w,a,b)=>!(w.count===3&&w.ac.some(x=>x!==w.ac[0]))&&!w.some((x,i)=>x===(a|b)&&(w[(i+3)%6]&1));
function charged(q,I=0){
 let N=el(q.S&30).filter(k=>cycle(q.g,k|1)),P=[];
 for(let a of N)for(let b of N)if(a<b&&(!I||((a|b)&I))) {
   const W=q.W.filter(w=>good(w,a,b));
   if(W.length)P.push({...q,W});
 }
 return P;
}
const U0=states().map(p=>({...p,W:p.W.filter(w=>!(w.single&required(p.S)))}));const U=compress(U0.flatMap(q=>charged(q))), B=U0;
function activeStates(S,j,mixed){
 const R=[];
 for(let p of U)if(p.S===S&&p.W.some(w=>w.ac.includes(1|j))) {
  for(let M=1;M<64;M++)if((M&(1|j))===(1|j)){
   const test=k=>k&&(n(k)>1||!(k&(M|required(S))));
   let W=p.W.filter(w=>!(w.single&M)&&!(w.hues&~M)&&w.t.filter(t=>!test(t&~(mixed?1:(1|j)))).length<=1);
   if(!W.some(w=>w.count<3)||!W.some(w=>w.count===3))continue;
   if(W.reduce((a,w)=>a|w.hues,0)!==M)continue;
   R.push({...p,W,M,j});
  }
 }
 return compress(R);
}
function paired(p,q,j,avoid){
 let P=p.W.filter(w=>!(w.single&q.S)),T=q.W.filter(v=>!(v.single&p.S)),I=1|j;
 let Y=T.filter(v=>fit(p,v[0])&&!(v[0]&avoid));
 if(!Y.length)return null;
 for(;;){
 if(!P.length||!T.length)return null;
 let G=alt(P),H=alt(T),b=G&H;
 if(b&(p.S^q.S))return null;
 let P0=63,T0=63,P1=63,T1=63,P5=63,T5=63,up=0,down=0;
 let inside=0,outside=0,exterior=0;
 for(let w of P)if(fit(q,w[0]))
 for(let v of Y)if(col(w,v)&&!((w[0]^v[0])&b)&& !((b&~p.S)&required(w[1]|w[5]|v[1]|v[5]))){
    if(w[0]===I)inside=1;else {outside=1;exterior|=v[0];}
    up|=w[0];down|=63^w[0];P0&=w[0];T0&=v[0];P1&=w[1];T1&=v[1];P5&=w[5];T5&=v[5];
 }

 if(!inside||!outside||(b&p.S&~(up&down))||((P1|P5)&q.S)||((T1|T5)&p.S))return null;
 const M=P.filter(w=>!(T0&w.hues)&&T.some(v=>col(w,v))),N=T.filter(v=>!(P0&v.hues)&&P.some(w=>col(w,v)));
 if(M.length===P.length&&N.length===T.length)return {P,T,G,H,T0,exterior};
 P=M;T=N;Y=Y.filter(v=>T.includes(v));
 }
}



// The middle slot has one signed normal on either side at gap 60.
const mixedTotals=[0,0,0,0,0], totals=[0,0,0,0,0];
const classes={};
function testCenter(S,j,mixed){
 const I=j|1;
 const triple=w=>w.count===3&&w.ac.includes(I)&&
   (mixed?w.ac.some(x=>x!==I):w.ac.every(x=>x===I));
 const Q=compress(B.filter(q=>cycle(q.g,I)).flatMap(q=>charged(q,I)).map(q=>({...q,W:q.W.filter(w=>!(w.single&S))})));
 const cnt=mixed?mixedTotals:totals;
 for(let p of activeStates(S,j,mixed).filter(p=>p.W.some(triple))){
   cnt[0]++;
   const valid=W=>W.some(triple)&&W.some(w=>w.count<3)&&W.reduce((a,w)=>a|w.hues,0)===p.M;
   // Memoization is local to this center and companion.
   const memo=new Map();const get=(W,avoid)=>{
     const key=avoid+':'+W.map(w=>p.W.indexOf(w));if(memo.has(key))return memo.get(key);
     let R=[];
     for(let q of Q){
       let z=paired({...p,W},q,j,avoid);
       if(z&&valid(z.P))R.push({...z,q});
     }
     memo.set(key,R);return R;
   };
   let R=get(p.W,mixed?1:I);
   cnt[1]+=Q.length;cnt[2]+=R.length;
   for(let a of R)for(let b of R)if(!(a.H&b.H)&&!(a.T0&b.q.S)&&!(b.T0&a.q.S)){
      cnt[3]++;
      let W=a.P.filter(w=>b.P.includes(w));if(!valid(W))continue;
      let G=alt(W);if((G&a.H&(p.S^a.q.S))||(G&b.H&(p.S^b.q.S)))continue;
      cnt[4]++;
      if(mixed)throw Error('mixed');
      let id=txt(S)+'/'+txt(j)+'/'+txt(p.M);
      classes[id]=(classes[id]||0)+1;

      const mm=W.reduce((z,w)=>z&w.hues,63);
      const used=(a.H|b.H)&mm&~S;
      const blocked=(a.T0&&b.T0)?0:(a.T0|b.T0);
      const allowed=z=>!(z.H&used)&&!(z.q.S&blocked);
      const ordinary=get(W,I).filter(allowed), any=get(W,0).filter(allowed);
      const possible=ordinary.some(r=>any.some(z=>!(r.H&z.H)&&!(r.T0&z.q.S)&&!(z.T0&r.q.S)));
      if(!possible)continue;
      check(S===59&&j===16,"other type");
      if((a.exterior===2&&b.exterior===2)&&(p.M&2)&&
         W.every(w=>w.every((x,i)=>!(x&2)||(w[(i+3)%6]&2)))){
        corners[0]++;
        continue;
      }
      // A hue in M occurs in at least one actual generic chart.
      check((p.M&2)&&W.every(w=>!(w.hues&2)||w.filter(x=>x===18).length===3),"no forced 25 triple");
      corners[1]++;
   }
 }
}
const corners=[0,0];
// Default: run the complete check. Set part to 1 or 2 to run disjoint
// subchecks S<31 and S>=31, respectively, on tighter runtime limits.
const part=0;
for(let S=part===2?31:0;S<(part===1?31:64);S++)
 if((S&1)&&n(S&31)>=4)for(let j of el(S&30))testCenter(S,j,false);
console.log("middle",totals.join(" "));
console.log("classes",JSON.stringify(classes));
console.log("outer survivors",corners.join(" "));
check(totals[4]===(part===1?14:part===2?111:125),"middle pairs");
check(corners.join()===(part===1?"0,0":"1,42"),"outer counts");
console.log("PASS 245695 charged three-active reduction");
