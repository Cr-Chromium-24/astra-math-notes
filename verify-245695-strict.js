// No full 60-degree 1j seam in the prepared relabeled 245695 sample.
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
const compatible=Array.from({length:64},(_,x)=>Array.from({length:64},(_,y)=>!(x&y||bad(x,y)||bad(y,x))));

// All rotations, in lexicographic traversal. Store singleton tangent labels.
function words(S,rows){
 const out=Array.from({length:64},()=>[]),w=[],W=[];
 for(let r of rows)out[r.x].push(r.y);
 function rec(i){
  if(i<6){
    for(let x of (i?out[w[i-1]]:L)){
      w[i]=x;
      rec(i+1);
    }
    return;
  }
  if(!out[w[5]].includes(w[0]))return;
  let single=0, tangents=[];
  for(let j=0;j<3;j++){
   let d=S;
   for(let k of [j,j+3])d&=dc[w[k]][w[(k+1)%6]]&dc[w[k]][w[(k+5)%6]];
   if(!d)return;tangents.push(d);
   if(n(d)===1)single|=d;
  }
  let z=w.slice();
  z.hues=z.reduce((m,x)=>m|x,0);
  if(single&z.hues)return;
  if((S&32)&&(single&4))return;
  if(single&(1|required(S)))return;
  z.single=single;z.t=tangents;
  W.push(z);
 }
 rec(0);return W;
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
const C=I=>U.filter(p=>(p.S&I)===I&&p.W.some(w=>w[0]===I));
const T=I=>compress(U.filter(p=>cycle(p.g,I)).map(p=>({...p,W:p.W.filter(w=>w.t.every(m=>m&~I))})));

const OK=(w,v)=>compatible[w[0]][v[0]]&&compatible[w[1]][v[1]]&&compatible[w[2]][v[2]]
 &&compatible[w[3]][v[3]]&&compatible[w[4]][v[4]]&&compatible[w[5]][v[5]];

// Order the endpoints so that the first 1j slot is inside the arc.
// Each endpoint already has the angular restrictions on all three axes.
function prepare(I,h,Q){
 for(let t of Q){
   t.L=t.W.filter(w=>(w[2]&~I)&&!(w[0]&I)&&!(w[3]&h));
   t.R=t.W.filter(w=>(w[5]&~I)&&!(w[0]&I)&&!(w[4]&(I^h)));
 }
}
function options(t,u){
 const L=t.L.filter(w=>fit(u,w[2])&&!(u.S&w.single));
 if(!L.length)return null;
 const R=u.R.filter(v=>fit(t,v[5])&&!(t.S&v.single));
 if(!R.length||!L.some(w=>R.some(v=>OK(w,v))))return null;
 return {L,R};
}

// At all three sites the words use the same absolute slot indices.
function view(p,t,u,O){
 let X=p.X.filter(x=>fit(u,x[1])&&!(x.single&(t.S|u.S)));
 if(!X.length)return null;
 let L=O.L.filter(w=>!(p.S&w.single)&&fit(p,w[3]));
 if(!L.length)return null;
 let R=O.R.filter(v=>!(p.S&v.single)&&fit(p,v[4]));
 if(!R.length)return null;
 let m=[p.S,p.S,p.S,p.S],any=false;
 for(let x of X){
   let Y=L.filter(w=>OK(x,w));if(!Y.length)continue;
   let Z=R.filter(v=>OK(x,v));if(!Z.length)continue;
   for(let w of Y)for(let v of Z)if(OK(w,v)){
     any=true;m[0]&=w[2];m[1]&=w[4];m[2]&=v[3];m[3]&=v[5];
     if(!(m[0]|m[1]|m[2]|m[3]))return m;
   }
 }
 return any?m:null;
}

for(let I of [3,5,9,17]){
 let P=C(I), Q=T(I);
 for(let p of P)p.X=p.W.filter(w=>w[0]===I);
 for(let h of el(I)){
   prepare(I,h,Q);
   let counts=[P.length,Q.length,0,0,0,0,0,0];
   for(let i=0;i<Q.length;i++)for(let j=i;j<Q.length;j++){
     let t=Q[i],u=Q[j]; counts[2]++;
     let X=options(t,u);if(!X)continue;counts[3]++;
     let Y=options(u,t);if(!Y)continue;counts[4]++;
     for(let p of P){
       let A=view(p,t,u,X);if(!A)continue;counts[5]++;
       let B=view(p,u,t,Y);if(!B)continue;counts[6]++;
       // Reflection interchanges t,u and takes index k to 1-k mod 6.
       if(A.some((m,i)=>m&B[3-i]))continue;
       counts[7]++;
     }
   }
   console.log(txt(I),txt(h),counts.join(" "));
   check(!counts[7],"survivor");
 }
}
console.log("PASS 245695 strict seam length");
