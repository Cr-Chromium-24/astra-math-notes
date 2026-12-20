
// Standalone exact finite-field certificate for the marked 011110 obstruction.
// Run: node verify-011110.js
// No dependencies. All products are exact JavaScript integers (< 2^53).
function certificate(prime){
const p=prime, mod=x=>((x%p)+p)%p;
function inv(x){if(!mod(x))throw Error("zero inverse");let a=mod(x),r=1,n=p-2;while(n){if(n%2)r=mod(r*a);a=mod(a*a);n>>=1;}return r;}
const omegas=[]; for(let a=0;a<p;a++)if(mod(a*a-a+1)===0)omegas.push(a);
if(omegas.length!==2)throw Error("not split");
const mz=()=>new Map(), term=(j,c)=>mod(c)?new Map([[j,mod(c)]]):mz();
function add(a,b){let r=new Map(a);for(let [j,x] of b){let z=mod((r.get(j)||0)+x);if(z)r.set(j,z);else r.delete(j);}return r;}
const neg=a=>new Map([...a].map(([j,x])=>[j,mod(-x)]));
const sub=(a,b)=>add(a,neg(b));
function mul(a,b){const r=mz();for(let [j,x] of a)for(let [k,y] of b){let z=mod((r.get(j+k)||0)+x*y);if(z)r.set(j+k,z);else r.delete(j+k);}return r;}
const pow2=a=>mul(a,a);
const barscale=a=>new Map([...a].map(([j,x])=>[-j,x]));
const bounds=a=>a.size?[Math.min(...a.keys()),Math.max(...a.keys())]:null;
function dense(a){if(!a.size)return [];let [lo,hi]=bounds(a);return Array.from({length:hi-lo+1},(_,i)=>a.get(i+lo)||0);}
function remainder(a,b){a=a.slice();const f=inv(b[b.length-1]);while(a.length>=b.length){const s=a.length-b.length,u=mod(a[a.length-1]*f);for(let i=0;i<b.length;i++)a[s+i]=mod(a[s+i]-u*b[i]);while(a.length&&a[a.length-1]===0)a.pop();}return a;}
function gcd(a,b){while(b.length)[a,b]=[b,remainder(a,b)];const f=inv(a[a.length-1]);return a.map(x=>mod(x*f));}
const one=term(0,1), v=term(1,1), P=sub(one,v), Pb=barscale(P), a=sub(mul(P,Pb),term(0,2));
const choices=[0,1];
let branches=0, possible=[], table={};
for(let i of choices)for(let j of choices){
const alpha=omegas[i],alphab=omegas[1-i],beta=omegas[j],betab=omegas[1-j];
const Q=add(term(1,1+alpha),term(0,beta)), Qb=add(term(-1,1+alphab),term(0,betab)), b=mul(Q,Qb);
const d=sub(mul(Pb,Q),mul(P,Qb)), N=sub(mul(a,Q),mul(P,b)), M=sub(mul(Pb,b),mul(a,Qb));
const F=sub(mul(N,M),pow2(d));
if(JSON.stringify(bounds(F))!=="[-3,3]")throw Error("anchor coefficients vanish");
function linear(f0,f0b,fv,fvb,fw,fwb,ell){
const H=add(term(0,f0),term(1,fv)), Hb=add(term(0,f0b),term(-1,fvb));
const val=sub(add(mul(H,Hb),term(0,fw*fwb)),term(0,ell));
return add(mul(val,d),add(mul(term(0,fw),mul(Hb,N)),mul(term(0,fwb),mul(H,M))));
}
for(let ir of choices)for(let jr of choices)for(let flip of choices){
const ar=omegas[ir],arb=omegas[1-ir],br=omegas[jr],brb=omegas[1-jr],Kr=1+ar,Krb=1+arb;
const R=linear(-br,-brb,flip?1:-Kr,flip?1:-Krb,flip?-Kr:1,flip?-Krb:1,1);
const right=gcd(dense(F),dense(R));
for(let s of [-1,1])for(let slot=0;slot<3;slot++){
const k=mod(s*(2*omegas[0]-1)*inv(3)),kb=mod(-k);
const J=linear(-k+(slot===0),-kb+(slot===0),
     k+(slot===1)-alphab-(flip?1:arb),kb+(slot===1)-alpha-(flip?1:ar),
     k+(slot===2)-1-(flip?arb:1),kb+(slot===2)-1-(flip?ar:1),1);
const g=gcd(right,dense(J)); branches++;
table[g.length]=(table[g.length]||0)+1;
if(g.length!==1)possible.push({i,j,ir,jr,flip,s,slot,g});
}
}
}
return {prime,omegas,branches,table,possible};
}

const p=1009;
for(let d=2;d*d<=p;d++) if(p%d===0) throw Error("not prime");
const r=certificate(p);
if(r.omegas.join(",")!=="375,635"||r.branches!==192||r.possible.length||r.table[1]!==192)throw Error(JSON.stringify(r));
console.log(JSON.stringify(r));
