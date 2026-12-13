"use strict";
// Signed activation for 229119. Pure ECMAScript, no imports.

const V=[1,2,4,8,16,32],el=s=>V.filter(h=>h&s),D=Array.from({length:64},(_,i)=>el(i)),n=s=>D[s].length;
const txt=s=>D[s].map(h=>V.indexOf(h)+1).join("");
const E=V.flatMap(i=>V.filter(j=>i<j&&((i!==1&&i!==2)||j!==32)).map(j=>i|j));
const edge=Object.fromEntries(E.map((e,i)=>[e,1<<i])),L=V.concat(E,[52,56]);
const ok=t=>n(t)===3&&![49,50,44,56].includes(t);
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
const G=[],B=[];
const uniq=a=>[...new Set(a)];
for(let g=1;g<1<<E.length;g++){
 if(!E.some(e=>e&1&&g&edge[e]))continue;
 const S=E.reduce((r,e)=>g&edge[e]?r|e:r,0);
 if(close(S&-S,g)!==S)continue;
 const H=E.filter(e=>(e&3)&&cycle(g,e));if(!H.some(e=>e&1))continue;
 const rows=rowList(g,S);if(!rows.length)continue;
 const W=words(S,rows);
 const A=marks(g,W);if(A===null)continue;
 G.push({g,S,W,H,A});
 if(H.includes(3)){
  for(let a of H)if(a!==3&&(a&1))for(let b of H)if(b!==3&&(b&2)){
    let J=2|(a^1),I=1|(b^2);
    for(let z=0;z<4;z++){
     let T=sector(sector(W,1,J,z&1),2,I,z&2);
     T=fit(g,T,1,J);T=fit(g,T,2,I);
     let M=marks(g,T);if(M===null)continue;
     B.push({g,S,I,J,missing:31&~(I|J),T,M});
    }
  }
 }
}
const ct=(X)=>[X.length,uniq(X.map(p=>p.g)).length];
const primary=[];
for(let {g,S,W,H} of G){
 for(let h of H)if(h&1)for(let k of H)if((k&1)&&h<k&&k!==3&&h!==3){
   let L=h^k;
   for(let z=0;z<2;z++){
    let T=sector(W,1,L,z);T=fit(g,T,1,L);
    let M=marks(g,T);if(M===null)continue;
    primary.push({g,S,T,M,L});
   }
 }
}
for(let p of B)primary.push({...p,L:(p.J&28)|2});

const forced=(x)=>x===2?20:x===4?10:x===8?4:2;
function colorAC(U){
 U=U.map(p=>({...p,abs:E.reduce((s,e)=>p.T.every(t=>t.w.every(w=>w&e))?s|edge[e]:s,0)}));
 let old=[];
 while(U.length!==old.length){
  old=U;U=U.filter(p=>D[p.L].every(k=>U.some(q=>q.L&k&&!(p.abs&q.g||q.abs&p.g)&&(!(q.M&p.M)||!((q.M|p.M)&forced(k))&&!(q.M&p.M&(1|k))&&!(q.M&p.M&(q.S^p.S))))));
 }
 return U;
}

const local=primary.map(p=>{
 // Under no required activation: exclude 1a and 2a,34 meeting port pair L.
 let T=p.T.filter(t=>!t.w.some(w=>!(w&~p.S)&&edge[w]&&
    (w&1||w&p.L&&((w&2)||w===12))));
 return {...p,T,M:marks(p.g,T)};
}).filter(p=>p.M!==null);
const R=colorAC(local);
check(ct(local).join()==="460,141"&&ct(R).join()==="56,26","family sizes");
const rows=[
 // port pair, required marks, records, possible supports
 ["23","45",8,["123","1236"]],
 ["23","456",2,["1234","12346"]],
 ["25","3",8,["125","1245"]],
 ["34","2",10,["134","1345","1346","13456"]],
 ["45","35",8,["1245","12456"]],
 ["45","24",20,["1345","13456"]]
];
let total=0;
for(let [l,m,k,ss] of rows){
 let U=R.filter(p=>txt(p.L)===l&&txt(p.M)===m);
 check(U.length===k&&U.every(p=>ss.includes(txt(p.S))),"row "+l+" "+m);
 total+=k;
 if(l==="23")for(let p of U)for(let t of p.T)for(let w of t.w){
  check((w&24)===8||(w&24)===16,"A parity");
  if(p.S&8&&w&8)check(w===40,"A 46");
 }
 if(l==="45"&&m==="24")check(U.every(p=>!(p.g&edge[40])),"E lacks edge 46");
 if(l==="45")for(let p of U)for(let t of p.T){
   let c=m==="35"?20:10;
   check(t.w.every(w=>n(w&c)===1),"D/E parity");
   check(t.w.includes(24)||(t.alt&32),"D/E 45 or 6");
 }
}
check(total===R.length,"coverage");
console.log("229119 signed activation PASS",ct(local),ct(R));
