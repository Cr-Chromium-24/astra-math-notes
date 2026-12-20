# Small components: the final four-triangle modular exclusion

AI-assisted working manuscript, independently checked, not peer reviewed.

[Proof guide and theorem](two-thick-small-interface.md). Prior foundations: [finite critical interface](finite-critical-interface.md) and [small-supplier bound](three-pin-small-supplier.md). [Part 1](two-thick-small-blocks.md) · [Part 2](two-thick-finite-catalogue.md) · [Part 3](two-thick-marked-path-exclusions.md) · [Part 4](two-thick-rigid-charts.md).

## Exact marked exclusion of the four-triangle word 011110

**Scope.** Retain the established conditional setting: finite vertex-7-critical marked unit-distance graph on distinct Euclidean sites, five-colorable high core H, exactly three nonempty degree-six components, and two unfiltered pin cover numbers >156. The previous 2304-chart theorem (same setting) reduces this word to saturated reflected geometry. We use that geometry to eliminate **all actual marked embeddings** of this word; no assertion about the other two marked words or whole-plane six-colorability follows.

### Geometric necessary conditions

Use the notation and deductions of the frozen four-triangle chart theorem. Normalize the right-only leaf anchor to D=0 and the left terminal port to a=1. The left triangular noncuts in order from the left leaf are v,w, each unit. Let x=v+w be the left bypass pin; its opposite low apex relative to the adjacent pair p,z (left leaf and its other outside high) is a, so |v+w−1|=√3. Normalized right directions from the right leaf inward are (V,W)=(v,w) or (w,v). The actual right points corresponding to these directions are C−V,C−W; C is the left-only leaf anchor. The leaves satisfy q=C−p.

For ω=e^{iπ/3}, the first and second left triangles have, respectively, far cut R₁=v+β and near/far cuts L₂=w−αv, R₂=w+ᾱv, where α,β∈{ω,ω̄}. Indeed first near cut is 1+v by the unit apex identity (the other apex is D); the second far cut minus near cut is v by its outside apex x. The orientations only change the choices of α,β, and 1−α=ᾱ. Reflection and reversal give the corresponding right directions R₁'=V+β', L₂'=W−α'V, R₂'=W+ᾱ'V with independent α',β'∈{ω,ω̄}; the actual far cut of that inner right triangle is C−R₂'. Thus all three marked connecting bridges require
    |w−(1+α)v−β|=1,
    |W−(1+α')V−β'|=1,
    |C−R₂−R₂'|=1.
No additional edge from an unmarked geometric unit pair has been used.

By saturated reflection exactly one r₀∈{1,v,w} is the C,D-pair slot among left degree-two sites. With the other two directions ξ,ζ, the chart theorem gives C=2p−ξ−ζ. The two apices p,z over a,x have p+z=1+v+w and p−z=κ(v+w−1), κ=±i/√3=±(2ω−1)/3. Consequently
    C=κ(v+w−1)+r₀.
These reductions leave four left signs, four right signs, two orders, two κ signs and three slots, exactly 192 sign/slot branches. (Some may already be geometrically inadmissible; our necessary tests do not rely on that.)

### Exact elimination, including collinear cases

Use v as an invertible algebraic indeterminate. The formal bar operation sends v to v^{-1} and conjugates coefficients (in particular ω to 1−ω); it evaluates to ordinary conjugation on the unit circle. Put P=1−v, Q=(1+α)v+β, a=|P|²−2, b=|Q|², where |P|² means P P̄ in the Laurent ring. The apex distance and the left bridge give
    P̄ w+P w^{-1}=a,   Q̄ w+Q w^{-1}=b.
Set
    Δ=P̄Q−P Q̄,   N=aQ−Pb,   M=P̄b−aQ̄ .
By multiplication and subtraction, Δw=N, Δw^{-1}=M, also if Δ=0. Therefore
    F=N M−Δ²=0.
Each of the remaining bridge distance tests has the form |H+g w|²=1 with H=h₀+h₁v and g a constant in Q(ω). Multiply the test by Δ:
    J(H,g)=(H H̄+g ḡ−1)Δ+H̄g N+H ḡ M=0.
We did not divide by Δ or by g; no degenerate configuration has been lost. For the right bridge use H+gw=W−(1+α')V−β'. For the central bridge use H+gw=κ(v+w−1)+r₀−(w+ᾱv)−(W+ᾱ'V). The code translates precisely these expressions, forming R and J respectively.

Reduction uses the homomorphism Z[ω,1/3]→F₁₀₀₉ with ω↦375, ω̄↦635. The polynomial ω²−ω+1 at 375 is 139·1009, and 1009 is prime. Each F has Laurent support in [−3,3] by the expansion (or the Gram determinant identity); the verifier checks that both extreme coefficients survive reduction for all four left sign pairs. In particular v³F has both leading and constant coefficients units in the base ring localized at this prime. If a characteristic-zero common root of the three Laurent polynomials existed, it would be integral over this localized base (divide by the leading unit to make v³F monic) and its inverse would be integral too (use the reversed polynomial and its constant unit). In more detail, that adjoining ring is a finite integral extension and there is a maximal ideal over the base prime by lying-over. In its residue field the root would reduce to a **nonzero** common root of the three reduced Laurent polynomials. Clearing powers of v, and even stripping any initial zeros in a reduced ordinary polynomial, does not affect a nonzero common root. In every branch the exact modular gcd equals 1, a contradiction. The code independently computes the gcds between bounded polynomials using Euclidean remainders, not numerical approximation or realization search.

The primary replay has 192 gcd-one branches at 1009. An optional author one-pass cross-check also returned 192 gcd-one branches separately for split primes 1033 and 1039; neither extra prime is needed for the proof. Together with the earlier marked exclusions, the two-thick small-component branch now has only 00110 and 01010 remaining, with at most 13,824+2,880=16,704 low charts up to isometry. No claim that any such chart realizes a graph.

### Standalone deterministic certificate

Run the following as a plain JavaScript file. Expected output:
{"prime":1009,"omegas":[375,635],"branches":192,"table":{"1":192},"possible":[]}

```javascript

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
```
