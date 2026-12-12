// Disjoint outgoing seams and the nine-seam bound in 81919.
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
const col=(w,v)=>!(w[0]&v[3]||w[1]&v[4]||w[2]&v[5]||
                    w[3]&v[0]||w[4]&v[1]||w[5]&v[2]);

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
   const banned=x=>(n(x)===1&&(x&S))||((S|32)===57&&x===56);
   const base=pairs.filter(r=>!banned(r.x)&&!banned(r.y)&&!bad(r.x,r.y)&&!bad(r.y,r.x));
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

const U=states(),A=U.filter(p=>p.W.some(w=>w.count===3)),B=U.map(q=>({...q,W:q.W.filter(w=>!(w.hues&1))})).filter(q=>q.W.length);

let full=0,cross=0;
for(let p of U)if((p.S&31)===31&&p.W.some(w=>w.count)){
 full++;
 for(let w of p.W)if(w.count){
   check(w.count===3,"full support with a smaller active word");
   for(let v of p.W)if(v.count!==3){
     cross++;
     check((v.single&w.hues)||(v.hues&w.single),"compatible nontriple chart");
   }
 }
}
console.log("five non-6 hues: states and incompatible chart pairs",full,cross);

// At the switch v is indexed from the reciprocal bearing; v[m+3]
// and w[m] are taken at the same absolute bearing.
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
for(let [j,k] of [[2,4],[2,8],[8,16]]){
  const X=B.filter(q=>cycle(q.g,1|j)&&cycle(q.g,1|k)&&q.W.some(w=>!(w.single&31)));
  const Y=A.filter(p=>(p.S&31)===31&&[j,k].every(c=>p.W.some(w=>w.ac.includes(1|c))));
  let pass=0;
  for(let q of X)for(let p of Y){
    const z=test(p,q,j,k);if(!z)continue;
    pass++;
    const marks=30^(j|k);
    check(z.P.every(w=>w.ac.every(x=>x===w.ac[0])),"mixed companions");
    check((alt(z.T)&marks)===marks,"missing terminal alternator");
    check(z.T.every(v=>v.every(x=>n(x&marks)===1)),"not complementary");
  }
  console.log("companions / centers / terminals / pairs retained",txt(j|k),Y.length,X.length,pass);
}
console.log("PASS 81919 outgoing seam separation");
