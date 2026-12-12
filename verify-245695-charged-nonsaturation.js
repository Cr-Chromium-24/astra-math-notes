// 245695 in M+ coordinates: no saturated charged 1-center.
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
const col=(w,v)=>compatible[w[0]][v[3]]&&compatible[w[1]][v[4]]&&compatible[w[2]][v[5]]
  &&compatible[w[3]][v[0]]&&compatible[w[4]][v[1]]&&compatible[w[5]][v[2]];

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
  let single=0;
  for(let j=0;j<3;j++){
   let d=S;
   for(let k of [j,j+3])d&=dc[w[k]][w[(k+1)%6]]&dc[w[k]][w[(k+5)%6]];
   if(!d)return;
   if(n(d)===1)single|=d;
  }
  let z=w.slice();
  z.hues=z.reduce((m,x)=>m|x,0);
  if(single&z.hues)return;
  if((S&32)&&(single&31))return;
  if(single&(1|required(S)))return;
  z.single=single;z.count=count;z.ac=w.filter(x=>arc(S,x));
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

const U=states();
const A=compress(U.map(p=>({...p,W:p.W.filter(w=>w.count===3&&w.ac.every(x=>x===w.ac[0]))})));
for(let p of A)p.tr=el(30).filter(c=>p.W.some(w=>w.ac.includes(1|c)));
const B=compress(U.map(q=>({...q,W:q.W.filter(w=>!(w.hues&1)&&!(w.single&31))})));
function test(p,q,j,k){
 let P=p.W.filter(w=>w.count===3&&!(w.single&q.S)),T=q.W.filter(v=>!(v.single&p.S));
 for(;;){
 if(!P.length||!T.length)return null;
 let b=alt(P)&alt(T);if(b&(p.S^q.S))return null;
 let P0=63,T0=63,P1=63,T1=63,P5=63,T5=63,up=0,down=0;
 let seen=0;
 for(let w of P)if((w[0]===j+1||w[0]===k+1)&&fit(q,w[0]))
 for(let v of T)if(fit(p,v[0])&&col(w,v)&&!((w[0]^v[0])&b)){
    seen|=w[0];
    up|=w[0];down|=63^w[0];P0&=w[0];T0&=v[0];P1&=w[1];T1&=v[1];P5&=w[5];T5&=v[5];
 }
 if(seen!==(1|j|k)||(b&p.S&~(up&down))||((P1|P5)&q.S)||((T1|T5)&p.S))return null;
 const M=P.filter(w=>!(T0&w.hues)&&T.some(v=>col(w,v))),N=T.filter(v=>!(P0&v.hues)&&P.some(w=>col(w,v)));
 if(M.length===P.length&&N.length===T.length)return {P,T};
 P=M;T=N;
 }
}

for(let [j,k] of [[2,4],[2,8],[2,16],[4,8],[4,16],[8,16]]){
  const X=B.filter(q=>cycle(q.g,1|j)&&cycle(q.g,1|k));
  const Y=A.filter(p=>(p.S&31)===31&&p.tr.includes(j)&&p.tr.includes(k));
  let pass=0;
  for(let q of X)for(let p of Y){
    const z=test(p,q,j,k);if(!z)continue;
    pass++;
    const marks=30^(j|k);
    check(z.P.every(w=>w.ac.every(x=>x===w.ac[0])),"mixed companions");
    check(alt(z.T)&(marks&-marks),"missing common terminal alternator");
  }
  console.log("switch",txt(j|k),Y.length,X.length,pass);
}
function satPaired(p,q,j){
 let P=p.W.filter(w=>!(w.single&q.S)),T=q.W.filter(v=>!(v.single&p.S)),I=1|j,avoid=I;
 let Y=T.filter(v=>fit(p,v[0])&&!(v[0]&avoid));
 if(!Y.length)return null;
 for(;;){
 if(!P.length||!T.length)return null;
 let G=alt(P),H=alt(T),b=G&H;
 if(b&(p.S^q.S))return null;
 let P0=63,T0=63,P1=63,T1=63,P5=63,T5=63,up=0,down=0;
 let inside=0,outside=0;
 for(let w of P)if((w[0]===I||!(w[0]&1))&&fit(q,w[0]))
 for(let v of Y)if(col(w,v)&&!((w[0]^v[0])&b)&&!(b&~p.S&required(w[1]|w[5]|v[1]|v[5]))){
    if(w[0]===I)inside=1;else outside=1;
    up|=w[0];down|=63^w[0];P0&=w[0];T0&=v[0];P1&=w[1];T1&=v[1];P5&=w[5];T5&=v[5];
 }
 if(!inside||!outside||(b&p.S&~(up&down))||((P1|P5)&q.S)||((T1|T5)&p.S))return null;
 const M=P.filter(w=>!(T0&w.hues)&&T.some(v=>col(w,v))),N=T.filter(v=>!(P0&v.hues)&&P.some(w=>col(w,v)));
 if(M.length===P.length&&N.length===T.length)return {P,T,G,H,T0};
 P=M;T=N;Y=Y.filter(v=>T.includes(v));
 }
}


const cache={};
function targets(S,j){
 let key=S*64+j;
 if(!cache[key])cache[key]=compress(U.filter(q=>cycle(q.g,1|j)).map(q=>({...q,W:q.W.filter(w=>!(w.single&S))})));
 return cache[key];
}


const all=[];
let total=[0,0,0,0,0,0,0];
for(let p of A){
 check(p.tr.length===1||p.tr.length===2,'companions');
 let cols=[];
 for(let j of p.tr){
   let R=[]; total[0]++;
   for(let q of targets(p.S,j)){
     total[1]++;
     let z=satPaired(p,q,j);
     if(z){total[2]++;R.push({...z,q,j});}
   }
   let pairs=[];
   for(let a of R)for(let b of R)if(!(a.H&b.H)&&!(a.T0&b.q.S)&&!(b.T0&a.q.S)){
     total[3]++;
     let W=a.P.filter(w=>b.P.includes(w));
     if(!W.some(w=>w[0]===(j|1)))continue;
     let G=alt(W);
     if((G&a.H&(p.S^a.q.S))||(G&b.H&(p.S^b.q.S)))continue;
     total[4]++;
     const other=p.tr.filter(x=>x!==j)[0];
     let uniform=W.filter(w=>w.ac[0]===(j|1));
     const Q=alt(uniform);
     if(!((Q&a.H&(p.S^a.q.S))||(Q&b.H&(p.S^b.q.S)))){
       total[5]++;
       all.push({p,j,a,b,W:uniform,solo:true});
     }
     if(other&&W.some(w=>w.ac[0]===(other|1)))pairs.push({p,j,a,b,W});
   }
   cols.push(pairs);
 }
 if(cols.length===2)for(let f of cols[0])for(let g of cols[1]){
   let W=f.W.filter(w=>g.W.includes(w));
   if(!p.tr.every(j=>W.some(w=>w[0]===(1|j))))continue;
   let G=alt(W), ends=[f.a,f.b,g.a,g.b];
   if(ends.some(a=>G&a.H&(p.S^a.q.S)))continue;
   total[6]++;all.push({...f,W,g,solo:false});
 }
}
console.log("ordinary",total.join(" "));
check(total.join()==="236,29122,279,18,18,2,0","counts");
for(let {p,j,a,b,W,solo} of all){
 check(solo&&p.S===63&&j===8&&W.length===4,"surviving ordinary role");
 check((a.H===2&&b.H===20)||(a.H===20&&b.H===2),"endpoint marks");
}
console.log("PASS 245695 charged nonsaturation");
