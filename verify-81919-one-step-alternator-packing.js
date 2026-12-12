// Uniform quadratic packing of ALL robust cycles through 1 in 81919.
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


const fit=(t,x)=>!(x&~t.S)&&!(induced(x)&~t.g);
const arc=(S,x)=>(x&1)&&n(x)===2&&!(x&~S);
const alt=W=>W.reduce((m,w)=>m&w.alt,63);
const col=(w,v)=>w.every((x,j)=>{let y=v[(j+3)%6];return !(x&y)&&!bad(x,y)&&!bad(y,x)});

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
  z.single=single;
  z.alt=z.reduce((m,x,j)=>m&(x|z[(j+1)%6]),63);
  W.push(z);
 }
 rec(0);return W;
}

function states(){
 const out=[],z=[0,0,0,0,0];
 for(let S=1;S<64;S++)if(n(S)>=3&&(S&1)){
   const d=induced(S);
   const banned=x=>n(x)===1&&(x&S);
   const base=pairs.filter(r=>!banned(r.x)&&!banned(r.y)&&!bad(r.x,r.y)&&!bad(r.y,r.x));
   for(let g=d;g;g=(g-1)&d)if(close(1,g)===S&&[3,5,9,17].some(k=>cycle(g,k))){
     ++z[0];
     const rows=base.filter(r=>!(g&~r.host));if(!rows.length)continue;
     let W=words(S,rows).filter(w=>!(w.single&1));
     if(!W.length)continue;
     ++z[1];if(alt(W))continue;
     ++z[2];
     if(S===57)W=W.filter(w=>!w.includes(24)); // no square exit at 1456
     if(alt(W))continue;
     ++z[3];
     for(;;){
        let M=1;
        for(let h of V)M|=W.filter(w=>!(w.alt&h)).reduce((m,w)=>m&w.hues,63);
        let A=W.filter(w=>!(w.single&M));
        if(alt(A))break;
        if(A.length===W.length){out.push({S,g,W,M});++z[4];break}
        W=A;
     }
   }
 }
 console.log("individual stages",z);
 check(z.join(",")==="2353,2030,33,32,28","individual counts");return out;
}
const nodes=states();
const mask=(S,w,m)=>[m,(m+3)%6].reduce((a,k)=>a&dc[w[k]][w[(k+1)%6]]&dc[w[k]][w[(k+5)%6]],S);
for(let p of nodes){
 const {S,g,W,M}=p;
 const N=S&31,U=[...new Set(W.flat().filter(x=>arc(S,x)))];
 check(n(N)===4&&U.length===1&&M===31,"nonsquare");
 const I=p.I=U[0],J=p.J=N^I,b=p.b=31^N;
 check(!(g&(edge[I]|edge[J])),"diagonals");
 for(let w of W)if(!(w.alt&b)){
   check(w.filter(x=>x===I).length===2,"active count");
   for(let i=0;i<6;i++){
     let x=w[i],y=w[(i+1)%6];if(b&(x|y))continue;
     check(x===I&&(y&J)===J||y===I&&(x&J)===J,"wrong pair");
     check(mask(S,w,i)===(x===I?J:I)&&mask(S,w,(i+1)%6)===(y===I?J:I),"tangent test");
   }
 }
}

const counts=[0,0,0,0,0,0,0,0];
for(let p of nodes)for(let q of nodes){
 if(!cycle(q.g,p.I))continue;
 ++counts[0];
 // Global compatibility for a chart at p missing p.b on some adjacent row.
 if(!p.W.some(w=>!(w.alt&p.b)&&q.W.some(v=>col(w,v))))continue;
 ++counts[1];
 if(p.b===q.b)++counts[2];
 // Local compatibility, v indexed at the reciprocal bearing.
 for(let v of q.W){
   if(!fit(p,v[0])||(v[0]&q.b))continue;
   if(v[0]===q.I)for(let w of p.W)if(fit(q,w[0])&&col(w,v)){
     ++counts[5];
     if(w[0]===p.I&&w[3]===p.I)++counts[6];
     if(!(w[0]&p.I)&&!w.includes(p.I))++counts[7];
   }
   if(v[0]===q.I||(v[0]&q.J)===q.J)continue;
   for(let w of p.W){
     if(!fit(q,w[0])||!col(w,v))continue;
     ++counts[3];
     if(w[0]===p.I||!(w[0]&p.I))++counts[4];
   }
 }
}
console.log("paired stages",counts);
check(counts.join(",")==="392,240,0,4,0,1228,0,0","paired counts");
console.log("PASS 81919 one-step alternator packing");
