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

// Exhaust roots of the degree-12 first-carry condition; all residue pairs shown in F27.
const assert=(x,m)=>{if(!x)throw Error(m)};
for(let a of all)if(!eq(a,O))assert(eq(mul(a,inv(a)),I),"F729 field");
let roots=0,remaining=[];
for(let d of all){let d2=pow(d,2),v=mul(pow(d,4),pow(add(d2,I),2));
 if(!eq(v,pow(sub(pow(d,6),I),2)))continue;roots++;assert(eq(pow(d,27),d),"all d in F27");
 let S=f.neg(pow(add(I,d),2)),T=f.neg(pow(sub(d,I),2)),P=inv(S),Q=inv(T);
 let p=lift(P),q=lift(Q),sum=w.add(w.add(p,q),w.mul(p,q)),res=w.sub(w.pow(sum,2),w.mul(p,q));if(!w.eq(res,w.O))continue;
 let ord=S=>{let tr=add(inv(S),c(2));let x=all.find(v=>!eq(v,O)&&eq(add(v,inv(v)),tr));assert(x,"trace root");let o=1;while(!eq(pow(x,o),I)){o++;assert(o<=728,"order")}return o};
 remaining.push([key(S),key(T),ord(S),ord(T)]);
}
assert(roots===12,"degree 12 complete including algebraic closure");
assert(remaining.length===6&&remaining.every(a=>a[2]===7&&a[3]===7),"only order seven passes necessary mod81 test");console.log(JSON.stringify({roots,remaining,PASS:true}));
