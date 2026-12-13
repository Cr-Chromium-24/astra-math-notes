"use strict";
// Two-sided thin signed 12 reductions for 229119. Pure ECMAScript, no imports.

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


const candidate=B.filter(p=>!p.M&&p.T.some(t=>t.w.includes(p.I))&&p.T.some(t=>t.w.includes(p.J))&&p.T.some(t=>t.w.some(x=>n(x&24)!==1)));
const normalize=(w)=>{
 let r=w.slice().reverse(),all=w.map((_,i)=>w.slice(i).concat(w.slice(0,i)).join("-"));
 return all.concat(r.map((_,i)=>r.slice(i).concat(r.slice(0,i)).join("-"))).reduce((m,n)=>n<m?n:m)
};
check(ct(candidate).join()==="128,32","thin families");
const patterns=["IBIBIB","JBJBJB","IBIBJB","IBJBJB","IJBIJB","IJIBJB","JIJBIB"].map(s=>normalize(s.split("")));
for(let p of candidate){
 const I=p.I,J=p.J,b=p.missing;
 check((I&J)===0&&n(b)===1,"distinct leaves");
 if(I>J)continue;
 for(let {w} of p.T){
   let tag=normalize(w.map(x=>x===I?"I":x===J?"J":(x&b)?"B":"?"));
   if(patterns.includes(tag))continue;
   if(I===5&&J===10&&p.g===149&&normalize(w)===normalize([18,40,18,40,18,40]))continue;
   check(I===9&&J===18&&p.g===6185&&[24,56].some(y=>normalize(w)===normalize([4,9,6,y,5,18])),"exceptional form");
 }
}

const sy=x=>((x&1)<<1)|((x&2)>>1)|(x&60);
const mat=Array.from({length:64},(_,x)=>Array.from({length:64},(_,y)=>!(x&y)&&D[x].every(i=>dc[y][i])&&D[y].every(i=>dc[x][i])));
for(let [c,d,count] of [[4,8,'16,58,26'],[4,16,'10,65,28'],[8,16,'4,30,14']]){
 let I=1|c,J=2|d,b=28^(c|d),A=1|d,B0=2|c;
 let U=uniq(candidate.filter(p=>p.I===I&&p.J===J).flatMap(p=>p.T.filter(t=>!(t.alt&b)&&!t.w.every((x,i)=>x===I||x===J?t.w[(i+3)%6]===x:true)).map(t=>t.w.join()))).map(s=>s.split(',').map(Number));
 let R=primary.filter(q=>q.L&c&&q.g&edge[I]&&q.g&edge[J]&&!(q.g&(edge[A]|edge[B0]))&&(q.g&(edge[3]|edge[b|2]))&&(q.g&(edge[3]|edge[b|1])));
 let W=[];
 const cache=new Map();
 for(let p of R){
 let Z0=p.T;
 if(!Z0.some(t=>t.w.includes(A))||!Z0.some(t=>t.w.includes(B0)))continue;
 let yes=Z0.some(t=>{
   let k=t.w.join();
   if(!cache.has(k))cache.set(k,U.some(w=>w.some((_,i)=>w.every((x,j)=>mat[x][t.w[(i+j)%6]]))));
   return cache.get(k)
 });
 if(yes)W.push(p);
 }
 check(!W.length&&[U.length,...ct(R)].join()===count,"reversal fails");
 console.log("reversal",txt(I),txt(J),U.length,ct(R),W.length);
}
const fitG=(x,g)=>E.every(e=>(x&e)!==e||g&edge[e]);

const L0=candidate.filter(p=>p.g===149);
const P=uniq(L0.flatMap(p=>p.T.map(t=>t.w.join()))).map(w=>w.split(',').map(Number));
const ordinary=P.filter(w=>w.filter(x=>x===10).length>=2&&w.filter(x=>x===5).length===1&&w.every((x,i)=>i%2===0?x===5||x===10:!!(x&16)));


const Q=primary.filter(p=>p.L&8);
const edgeTest=(z,h)=>z.g&edge[sy(h)];



const table=mat;
const cache=new Map();
const sim=t=>{
 let name=t.w.join();
 if(!cache.has(name)){
   let w=t.w.map(sy);
   cache.set(name,ordinary.some(o=>w.some((_,k)=>o.every((x,j)=>table[x][w[(k+j)%6]]))))
 }
 return cache.get(name)
}

for(let a of [18,40]){
 let list=[];
 for(let p of Q)if(edgeTest(p,a)){
   let T=p.T.filter(t=>t.w.every(x=>!(x&sy(a&10))&&(!(p.g&edge[40])||p.g&(edge[48]|edge[36])||!(x&32))));
   let m=marks(p.g,T);if(m===null)continue;
   if(T.some(sim)&&T.some(t=>t.w.some((k,i)=>!(sy(k)&48)&&fitG(sy(k),149)&&t.w.every((v,j)=>table[(i+j)%2?a:(a^58)][sy(v)]))))list.push({g:p.g,m:sy(m),T,p});
 }
 check(ct(list).join()===(a===18?"4,2":"20,8"),"through counts");
 check(list.every(r=>(r.m&1)||((r.m&20)===20&&(r.p.L&2))),"mark 1 or signed12 with 35");
 console.log("through",txt(a),ct(list));
}
