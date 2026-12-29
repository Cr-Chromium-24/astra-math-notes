
// Exact integer Number operations, D and max 6D safely <2^53. BigInt only for square roots and split weight.
const n=6, units=2**40, D=80*units, loB=D/2, hiB=49*units, loT=D/4, hiT=hiB;
if(!Number.isSafeInteger(12*D))throw Error("integer range");
function isqrt(n){if(n<0n)throw Error("radicand");if(n<2n)return n;let x=1n<<BigInt((n.toString(2).length+1)>>1);while(true){let y=(x+n/x)/2n;if(y>=x){if(x*x>n||(x+1n)*(x+1n)<=n)throw Error("sqrt");return x}x=y}}
const cache=new Map(), db=BigInt(D), ds=db*db;
function G(t){if(!Number.isSafeInteger(t)||t<0||t>D)throw Error('nonintegral radical endpoint');let v=cache.get(t);if(v)return v;let tb=BigInt(t),z=ds-tb*tb,r=isqrt(z);v=[Number(r),Number(r*r===z?r:r+1n)];cache.set(t,v);return v}
const P=[];for(let k=0;k<n+2;k++)for(let i=k+1;i<n+2;i++)for(let j=i;j<n+2;j++)for(let l=j+1;l<n+2;l++)if(l!==n+1)P.push([k,i,j,l]); // largest default cannot be strict U upper member
let testCount=0,boundsCount=0, strengthen=0, tries=0;
const bList=[hiB,loB, (loB+hiB)/2, (3*loB+hiB)/4,(loB+3*hiB)/4];
function safe(groups){
 let L=[loT],H=[loT], QL=[G(loT)[1]],QH=[G(loT)[0]];
 for(let [a,b,c] of groups){let u=G(a)[1],v=G(b)[0];for(let j=0;j<c;j++){L.push(a);H.push(b);QL.push(u);QH.push(v)}}
 L.push(hiT);H.push(hiT);QL.push(G(hiT)[1]);QH.push(G(hiT)[0]);
 let I=[];
 for(let [k,i,j,l] of P){
  ++testCount;
  if(QL[i]+QL[j]<=QH[k]+QH[l])continue;
  let lo=Math.max(3*L[l],2*(L[k]+L[l])),hi=Math.min(6*H[i],2*(H[i]+H[j]));
  if(lo>=hi||hi<=3*loB||lo>=3*hiB)continue;
  ++boundsCount;I.push([lo,hi,k,i,j,l])
 }
 I.sort((a,b)=>a[0]-b[0]||b[1]-a[1]);let e=3*loB;
 let cover=false;for(let [l,h]of I){if(l>=e)return true;if(h>e)e=h;if(e>3*hiB){cover=true;break}}
 if(!cover)return true;
 // Sharper fixed b test with monotone active membership/sum bounds.
 for(let b of bList){++tries;const r=3*b/2,a=b/2;let bad=false;
  for(let [p,q,k,i,j,l] of I){if(!(p<3*b&&3*b<q))continue;
   let kH=Math.min(H[k],r-L[l]),lH=Math.min(H[l],b,r-L[k]),iL=Math.max(L[i],a,r-H[j]),jL=Math.max(L[j],a,r-H[i]);
   if(kH<L[k]||lH<L[l]||iL>H[i]||jL>H[j])continue;
   if(G(iL)[1]+G(jL)[1]<=G(kH)[0]+G(lH)[0])continue;
   bad=true;break
  }
  if(!bad){++strengthen;return true}
 }
 return false;
}
let todo=[[[[loT,hiT,n]],0]],nodes=0,pass=0,dep=0;
const hist=[];
while(todo.length){let [groups,d]=todo.pop();++nodes;dep=Math.max(dep,d);if(safe(groups)){++pass;hist[d]=(hist[d]||0)+1;continue}
 let k=0,weight=([l,h,c])=>BigInt(h-l)**2n*BigInt(c);for(let i=1;i<groups.length;i++)if(weight(groups[i])>weight(groups[k]))k=i;
 let [l,h,c]=groups[k];if((l+h)%2!==0||l===h)throw Error("unresolved or subdivision limit");let m=(l+h)/2;
 for(let j=0;j<=c;j++){let gs=groups.slice(0,k);if(j)gs.push([l,m,j]);if(j<c)gs.push([m,h,c-j]);gs.push(...groups.slice(k+1));todo.push([gs,d+1])}
}
if(todo.length||nodes!==866132||pass!==436897||dep!==64||testCount!==60629240||boundsCount!==11943045||cache.size!==1288||strengthen!==17714||tries!==2184293)throw Error("exact certificate counts changed or open frontier");
console.log(JSON.stringify({n,nodes,pass,dep,patterns:P.length,testCount,boundsCount,sqrtEndpoints:cache.size,hist,front:todo.length,strengthen,tries}));
