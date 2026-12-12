// Signed two-slot arrival test for M+ in 98047-plus-456 coordinates.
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
  if(count>3)return; // No adjacent active slots. Apply the conditional cap after merging.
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
  if(single&(1|required(S)))return;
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


const neig=(g,x,y)=>(g&edge[x|y])&&(close(x,g^edge[x|y])&y);
const polar=(w,h,J)=>!w.some((x,i)=>x===J&&(w[(i+3)%6]&h));
const cyc=(w,k)=>w.slice(k).concat(w.slice(0,k)).reduce((z,x)=>64*z+x,0);
const shapes=new Map();
function orbit(w){
 const c=cyc(w,0);
 for(let i=1;i<6;i++)if(cyc(w,i)<c)return null;
 let f=shapes.get(c);
 if(!f){
  const r=Array.from({length:6},(_,i)=>w.slice(i).concat(w.slice(0,i)));
  for(let t of r){t.a=code(t,0,0);t.b=code(t,3,0);t.c=code(t,3,1);t.d=code(t,0,1)}
  f={key:shapes.size,r,cache:[]};shapes.set(c,f);
 }
 w.f=f;return w;
}
function rot(w,v){
 let f=w.f,g=v.f;
 if(f.cache[g.key]!==undefined)return f.cache[g.key];
 let c=0;
 for(let k=0;k<6;k++)if(col(w,g.r[k]))c|=1<<k;
 f.cache[g.key]=c;
 return c;
}
function carriers(){
 let m=new Map();
 const initial=states();
 for(let q of initial){
   let W0=q.W.filter(w=>w.count<=2).map(orbit).filter(Boolean);
   const N=el(q.S&30).filter(k=>cycle(q.g,k|1));
   for(let a of N)for(let b of N)if(a<b){
     let B=a|b;
     let W=W0.filter(w=>{
       if(!polar(w,1,B))return false;
       if((B&2)&&w.filter(x=>(x&2)&&n(x)===2&&!(x&~q.S)).length>2)return false;
       for(let t of el(B&6))
         if(!el(q.S&30).some(u=>u!==t&&neig(q.g,t,u)&&polar(w,t,u|1)))return false;
       return true;
     });
     if(!W.length)continue;
     let key=q.S+":"+W.map(w=>w.f.key).join(",");
     let p=m.get(key);
     if(p){p.g|=q.g;p.B|=B;continue}
     m.set(key,{S:q.S,g:q.g,B,W,id:m.size});
   }
 }
 return [...m.values()];
}
const U=carriers();
for(let p of U){
 p.fit=Array.from({length:64},(_,x)=>fit(p,x));
 p.b=alt(p.W);p.act=[3,5,9,17].filter(i=>!(i&~p.S)&&p.W.some(w=>w.includes(i)));
}
const roots=U.filter(p=>p.act.length);
const desc=p=>E.filter(e=>p.g&edge[e]).map(txt).join(".");
const show=p=>[p.id,txt(p.S),txt(p.B),txt(p.b),desc(p),p.act.map(txt).join("."),p.W.length].join(" ");
function reduce(p,t,I,h,P=p.W,T=t.W){
 P=P.filter(w=>!(w.single&t.S));T=T.filter(v=>!(v.single&p.S));
 for(;;){
   if(!P.length||!T.length||!P.some(w=>w.includes(I)))return null;
   let b=alt(P)&alt(T);
   if(b&(p.S^t.S))return null;
   P=P.filter(w=>T.some(v=>rot(w,v)));
   if(!P.some(w=>w.includes(I)))return null;
   T=T.filter(v=>P.some(w=>rot(w,v)));
   b=alt(P)&alt(T);
   if(b&(p.S^t.S))return null;
   let P0=63,T0=63,P1=63,T1=63,P5=63,T5=63;
   let inside=false,outside=false,up=0,down=0;
   full:for(let w of P)for(let v of T){
     let c=rot(w,v);
     while(c){
       let k=31-Math.clz32(c);
       c^=1<<k;
       let y=v.f.r[k];
       for(let i=0;i<6;i++){
         let a=w[i],z=y[i];
         if(!t.fit[a]||!p.fit[z]||((a^z)&b))continue;
         if(a===I?z&h:z&(I^h))continue;
         let j=(i+1)%6,l=(i+5)%6;
         if((b&~p.S)&required(w[j]|w[l]|y[j]|y[l]))continue;
         if(a===I)inside=true;else outside=true;
         up|=a;down|=63^a;
         P0&=a;T0&=z;P1&=w[j];T1&=y[j];P5&=w[l];T5&=y[l];
         if(inside&&outside&&!(b&p.S&~(up&down))&&!(P0|T0|((P1|P5)&t.S)|((T1|T5)&p.S)))break full;
       }
     }
   }
   if(!inside||!outside||(b&p.S&~(up&down)))return null;
   if(((P1|P5)&t.S)||((T1|T5)&p.S))return null;
   const A=P.filter(w=>!(T0&w.hues)),B=T.filter(v=>!(P0&v.hues));
   if(A.length===P.length&&B.length===T.length)return {tp:alt(T),pp:alt(P),P,T,P0,T0};
   P=A;T=B;
 }
}
function analyze(I,inactive=false){
 const bases=roots.filter(p=>p.act.includes(I));
 const ends=U.filter(t=>(t.B&I)&&cycle(t.g,I)).map(t=>({...t,W:t.W.filter(w=>!inactive||!w.count)})).filter(t=>t.W.length);
 const viable=new Set(),arrive=new Set(),arrows=new Set();
 let tested=0,left=0,joint=0;
 for(let p of bases){
   const endpoints=ends.map(t=>({...t,W:t.W.filter(v=>!(v.single&p.S))})).filter(t=>t.W.length);
   const b=endpoints.map(t=>alt(t.W));
   const possible=endpoints.filter((_,i)=>b.some(c=>!(c&b[i])));
   for(let h of el(I)){
     let q=[];
     for(let t of possible){
       tested++;
       const r=reduce(p,t,I,h);if(r)q.push({t,...r});
     }
     left+=q.length;
     for(let i=0;i<q.length;i++)for(let j=i;j<q.length;j++){
       const r=q[i],s=q[j];
       if((r.tp&s.tp)||(r.T0&s.t.S)||(s.T0&r.t.S))continue;
       const W=r.P.filter(w=>s.P.includes(w));
       if(!W.some(w=>w.includes(I)))continue;
       let R=r,D=s;
       if(inactive){
         R=reduce(p,r.t,I,h,W,r.T);D=reduce(p,s.t,I,h,W,s.T);
         if(!R||!D||(R.tp&D.tp)||(R.T0&s.t.S)||(D.T0&r.t.S))continue;
       }
       viable.add(p.id);joint++;
       for(let z of [r,s])if(z.T.some(w=>w.count)){arrive.add(z.t.id);arrows.add(p.id+":"+z.t.id)}
     }
   }
 }
 const data=[txt(I),inactive,bases.length,ends.length,tested,left,joint,viable.size,arrive.size];
 console.log(data.join(" "));
 return {data,viable:[...viable],arrive:[...arrive],arrows:[...arrows]};
}
const ids=[6,10,14,25,28,32,41,44,48,57,61,66,104,107,114,118,122],core=ids.map(id=>{
 let p=U[id];
 let I=p.act[0],J=(p.S&31)^I,miss=(~p.S)&31;
 check(p.act.length===1&&n(p.S&31)===4&&p.B===J,"support");
 let W=p.W;
 check(!(p.g&(edge[I]|edge[J])),"diagonal");
 for(let w of W)if(!(w.alt&miss))check(!w.alt&&w.count===2&&w.includes(J)&&(w.hues&31)===31,"unmarked");
 return {...p,I,J,miss,W};
});
function allrot(W){
 return W.flatMap(w=>w.f.r.filter((r,i,A)=>A.findIndex(v=>v.a===r.a&&v.b===r.b)===i).map(v=>Object.assign(v.slice(),{alt:w.alt,count:w.count,single:w.single,hues:w.hues,a:v.a,b:v.b,c:v.c,d:v.d})));
}
const ex={...U[9],I:3,miss:16};
const possible=(p,q)=>cycle(q.g,p.I)&&(q.B&p.I);

check(U.length===150&&roots.length===81,"state counts");
const tests=[];
for(let I of [3,5,9,17])for(let inactive of [true,false])tests.push(analyze(I,inactive));
const viable=tests.filter(z=>!z.data[1]), possibleArrivals=new Set(viable.flatMap(z=>z.arrive));
const blocked=tests.filter(z=>z.data[1]).flatMap(z=>z.viable);
check(viable.map(z=>z.viable.join()).join("/")===
 "9,14,32,48,79,82/10,24,28,55,66,112,117,122,144/6,40,44,56,61,103,107,113,118,142/25,41,57,68,104,114,119,124","source list");
check(blocked.join()==="24,55,112,117,40,56,103,113","failure list");
const swap=x=>((x&1)<<1)|((x&2)>>1)|(x&36)|((x&8)<<1)|((x&16)>>1);
for(let id of blocked){
 let p=U[id];
 if(!(p.S&2)){check(!possibleArrivals.has(id),"unresolved arrival");continue}
 let I=p.act[0];
 check(p.act.length===1&&p.B===18,"not charged 12,15");
 check(p.W.filter(w=>w.includes(I)).every(w=>w.includes(I^3)),"missing mirror slot");
 for(let z of viable)if(z.data[0]===txt(swap(I^3)))for(let i of z.viable)if(U[i].S===swap(p.S))
   check(!(U[i].g&edge[10]),"mirror admits 24");
}
// Single-label and two-label cut blocks. Confirm the entire union graph.
function cut(id,B,h){
 let p=U[id];
 check((p.S&B)===B&&!(B&h)&&(p.S&h),"block");
 check(!E.some(e=>(p.g&edge[e])&&(e&B)&&(e&~(B|h))),"extra exit");
}
for(let [i,B,h] of [[79,16,2],[82,8,1],[144,32,16]]){
 cut(i,B,h);check((required(B)&h)&&U[i].W.every(w=>w.hues&B),"missing unit witness");
}
for(let [i,h] of [[119,8],[124,4]]){
 cut(i,48,h);check(required(32)&h,"missing guard witness");
 check(U[i].W.filter(w=>w.includes(17)).every(w=>w.some((x,k)=>x===17&&
  (w[(k+1)%6]===2||w[(k+5)%6]===2))),"missing 15:2");
}
cut(68,16,4);
const keep=viable.flatMap(z=>z.viable).filter(i=>possibleArrivals.has(i)&&
 !blocked.includes(i)&&![79,82,144,119,124,142].includes(i)).sort((a,b)=>a-b);
check(keep.join()===[...ids,9,68].sort((a,b)=>a-b).join(),"arrival survivors");
// Re-test 142 as an outgoing 14 source after ruling out its 12 words.
const before=U[142].W;
U[142].W=before.filter(w=>!w.includes(3));
const saved=roots.slice();roots.splice(0,roots.length,U[142]);
check(!analyze(9,false).viable.length,"142 still has a pair");
roots.splice(0,roots.length,...saved);U[142].W=before;
// Every successor of 68 among the remaining cases has charged 13.
for(let z of viable)for(let arrow of z.arrows){
 let [i,j]=arrow.split(":").map(Number);
 if(i===68&&keep.includes(j))check(j===118&&U[j].B===20,"68 cut failed");
}
// Every active successor of 9 must send back a 14 seam.
let ret=[0,0,0];
for(let q of [ex,...core])if(possible(ex,q))for(let h of el(3)){
 let r=reduce(ex,q,3,h);
 if(!r||!r.T.some(v=>v.count))continue;
 ret[0]++;
 check((q.id===44||q.id===107)&&q.I===9,"9 successor");
 check(r.P.every(w=>w.count===2),"9 not branching");
 for(let w of allrot(r.P))for(let v of allrot(r.T))
 if(col(w,v)&&fit(q,w[0])&&fit(ex,v[0])&&!(v[0]&(w[0]===3?h:3^h))){
    if(w[0]===3){ret[1]++;check(v[0]===9,"no return")}
    else{ret[2]++;check(v[0]!==9,"return extends")}
 }
}
console.log("9 returns",ret.join(" "));
console.log("PASS 245695 signed arrivals");