# Marked exclusion of the last small-component word 01010

**Scope.** Let G be a finite vertex-7-critical marked unit-distance graph realized on distinct Euclidean sites, with five-colorable high core H, exactly three nonempty components of the induced degree-six graph, and two unfiltered high pin-cover numbers >156. Let C_small be the third degree-six component. Under the established structural reductions, after the separate marked exclusions of 00110 and 011110 the only possible chosen-block word is 01010 (selected bridge, triangle, bridge, triangle, bridge). We exclude this last word. This excludes exactly the stated **two-thick** branch, not every possible five-colorable core, or a general seven-critical witness.

## 1. Stop classification and exactly one far

Use the corrected rigid-menu geometry for 01010, Section 2. Leaves are p,q, adjacent degree-two ports a,h; d₁,d₂ are the left/right triangular noncuts; the middle selected bridge is r−s with r nearer the left. The four high cover anchors A,B touch both leaves, C is left-only, D right-only. Each degree-two low has exactly two S pins and the possible pairs are the six saturated slots AC, BC, AD, BD, CD, CD. The two CD positions sum to C+D and reflection about (C+D)/2 interchanges AC↔BD, BC↔AD, CD↔CD. The left bypass x cannot stop at its first triangle, so stops at the middle bridge or at the far triangle; similarly for y from the right. Both far was already excluded by codegree in the marked argument.

Suppose only the left bypass goes far; the reverse case follows by relabeling. Normalize D=0,a=1, v=d₁,w=d₂. The corrected menu geometry gives
    C=w−λv,  r=C+αv,  h=C+ᾱv,  y=w+αv,  R=w+ᾱv,
where R is the far cut of the right triangle relative to the *left* traversal (the cut next to h), α is ω or ω̄ for ω=e^{iπ/3}, and λ satisfies |λ|=1 and |λ+α−ᾱ|=√3. In particular λ≠−1 since that value yields distance 2 instead of √3.

Both C,D see w, so the second CD site is C−w=−λv. This cannot be v (λ≠−1), h (then R=D), or r (then y=D). Hence h,r occupy the two C-only degree-two slots AC and BC and reflect to exactly the two D-only sites. But v sees D and is not CD, so would equal one of C−h=−ᾱv or C−r=−αv, impossible since v is unit and neither α nor ᾱ is −1. This eliminates exactly-one-far without using a polynomial or any unmarked edge.

## 2. Both stop at the middle: common formulas

Now D sees the left triple u=a,v=d₁,w=s; C sees the disjoint right triple h=C−U,d₂=C−V,r=C−W for a permutation (U,V,W) of (u,v,w), in D=0 coordinates. Each triple contains exactly one CD site, by saturation (or by the two C-only and two D-only slots, since the triples are disjoint). Let T=u+v+w. The left bypass is x=v+w and the right bypass is y=C−V−W. The adjacent-pair apex argument gives
    |T−2u|=|T−2U|=√3.
Applying the marked unit rhombus at each first triangle, its far cut in coordinates relative to its own starting side is v+βu or V+β'U, where β,β'∈{ω,ω̄}. In particular the actual right triangle cut adjacent to s is C−(V+β'U). The three marked bridges involving the middle block therefore give exactly the necessary conditions
    |C−W−v−βu|=1,   |C−V−w−β'U|=1,   |C−W−w|=1.
The first uses r=C−W, not s; the second uses s=w, not r.

Write Q=C−q (not a polynomial variable at this point). The two apex choices from each end give
    p=(T+κ(T−2u))/2,    Q=(T+κ'(T−2U))/2,
where κ,κ' independently belong to {i/√3,−i/√3}=±(2ω−1)/3. Choose the left CD site r₀ from {u,v,w}. The remaining two positions ξ,ζ are AD and BD, so {A,B}={q+ξ,q+ζ}; also A+B=p+q. Thus p−q=ξ+ζ=T−r₀, yielding
    C=p+Q−T+r₀.
In addition the leaf-anchor edges require |C−p|=|C−Q|=1. These formulas use only saturated slots and actual marked unit lengths.

## 3. Unequal terminal directions U≠u

The equality of the two distances to T gives Re(T ū)=Re(T Ū)=(|T|²+1)/4>0. Thus u,U cannot be antipodal, T is on the real span of u+U, and the remaining unit direction is on the same line. Rotate that remaining direction to 1. Then U=ū, and |T−2u|=√3 becomes |1−2i Im(u)|=√3. Hence both real and imaginary parts of u have absolute value √2/2. For each of these four ordered u,U choices, there are two choices of order for v,w, two for V,W, four κ,κ' signs, three r₀, and four β,β' choices: 768 discrete branches.

All these coordinates lie in Q(i,√2,√3) with denominators involving only 2,3. Evaluate the five necessary squared distances mod the split prime 1009 using i↦469, √2↦439, √3↦149 and complete the formal conjugation **before** reducing, so the image conjugate of i is −469. This substitution defines a homomorphism on Z[i,√2,√3,1/6]: the three independent quadratic squareclasses −1,2,3 give the standard multiquadratic basis, and the displayed residues satisfy all three quadratic equations. The five tests are all polynomial with those denominators inverted. Exact replay rejects each of the 768 branches because at least one norm is not 1 mod 1009. This is a necessary-condition contradiction in characteristic zero, not a real-root approximation.

## 4. Equal terminal directions U=u

Rotate u=1 and write X=v+w−1. Then the right apex choices reflect the left pair p,z: q=C−p or q=C−z. The second would make C a common unit neighbor of p,z, since C sees p and |C−z|=|q|=1 by D=0. But their only common unit neighbors are a and x; C is neither. Thus Q=p, and
    C=κ(v+w−1)+r₀.
The variables v,w are unit and v≠1 since d₁ and a are distinct. There are 48 branches, counting κ sign, (V,W) order, r₀, and two triangle signs.

Here is a fixed-size exact eliminant for these branches. Use the Laurent ring Q(ω)[v,v^{-1}], with formal bar conjugating ω and inverting v. Each condition |H+gw|²=m, where H=f₀+f₁v and g is constant, is a linear equation
    A w+B w^{-1}=a,   A=H̄g, B=Hḡ, a=m−H H̄−g ḡ
using |w|=1. Let the first row come from |−1+v+w|²=3. Choose any of the three bridge rows as second row, written Lw+Rw^{-1}=b. Define
    Δ=A R−B L,   N=aR−B b,   M=A b−a L .
Then Δw=N, Δw^{-1}=M even when Δ=0. Thus F=NM−Δ² must vanish, and every further row (A_j,B_j,a_j) imposes F_j=A_j N+B_j M−a_j Δ=0. All have coefficients in Z[ω,1/3]. The support of F lies in [−3,3]: Δ has exponents in [−1,1], N in [−1,2], M in [−2,1]. The checker requires both extreme coefficients of F to survive mod 1009 for the chosen second row.

For 40 branches the checker directly finds a second row making the modular gcd of those Laurent equations (after clearing powers of v) equal 1. In the remaining eight branches W=w and r₀=w. Use the **central** bridge as second row. The exact modular gcd is the single simple factor v−1. In characteristic zero that factor divides each eliminant before reduction: at v=1 the first row has H=v−1=0, while in the central row C−W−w=κ(v−1)+(κ−1)w also has H=0. Both rows then have their two w,w^{-1} coefficients zero, so Δ=N=M=0 at v=1. Dividing all the ordinary polynomials (clearing their formal Laurent powers as needed) by v−1 is exact and leaves the required extreme-coefficient units of the sextic anchor intact: a monic linear divisor preserves the leading coefficient and multiplies the constant by −1. The divided system has modular gcd 1 because the original modular gcd is v−1 with multiplicity one. This division is valid for real chart candidates since v≠1.

As in the marked 011110 proof, localize the base ring at the chosen split prime above 1009. The (possibly divided) anchor polynomial has invertible leading and constant coefficients, so for any putative common root both it and its inverse are integral over the localization. Lying-over reduces this root to a nonzero common root in an extension of F₁₀₀₉, contradicting the unit gcd. Stripping a Laurent polynomial's reduced initial powers of v has no effect on a nonzero root. No linear system was divided by Δ; no collinear solution was omitted.

Hence neither stop order is possible. With the independently established marked exclusions of the other words, this excludes the entire stated two-thick three-component case. Equivalently, in exactly three low components with χ(H)≤5 in a marked Euclidean seven-critical graph, at most one of the three unfiltered pin cover numbers can exceed 156. No assertion that corresponding other cases exist is made.

## Reproducible bounded exact certificate

Save the following as verify-01010.js and run with standard Node. Expected summary:
{"p":1009,"I":469,"s2":439,"s3":149,"equal":48,"unequal":768,"gcdOne":40,"centralGcdVMinus1":8}

```javascript

// One exact modular certificate covering the residual both-middle 01010 branch.
function certify01010(p) {
const mod=x=>((x%p)+p)%p;
function inv(x){if(!mod(x))throw Error("zero inverse");let a=mod(x),r=1,n=p-2;while(n){if(n%2)r=mod(r*a);a=mod(a*a);n>>=1;}return r;}
const sqrt=a=>{for(let x=1;x<p;x++)if(mod(x*x)===mod(a))return x;throw Error("not split")};
const I=sqrt(-1),s2=sqrt(2),s3=sqrt(3),I3=mod(I*s3), half=inv(2), third=inv(3);
const C=(a,b=a)=>[mod(a),mod(b)], addc=(z,t)=>C(z[0]+t[0],z[1]+t[1]);
const negc=z=>C(-z[0],-z[1]), subc=(z,t)=>addc(z,negc(t));
const mulc=(z,t)=>C(z[0]*t[0],z[1]*t[1]), scalec=(z,t)=>mulc(z,C(t));
const Z=C(0),O=C(1), om=[C((1+I3)*half,(1-I3)*half),C((1-I3)*half,(1+I3)*half)];
const k=[C(I3*third,-I3*third),C(-I3*third,I3*third)];
const norm=z=>mod(z[0]*z[1]);
const az=()=>new Map(), term=(j,c)=>mod(c)?new Map([[j,mod(c)]]):az();
function add(a,b){let r=new Map(a);for(let [j,x] of b){let z=mod((r.get(j)||0)+x);if(z)r.set(j,z);else r.delete(j);}return r;}
const neg=a=>new Map([...a].map(([j,x])=>[j,mod(-x)]));
const sub=(a,b)=>add(a,neg(b));
function mul(a,b){const r=az();for(let [j,x] of a)for(let [l,y] of b){let z=mod((r.get(j+l)||0)+x*y);if(z)r.set(j+l,z);else r.delete(j);}return r;}
const bounds=a=>a.size?[Math.min(...a.keys()),Math.max(...a.keys())]:null;
function dense(a){if(!a.size)return [];let [lo,hi]=bounds(a);return Array.from({length:hi-lo+1},(_,i)=>a.get(i+lo)||0);}
function remainder(a,b){a=a.slice();const f=inv(b[b.length-1]);while(a.length>=b.length){const j=a.length-b.length,u=mod(a[a.length-1]*f);for(let i=0;i<b.length;i++)a[j+i]=mod(a[j+i]-u*b[i]);while(a.length&&a[a.length-1]===0)a.pop();}return a;}
function gcd(a,b){while(b.length)[a,b]=[b,remainder(a,b)];if(!a.length)return [];const f=inv(a[a.length-1]);return a.map(x=>mod(x*f));}
const choices=[0,1],v=[Z,O,Z],w=[Z,Z,O],one=[O,Z,Z], CS=[one,v,w];
const add3=(a,b)=>a.map((x,i)=>addc(x,b[i])), sub3=(a,b)=>a.map((x,i)=>subc(x,b[i])), mul3=(a,b)=>a.map(x=>mulc(x,b));
function row(triple,m){
const [f0,fv,g]=triple, H=add(term(0,f0[0]),term(1,fv[0])), Hb=add(term(0,f0[1]),term(-1,fv[1]));
return [mul(term(0,g[0]),Hb),mul(term(0,g[1]),H),sub(term(0,m-norm(g)),mul(H,Hb))];
}
const base=row([C(-1),O,O],3);
function anchor(base,second) {
const [A,B,a]=base,[L,R,b]=second;
const d=sub(mul(A,R),mul(B,L)), N=sub(mul(a,R),mul(B,b)), M=sub(mul(A,b),mul(a,L));
const F=sub(mul(N,M),mul(d,d));
const condition=([x,y,z])=>sub(add(mul(x,N),mul(y,M)),mul(z,d));
return [F,condition];
}
let equal=0,unequal=0, failures=[],extremeCount=0;
for(let k0 of choices)for(let f of choices)for(let slot of [0,1,2])for(let j of choices)for(let jr of choices){
const T=add3(mul3([C(-1),O,O],k[k0]),CS[slot]);
const V=f?w:v, W=f?v:w;
const rows=[
 row(sub3(sub3(sub3(T,W),v),[om[j],Z,Z]),1),
 row(sub3(sub3(sub3(T,V),w),[om[jr],Z,Z]),1),
 row(sub3(sub3(T,W),w),1)
];
let branchOk=false, last=[];
for(let j0=0;j0<3;j0++){
const [F,cond]=anchor(base,rows[j0]); const rms=bounds(F);
if(JSON.stringify(rms)!=="[-3,3]"){last.push(["bounds",rms]);continue;}
const g=rows.reduce((g,R,i)=>i===j0?g:gcd(g,dense(cond(R))),dense(F));
if(g.length===1){extremeCount++;branchOk=true;break;}last.push(g);
}
equal++;
if(!branchOk)failures.push({type:"equal",k0,f,slot,j,jr,last});
}
const scalar=(r,s)=>C(r,s);
for(let sr of [-1,1])for(let si of [-1,1]){
const u=C((sr+si*I)*s2*half,(sr-si*I)*s2*half), U=[u[1],u[0]],T=addc(addc(u,U),O);
for(let f of choices)for(let fr of choices){
const [v,w]=f?[O,U]:[U,O], [V,W]=fr?[O,u]:[u,O];
for(let i of choices)for(let ir of choices)for(let s of [0,1,2])for(let j of choices)for(let jr of choices){
const a=scalec(addc(T,mulc(k[i],subc(T,scalec(u,2)))),half);
const b=scalec(addc(T,mulc(k[ir],subc(T,scalec(U,2)))),half);
const d=[u,v,w][s], S=addc(subc(addc(a,b),T),d);
const tests=[
 norm(subc(S,a)),
 norm(subc(S,b)),
 norm(subc(subc(subc(S,W),v),mulc(om[j],u))),
 norm(subc(subc(subc(S,V),w),mulc(om[jr],U))),
 norm(subc(subc(S,W),w))
];
unequal++;
if(tests.every(x=>x===1))failures.push({type:"unequal",sr,si,f,fr,i,ir,s,j,jr});
}
}
}
return {p,I,s2,s3,equal,unequal,extremeCount,failures};
}

const p=1009;
for (let d=2;d*d<=p;d++) if(p%d===0) throw Error("not prime");
const r=certify01010(p);
if(r.equal!==48||r.unequal!==768||r.extremeCount!==40||r.failures.length!==8)
 throw Error(JSON.stringify(r));
for (const x of r.failures) {
 if(x.type!=="equal"||x.f!==0||x.slot!==2||JSON.stringify(x.last[2])!=="[1008,1]")
  throw Error(JSON.stringify(x));
}
console.log(JSON.stringify({p, I:r.I, s2:r.s2, s3:r.s3, equal:r.equal,unequal:r.unequal,
                              gcdOne:r.extremeCount, centralGcdVMinus1:r.failures.length}));
```

AI-assisted working manuscript, independently checked, not peer reviewed.

[Prior classification and its proof chain](two-thick-small-interface.md) · [Corrected rigid charts and notation](two-thick-rigid-charts.md) · [Standalone exact replay](verify_two_thick_last_word.js).
