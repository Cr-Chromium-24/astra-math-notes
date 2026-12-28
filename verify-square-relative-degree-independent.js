'use strict';
// Independent finite cross-checks for the signed-twist degree theorem. No dependencies.
const mod=(x,n)=>(x%n+n)%n, gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a), lcm=(a,b)=>a/gcd(a,b)*b;
const fail=(m)=>{throw Error(m)}, need=(b,m)=>{if(!b)fail(m)};
const support=[];
for(let a of [-1,1])for(let b of [-1,1]){support.push([2*a,2*b,0,1]);for(let c of [-1,1])support.push([a,b,c,-a*b])}
for(let a of [-2,2])support.push([a,0,0,-1],[0,a,0,-1]);
const rows=[];for(let i=0;i<support.length;i++)for(let j=0;j<i;j++)rows.push([0,1,2].map(k=>support[i][k]-support[j][k]));
// No exclusions, row canonicalization, or independence heuristics.
let vals=new Set;for(let i=0;i<rows.length;i++){let a=rows[i];for(let h of a)if(h)vals.add(Math.abs(h));
for(let j=0;j<i;j++){let b=rows[j],c=[a[1]*b[2]-b[1]*a[2],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];for(let h of c)if(h)vals.add(Math.abs(h));
for(let k=0;k<j;k++){let e=rows[k],s=c[0]*e[0]+c[1]*e[1]+c[2]*e[2];if(s)vals.add(Math.abs(s))}}}
let D=[...vals].reduce(lcm,1);need(D===221760,'D');
function groups(l,n,j){return Array.from({length:l},(_,v)=>support.filter(([a,b,c])=>mod(a+n*b+j*c,l)===v))}
let counts={};for(let l of [5,7,11]){let found=[];for(let n=1;n<=l/2;n++)for(let j=0;j<=l/2;j++)if(groups(l,n,j).every(x=>x.length!==1))found.push([n,j]);counts[l]=found.length}
need(JSON.stringify(counts)==='{"5":5,"7":8,"11":3}','singleton');
for(let [l,k] of [[5,1],[7,4],[11,4]]){let e=groups(l,1,2)[k];need(e.length===2&&e[0][3]===-e[1][3]&&Math.abs(e[0][2]-e[1][2])===1,'product');for(let h of [0,1])need(e[0][h]-e[1][h]===e[1][2]-e[0][2],'xy')}
let graphc=0;
// Generate defect word afresh from the value constraints, using self-ordered orbits.
for(let m=2;m<=138;m++)for(let r0=1;r0<m;r0++){let h=gcd(m,r0),L=m/h;if(L<3||!(L%2))continue;let r=r0,k=1;while((k*r/h)%L!==1)k++;if(k%2){k=L-k;r=m-r}
let V=[],W=[];for(let c=0;c<h;c++){let j=c;for(let t=0;t<L;t++,j=mod(j+r,m)){
 V[2*j+1]=t===0?1:t%2;let defect=t===0||(c===0&&t===((k+1)%L));V[2*j]=defect?0:2;
}}
for(let j=0;j<2*m;j++){need(V[j]!==V[(j+1)%(2*m)],'strong');
 W[j]=3-V[j]-V[(j+1)%(2*m)];need([0,1,2].includes(W[j])&&W[j]!==V[j]&&W[j]!==V[(j+1)%(2*m)],'cross')}
for(let j=0;j<2*m;j++)need(W[j]!==W[(j+2*r0)%(2*m)],'weak');graphc++}
let counts4=0;for(let s=5;s<421;s+=2){if(s%3===0)continue;let good=0;for(let j=0;j<s;j++)if(3*j>=s&&3*j<=2*s)good++;need(7*good>=2*s&&(s===7||17*good>5*s),'good density')}
for(let n=3;n<421;n+=2){let bad=0;for(let j=0;j<n;j++)if(8*Math.min(j,n-j)<n)bad++;if(7*bad>=2*n)need([3,9,17].includes(n),'bad density');counts4++}
console.log(JSON.stringify({raw_indexed_differences:rows.length,minor_values:vals.size,D,signed_panels:counts,diagonal_actual_words:graphc,odd_order_probabilities:counts4}));