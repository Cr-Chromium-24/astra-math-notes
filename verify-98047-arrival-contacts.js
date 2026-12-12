// 98047: arrival contacts in a finally minimized sample.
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
const support=(p,I)=>txt(p.S)+"-"+txt(I);

const required=s=>((s&32)?31:0)|((s&8)?5:0)|((s&16)?6:0);
const byid=i=>U.find(p=>p.id===i);
const ids=[9,12,16,29,32,36,48,51,55,66,69,73,269,272,281,284,288];

const core=ids.map(id=>{
 const p=byid(id);
 check(p.act.length===1&&n(p.S&31)===4,"support");
 const I=p.act[0],J=(p.S&31)^I,miss=(~p.S)&31;
 check(!(p.g&(edge[I]|edge[J])),"diagonal");
 const W=p.W.filter(w=>!(w.single&required(p.S))&&
   !w.some((x,k)=>(x&1)&&w[(k+3)%6]===J));
 for(let w of W)if(!(w.alt&miss)){
   check(!w.alt&&w.count===2&&w.includes(J)&&(w.hues&31)===31,"unmarked");
 }
 return {...p,I,J,miss,W};
});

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
  if(key==="9>73"||key==="73>9"){
    let diff=false;
    for(let w of r.P)for(let v of r.T)if(col(w,v)){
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
    if(a===b)check(p.miss===q.miss,"MM distinct");
    else exceptional.add(key);
    continue;
  }
  check(p.miss!==q.miss,"UU equal");
  let seen=false,common=p.I;
  for(let w of r.P)if(fit(q,w[0])&&(w[0]===p.I||!(w[0]&p.I)))
  for(let v of r.T)if(fit(p,v[0])&&col(w,v)&&!(v[0]&(w[0]===p.I?h:p.I^h))){
    if(v[0]&q.miss)continue;
    seen=true;common&=v[0];
    if(v[0]&1){
      check(v[0]===q.I,"local reverse 1");
      if(w[0]===p.I&&w[3]===p.I||!w.count)exceptional.add(key);
    }
  }
  if(seen)check(common,"no common return");
 }
 console.log(mode,count,special,[...exceptional].sort().join(" "));
 const expected={
   UU:[168,0,["12>36"]],
   UM:[10,1,["69>73","69>288","73>16","284>73","284>288"]],
   MU:[9,1,["73>69","73>284","288>69","288>284"]],
   MM:[104,0,[]]
 }[mode];
 check(count===expected[0]&&special===expected[1]&&[...exceptional].sort().join()===expected[2].sort().join(),mode);
}
for(let a of [0,1])for(let b of [0,1])contact(a,b);
for(let p of core.filter(p=>p.id===69||p.id===284))
 check(p.W.every(w=>w.hues&2),"missing 2 on all slots");
console.log("PASS 98047 arrival contacts");
