"use strict";
// Active seam strictness for 229119. Pure ECMAScript, no imports.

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
function rot(w,i){return w.slice(i).concat(w.slice(0,i))}


const dis=(a,b)=>a.every((x,i)=>!(x&b[i]));
const G=[];
for(let g=1;g<1<<E.length;g++){
 const S=E.reduce((r,e)=>g&edge[e]?r|e:r,0);
 if(close(S&-S,g)!==S)continue;
 const H=E.filter(e=>((e&3)||e===12)&&cycle(g,e));if(!H.length)continue;
 const rows=rowList(g,S);if(!rows.length)continue;
 const W=words(S,rows);
 const A=marks(g,W);if(A===null)continue;
 G.push({g,S,W,H,A});
}

const heads=[[3,4,16,8],[3,16,4,8],[5,2,8,16],[5,8,2,16],[9,4,0,0],[17,2,0,0],[12,1,2,16],[12,2,1,16]];
function endcheck(e,c,d,b,side,wt=1){
 let ans=[];
 for(let p of G){
  if(!p.H.includes(e)||(p.S&(c|d))!==(c|d))continue;
  let Q=[];
  for(let t of p.W){
    if(t.w.filter(w=>w&c).length!==2||d&&t.w.filter(w=>w&d).length!==2)continue;
    for(let i=0;i<6;i++){
      let w=rot(t.w,i);
      if(!(w[0]&c)||!(w[4]&c)||d&&(!(w[1]&d)||!(w[5]&d)||!((w[2]&32)&&(w[3]&b)||(w[2]&b)&&(w[3]&32))))continue;
      if(wt&&w[side?4:1]&e)continue;
      Q.push({...t,w:side?w:rot(w,3)});
    }
  }
  let M=marks(p.g,Q);if(M===null)continue;
  ans.push({...p,T:Q,M});
 }
 return ans;
}

const triple=Array.from({length:64},(_,x)=>Array.from({length:64},(_,y)=>L.filter(z=>!(x&y||x&z||y&z)&&[[x,y,z],[y,z,x],[z,x,y]].every(([a,b,c])=>D[a].every(i=>D[b].every(j=>D[c].some(k=>ok(i|j|k)))))).reduce((a,z)=>a|1<<L.indexOf(z),0)));
function rotated(X,k){
 let M=new Map();for(let p of X)for(let t of p.T)for(let i=0;i<(k?6:1);i++)if(!k||t.w[i]===k){
  let w=k?rot(t.w,(i+2)%6):t.w;M.set(w.join(","),w)
 }
 return [...M.values()];
}
function apx(e,c){
 let X=endcheck(e,c,0,0,1),Y=endcheck(e,c,0,0,0);
 let p=rotated(X),q=rotated(Y),r=rotated(G.filter(g=>(g.S&e)===e).map(g=>({...g,T:g.W})),e);
 let count=0;
 for(let w of r){
  let xw=p.filter(x=>dis(x,w)),yw=q.filter(y=>dis(y,w));
  for(let x of xw)for(let y of yw)if(w.every((a,i)=>triple[x[i]][y[i]]&(1<<L.indexOf(a)))){
   count++;
   // Common mandatory mark 3 at the two endpoints.
   check(x[1]===4&&y[0]===4&&x.every((H,i)=>!!(H&4)===!!(i%2))&&y.every((H,i)=>!!(H&4)!==!!(i%2)),"mark 3");
  }
 }
 const data=[p.length,q.length,r.length,count];
 check(data.join()===(e===9?"171,227,640,0":"189,173,504,32"),"counts");
 console.log(txt(e),data);
}
for(let [e,c,d,b] of heads)if(d)check(!endcheck(e,c,d,b,0,0).length,"two sectors");
apx(9,4);apx(17,2);
