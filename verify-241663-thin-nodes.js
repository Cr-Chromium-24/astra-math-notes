"use strict";
// Signed graphs through 12 with fewer than two guaranteed 345 marks.

const V=[1,2,4,8,16,32],el=s=>V.filter(h=>h&s),D=Array.from({length:64},(_,i)=>el(i)),n=s=>D[s].length;
const txt=s=>D[s].map(h=>V.indexOf(h)+1).join("");
const E=V.flatMap(i=>V.filter(j=>i<j&&(i!==1||j!==32)).map(j=>i|j));
const edge=Object.fromEntries(E.map((e,i)=>[e,1<<i])),L=V.concat(E,[50,44]);
const ok=t=>n(t)===3&&![38,42,52,56].includes(t);
const close=(a,g)=>{for(let j=0;j<6;j++)for(let e of E)if(e&a&&g&edge[e])a|=e;return a};
const cycle=(g,e)=>(g&edge[e])&&(close(e&-e,g^edge[e])&(e^(e&-e)));
const desc=g=>E.filter(e=>g&edge[e]).map(txt).join(".");
const active=(S,x)=>n(x)===2&&(x&1)&&!(x&~S);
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
   if(!m||(n(m)===1&&(m&31)))return;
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

let rowsCount=0,wordsCount=0,rare=0,graphs=0;
let thin=0,bare=0,exceptional=0;
for(let g=1;g<1<<E.length;g++){
 if(!cycle(g,3))continue;
 const S=E.reduce((r,e)=>g&edge[e]?r|e:r,0);
 if(close(1,g)!==S)continue;
 const rows=bank.filter(r=>!(r.sing&S)&&!(g&~r.host)
              &&D[r.x].every(i=>dc[r.y][i]&S)&&D[r.y].every(j=>dc[r.x][j]&S));
 if(!rows.length)continue;
 rowsCount++;
 const W=words(S,rows),A=marks(g,W);
 if(A===null)continue;
 wordsCount++;if(n(A&28)>=2)continue;rare++;
 let keep=0;
 for(let c of [4,8,16])if(cycle(g,c|1)){
   let J=c|2;
   let Y=W.filter(t=>!t.w.some((x,i)=>x===J&&(t.w[(i+3)%6]&1)));
   for(let z=0;z<2;z++){
    let T=Y.filter(t=>z?t.w.filter(x=>x===J).length<3:!(t.alt&1));
    let m=marks(g,T);if(m===null)continue;
    if(m&1){T=T.filter(t=>!t.w.includes(J));m=marks(g,T)}
    if(m===null||n(m&28)>=2)continue;
    keep++;
    if(desc(g)==="12.15.26.56"){bare++;continue}
    thin++;
    const b=31&~S,j=(S&31)&~(3|c),I=j|1;
    check(n(b)===1&&n(j)===1,"support");
    check(E.filter(e=>(e&1)&&(g&edge[e])).length===2&&!(g&edge[J]),"graph");
    function viable(f){let a=marks(g,T.filter(f));return a!==null&&n(a&28)<2}
    check(!viable(t=>!t.w.includes(I)),"no hub activation");
    check(!viable(t=>!t.w.some(x=>(x&J)===J)),"no second pair");
    if(viable(t=>!t.w.includes(J)))check(c===16&&!(S&32),"triple exception");
    for(let h of V)if(h!==b)check(!viable(t=>t.alt&h),"extra mark");
    for(let t of T)if(t.w.some(x=>!(x&b)&&x!==I&&(x&J)!==J)){
      exceptional++;
      check(t.w.filter(x=>x===(1|b)).length===3&&t.w.every(x=>x===(1|b)||x===(j|32)),"exceptional word");
    }
    for(let t of T)if(!(t.alt&b)){
      const count=f=>t.w.filter(f).length;
      check(count(x=>x===I)===2&&count(x=>(x&J)===J)===2&&count(x=>x&b)===2
             &&t.w.includes(J),"plain word");
    }
   }
 }
 if(keep)graphs++;
}

const totals=[rowsCount,wk.size,wordsCount,rare,graphs,bare,thin,exceptional];
console.log(totals.join(" "));
check(totals.join(" ")==="5757 838 1225 577 23 2 44 8","counts");
