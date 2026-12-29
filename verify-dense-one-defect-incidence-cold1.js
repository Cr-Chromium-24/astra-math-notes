// Cold1 independent incidence checker: builds the row triples successively
// by sharing existing coordinates (including singleton masks).
// No author mask-budget recursion or binomial cancellation count reused.
function pc(a){let n=0;for(;a;a>>=1)n+=a&1;return n}
function choose(n,m){if(n<m||m<0)return 0;let a=1;for(let j=0;j<m;j++)a=a*(n-j)/(j+1);return a;}
function all(t,B){
 let states=new Set([""]);
 for(let i=0;i<t;i++){
   const next=new Set();
   for(const s of states){
     const c=s? s.split(",").map(Number):[];
     const duplicate=3*i-c.length;
     // previous rows' outside coordinates in c are fully encoded.
     function extend(start,sel){
       const k=sel.length;
       const d=c.slice();
       for(const j of sel)d[j]|=1<<i;
       for(let j=k;j<3;j++)d.push(1<<i);
       // Any equal pair of triples is forbidden.
       for(let j=0;j<i;j++){
         let same=0;for(const m of d)if((m&(1<<j))&&(m&(1<<i)))same++;
         if(same>=3)return;
       }
       d.sort((a,b)=>a-b);next.add(d.join(","));
       if(k===3||duplicate+k===B)return;
       for(let j=start;j<c.length;j++)extend(j+1,sel.concat(j));
     }
     extend(0,[]);
   }
   states=next;
 }
 let best=0;
 for(const str of states){
   const cols=str.split(",").map(Number);
   let total=0;
   for(let j=1;j<1<<t;j++){
     const r=pc(j);
     let union=0,shared=0;
     for(const c of cols){
       let k=pc(c&j);
       if(k)union++;if(k>=2)shared++;
     }
     const need=union-3;
     if(need<r-1||need>shared||need<0)continue;
     // Count possible cancelled shared coordinates by literal subsets.
     for(let k=0;k<1<<shared;k++)if(pc(k)===need)total++;
   }
   best=Math.max(best,total);
 }
 return [t,B,states.size,best];
}
const results=[];
for(let t=1;t<=5;t++)for(let b of [3,5])results.push(all(t,b));
const expected=[[1,3,1,1],[1,5,1,1],[2,3,3,4],[2,5,3,4],[3,3,21,6],[3,5,29,11],[4,3,107,7],[4,5,468,17],[5,3,391,8],[5,5,4664,18]];
if(JSON.stringify(results)!==JSON.stringify(expected))throw Error(JSON.stringify(results));
const bounds=[];
for(const [n,b] of [[13,8],[11,18],[15,0]]){
 let best=729;
 for(let x=0;x<=n;x++){
   const C2=choose(x,2),C3=choose(x,3),d=Math.min(b,C3);
   best=Math.min(best,729-81*x+9*C2-C3-8*d);
 }
 if(best<=0)throw Error("Bonferroni fails");
 bounds.push([n,b,best]);
}
if(JSON.stringify(bounds)!==JSON.stringify([[13,8,28],[11,18,24],[15,0,4]]))throw Error(JSON.stringify(bounds));
return {status:"INDEPENDENT PASS",results,bounds};
