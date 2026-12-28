function fourthAudit(data) {
 let mod=(x,n)=>((x%n)+n)%n, check=(x,m)=>{if(!x)throw Error(m)};
 let cnt={generic:0,special:0,runs:0,rawEdges:0,contexts:0,loopEdges:0};
 function decode(s,n){let z=0n;for(let ch of s){let k="0123456789abcdefghijklmnopqrstuvwxyz".indexOf(ch);check(k>=0,"digits");z=36n*z+BigInt(k)}let t=z.toString(3);check(t.length<=n,"len");return [...t.padStart(n,"0")].map(Number)}
 let g=new Map(data.generic.map(([a,d,w])=>[[a,d].join(","),w]));
 let e=new Map(data.ex.map(([a,j,w])=>[[a,j].join(","),w]));
 function run(A,B,j,a,b=1,r=1,shift=0){
  let n=A[0].length,L=A.length-1;for(let t=0;t<n;t++){check(A[L][t]===mod(A[0][(t+a)%n]+b,3),"top");for(let k=0;k<L;k++){
    check(A[k][t]!==A[k+1][t],"D");check(B[k][t]!==B[k][(t+1)%n],"T");check(B[k][t]!==A[k][t]&&B[k][t]!==A[k+1][(t+j)%n],"pair");cnt.rawEdges+=4}}
  cnt.runs++;
 }
 for(let a=0;a<=18;a++)for(let d=1;d<=18;d++){let n=a+d;if(n<5||n%2===0||n%3===0)continue;
  let words=g.get([a,d].join(","));check(words,"missing");let z=words.split(".").map(t=>decode(t,n));check(z.length===8,"width");let U=z[0],A=[...z.slice(0,4),U.map((_,i)=>mod(U[(i+a)%n]+1,3))],B=z.slice(4);
  for(let c of [...(d>=13?[12]:[]),...(a>=13?[d+12]:[])])for(let w of [...A,...B]){check(w[c-1]===w[c-7],"context");cnt.contexts++}
  for(let i=4;i+6<n;i++)check(U[i]===U[i+6],"period");
  for(let [x,y]of [[0,0],...(a>=13?[[4,0]]:[]),...(d>=13?[[0,3]]:[]),...(a>=13&&d>=13?[[3,4]]:[])]){let ids=[];for(let i=0;i<n;i++){for(let [c,r]of [[12,y],[d+12,x]])if(i===c)for(let k=0;k<r;k++)for(let t=c-6;t<c;t++)ids.push(t);ids.push(i)}let A1=A.map(w=>ids.map(i=>w[i])),B1=B.map(w=>ids.map(i=>w[i]));run(A1,B1,0,a+6*x)}
  cnt.generic++;
 }
 check(cnt.generic===113&&g.size===113&&data.generic.length===113,"generic total");
 for(let s=0;s<13;s++)for(let j of [2,11]){let raw=e.get([s,j].join(","));check(raw,"missing exceptional");let z=raw.split(".").map(w=>decode(w,13));check(z.length===15,"width");let U=z[0];let A0=[U,...z.slice(1,4),U.map(x=>mod(x+1,3))],B0=z.slice(4,8),A1=[U,...z.slice(8,11),U.map((_,i)=>mod(U[(i+s)%13]+1,3))],B1=z.slice(11,15);
  for(let r of [1,2,5])for(let sign of [1,-1]){let A=[],B=[];for(let i=0;i<r;i++){let aa=i===r-1?A1:A0,bb=i===r-1?B1:B0;A.push(...aa.slice(0,4).map(z=>z.map(c=>mod(sign*(c+i),3))));B.push(...bb.map(z=>z.map(c=>mod(sign*(c+i),3))))}A.push(A1[4].map(c=>mod(sign*(c+r-1),3)));run(A,B,j,s,mod(sign*r,3))}cnt.special++;
 }check(cnt.special===26&&e.size===26&&data.ex.length===26,"exception total");
 function checkLoop(F,G){let n=F.length;for(let i=0;i<n;i++){let c=x=>mod(x+Number(F[mod(x,n)]),3),v=x=>mod(x+Number(G[mod(x,n)]),3);
  // Test actual formulas on integer representatives BEFORE reducing indices;
  // official F,G period 4N, and Y equivariance stabilizes the real seam.
  check(c(i)!==c(i+1),"actual D");
  check(v(i)!==mod(v(i+4)-1,3),"actual T=4D-Y");
  check(v(i)!==c(i)&&v(i)!==mod(c(i-2)+1,3),"actual P=-2D+Y");cnt.loopEdges+=4}}
 let w=[["00120000","11002211"],["111122220000","002211002211"]];
 for(let i=0;i<8;i++)for(let j=0;j<8;j++)if(i+j){checkLoop(w[0][0].repeat(i)+w[1][0].repeat(j),w[0][1].repeat(i)+w[1][1].repeat(j))}
 return cnt
}
if(typeof module==='object'&&require.main===module){console.log(fourthAudit(JSON.parse(require('fs').readFileSync(process.argv[2],'utf8'))))}
