// Exact coarse-band classification for six radii >=1.23; then assign three sectors palettes.
// x coordinates for difference feasibility use hundredths; strict shift scaled by n+1.
function assert(x,m){if(!x)throw Error(m)}
function endpoints(n){
 const ans=[];function rec(i,a){if(i===n){ans.push(a.slice());return}for(let j=Math.max(i,a.at(-1)||0);j<n;j++){a.push(j);rec(i+1,a);a.pop()}}rec(0,[]);return ans
}
function feasible(a,b,n){
 const E=[],S=n+1;
 for(let i=0;i<n-1;i++)E.push([i+1,i,0]);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  if(j<=a[i])E.push([i,j,67*S]);
  else if(j<=b[i]){E.push([i,j,100*S]);E.push([j,i,-67*S-1]);}
  else E.push([j,i,-100*S-1]);
 }
 let d=Array(n).fill(0);
 for(let k=0;k<n;k++){let changed=false;for(let [u,v,w] of E)if(d[v]>d[u]+w){d[v]=d[u]+w;changed=true}if(!changed)return true;}
 return false;
}
function partition(a,b,n){
 for(let m=0;m<(1<<(n-1));m++){let first=[0,-1],last=[0,-1],ok=true;for(let j=1;j<n;j++){let c=(m>>(j-1))&1;if(last[c]<0||j>b[last[c]])first[c]=j;last[c]=j;if(j>a[first[c]]){ok=false;break;}}if(ok)return true;}
 return false;
}
function patterns(){let n=6,ep=endpoints(n),nested=0,bad=0,good=0;for(let a of ep)for(let b of ep)if(!a.some((s,i)=>s>b[i])){nested++;if(partition(a,b,n))good++;else{bad++;assert(!feasible(a,b,n),"feasible nonpartitionable");}}return {n,endpointArrays:ep.length,nested,partitionable:good,impossibleByDifferenceCycles:bad};}
// Exact rational arithmetic for the sector bounds. No floating point trigonometry.
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);assert(b>0n,"denominator");return [a,b]}
function add(a,b){return Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function neg(a){return Q(-a[0],a[1])}
function sub(a,b){return add(a,neg(b))}
function mul(a,b){return Q(a[0]*b[0],a[1]*b[1])}
function div(a,b){return Q(a[0]*b[1],a[1]*b[0])}
function pow(a,n){return Q(a[0]**BigInt(n),a[1]**BigInt(n))}
function lt(a,b){return a[0]*b[1]<a[1]*b[0]}
const LPI=Q(333,106),UPI=Q(355,113);
function upperSin(x){return add(sub(x,div(pow(x,3),Q(6))),div(pow(x,5),Q(120)))}
function lowerSin(x){return sub(x,div(pow(x,3),Q(6)))}
function sectors(){
 const tab=[[123,147,15],[147,171,18],[171,195,21],[195,219,24],[219,243,27],[243,267,30],[267,291,33],[291,315,36],[315,325,39]];
 for(let [l,h,N] of tab){
  let lo=Q(l,100),hi=Q(h,100),w=Q(67,100),end=add(hi,w);
  // Check upper/lower bounds in [0,1], where both polynomial enclosures are increasing.
  let x=div(UPI,Q(N)),y=div(mul(Q(2),LPI),Q(N));
  assert(lt(x,Q(1))&&lt(y,Q(1)),"Taylor range");
  let u=upperSin(x),v=lowerSin(y);
  assert(lt(mul(Q(2),mul(end,u)),Q(1)),"within outer circle");
  assert(lt(add(pow(w,2),mul(Q(4),mul(mul(hi,end),pow(u,2)))),Q(1)),"mixed radius");
  assert(lt(Q(1),mul(Q(2),mul(lo,v))),"same-color sectors separated");
 }
 // l>=3.25 use N=3ceil(3h), h-l<=.67<.7, old analytical formulas.
 assert(lt(add(Q(49,100),div(mul(Q(4),pow(UPI,2)),Q(81))),Q(1)),"large mixed radius");
 assert(lt(div(mul(Q(2),UPI),Q(9)),Q(1)),"large diameter");
 assert(lt(Q(1),div(mul(Q(23),LPI),Q(72))),"large sector separation");
 return {rows:tab.length,largeRange:true};
}
const result={...patterns(),sector:sectors()};
assert(result.nested===4719&&result.partitionable===2742&&result.impossibleByDifferenceCycles===1977,"exact pattern counts");
console.log(JSON.stringify(result,null,2));
