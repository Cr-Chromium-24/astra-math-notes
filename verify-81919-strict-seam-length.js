// No 60-degree common 1j seam at a robust 1-cycle, profile 81919.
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

// D(X,Y) is the permissible genuine hue set in a tangent sector for X.
const D=(X,Y)=>V.reduce((s,k)=>
  el(Y).some(y=>el(X).every(x=>ok(x|y|k)))?s|k:s,0);
const bad=(x,y)=>(x===9||x===17)&&(y&32);
for(let r of pairs){r.dx=D(r.x,r.y);r.dy=D(r.y,r.x)}
const txt=s=>el(s).map(v=>V.indexOf(v)+1).join("");
const fit=(v,x)=>!(x&~v.S)&&!(induced(x)&~v.g);
const cycle=(g,k)=>(g&edge[k])&&(close(1,g^edge[k])&(k^1));

function states(I,end){
 const merged=new Map();
 for(let S=1;S<64;S++)if(n(S)>=3&&(S&I)===I){
  const d=induced(S);
  const banned=x=>(n(x)===1&&(x&S))||((S|32)===57&&x===56);
  const base=pairs.filter(r=>!banned(r.x)&&!banned(r.y)&&
      !bad(r.x,r.y)&&!bad(r.y,r.x)&&(!end||((r.dx&S&~I)&&(r.dy&S&~I))));
  for(let g=d;g;g=(g-1)&d){
   if(close(1,g)!==S)continue;
   if(end?!cycle(g,I):![3,5,9,17].some(k=>cycle(g,k)))continue;
   const rows=base.filter(r=>!(g&~r.host));
   if(!rows.length||(!end&&!rows.some(r=>r.x===I)))continue;
   const key=S+":"+rows.map(r=>64*r.x+r.y).join(",");
   if(merged.has(key))merged.get(key).g|=g;
   else merged.set(key,{S,g,rows});
  }
 }
 for(let v of merged.values()){
   v.out=Array.from({length:64},()=>[]);
   for(let r of v.rows)v.out[r.x].push(r.y);
   v.safe=v.rows.filter(r=>!(r.x&I)).map(r=>r.x);
 }
 return [...merged.values()];
}

// One chart with P0 = I. When p is omitted, check just T and U.
// tr and ur have already been filtered for T2, U5 and, when p is
// supplied, for T3 and U4 fitting p. All row relations are symmetric.
function chart(I,h,t,u,tr,ur,p){
 for(let {x:t2,y:t3} of tr)if(!(t3&h))
 for(let {x:u5,y:u4} of ur)if(!(u4&(I^h)))
 for(let u3 of u.out[u4])if(!(u3&t3))
 for(let t4 of t.out[t3])if(!(t4&u4))
 for(let u2 of u.out[u3])if(!(u2&t2))
 for(let t5 of t.out[t4])if(!(t5&u5))
 for(let t0 of t.out[t5])if(!(t0&I))
 for(let u0 of u.out[u5])if(!(u0&(I|t0)))
 for(let t1 of t.out[t0])if(t.out[t1].includes(t2))
 for(let u1 of u.out[u0])if(!(u1&t1)&&u.out[u1].includes(u2)){
  if(!p)return true;
  for(let p1 of p.out[I])if(fit(u,p1)&&!(p1&(t1|u1)))
  for(let p2 of p.out[p1])if(!(p2&(t2|u2)))
  for(let p3 of p.out[p2])if(!(p3&(t3|u3)))
  for(let p4 of p.out[p3])if(!(p4&(t4|u4)))
  for(let p5 of p.out[p4])if(!(p5&(t5|u5))&&p.out[p5].includes(I))return true;
 }
 return false;
}

for(let I of [3,9]){
 const ends=states(I,true),centers=states(I,false);
 for(let h of el(I)){
  let all=0,safe=0,fitBoth=0,forward=0,reflected=0,final=0;
  for(let i=0;i<ends.length;i++)for(let j=i;j<ends.length;j++){
    let t=ends[i],u=ends[j];all++;
    if(!t.safe.some(x=>u.safe.some(y=>!(x&y))))continue;
    safe++;
    let tr=t.rows.filter(r=>(r.x&~I)&&fit(u,r.x));
    let ur=u.rows.filter(r=>(r.x&~I)&&fit(t,r.x));
    if(!tr.length||!ur.length)continue;
    fitBoth++;
    if(!chart(I,h,t,u,tr,ur))continue;
    forward++;
    if(!chart(I,h,u,t,ur,tr))continue;
    reflected++;
    for(let p of centers){
      if(!p.out[I].some(x=>fit(u,x))||!p.out[I].some(x=>fit(t,x)))continue;
      const a=tr.filter(r=>fit(p,r.y)),b=ur.filter(r=>fit(p,r.y));
      if(![a,b].every(rows=>el(I).every(k=>rows.some(r=>!(r.y&k)))))continue;
      if(chart(I,h,t,u,a,b,p)&&chart(I,h,u,t,b,a,p)){final++;break}
    }
  }
  const counts=[centers.length,ends.length,all,safe,fitBoth,forward,reflected,final];
  console.log(txt(I),txt(h),counts.join(" "));
  check(final===0,"survivor");
 }
}
console.log("PASS 81919 strict seam length");
