"use strict";
// Necessary central sign-cell coverage compiler for exactly four fiveplus switches.
const mod=x=>(x%6+6)%6, M=5;
const BITS=[[0,0,0],[0,0,1],[1,0,1],[1,1,1],[1,1,0],[0,1,0]];
// true if every label has at most one cyclic contiguous sample run.
function singleRuns(seq){
 let seen=new Set();
 for(let k=0;k<seq.length;k++)if(seq[k]!==seq[(k+seq.length-1)%seq.length]){
  if(seen.has(seq[k]))return false;seen.add(seq[k]);
 }
 return true;
}
function wordExists(candidates,test){
 const word=[];
 function rec(j){if(j===candidates.length)return test(word);for(const h of candidates[j]){word.push(h);if(rec(j+1))return true;word.pop();}return false;}
 return rec(0);
}
// All shared-hue near sets of a rim edge consistent with strict witness signs.
function edgeStates(i,B,Lx,Ly){
 const common=Lx.filter(h=>Ly.includes(h)),forced={};
 if(i%2===0){const [a,b]=B[i/2];forced[a]=1;forced[b]=1;forced[M]=0;}
 else {forced[M]=1;const A=B[(i-1)/2],D=B[mod(i+1)/2];for(const h of A)if(D.includes(h))forced[h]=0;}
 const free=common.filter(h=>!(h in forced)),out=[];
 for(let mask=0;mask<1<<free.length;mask++){
  const N=common.filter(h=>(h in forced)?forced[h]:mask>>(free.indexOf(h))&1);
  out.push({Lx,Ly,common,N});
 }
 return out;
}
// At exact-four q_i return every still possible sign bit for its extra source hue
// relative p; six small-circle sign cells plus four required p-rim-side samples.
const CACHE=new Map();
function local(i,B,L,prev,next){
 const kk=[i%2,B[i>>1].join(''),L.join(''),prev.common.join(''),prev.N.join(''),next.common.join(''),next.N.join('')].join('|');
 if(CACHE.has(kk))return CACHE.get(kk);
 const pair=B[i>>1], P={};P[pair[0]]=1;P[pair[1]]=0;
 const extra=L.filter(h=>h!==M&&!pair.includes(h)), possible=[];
 const before=i%2===0?[M,M]:pair, after=i%2===0?pair:[M,M];
 const [li,lo]=before,[ri,ro]=after;
 for(let mask=0;mask<(1<<extra.length);mask++){
  const signs={};for(let k=0;k<extra.length;k++)P[extra[k]]=signs[extra[k]]=mask>>k&1;
  const av=BITS.map(bits=>L.filter(h=>(h===M||P[h]===bits[0])&&
    (!prev.common.includes(h)||Number(prev.N.includes(h))===bits[1])&&
    (!next.common.includes(h)||Number(next.N.includes(h))===bits[2])));
  if(av.some(a=>!a.length)||L.some(h=>!av.some(a=>a.includes(h))))continue;
  if(!av[1].includes(ro)||!av[2].includes(ri)||!av[4].includes(li)||!av[5].includes(lo))continue;
  if(wordExists(av,w=>singleRuns([w[0],w[1],ro,ri,w[2],w[3],w[4],li,lo,w[5]])))possible.push(signs);
 }
 CACHE.set(kk,possible);return possible;
}
// At p the 12 exact small-circle sign intervals, alternating cusp and broad.
// Require coverage and a sampled circular word compatible with a simple p;
// allow unobserved hues/sectors, do not impose any sector angle estimates.
const NEAR12=[[0,1],[0,1,2],[1,2],[1,2,3],[2,3],[2,3,4],
              [3,4],[3,4,5],[4,5],[4,5,0],[5,0],[5,0,1]];
function central(B,Ls,signs){
 const cand=NEAR12.map(N=>[0,1,2,3,4].filter(h=>Ls.every((L,i)=>!L.includes(h)||
  Number(N.includes(i))===(h===B[i>>1][0]?1:h===B[i>>1][1]?0:signs[i][h]))));
 if(cand.some(c=>!c.length)||[0,1,2,3,4].some(h=>!cand.some(c=>c.includes(h))))return false;
 return wordExists(cand,singleRuns);
}
function run(HIGH){
const stats={Btriples:0,partialCycles:0,completeCycles:0,centralSurvivors:0,pruned:0};
const survivors=[];
function scan(B){
 stats.Btriples++;
 if(stats.centralSurvivors)return;
 const lists=Array.from({length:6},(_,i)=>{const b=B[i>>1],extra=[0,1,2,3,4].filter(h=>!b.includes(h));if(HIGH.includes(i)){let z=extra.flatMap((h,j)=>extra.slice(j+1).map(k=>[...b,h,k,M].sort((a,b)=>a-b)));z.push([0,1,2,3,4,M]);return z;}let out=extra.map(h=>[...b,h,M].sort((a,b)=>a-b));return out;});
 const edges=Array.from({length:6},(_,i)=>lists[i].flatMap((Lx,j)=>lists[mod(i+1)].flatMap((Ly,k)=>edgeStates(i,B,Lx,Ly).map(s=>({...s,x:j,y:k})))));
 const compat=edges.map((E,i)=>E.map(e=>edges[mod(i+1)].map(f=>e.y===f.x?local(mod(i+1),B,e.Ly,e,f):[])));
 if(compat.some(a=>!a.some(x=>x.some(z=>z.length))))return;
 function step(masks,i,L,bit){
   const out=masks.map((m,j)=>{let n=m;for(const h of L)if(h!==M){
      let s=h===B[i>>1][0]?1:h===B[i>>1][1]?0:bit[h];
      if(Number(NEAR12[j].includes(i))!==s)n&=~(1<<h);
   }return n;});
   if(out.some(x=>!x)||out.reduce((x,y)=>x|y,0)!==31){stats.pruned++;return null;}
   return out;
 }
 for(let j0=0;j0<edges[0].length;j0++){
  const path=[j0],bits=Array(6);
  function rec(i,masks){if(stats.centralSurvivors)return;
   if(i===6){const possible=compat[5][path[5]][path[0]];if(!possible.length)return;
     stats.partialCycles++;
     const Ls=path.map((j,k)=>edges[k][j].Lx);
     for(const b of possible){if(!step(masks,0,Ls[0],b))continue;bits[0]=b;stats.completeCycles++;
       if(central(B,Ls,bits)){stats.centralSurvivors++;survivors.push({B,edges:path.map((j,k)=>edges[k][j]),bits:bits.slice()});}}
     return;
   }
   for(let j=0;j<edges[i].length;j++)for(const b of compat[i-1][path[i-1]][j]){const out=step(masks,i,edges[i][j].Lx,b);if(!out)continue;path.push(j);bits[i]=b;rec(i+1,out);path.pop();}
  }
  rec(1,Array(12).fill(31));
 }
}
for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(i!==j)
 for(let k=0;k<5;k++)for(let l=0;l<5;l++)if(k!==l)scan([[0,1],[i,j],[k,l]]);
if(stats.Btriples!==400||stats.centralSurvivors!==0||stats.completeCycles!==0)throw Error("unexpected enumeration");
return {HIGH,stats,survivors};}
const patterns=[[2,3,4,5],[0,3,4,5],[1,3,4,5],[1,2,4,5]],parts=[0,2598,144,0],prunes=[796068,1769778,1042200,1096878];
const results=patterns.map((H,i)=>{const r=run(H);if(r.stats.partialCycles!==parts[i]||r.stats.pruned!==prunes[i])throw Error("unexpected replay");return r;});
if(typeof console!=="undefined")console.log(JSON.stringify(results,null,2));