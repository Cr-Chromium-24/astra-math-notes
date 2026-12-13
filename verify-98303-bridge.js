"use strict";
// Through-12 starts and strict hub seams for 98303. Pure ECMAScript, no imports.

const V=[1,2,4,8,16,32],el=s=>V.filter(h=>h&s),D=Array.from({length:64},(_,i)=>el(i)),n=s=>D[s].length;
const txt=s=>D[s].map(h=>V.indexOf(h)+1).join("");
const E=V.flatMap(i=>V.filter(j=>i<j&&((i!==1&&i!==2)||j!==32)).map(j=>i|j));
const edge=Object.fromEntries(E.map((e,i)=>[e,1<<i])),L=V.concat(E,[52,56]);
const ok=t=>n(t)===3&&![50,44,52,56].includes(t);
const close=(a,g)=>{for(let j=0;j<6;j++)for(let e of E)if(e&a&&g&edge[e])a|=e;return a};
const cycle=(g,e)=>(g&edge[e])&&(close(e&-e,g^edge[e])&(e^(e&-e)));
const split=(x,y)=>V.reduce((a,i)=>D[y].some(j=>D[x].every(k=>ok(i|j|k)))?a|i:a,0);
const dc=Array.from({length:64},(_,i)=>Array.from({length:64},(_,j)=>split(i,j)));
const J=[];
for(let e of E)J[e]=Object.fromEntries(V.map(i=>[i,V.reduce((z,j)=>D[e].every(h=>ok(i|j|h))?z|j:z,0)]));
const bank=[];
for(let x of L)for(let y of L)if(!(x&y)){
 let u=63&~(x|y);
 if(!D[x].every(i=>dc[y][i]&u)||!D[y].every(j=>dc[x][j]&u))continue;
 let host=E.reduce((a,e)=>D[x].some(i=>J[e][i]&y)?a|edge[e]:a,0);
 let sing=(n(x)===1?x:0)|(n(y)===1?y:0);
 bank.push({x,y,host,sing});
}


const check=(b,s)=>{if(!b)throw Error(s)};
const wk=new Map();
function words(S,rows){
 const key=S+":"+rows.map(r=>64*r.x+r.y).join(",");
 if(wk.has(key))return wk.get(key);
 const next=Array.from({length:64},()=>[]),w=[],W=[];
 for(let r of rows)next[r.x].push(r.y);
 function rec(i){
  if(i<6){
   for(let x of i?next[w[i-1]]:L)if(!i||x>=w[0]){w[i]=x;rec(i+1)}
   return;
  }
  if(!next[w[5]].includes(w[0]))return;
  let alt=63;
  for(let j=0;j<3;j++){
   let m=S;
   for(let k of [j,j+3]){
    m&=dc[w[k]][w[(k+1)%6]]&dc[w[k]][w[(k+5)%6]];
    alt&=w[k]|w[(k+1)%6];
   }
   if(!m||(n(m)===1&&(m&15)))return;
  }
  const miss=E.reduce((z,e)=>w.some(x=>!(x&e))?z|edge[e]:z,0);
  W.push({w:[...w],alt,miss});
 }
 rec(0);wk.set(key,W);return W;
}
function marks(g,W){
 let A=63,M=0;
 for(let t of W){A&=t.alt;M|=t.miss}
 return g&~M?null:A;
}



const roots=[],counts=[0,0,0,0];
let exc=0;
function rowList(g,S){
 return bank.filter(r=>!(r.sing&S)&&!(g&~r.host)
              &&D[r.x].every(i=>dc[r.y][i]&S)&&D[r.y].every(j=>dc[r.x][j]&S));
}
function sector(T,h,L,z){
 const W=T.filter(t=>!t.w.some((x,i)=>x===L&&(t.w[(i+3)%6]&h)));
 return W.filter(t=>z?t.w.filter(x=>x===L).length<3:!(t.alt&h));
}
function fit(g,T,h,L){
 let m=marks(g,T);
 if(m===null)return [];
 return m&h?T.filter(t=>!t.w.includes(L)):T;
}
function thin(g,T){
 let A=marks(g,T);return A!==null&&n(A&28)<2
}
function rot(w,i){return w.slice(i).concat(w.slice(0,i))}
function root(g,S,H,W){
 if(!H.includes(3))return;
 counts[0]++;if(marks(g,W)===null)return;
 counts[1]++;if(!thin(g,W))return;counts[2]++;
 let keep=0;
 for(let a of H)if(a!==3&&(a&1))for(let b of H)if(b!==3&&(b&2)){
   let J=2|(a^1),I=1|(b^2);
   for(let z=0;z<4;z++){
    let T=sector(sector(W,1,J,z&1),2,I,z&2);
    T=fit(g,T,1,J);T=fit(g,T,2,I);
    if(!thin(g,T))continue;
    check(n(I|J)===4,"distinct leaves");
    let B=31&~(I|J);
    check(!(g&~[3,a,b,(I|J)^3,32|(I^1),32|(J^2),B|(I^1)].reduce((s,e)=>s|edge[e],0)),"spine");
    for(let f of [I,J])check(!thin(g,T.filter(t=>!t.w.includes(f))),"compulsory pair");
    for(let t of T)if(!(t.alt&B)){
      for(let f of [I,J])check(t.w.filter(x=>x===f).length===2,"pair count");
      check(t.w.filter(x=>x&B).length===2,"third count");
    }else if(t.w.some(x=>!(x&B)&&x!==I&&x!==J)){
      exc++;
      check([I,J].some(f=>t.w.every(x=>x===((f&3)|B)||x===((f&28)|32))),"marked exception");
    }
    for(let l of V)if(l!==B&&l!==32)check(!thin(g,T.filter(t=>t.alt&l)),"other mark");
    roots.push({g,S,I,J,B,T});keep++;
   }
 }
 if(keep)counts[3]++;
}
const sides={};
for(let h of [1,2])for(let a of [4,16])sides[h|a]=[new Map(),new Map()];
function ends(g,S,H,W){
 if((S&3)!==3)return;
 for(let h of [1,2])for(let a of [4,16]){
  let A=h|a;if(!H.includes(A))continue;
  let s=3^h;
  for(let side=0;side<2;side++){
   let B=[];
   for(let t of W){
    if(t.w.filter(x=>x&s).length!==2)continue;
    for(let i=0;i<6;i++){
      let w=rot(t.w,i);
      if(!(w[0]&s)||!(w[4]&s)||(w[side?4:1]&A))continue;
      if(A===5&&(!(w[1]&8)||!(w[5]&8)||
         !((w[2]&32)&&(w[3]&16)||(w[2]&16)&&(w[3]&32))))continue;
      B.push({...t,w:side?w:rot(w,3)});
    }
   }
   if(marks(g,B)===null)continue;
   for(let t of B)sides[A][side].set(t.w.join(","),t.w);
  }
 }
}
for(let g=1;g<1<<E.length;g++){
 const S=E.reduce((r,e)=>g&edge[e]?r|e:r,0);
 if((S&3)!==3||close(1,g)!==S)continue;
 const H=E.filter(e=>(e&3)&&cycle(g,e));if(!H.length)continue;
 const rows=rowList(g,S);if(!rows.length)continue;
 const W=words(S,rows);
 root(g,S,H,W);ends(g,S,H,W);
}
check(counts.join() === '2587,683,382,32' && roots.length===128 && exc===28,'counts');
console.log(counts,roots.length,exc);
const dis=(w,v)=>w.every((x,l)=>!(x&v[l]));
for(let h of [1,2])for(let a of [4,16]){
 const A=h|a,C=new Map();
 for(let p of roots)for(let t of p.T)for(let i=0;i<6;i++)if(t.w[i]===A){
   let w=rot(t.w,(i+2)%6);C.set(w.join(","),w);
 }
 const q=[...sides[A][0].values()],p=[...sides[A][1].values()];
 let hits=0;
 for(let t of C.values()){
   let X=p.filter(w=>dis(t,w)),Y=q.filter(v=>dis(t,v));
   for(let w of X)for(let v of Y)if(dis(w,v)){
     hits++;
   }
 }
 check(!hits,'chord');console.log(txt(A),C.size,p.length,q.length,hits);
}
