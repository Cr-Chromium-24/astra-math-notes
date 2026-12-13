// Local finiteness for 245727, using relabeled hues (1,3,5,2,4,6). Pure ECMAScript, no imports.
"use strict";
function check(b,m) { if (!b) throw Error(m); }
const V=[1,2,4,8,16,32], el=s=>V.filter(a=>s&a);
const els=Array.from({length:64},(_,i)=>el(i)), n=s=>els[s].length;
const txt=s=>els[s].map(a=>V.indexOf(a)+1).join("");
const num=s=>[...s].reduce((k,i)=>k|V[i-1],0);
const E="12 13 14 15 23 24 25 26 35 36 45 46 56".split(" ").map(num);
const edge=Object.fromEntries(E.map((e,i)=>[e,1<<i]));
const bits=g=>E.filter(e=>g&edge[e]), gid=q=>q.reduce((a,e)=>a|edge[e],0);
const L=V.concat(E), sign=x=>x&7?(x&56?0:1):-1;
const ok=t=>n(t)===3&&![7,38,52,56].includes(t);
const D=(x,y)=>V.reduce((s,k)=>els[y].some(b=>els[x].every(a=>ok(a|b|k)))?s|k:s,0);
const dc=Array.from({length:64},()=>Array(64).fill(0));
const J=[];
for(let e of E) J[e]=Object.fromEntries(V.map(i=>[i,V.reduce((z,j)=>
                       els[e].every(h=>ok(i|j|h))?z|j:z,0)]));
for(let x of L)for(let y of L)if(!(x&y))dc[x][y]=D(x,y);

const bank0=[];

for(let x of L)for(let y of L)if(!(x&y)){
 if(els[x].some(i=>!(dc[y][i]&~(x|y)))||els[y].some(i=>!(dc[x][i]&~(x|y))))continue;
 const host=gid(E.filter(e=>els[x].some(i=>J[e][i]&y)));
 bank0.push({x,y,host,sing:(n(x)===1?x:0)|(n(y)===1?y:0)});
}
function rows(g,S) {
 return bank0.filter(r=>!(r.sing&S)&&!(g&~r.host)
  &&(sign(r.x)!==sign(r.y))
  &&els[r.x].every(i=>dc[r.y][i]&S)&&els[r.y].every(i=>dc[r.x][i]&S));
}
const close=(a,g)=>{for(let k=0;k<6;k++){let b=a;for(let e of E)
   if((g&edge[e])&&(e&a))a|=e;if(a===b)return a;}return a};
const coupled=(g,e)=>!!((g&edge[e])&&close(e&-e,g^edge[e])&(e^(e&-e)));
const Sg=g=>bits(g).reduce((s,e)=>s|e,0);



const graphs=[];
for(let g=1;g<8192;g++){
 let S=Sg(g);if(close(S&-S,g)!==S)continue;
 let Q=gid(E.filter(e=>coupled(g,e)));if(!Q)continue;
 if(sign(S))continue;
 let raw=rows(g,S);
 if(!raw.some(r=>sign(r.x)===1)||!raw.some(r=>sign(r.x)===-1))continue;
 graphs.push({g,S,Q,raw});
}

let G=graphs,prev=8191;
const fine=[G.length],St=[];
for(let i=0;i<13;i++){
 const A=[];
 for(let p of G){
  let R=p.raw.filter(r=>[r.x,r.y].every(x=>n(x)!==2||(x&~p.S)||(edge[x]&prev)));
  let m=R.reduce((z,r)=>z&(r.x|r.y),63);
  if(m||!R.some(r=>sign(r.x)===1)||!R.some(r=>sign(r.x)===-1))continue;
  A.push(p)
 }
 let nq=A.reduce((m,p)=>m|p.Q,0);
 if(A.length===2)console.log('two masks:',A.map(p=>p.g).join(' '));
 fine.push(A.length);St.push(bits(nq).map(txt));G=A;
 if(nq===prev||!nq)break;
 prev=nq
}
console.log(fine.join(" ")); for(let a of St)console.log(a.join(" "));
check(fine.join()==="4018,61,2,0","stages");
check(St[0].join()==="13,14,15,23,24,25,26,35,36,46,56","first");
check(St[1].join()==="25,26,35,36","second");
