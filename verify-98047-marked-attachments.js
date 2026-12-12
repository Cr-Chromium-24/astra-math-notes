// 98047: sparse arrivals and the marked attachments.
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
const ok=t=>n(t)===3&&(!(t&32)||[3,5,6,10,17].includes(t^32));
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
const bad=(x,y)=>(x===10||x===17||x===24)&&(y&32);
const dc=Array.from({length:64},()=>Array(64).fill(0));
for(let r of pairs)dc[r.x][r.y]=D(r.x,r.y);
const txt=s=>el(s).map(v=>V.indexOf(v)+1).join("");
const cycle=(g,k)=>(g&edge[k])&&(close(1,g^edge[k])&(k^1));


const fit=(t,x)=>!(x&~t.S)&&!((edge[x]||0)&~t.g);
const arc=(S,x)=>(x&1)&&n(x)===2&&!(x&~S);
const alt=W=>W.reduce((m,w)=>m&w.alt,63);
const pack=(x,rev)=>(x | ((x&32)?(rev?64:128):0) | (bad(x,32)?(rev?128:64):0));
const code=(w,i,r)=>pack(w[i],r)|(pack(w[i+1],r)<<8)|(pack(w[i+2],r)<<16);
const col=(w,v)=>!(w.a&v.c||w.b&v.d);
// pack: six genuine bits and two reciprocal flags for forbidden 6-facing pairs.
// All rotations, in lexicographic traversal. Store singleton tangent labels.
function words(S,rows){
 const out=Array.from({length:64},()=>[]),w=[],W=[];
 for(let r of rows)out[r.x].push(r.y);
 function rec(i,count){
  if(count>3)return; // No adjacent active slots. Cap at two after merging.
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
  z.hues=z.reduce((m,x)=>m|x,0);
  if(single&(z.hues|1|((S&32)?31:0)))return;
  z.single=single;z.count=count;z.a=code(z,0,0);z.b=code(z,3,0);z.c=code(z,3,1);z.d=code(z,0,1);
  z.alt=z.reduce((m,x,j)=>m&(x|z[(j+1)%6]),63);
  W.push(z);
 }
 rec(0,0);return W;
}
function states(){
 const table=new Map();
 for(let S=1;S<64;S++)if(n(S)>=3&&(S&1)){
   const d=induced(S);
   const banned=x=>(n(x)===1&&(x&S));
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

// v is indexed from the reciprocal bearing, three slots past w's origin.
// Return both reduced word sets and forced through-arc labels at slot zero.
function reduce(p,t,I,h){
 let P=p.W.filter(w=>!(w.single&t.S)),T=t.W.filter(v=>!(v.single&p.S));
 for(;;){
   if(!P.length||!T.length||!P.some(w=>w[0]===I))return null;
   const b=alt(P)&alt(T);
   if(b&(p.S^t.S))return null;
   let P0=63,T0=63,P1=63,T1=63,P5=63,T5=63;
   let inside=false,outside=false,up=0,down=0;
   const Y=T.filter(v=>fit(p,v[0]));
   for(let w of P)if(fit(t,w[0]))
   for(let v of Y)if(!((w[0]^v[0])&b)&&col(w,v)){
     const a=w[0]===I&&!(v[0]&h),z=!(v[0]&(I^h));
     if(!a&&!z)continue;
     if(a)inside=true;
     if(z&&w[0]!==I)outside=true;
     up|=w[0];down|=63^w[0];
     P0&=w[0];T0&=v[0];P1&=w[1];T1&=v[1];P5&=w[5];T5&=v[5];
   }
   if(!inside||!outside||(b&p.S&~(up&down)))return null;
   if(((P1|P5)&t.S)||((T1|T5)&p.S))return null;
   const A=P.filter(w=>!(T0&w.hues)&&T.some(v=>col(w,v)));
   const B=T.filter(v=>!(P0&v.hues)&&P.some(w=>col(w,v)));
   if(A.length===P.length&&B.length===T.length)return {tp:alt(T),pp:alt(P),P,T,P0,T0};
   P=A;T=B;
 }
}


let U=states().map((p,id)=>({...p,id,W:p.W.filter(w=>w.count<=2)})).filter(p=>p.W.length);
for(let p of U){p.b=alt(p.W);p.act=Array.from(new Set(p.W.filter(w=>arc(p.S,w[0])).map(w=>w[0])));}
const roots=U.filter(p=>p.act.length);

const desc=p=>E.filter(e=>p.g&edge[e]).map(txt).join(".");

// The charged 17-state table; keep its original indices.
const required=S=>(S&32?31:0)|(S&8?5:0)|(S&16?6:0);
const ids=[9,12,16,29,32,36,48,51,55,66,69,73,269,272,281,284,288];
const core=roots.filter(p=>ids.includes(p.id)).map(p=>({...p,I:p.act[0],J:(p.S&31)^p.act[0],miss:(~p.S)&31}));
for(let p of core){
  check(p.act.length===1,'pair');
  p.W=p.W.filter(w=>!w.some((x,k)=>(x&1)&&w[(k+3)%6]===p.J)&&!(w.single&required(p.S)));
}
const dead=U.map(q=>({...q,W:q.W.filter(w=>!w.count&&!(w.single&required(q.S))),dead:true})).filter(q=>q.W.length);
const cap=(P,r=1)=>P.map(p=>({...p,W:p.W.filter(w=>w.count<=r)})).filter(p=>p.W.some(w=>w.count));
const wordkey=w=>w.map(txt).join(".");
const sparse=cap(core);
check(core.length===17&&sparse.every(p=>alt(p.W)&p.miss),'unmarked nonbranching state');
let counts=[0,0,0,0],out=new Set;
for(let p of sparse)for(let h of el(p.I)){
 let R=[];
 for(let q of [...sparse,...dead])if(cycle(q.g,p.I)){
   counts[0]++;
   const z=reduce(p,q,p.I,h);if(!z||(!q.dead&&!z.T.some(w=>w.count)))continue;
   counts[1]++;R.push({...z,q});
 }
 for(let a of R)if(!a.q.dead)for(let b of R){
   if((a.tp&b.tp)||(a.T0&b.q.S)||(b.T0&a.q.S))continue; counts[2]++;
   if(!a.P.some(w=>w[0]===p.I&&b.P.includes(w)))continue;
   counts[3]++;
   check(b.q.dead,'two nonbranching active ends');
   const i=p.id,j=a.q.id;
   check((i===32&&[29,36].includes(j))||
     ([51,272].includes(i)&&[48,55,269].includes(j))||
     ([73,288].includes(i)&&[66,69,281,284].includes(j)),'unexpected nonbranching pair');
   out.add(i+'>'+j);
 }
}
console.log('tests, ends, compatible, joint',counts.join(' '));
console.log('nonbranching', [...out].join(' '));

const A=core.filter(p=>[73,288].includes(p.id)).map(p=>({...p,W:p.W.filter(w=>w.alt&p.miss)}));
const C=core.filter(p=>[69,284].includes(p.id));
let rec=[0,0,0];
for(let [Y,Z] of [[A,C],[C,A]])for(let p of Y)for(let q of Z)for(let h of el(p.I)){
 let r=reduce(p,q,p.I,h);
 if(!r||!r.T.some(w=>w.count)||(Y===C?(r.pp&p.miss):(r.tp&q.miss)))continue;
 rec[0]++;
 // The plain end has no guaranteed alternator.
 check(!(r.tp&r.pp),'shared mark');
 for(let w of r.P)if(fit(q,w[0]))for(let v of r.T)if(fit(p,v[0])&&col(w,v)){
   if(w[0]===p.I){
     if(v[0]&h)continue;
     rec[1]++;
     check(h===1||v[0]===q.I,'missing reciprocal inside');
   }else{
     if(v[0]&(p.I^h))continue;
     rec[2]++;
     check(h!==1||v[0]===q.I,'missing reciprocal outside');
   }
 }
}
console.log('mixed arrows and fitted inside/outside pairs',rec.join(' '));
console.log('PASS: sparse edges and reciprocal attachments');