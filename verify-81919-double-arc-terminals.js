// Standalone exact screen for double 1-arc literal terminal centers on an 81919 bridge.
// Run with Node.js. A hue set is a six-bit mask in increasing label order.
"use strict";
const check=(v,m)=>{if(!v)throw Error(m)};
const V=[1,2,4,8,16,32], el=s=>V.filter(a=>s&a), n=s=>el(s).length;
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

// A terminal label i means an actual graph cycle uses edge 1i.
function terminals(S,g){
 let a=0;
 for(let i of [2,4])if((g&edge[1|i])&&(close(1,g^edge[1|i])&i))a|=i;
 return a;
}
// Each opposite pair restricts the root hues in a bilateral tangent sector.
const D=Array.from({length:64},()=>Array(64).fill(0));
for(let {x,y} of pairs){
 D[x][y]=V.reduce((z,i)=>el(x).every(a=>el(y).some(b=>ok(i|a|b)))?z|i:z,0);
}
const states=new Map();
let raw=0;
const leafSlot=x=>x===9||x===17;
for(let S=1;S<64;S+=2)if(n(S)>=3){
  const d=induced(S),choices=pairs.filter(({x,y})=>
    !(n(x)===1&&(x&S))&&!(n(y)===1&&(y&S))&&
    !(leafSlot(x)&&(y&32))&&!(leafSlot(y)&&(x&32))&&
    !(n(S)>=4&&(((x&1)&&(x&S&~1))||((y&1)&&(y&S&~1)))));
  for(let g=d;g;g=(g-1)&d)if(close(1,g)===S&&terminals(S,g)){
    const rows=choices.filter(r=>!(g&~r.host));
    if(!rows.length)continue;
    raw++;
    const key=S+":"+rows.map(r=>64*r.x+r.y).join(",");
    if(!states.has(key))states.set(key,{S,g,rows});
    else states.get(key).g|=g;
  }
}
const alt=rows=>rows.reduce((z,r)=>z&(r.x|r.y),30);
const U=[];
let live=0,split=0;
for(let {S,g,rows} of states.values()){
 const out=Array.from({length:64},()=>[]);
 for(let r of rows)out[r.x].push(r.y);
 const w=Array(6),appear=new Set(),words=[];
 function rec(i){
   if(i===6){
     if(!out[w[5]].includes(w[0]))return;
     const J=w.reduce((s,x)=>s|x,0);
     for(let j=0;j<3;j++){
       let d=S;
       for(let m of [j,j+3])d&=D[w[m]][w[(m+5)%6]]&D[w[m]][w[(m+1)%6]];
       if(!d||(!(d&~J)&&n(d)===1))return;
     }
     for(let j=0;j<6;j++)appear.add(64*w[j]+w[(j+1)%6]);
     words.push(w.slice());return;
   }
   for(let x of (i?out[w[i-1]]:L)){
     if(i&&x<w[0])continue; // cyclic minimum; reverse traversals still included
     w[i]=x;rec(i+1);
   }
 }
 rec(0);
 rows=rows.filter(r=>appear.has(64*r.x+r.y));
 if(!rows.length)continue;
 live++;
 const put=rows=>{
   const B=alt(rows);
   check(rows.length&&n(B)>=2,"alternators");
   U.push({S,g,rows,B,O:terminals(S,g)});
 };
 if(n(alt(rows))>=2){put(rows);continue}
 // Exceptional words must be separated into two incompatible families.
 split++;
 const i=alt(rows);
 check(i===2||i===4,"exceptional core");
 const other=i^6, A=1|i;
 const leaf=[8,16].find(k=>!(g&edge[other|k]));
 check(leaf&&((S|32)===((63^i)|32)),"exceptional support");
 const Q=other|leaf, R=32|(24^leaf);
 check(!(g&edge[Q]),"no robust Q");
 for(let w of words){
   const guard=w.some(x=>x&32);
   const even=w.findIndex(x=>guard?x===A:x===Q);
   check(even>=0,"no base slot");
   for(let j=0;j<6;j++){
    let x=w[(even+j)%6];
    if(guard)check(j%2?(x&R)===R:x===A,"guard word");
    else if(j%2===0)check(x===Q,"other word");
   }
 }
 put(rows.filter(r=>(r.x|r.y)&32));
 put(rows.filter(r=>!((r.x|r.y)&32)));
}
const fit=(t,x)=>!(x&~t.S)&&!(induced(x)&~t.g);
// A shared alternator forces unit separation. J is the set of hues in whose
// same component both endpoints lie. An approaching slot cannot lie in J.
function pass(t,u,J=1){
  const b=t.B&u.B;if(!b)return true;
  let present=0,absent=0,any=false;
  for(let {x} of t.rows)if((x&~J)&&fit(u,x)){
    if(!u.rows.some(s=>(s.x&~J)&&fit(t,s.x)&&!(b&(s.x^x))))continue;
    any=true;present|=x;absent|=63^x;
  }
  return any&&!(b&(t.S|u.S)&~(present&absent));
}

const M=U.filter(t=>n(t.B)===2), D0=U.filter(t=>t.O===6);
for(let t of M)for(let u of M)if(t.B===u.B)check(!pass(t,u),"no repeated pair");
// If a and b both share a mark with t, both have unit contact to t.
// Any through-arc about a at t must avoid all hues supported at b.
const bad=(a,t,b)=>(a.B&t.B)&&(b.B&t.B)&&
                  a.rows.filter(r=>fit(t,r.x)).reduce((z,r)=>z&r.x,b.S);
let r2=0,r3=0,p2=0,p3=0;
for(let t of D0)for(let i=0;i<U.length;i++){
 const a=U[i];
 if(!pass(t,a))continue;
 if(a.O===6){r2++;if(pass(t,a,7))p2++}
 for(let j=0;j<=i;j++){
   const b=U[j];
   if((a.O|b.O)!==6||(t.B&a.B&b.B)||!pass(t,b)||!pass(a,b))continue;
   r3++;
   if(bad(a,t,b)||bad(b,t,a)||bad(t,a,b)||bad(b,a,t)||bad(a,b,t)||bad(t,b,a))continue;
   p3++;
 }
}
const counts=[raw,states.size,live,split,U.length,M.length,D0.length,r2,r3,p2,p3];
console.log(counts.join(" "));
check(!p2&&!p3,"terminal survivors");
check(counts.join()==="881,98,98,8,106,69,26,24,128,0,0","replay counts");
console.log("PASS 81919 double 1-arc terminals");
