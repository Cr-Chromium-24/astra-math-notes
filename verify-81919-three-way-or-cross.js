// Three-way branching or crossed sector pairs in 81919.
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
  z.hues=z.reduce((m,x)=>m|x,0);
  if(single&z.hues)return;
  z.single=single;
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

// v is indexed from the reciprocal bearing, three slots past w's origin.
// Zero alternating labels is a valid result; use null for impossibility.
function reduce(p,t,I,h){
 let P=p.W.filter(w=>!(w.single&t.S)),T=t.W.filter(v=>!(v.single&p.S));
 for(;;){
   if(!P.length||!T.length)return null;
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
   if(A.length===P.length&&B.length===T.length)return alt(T);
   P=A;T=B;
 }
}
const U=states();
console.log("states",U.length);
for(let I of [3,9])for(let h of el(I)){
 let roots=0,candidates=0,viable=0,free=0;
 for(let p of U)if(!(I&~p.S)&&p.W.some(w=>w[0]===I)){
   roots++;
   const marks=[];
   for(let t of U)if(cycle(t.g,I)){
     candidates++;
     const b=reduce(p,t,I,h);
     if(b!==null){marks.push(b);viable++}
   }
   if(marks.some(b=>marks.some(c=>!(b&c)))){
    free++;const J=(p.S&31)^I;
    check(n(p.S&31)===4&&!(p.g&(edge[I]|edge[J])),"not square");
    for(let w of p.W)if(w.includes(I)){
      check(w.some(x=>(x&J)===J),"missing complementary pair");
      const Dk=j=>[j,(j+3)%6].reduce((m,k)=>m&dc[w[k]][w[(k+1)%6]]&dc[w[k]][w[(k+5)%6]],p.S);
      check(w.every((x,j)=>x!==I||Dk(j)===J),"bad I tangents");
      check(w.every((x,j)=>(x&J)!==J||Dk(j)===I),"bad complement tangents");
    }
   }
 }
 console.log(txt(I),txt(h),roots,candidates,viable,free);

}
console.log("PASS 81919 three-way or crossed sectors");
