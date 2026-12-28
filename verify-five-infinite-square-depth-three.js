/* p3 local carry test, F729 with Z/81 lift i^2+1=0, u cubic 2u^3+u²+(2+i)u+1. */
function make(mod){const norm=x=>(x%mod+mod)%mod, O=[0,0,0,0,0,0],I=[1,0,0,0,0,0], ii=[0,1,0,0,0,0], uu=[0,0,1,0,0,0], c=n=>[norm(n),0,0,0,0,0];
  const add=(a,b)=>a.map((v,i)=>norm(v+b[i])), neg=a=>a.map(v=>norm(-v)), sub=(a,b)=>add(a,neg(b)), sc=(a,n)=>a.map(v=>norm(v*n)), eq=(a,b)=>a.every((v,i)=>v===b[i]);
  function mul(a,b){let t=Array.from({length:5},()=>[0,0]);for(let i=0;i<3;i++)for(let j=0;j<3;j++){let a0=a[2*i],a1=a[2*i+1],b0=b[2*j],b1=b[2*j+1];t[i+j][0]=norm(t[i+j][0]+a0*b0-a1*b1);t[i+j][1]=norm(t[i+j][1]+a0*b1+a1*b0)}
  // u³ = (-1/2)u² - ((2+i)/2)u - 1/2.
  let h=(mod+1)/2;
  for(let k=4;k>=3;k--){let [a,b]=t[k];t[k-1][0]=norm(t[k-1][0]-h*a);t[k-1][1]=norm(t[k-1][1]-h*b);t[k-2][0]=norm(t[k-2][0]-h*(2*a-b));t[k-2][1]=norm(t[k-2][1]-h*(a+2*b));t[k-3][0]=norm(t[k-3][0]-h*a);t[k-3][1]=norm(t[k-3][1]-h*b)}
  return t.slice(0,3).flat()}
  function pow(a,n){let p=I;while(n){if(n&1)p=mul(p,a);n=Math.floor(n/2);if(n)a=mul(a,a)}return p}
  const inv=a=>{let r=pow(a,728*mod/3-1);if(!eq(mul(r,a),I))throw Error("inverse");return r}
  return{norm,O,I,ii,uu,c,add,neg,sub,sc,eq,mul,pow,inv}}
const f=make(3),w=make(81), {add,sub,mul,pow,inv,eq,c,ii,O,I}=f;
const all=Array.from({length:729},(_,n)=>Array.from({length:6},(_,i)=>Math.floor(n/3**i)%3));
const key=a=>a.reduceRight((x,v)=>3*x+v,0);
const mod3=a=>a.map(x=>x%3), liftCache=new Map;
function lift(p){let k=key(p);if(liftCache.has(k))return liftCache.get(k);let x=p;for(let i=0;i<6;i++)x=w.mul(x,w.pow(w.add(x,w.c(3)),2));if(!eq(mod3(x),p))throw Error("lift");liftCache.set(k,x);return x}
function div3(a,j){let b=3**j;if(a.some(x=>x%b))return null;return a.map(x=>Math.floor(x/b)%3)}
function pair(S,U,j){if(eq(S,O)||eq(U,O))return null;let P=inv(S),Q=inv(U),T=add(add(P,Q),mul(P,Q)),R=mul(pow(T,2),inv(mul(P,Q)));
 let pl=lift(P),ql=lift(Q),rl=w.add(lift(sub(R,c(4))),w.c(4)),tl=w.add(w.add(pl,ql),w.mul(pl,ql));
 let M=eq(T,O)?div3(tl,j):div3(w.sub(w.pow(tl,2),w.mul(w.mul(pl,ql),rl)),j);
 if(!M)return null;
 if(!eq(T,O)) M=mul(M,inv(mul(c(2),T)));
 let AA=mul(mul(add(P,I),inv(P)),pow(sub(add(P,mul(P,Q)),Q),2)),BB=sub(pow(T,2),mul(P,Q));
 // Necessary polynomial in K=κ²: (AA-BB)^2 K² -2(AA+BB) carry² K + carry⁴.
 let polynomial=[pow(M,4),f.sc(mul(add(AA,BB),pow(M,2)),-2),pow(sub(AA,BB),2)];
 return {S:key(S),U:key(U),P:key(P),Q:key(Q),M:key(M),T:key(T),polynomial,AA,BB};
}
function evalpoly(poly,K){return poly.reduceRight((a,b)=>add(mul(a,K),b),O)}

function trim(a){while(a.length&&eq(a.at(-1),O))a.pop();return a}
function rem(a,b){a=trim(a.slice());b=trim(b.slice());while(a.length>=b.length){let d=a.length-b.length,k=mul(a.at(-1),inv(b.at(-1)));for(let j=0;j<b.length;j++)a[j+d]=sub(a[j+d],mul(k,b[j]));trim(a)}return a}
function gcd(a,b){a=trim(a.slice());b=trim(b.slice());while(b.length){let r=rem(a,b);a=b;b=r}let z=inv(a.at(-1));return a.map(x=>mul(z,x))}
let B=[];for(let S of all){for(let d of [ii,f.neg(ii)]){let U=add(S,d),p=pair(S,U,3);if(!p||!p.M)continue; B.push(p);}}
const assert=(v,m)=>{if(!v)throw Error(m)};
assert(B.length===6,'six cubic orientation pairs');
let remain=[],allCases=[];
for(let b of B){let L=all[b.S];for(let A of [L,add(L,ii),sub(L,ii)]){if(eq(A,O))continue;let p=pair(A,L,2);if(!p)continue;
let g;if(eq(A,L)){let P=inv(A),K=mul(pow(P,3),add(P,I));g=gcd(b.polynomial,[f.neg(K),I]);}else if(!p.M){allCases.push({L:b.S,H:b.U,A:key(A),reason:"carry0"});continue;}else g=gcd(b.polynomial,p.polynomial);
let entry={L:b.S,H:b.U,A:key(A),g:g.map(key),Aeq:eq(A,L),carryAL:p.M,carryLH:b.M};allCases.push(entry);if(g.length>1)remain.push(entry)
}}
assert(allCases.length===18 && remain.length===0,'eighteen cases all excluded');
assert(allCases.filter(a=>a.reason==='carry0').length===6,'six zero-carry');
console.log(JSON.stringify({PASS:true,B:B.length,allCases,remain}));
