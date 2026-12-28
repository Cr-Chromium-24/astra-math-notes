'use strict';
// Independent exact transfer computation. Does not read any of the author's blocks.
function verifyEvenStepBlocks() {
 const out=[];for(const [q,j] of [[2,0],[2,1],[4,1]]) for(let h=0;h<3;h++) {
 const N=3**q, tau=q/2, words=Array.from({length:N},(_,i)=>Array.from({length:q},(_,a)=>Math.floor(i/3**a)%3)), adj=[];
 for(const x of words){let row=[];for(let k=0;k<N;k++){const y=words[k];if(x.some((c,t)=>c===y[t]))continue;
 // The T-step decomposes q coordinates into disjoint antipodal pairs.
 const M=x.map((c,t)=>7 & ~(1<<c) & ~(1<<((y[(t+j)%q]+h)%3)));
 let ok=true;for(let t=0;t<tau;t++) if((M[t]|M[t+tau])===0||M[t]===0||M[t+tau]===0||((M[t]|M[t+tau])&((M[t]|M[t+tau])-1))===0){ok=false;break;}
 if(ok)row.push(k);}adj.push(row);}
 let dp=Array(N).fill(0n);dp[0]=1n;for(let n=0;n<3;n++){let d=Array(N).fill(0n);for(let t=0;t<N;t++)for(const u of adj[t])d[u]+=dp[t];dp=d;}
 const plus=dp[(N-1)/2],minus=dp[N-1];if(plus<=0n||minus<=0n)throw Error('missing seam');out.push({q,j,h,seams:[String(plus),String(minus)]});
 }return out;
}
console.log(JSON.stringify(verifyEvenStepBlocks()));
