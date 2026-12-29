// Exact exhaustive height-box checker; no sample-point decisions.
const n=5, units=1n<<64n, D=200n*units, loB=D/2n, hiB=117n*units, loT=D/4n, hiT=hiB;
const MIN=(a,b)=>a<b?a:b, MAX=(a,b)=>a>b?a:b;
function isqrt(n){if(n<0n)throw Error("radicand");if(n<2n)return n;let x=1n<<BigInt(((n.toString(2).length+1)>>1));while(true){let y=(x+n/x)/2n;if(y>=x){if(x*x>n||(x+1n)*(x+1n)<=n)throw Error("sqrt");return x}x=y}}
const cache=new Map();
function G(t){let v=cache.get(t);if(v)return v;let z=D*D-t*t,r=isqrt(z);v=[r,r*r===z?r:r+1n];cache.set(t,v);return v}
const patterns=[];for(let k=0;k<n+2;k++)for(let i=k+1;i<n+2;i++)for(let j=i;j<n+2;j++)for(let l=j+1;l<n+2;l++)patterns.push([k,i,j,l]);
let testCount=0,boundsCount=0;
function safe(groups){
 let H=[[loT,loT],...groups.flatMap(([l,h,c])=>Array(c).fill([l,h])),[hiT,hiT]], Q=H.map(([a,b])=>[G(a)[1],G(b)[0]]), I=[];
 if(H.length!==n+2)throw Error("bad multiplicity");
 for(let [k,i,j,l] of patterns){
  ++testCount;
  if(Q[i][0]+Q[j][0]<=Q[k][1]+Q[l][1])continue; // rigorous no strict Gsum conflict
  // 3D times actual open obstruction interval, enlarged with bounds.
  let lo=MAX(3n*H[l][0],2n*(H[k][0]+H[l][0])), hi=MIN(6n*H[i][1],2n*(H[i][1]+H[j][1]));
  if(lo>=hi || hi<=3n*loB || lo>=3n*hiB)continue;
  ++boundsCount;I.push([lo,hi])
 }
 I.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]>b[1]?-1:a[1]<b[1]?1:0);
 let e=3n*loB;
 // Open intervals; touching at exactly e leaves uncovered point. e initially lower endpoint.
 for(let [l,h]of I){if(l>=e)return true;if(h>e)e=h;if(e>3n*hiB)return false}
 return true;
}
let todo=[[[[loT,hiT,n]],0]],nodes=0,pass=0,dep=0,front=0;
const depthHist=[];
while(todo.length){let [groups,d]=todo.pop();++nodes;dep=Math.max(dep,d);if(safe(groups)){++pass;depthHist[d]=(depthHist[d]||0)+1;continue}
 let k=0,weight=([l,h,c])=>(h-l)*(h-l)*BigInt(c);for(let i=1;i<groups.length;i++)if(weight(groups[i])>weight(groups[k]))k=i;
 let [l,h,c]=groups[k];if((l+h)%2n!==0n||l===h)throw Error("unresolved or subdivision limit");let m=(l+h)/2n;
 for(let j=0;j<=c;j++){let gs=groups.slice(0,k);if(j)gs.push([l,m,j]);if(j<c)gs.push([m,h,c-j]);gs.push(...groups.slice(k+1));todo.push([gs,d+1])}
}
if(front||todo.length)throw Error("open frontier");
const summary={n,nodes,pass,dep,patterns:patterns.length,testCount,boundsCount,sqrtEndpoints:cache.size,depthHist,front}; 
if(nodes!==25732 || pass!==13164 || dep!==39 || testCount!==1801240 || boundsCount!==239461 || cache.size!==160)throw Error('exact counts changed');
console.log(JSON.stringify(summary));
