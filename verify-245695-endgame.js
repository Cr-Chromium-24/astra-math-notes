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

for(let p of core){
 const W=allrot(p.W);
 console.log(show(p),W.length,W.filter(w=>!(w.alt&p.miss)).length);
 if(p.J===24)for(let w of W)if(!(w.alt&p.miss)){
   check(!(dc[p.I][32]&p.S)&&w.some((x,k)=>x===24&&
       (w[(k+1)%6]===p.I||w[(k+5)%6]===p.I)),"no exact J");
 }
 if(p.id===61||p.id===118)check(W.every(w=>w.hues&2),"all chart mark");
}
for(let p of U){
 const W=p.W.filter(w=>!w.count);
 check(!W.length||alt(W),"inactive unmarked");
}
const four=["UU","UM","MU","MM"];
function contact(a,b){
 const mode=four[2*a+b],exceptional=new Set();
 let count=0,special=0;
 for(let p of core)for(let q of core)if(cycle(q.g,p.I))for(let h of el(p.I)){
  let P=a?{...p,W:p.W.filter(w=>w.alt&p.miss)}:p;
  let Q=b?{...q,W:q.W.filter(v=>v.alt&q.miss)}:q;
  let r=reduce(P,Q,p.I,h);
  if(!r||!r.T.some(v=>v.count)||(!a&&(r.pp&p.miss))||(!b&&(r.tp&q.miss)))continue;
  count++;
  let key=p.id+">"+q.id;
  if(key==="6>66"||key==="66>6"){
    let diff=false;
    for(let w of allrot(r.P))for(let v of allrot(r.T))if(col(w,v)){
      if(!!(w.alt&p.miss)!==!!(v.alt&q.miss)){
        diff=true;
        check(w.some((x,i)=>{
          let y=v[(i+3)%6];
          return (x===6&&y===24)||(x===24&&y===6);
        }),"no 23/45");
      }
      if(fit(q,w[0])&&fit(p,v[0])&&w[0]!==p.I&&!(v[0]&(p.I^h)))
        check((w[1]|w[5]|v[1]|v[5])&1,"1 at apex");
    }
    if(a!==b){
      check(diff,"no defect");special++;continue;
    }
  }
  if(a||b){
    if(a===b)check(p.miss===q.miss,"MM distinct "+key);
    else exceptional.add(key);
    continue;
  }
  check(p.miss!==q.miss,"UU equal "+key);
  let seen=false,common=p.I;
  for(let w of allrot(r.P))if(fit(q,w[0])&&(w[0]===p.I||!(w[0]&p.I)))
  for(let v of allrot(r.T))if(fit(p,v[0])&&col(w,v)&&!(v[0]&(w[0]===p.I?h:p.I^h))){
    if(v[0]&q.miss)continue;
    seen=true;common&=v[0];
    if(v[0]&1){
      check(v[0]===q.I,"local reverse 1 "+key);
      if(w[0]===p.I&&w[3]===p.I||!w.count)exceptional.add(key);
    }
  }
  if(seen)check(common,"no common return "+key);
 }
 console.log(mode,count,special,[...exceptional].sort().join(" "));

 const expected={
   UU:[168,0,["10>32"]],
   UM:[10,1,["61>66","61>122","118>66","118>122","66>14"]],
   MU:[9,1,["66>61","66>118","122>61","122>118"]],
   MM:[104,0,[]]
 }[mode];
 check(count===expected[0]&&special===expected[1]&&[...exceptional].sort().join()===expected[2].sort().join(),mode);
}
for(let a of [0,1])for(let b of [0,1])contact(a,b);
const dead=U.map(q=>({...q,W:q.W.filter(w=>!w.count&&!(w.single&required(q.S))),dead:true})).filter(q=>q.W.length);
const cap=(P,r=1)=>P.map(p=>({...p,W:p.W.filter(w=>w.count<=r)})).filter(p=>p.W.some(w=>w.count));
const wordkey=w=>w.map(txt).join(".");
const sparse=cap(core);
check(core.length===17&&sparse.every(p=>alt(p.W)&p.miss),'unmarked nonbranching state');
let counts=[0,0,0,0],sparseOut=new Set;
for(let p of sparse)for(let h of el(p.I)){
 let R=[];
 for(let q of [...sparse,...dead])if(cycle(q.g,p.I)){
   counts[0]++;
   const z=reduce(p,q,p.I,h);if(!z||(!q.dead&&!z.T.some(w=>w.count)))continue;
   counts[1]++;R.push({...z,q});
 }
 for(let a of R)if(!a.q.dead)for(let b of R){
   if((a.tp&b.tp)||(a.T0&b.q.S)||(b.T0&a.q.S))continue; counts[2]++;
   if(!a.P.some(w=>w.includes(p.I)&&b.P.includes(w)))continue;
   counts[3]++;
   check(b.q.dead,'two nonbranching active ends');
   const i=p.id,j=a.q.id;


   check((i===28&&[25,32].includes(j))||
     ([44,107].includes(i)&&[41,48,104].includes(j))||
     ([66,122].includes(i)&&[57,61,114,118].includes(j)),"unexpected sparse pair");
   sparseOut.add(i+'>'+j);
 }
}
console.log('tests, ends, compatible, joint',counts.join(' '));
console.log('nonbranching', [...sparseOut].join(' '));

const A=core.filter(p=>[66,122].includes(p.id)).map(p=>({...p,W:p.W.filter(w=>w.alt&p.miss)}));
const C=core.filter(p=>[61,118].includes(p.id));
let rec=[0,0,0];
for(let [Y,Z] of [[A,C],[C,A]])for(let p of Y)for(let q of Z)for(let h of el(p.I)){
 let r=reduce(p,q,p.I,h);
 if(!r||!r.T.some(w=>w.count)||(Y===C?(r.pp&p.miss):(r.tp&q.miss)))continue;
 rec[0]++;
 // The plain end has no guaranteed alternator.
 check(!(r.tp&r.pp),'shared mark');
 for(let w of allrot(r.P))if(fit(q,w[0]))for(let v of allrot(r.T))if(fit(p,v[0])&&col(w,v)){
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
check(counts.join()==="3064,135,92,92"&&rec.join()==="16,2408,2548","contact counts");
const slotMask=(w,label,exact)=>w.reduce((r,x,i)=>r|((exact?x===label:x&label)?1<<i:0),0);
const flip=s=>((s<<3)&63)|(s>>3);
const kind=(w,p)=>{
 if(w.alt&p.miss)return "0";
 let A=slotMask(w,p.I,true);
 return (A&flip(A))?"A":"N";
};
const plain=core.filter(p=>!(alt(p.W)&p.miss));
const table={},drops={};
for(let p of plain)for(let q of plain)if(cycle(q.g,p.I)&&p.miss!==q.miss){
 for(let w of allrot(p.W))for(let v of allrot(q.W))if(col(w,v)){
   const x=kind(w,p),y=kind(v,q);
   const key=p.id+">"+q.id;
   if((key==="6>66"||key==="66>6")&&((x==="0")!==(y==="0")))continue;
   table[x+y]=(table[x+y]||0)+1;
   if(x==="0"||y==="0"){
     if(x===y)continue;
     let k=key+":"+x+y;drops[k]=(drops[k]||0)+1;
     continue;
   }
   const Ap=slotMask(w,p.I,true),Aq=flip(slotMask(v,q.I,true)),Bq=flip(slotMask(v,q.miss,false));
   check(Ap===Bq&&!(Ap&Aq),"marker");
   if(x==="A")check(y==="A","antipodality");
   if(y==="N")check(x==="N"&&Aq===flip(Ap),"nonantipodal");
 }
}
console.log(plain.length,JSON.stringify(table),JSON.stringify(drops));


check(plain.length===16&&Object.keys(table).length===6,"plain count");
check(table.AA===1260&&table.NA===414&&table.NN===396&&table["00"]===3352&&table["0N"]===216&&table.N0===48,"word table");
check(Object.keys(drops).length===2&&drops["66>32:0N"]===216&&drops["66>14:N0"]===48,"word exceptions");
console.log("PASS 245695 plain transfer");