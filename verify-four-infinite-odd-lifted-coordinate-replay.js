'use strict';
// Separate finite-window tester: generate actual uncompressed coordinates, translate
// physical twists with the required gain, and check all edges including quotient seams.
function independentOddWords(p,q) {
 const fail=(a)=>{if(!a)throw Error('constraint');};const m=(x,n)=>(x%n+n)%n;
 const decode=(x,n)=>{let a=0n;for(const c of x){let v=BigInt('0123456789abcdefghijklmnopqrstuvwxyz'.indexOf(c));fail(v>=0n);a=36n*a+v;}let w=a.toString(3).padStart(n,'0');fail(w.length===n);return Array.from(w,Number);};
 let F=new Map;for(let f of [...p.families,...q.families])F.set(f.type.join(),new Map(f.seeds.map(([a,d,x])=>[a+','+d,x.split('.').map(z=>decode(z,a+d))])));
 let physicalSeeds=0,edge3Fiber=0;for(let [key,X]of F){let [tau,j,h]=key.split(',').map(Number);for(let [ad,rows]of X){let [a,d]=ad.split(',').map(Number),N=a+d;
 for(let k=0;k<3;k++){let g=k===1?2:1,s=k===2?a:0,st=1+5*k,U=rows[0],Uw=t=>m(U[m(t+s,N)]+g,3);
 for(let n=0;n<3;n++)for(let t=0;t<N;t++)for(let y=0;y<3;y++){let D0=m((n===0?U[t]:rows[st+n-1][t])+y,3),D1=(v,y)=>m((n===2?Uw(v):rows[st+n][m(v,N)])+y,3),T=(v,y)=>m(rows[st+2+n][m(v,N)]+y,3);
 fail(D0!==D1(t,y)&&T(t,y)!==T(t+tau,y)&&T(t,y)!==D0&&T(t,y)!==D1(t+j,y+h));edge3Fiber+=4;}physicalSeeds++;}}}
let ncase=0,nedge=0,nzero=0,zedge=0; const ns=[5,7,13,37,77], lens=[3,6,9];
 function coeff(r,b){let a=[[]];for(let i=0;i<r;i++){let d=[];for(let k=0;k<3;k++)if(a[k])for(let v of [1,2])d[(k+v)%3]=[...a[k],v];a=d;}return a[b];}
 for(let [key,seed]of F){let [tau,j,h]=key.split(',').map(Number);for(let N of (j===5?[13]:ns))for(let s=0;s<N;s++){let d=N-s,small=x=>x<19?x:13+m(x-13,6),A=small(s),D=small(d),eA=s-A,eD=d-D;let index=t=>{let second=t>=d,x=second?t-d:t,e=second?eA:eD;let z=x<12||!e?x:x<12+e?6+m(x-12,6):x-e;return z+(second?D:0)};
 for(let l of lens)for(let b=0;b<3;b++){if(l===3&&!b)continue;let gains=coeff(l/3,b);fail(gains);let sign=gains.at(-1)===1?1:-1,H=m(sign*h,3),qkey=[tau,j,H].join(),str=F.get(qkey).get(A+','+D);fail(str);let U=Array.from({length:N},(_,t)=>m(sign*str[0][index(t)],3));
 let offset=0,prev=null;for(let n=0;n<gains.length;n++){let gain=gains[n],twisted=n===gains.length-1,w=twisted?2:(m(sign*gain,3)===1?0:1),start=1+5*w;
 let f=(ww,t)=>m(sign*ww[index(m(t,N))]+offset,3),tail=t=>m(U[m(t+(twisted?s:0),N)]+offset+gain,3);
 for(let t=0;t<N;t++){if(prev)fail(prev[t]===f(str[0],t));
 for(let k=0;k<3;k++){let X=t0=>k===0?f(str[0],t0):f(str[start+k-1],t0),Y=t0=>k===2?tail(t0):f(str[start+k],t0),S=t0=>f(str[start+2+k],t0);
 fail(X(t)!==Y(t)&&S(t)!==S(t+tau)&&S(t)!==X(t)&&S(t)!==m(Y(t+j)+h,3));nedge+=4;}}
 prev=Array.from({length:N},(_,t)=>tail(t));offset=m(offset+gain,3);}
 for(let t=0;t<N;t++)fail(prev[t]===m(U[m(t+s,N)]+b,3));ncase++;}}}
 // Independent zero-slope graph: actually inflate adjacent columns by backtracks,
 // not by hoping the interiors of all the supplied A-rows are periodic.
 const Z=new Map(q.zero.map(([N,k,s,b,g])=>[[N,k,s,b].join(),g.map(x=>Array.from(x,Number))]));
 for(let N of ns)for(let s=0;s<N;s++)for(let l of [3,4,5,6,7,10,15])for(let b=0;b<3;b++){if(l===3&&!b)continue;let N0=N===5?5:7,d=N-s,A,D;
 for(let a0=0;a0<N0;a0++){let d0=N0-a0;if((!s)!==(!a0)||s<a0||d<d0||(s-a0)%2||(d-d0)%2)continue;if(a0<s&&a0<3||d0<d&&d0<3)continue;A=a0;D=d0;break;}fail(D);
 let index=t=>{let second=t>=d,x=second?t-d:t,e=second?s-A:d-D;let k=!e||x<3?x:x<3+e?1+m(x-3,2):x-e;return k+(second?D:0)};
 let k=l===3?3:l%2?5:4,rows=Z.get([N0,k,A,b].join());fail(rows);let Y=[];for(let i=0;i<=l;i++){let u=i<l-k?i%2:i-(l-k);Y.push(Array.from({length:N},(_,t)=>rows[u][index(t)]));}let last;
 for(let i=0;i<=l;i++){let cur=Y[i].map((x,t)=>{let y=Y[i][(t+1)%N],z=3-x-y;fail(x!==y&&x!==z&&y!==z);if(last)fail(last[t]!==z);zedge+=last?4:3;return z;});last=cur;}
 for(let t=0;t<N;t++)fail(Y[l][t]===m(Y[0][m(t+s,N)]+b,3));nzero++;}
 return {physicalSeeds,edge3Fiber,fullyWrappedCases:ncase,directedActualEdges:nedge,zeroCases:nzero,zeroActualEdges:zedge};
}
if(typeof module==='object' && require.main===module){let fs=require('fs');console.log(JSON.stringify(independentOddWords(...process.argv.slice(2).map(n=>JSON.parse(fs.readFileSync(n,'utf8'))))));}
