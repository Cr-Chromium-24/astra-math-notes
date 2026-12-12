// Standalone exact screen for simultaneous own-hue double arc centers on the paired 98047 literal 12 seams.
// Run with Node.js. A hue set is a six-bit mask in increasing label order.
"use strict";
const check=(v,m)=>{if(!v)throw Error(m)};
const V=[1,2,4,8,16,32], el=s=>V.filter(a=>s&a), n=s=>el(s).length;
const E=V.flatMap(i=>V.filter(j=>i<j&&(j!==32||i>=8)).map(j=>i|j));
const L=V.concat(E,[56]), edge=[];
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
const D=Array.from({length:64},()=>Array(64).fill(0));
for(let {x,y} of pairs){
 D[x][y]=V.reduce((z,i)=>el(y).some(b=>el(x).every(a=>ok(i|a|b)))?z|i:z,0);
}
function enumerate(omitted){
const states=new Map();
let raw=0;
for(let S=1;S<64;S+=2)if(n(S)>=3){
  const d=induced(S),choices=pairs.filter(({x,y})=>
    !(n(x)===1&&(x&S))&&!(n(y)===1&&(y&S))&&
    !(n(S)>=4&&(x&omitted&&n(x&S&31)>=2||y&omitted&&n(y&S&31)>=2)));
  for(let g=d;g;g=(g-1)&d)if(close(1,g)===S){
    const rows=choices.filter(r=>!(g&~r.host));
    if(!rows.length)continue;
    raw++;
    const key=S+":"+rows.map(r=>64*r.x+r.y).join(",");
    if(!states.has(key))states.set(key,{S,g,rows});
    else states.get(key).g|=g;
  }
}
const P=30,U=[];
for(let t of states.values()){
  t.K=0;t.O=0;
  for(let p of E)if(!(p&~P)){
    const [i,j]=el(p);
    if((t.g&edge[1|i])&&(t.g&edge[1|j])&&(close(i,t.g&induced(62))&j)){
      t.K|=edge[p];t.O|=p;
    }
  }
  if(!t.K)continue;
  let {rows,S}=t; const out=Array.from({length:64},()=>[]);
 for(let r of rows)out[r.x].push(r.y);
 const w=Array(6),appear=new Set();
 function rec(i){
   if(i===6){
     if(!out[w[5]].includes(w[0]))return;
     const J=w.reduce((s,x)=>s|x,0);
     for(let j=0;j<3;j++){
       let d=S;
       for(let m of [j,j+3])d&=D[w[m]][w[(m+5)%6]]&D[w[m]][w[(m+1)%6]];
       if(!d||(!(d&~J)&&n(d)===1)||(d===4&&(S&32)))return;
     }
     for(let j=0;j<6;j++)appear.add(64*w[j]+w[(j+1)%6]);
     return;
   }
   for(let x of (i?out[w[i-1]]:L)){
     if(i&&x<w[0])continue; // cyclic minimum; reverse traversals still included
     w[i]=x;rec(i+1);
   }
 }
 rec(0);
 rows=rows.filter(r=>appear.has(64*r.x+r.y));
 if(!rows.length)continue;

  t.rows=rows;t.B=t.rows.reduce((a,r)=>a&(r.x|r.y),63);
  U.push(t);
}
return {raw,m:states.size,U};}
const fit=(t,x)=>!(x&~t.S)&&!(induced(x)&~t.g);
// A shared alternator forces unit separation. J is the set of hues in whose
// same component both endpoints lie. An approaching slot cannot lie in J.
function pass(t,u,J=1){
  const b=t.B&u.B;if(!b)return true;
  const fail=(t,u)=>t.rows.filter(r=>fit(u,r.x)).reduce((a,r)=>a&r.y,u.S);
  if(fail(t,u)||fail(u,t))return false;
  let present=0,absent=0,any=false,back=0;
  for(let {x} of t.rows)if((x&~J)&&fit(u,x))
    for(let {x:z} of u.rows)if((z&~J)&&fit(t,z)&&!(b&(x^z))){
      any=true;present|=x;back|=z;absent|=63^x;
    }
  // One-way rule: a hue alternating at t and supported at u has
  // to appear on some approaching first slot. Also apply with t,u swapped.
  if((t.B&u.S&~present)||(u.B&t.S&~back))return false;
  return any&&!(b&(t.S|u.S)&~(present&absent));
}

const A=enumerate(1),W=enumerate(3),T=W.U.filter(t=>t.O&2),trace=[];
check(A.U.every(t=>t.B),"each has a mark");
const base=t=>t.S&31, types=[7,11,19]; // possible non-6 terminal types 123,124,125
let tp=0;
for(let p of T)for(let q of T)if(pass(p,q,3)){
  tp++;
  for(let t of [p,q]){
    check(types.includes(base(t))&&t.K===edge[base(t)^1],"single terminal type");
    check(t.g===induced(t.S),"full graph incl. possible pendant leaf");
    check(t.B===(31^base(t)),"two complementary marks");
    // Every legal unrestricted row for this graph retains both marks.
    for(let r of pairs)if(!(t.g&~r.host))
      check(!(t.B&~(r.x|r.y)),"unrestricted marks");
  }
  check(base(p)!==base(q)&&(p.B&q.B),"distinct non-6 types and shared mark");
  if(base(p)!==19)continue;
  const k=base(q)^3,j=12^k;
  const other=A.U.filter(t=>pass(p,t)&&pass(q,t)&&!(p.B&q.B&t.B));
  check(other.every(t=>!(t.K&edge[18])),"no second 25 change");
  const R=other.filter(t=>t.O&16);
  let ru=0;
  for(const r of R){
    check(r.K===edge[16|j]&&(p.B&r.B),"5 must change to j, and p-r unit");
    for(const u of other){
      if(!pass(r,u)||(p.B&r.B&u.B)||(q.B&r.B&u.B))continue;
      ru++;
      check(u.K===edge[12],"only 34 remains");
      check((r.B&u.B&2)&&!((r.S|u.S)&2),"common mark 2 absent at both sites");
    }
  }
  trace.push([p.S,q.S,other.length,R.length,ru]);
}
console.log([A.raw,A.m,A.U.length,W.raw,W.m,W.U.length,T.length,tp].join(" "));
for(let row of trace)console.log(row.join(" "));
