# Convex inner core of the source disk, lens packing and conditional palette recurrence

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

The palette recurrence at the end is explicitly CONDITIONAL research context, not a global theorem and not a standalone novelty claim. Full six-colorability remains open.

## 1. Source supports inside the substitute disk lie in the common inner core

Use the closure-respecting setup of the preceding manuscripts. Let \(A\) be the three source hues, \(B=[6]\setminus A\), and \(H_A^\cup=\bigcup_{i\in A}H_i\) (a finite closed union). Let \(C\) be a nondegenerate compact connected set of diameter at most one, not contained in any unit circle, with
\[
W(C)=\{z:\exists x,y\in C,\ |z-x|<1<|z-y|\}
\]
open and disjoint from \(H_A^\cup\). This applies both to an actual common source-triple support continuum (Section 1 of the earlier papers) and to a noncircular invisible continuum \(C\subset K_A\) from transition-cone-invisible-source.md. In the latter case its diameter is even strictly less than one. Let \(p\in C\).

Fix one smooth radial offset function \(f\) from the earlier one-sided gluing/outward-bump construction, so for all sufficiently small positive \(\epsilon\)
\[
\gamma_\epsilon(t)=p+(1+\epsilon f(t))e^{it}\subset W(C)
\]
and its closed radial interior \(Q_\epsilon\) is well-defined. The function \(f\) is FIXED while \(\epsilon\downarrow0\). Define the convex compact inner core
\[
X=\bigcap_{c\in C}\overline B(c,1)
=\{y:\max_{c\in C}|y-c|\le1\}.
\]

**Theorem.** For all sufficiently small \(\epsilon>0\),
\[
H_A^\cup\cap Q_\epsilon\subset X.
\tag{1}
\]
In particular all actual mixed source-support anchor points of the previous annular theorems lie in \(X\), and their mutual distances are uniformly bounded strictly below two.

Proof by contradiction. If (1) fails for arbitrarily small positive \(\epsilon_n\downarrow0\), choose \(y_n\in H_A^\cup\cap Q_{\epsilon_n}\setminus X\). Some distance from \(y_n\) to \(C\) is strictly greater than one. Since \(y_n\notin W(C)\), all its distances to \(C\) are at least one, and in particular \(r_n=|y_n-p|\ge1\). But \(r_n\le1+\epsilon_n\|f\|_\infty\) from the radial disk. Pass to \(y_n\to p+u\) with \(|u|=1\). All distances from \(p+u\) to \(C\) are at least one. Along this direction for \(r\ge1\), each squared distance \(|p+r u-c|^2\) has radial derivative
\[
2(r-u\cdot(c-p))\ge0
\]
because \(|c-p|\le\operatorname{diam} C\le1\). Consequently all those distances stay at least one on the entire outward radial half-ray \(r\ge1\). This half-ray is disjoint from \(W(C)\). The source loop point at this exact angle belongs to \(W(C)\) for all sufficiently small positive \(\epsilon\); hence \(f(u)<0\). It cannot be zero (the exact unit radial point is excluded) or positive. Continuity of the fixed \(f\) makes \(f\) negative at all angles sufficiently near \(u\), including the directions of \(y_n-p\) for large \(n\). The radial bound inside \(Q_{\epsilon_n}\) then gives \(r_n<1\), contradiction. This proves (1) with a single sufficiently-small-\(\epsilon\) cutoff, not merely along a selected subsequence.

Choose any two distinct \(c_1,c_2\in C\) of distance \(d>0\), possible by nondegeneracy. Write \(m=(c_1+c_2)/2\). For every \(y\in X\) the parallelogram identity gives
\[
|y-m|^2+d^2/4
=\tfrac12(|y-c_1|^2+|y-c_2|^2)\le1.
\]
Thus
\[
\operatorname{diam} X\le2\sqrt{1-d^2/4}<2.
\tag{2}
\]
One may take \(d=\operatorname{diam} C\) by compactness. This is a fixed, quantitative strict gap below two, independent of the radial loop's smallness after (1) holds. It is stronger than merely excluding distances greater than or equal to two using a paired-antipode contradiction.

For the nonstraddling alternative of the edge-specific separated mixed-anchor theorem, all three selected components for a fixed complementary pair have mutual gap at least one, so their three interior source-support cyclic anchors \(q_1,q_2,q_3\) in \(X\) have all pair distances in \([1,2)\) by (2). If two such anchors have exactly three closed supports of the SAME mixed palette \(\{b,c,i\}\), their actual \(bc\) transition edge at unit-related points is impossible by the previously checked local same-edge theorem in the union of their local three-hue neighborhoods. Hence for each repeated exact-three mixed tag in this branch the corresponding pair distance is strictly in \((1,2)\). This does not yet say those centers have genuine cut-free stars or usable invisible continua.

For the broader invisible source branch, \(C\subset D_A\) compactly, so \(\delta=\operatorname{dist}(C,\bigcup_{b\in B}H_b)>0\) (if the complementary union were empty, the projection/anchoring theorem is already impossible). Every anchor also belongs to at least two complementary supports, and hence has distance at least \(\delta\) from the entire \(C\). This avoidance margin is used in the following packing refinement.

## 2. Endpoint lens packing obstruction for large-diameter invisible continua

For two centers at distance one, consider the lens \(L_1=\overline B((0,0),1)\cap\overline B((1,0),1)\). Its closed upper half contains no two points at distance at least one unless at least one of them is a lens center \((0,0)\) or \((1,0)\).

Here are exact details. The upper half lies in the Reuleaux triangle \(R\) formed by the three unit disks about \(p=(0,0),c=(1,0),z=(1/2,\sqrt3/2)\). Indeed at height \(0\le y\le\sqrt3/2\), the horizontal lens range is \([1-\sqrt{1-y^2},\sqrt{1-y^2}]\). The maximum squared distance to \(z\) at that height is
\[
2-\sqrt{1-y^2}-\sqrt3 y\le1,
\]
strict for \(y>0\), since \(\sqrt{1-y^2}+\sqrt3 y\ge1\) with equality only \(y=0\) on this interval. At height zero equality is only at \(p,c\).

For completeness \(R\) has diameter one and any distance-one pair in it has a triangle vertex as at least one endpoint. Its boundary consists of three 60-degree circular arcs centered at the triangle vertices. Fix \(y_0\in R\). On the arc centered at \(p\) with angular interval \([0,\pi/3]\), the maximum distance to \(y_0\) occurs at an endpoint unless \(y_0=p\): \(y_0\) has nonnegative horizontal coordinate because \(R\subset L_1\), so the direction opposite \(y_0-p\), which is the only possible strict interior angular maximum of distance, cannot lie in \([0,\pi/3]\). The arc endpoints are the other triangle vertices, each at distance at most one from \(y_0\) by definition of \(R\). If the arc point is interior and \(y_0\ne p\), the bound is strict. Use triangle rotational symmetry for the other arcs. Convexity of \(R\) ensures the maximum to \(y_0\) is attained on the boundary (any interior point can move slightly away from \(y_0\)), proving diameter and the equality description. In the upper lens, a distance-one pair with vertex \(z\) requires \(p\) or \(c\) by the direct distance computation above, so all equalities involve a lens center. Reflection handles the lower half.

Thus any three pairwise at least unit-separated points in \(L_1\) must include a lens center: two of the three lie in the same closed half, and must attain the permitted equality there. The packing threshold one is attained, for example by \(p,c,z\).

**Near-endpoint strict packing with a margin.** For any fixed \(\delta>0\) there exists \(\eta(\delta)>0\) such that, if two centers have distance \(d\in(1-\eta(\delta),1]\), their unit-disc lens with the two open radius-\(\delta\) disks about its centers removed has no three pairwise at least unit-separated points. Otherwise take \(d_n\to1\), rotate/translate the centers to \((0,0),(d_n,0)\), and pass to convergent subsequences of the three lens points. Their limits in \(L_1\) remain \(\ge\delta\) away from both centers and remain mutually at least one apart, contradiction.

One can also give a concrete geometric margin formula. Center the lens at the origin with centers \(\pm d/2\) on the horizontal axis. The scaling \(s=1/(2-d)\) maps its lens into the lens with centers \(\pm1/2\), since
\[
|s x\pm1/2|\le s|x\pm d/2|+(1-sd)/2\le1.
\]
If \(x\) was at distance at least \(\delta\) from both original centers, the scaled point has distance at least \((\delta-(1-d))/(2-d)\) from both new centers. For \(1-d\le\min(1,\delta/2)\) this is at least \(\delta/4\). Define \(\Delta(\delta/4)>0\) as one minus the maximum pair distance in the compact upper half of \(L_1\) with both endpoint \(\delta/4\)-balls removed; it is positive by the exact half-lens result (if that compact set is empty or singleton, the conclusion is immediate). If \(1-d<\Delta(\delta/4)\), three points originally at least one apart would scale to three points pairwise \(\ge s>1-\Delta(\delta/4)\), with two in the same half, contradiction. Thus an explicit margin can be expressed from this elementary compact two-point lens maximum; no numerical optimizer or assumption of an exact larger packing formula is needed.

**Application to a sufficiently large invisible source.** Let \(C\subset D_A\) be a compact invisible continuum of diameter \(d<1\) (connected invisibility excludes equality at one). Its complement-support margin \(\delta>0\) as in Section 1 is uniform. Choose diameter endpoints \(c_1,c_2\in C\). Every mixed anchor is in \(X\subset \overline B(c_1,1)\cap\overline B(c_2,1)\), and is at least \(\delta\) from these endpoints. If \(d>1-\eta(\delta)\), the lens packing result prohibits a separated nonstraddling triple of anchors. Therefore, in this diameter-near-one regime, for EACH complementary pair its clipped transition-support set must contain a nondegenerate genuinely mixed third-support continuum, via the earlier separated-anchor alternative. The complementary third hue is still excluded by the complementary continuum gap for invisible sources (proved in the prior checkpoint's appended clarification). This is a conditional propagation result, not a proof such a large invisible continuum exists. Arbitrarily tiny invisible components are not excluded by the earlier theory, and the local isolated-invisible counterexample shows why that missing size/continuum assumption is serious.

## 3. Conditional recurring palette design check (conditional route diagnostic)

If one could prove that every separated exact-three cyclic anchor of a useful source itself has a noncircular invisible continuum of its mixed palette, then two anchors bearing the same mixed triple tag are impossible in the separated branch: they are at distance strictly in \((1,2)\) by Section 1, and each such invisible continuum supplies arbitrarily C¹-close B'-only substitute loops, with the SAME complementary palette \(B'\). The earlier robust two-circle three-color obstruction for center gap \(1<d<2\) uses only these open B'-only loops, not actual common source-support continua, so applies to invisible continuua as well. At the chosen anchors, no limiting persistence of their continuum components is necessary: their center distance is already strictly in \((1,2)\), and one may choose each of their own loops sufficiently close. Thus for each complementary pair, three such anchors would force all three different source hue tags (assuming exact-three anchors, the separated branch rather than a circular mixed-continuum alternative, and their usefulness). A fixed complement-free family of source triple palettes could not be closed under this 3-tag recurrence. Those assumptions are NOT proved.

For completeness an exact finite check of the weaker recurrence variants was run using six-bit masks. A maximal complement-free family chooses exactly one triple from each of the ten complementary pairs, so has ten triples. Test each of the 1024 choices. For each member \(A\) of the family and each two-subset \(J\subset A^c\), require at least \(r\) distinct triples \(J\cup\{a\}\) with \(a\in A\) in the family. Exact counts for \(r=0,1,2,3\) are \(1024,428,12,0\). All twelve \(r=2\) solutions are a single relabeling orbit under the six-label permutations, and every pair of labels occurs in exactly two triples in each. One representative (labeling 1 through 6) is
\[
123,\ 124,\ 346,\ 256,\ 135,\ 236,\ 156,\ 146,\ 245,\ 345.
\]
The following self-contained JS enumeration (also available as [a runnable checker](verify-inner-core-recurrence.js)) checked the counts, the orbit identity (all 720 permutations), and the pair-incidence property:

~~~js
const T=[];
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++)
  T.push((1<<i)|(1<<j)|(1<<k));
const CP=T.filter(x=>x<(63^x)).map(x=>[x,63^x]);
const key=F=>[...F].sort((a,b)=>a-b).join(",");
const sols=[[],[],[],[]];
for(let mask=0;mask<1024;mask++){
  const F=CP.map((p,i)=>p[(mask>>i)&1]); let m=3;
  for(const a of F){
    const c=63^a;
    for(let i=0;i<6;i++)if(c>>i&1)for(let j=i+1;j<6;j++)if(c>>j&1){
      const pair=(1<<i)|(1<<j); let n=0;
      for(let k=0;k<6;k++)if(a>>k&1&&F.includes(pair|(1<<k)))n++;
      m=Math.min(m,n);
    }
  }
  for(let r=0;r<=m;r++)sols[r].push(F);
}
const fam=sols[2][0],orb=new Set();
function perm(a,l=0){
  if(l===a.length){orb.add(key(fam.map(t=>a.reduce((s,v,i)=>s|(((t>>i)&1)<<v),0))));return;}
  for(let i=l;i<a.length;i++){[a[l],a[i]]=[a[i],a[l]];perm(a,l+1);[a[l],a[i]]=[a[i],a[l]];}
}
perm([0,1,2,3,4,5]);
const exact=new Set(sols[2].map(key));
const design=sols[2].every(F=>{
  for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)
    if(F.filter(t=>(t&((1<<i)|(1<<j)))===((1<<i)|(1<<j))).length!==2)return false;
  return true;
});
const result={counts:sols.map(x=>x.length),orbit:orb.size,
  matches:orb.size===exact.size&&[...orb].every(x=>exact.has(x)),design};
if(JSON.stringify(result)!==JSON.stringify({counts:[1024,428,12,0],orbit:12,matches:true,design:true}))
  throw Error("unexpected recurrence table");
~~~

These combinatorial facts are only a diagnostic of an unrealized global recurrence hypothesis. A nonmaximal family can be extended to a complement-free maximal family, but recurrence constraints on its existing members do not automatically apply to newly added members; thus the maximal-family table alone must not be used to assert no smaller family with the property. For \(r=3\), one can prove directly for ANY nonempty family of triples that this closure forces all twenty triples: the operation replaces any two members of a triple with any two outsiders and retains any one, i.e. moves to every triple meeting it in exactly one label. The graph on the twenty triples joining pairs of intersection size one is connected (e.g. any two triples sharing two labels can both meet a common triple in one label, and complementary triples can be linked through a sequence of such overlapping choices). Hence a globally closed family contains every complement. In any particular bounded geometric propagation, complement types may occur at distant spatial locations; the complementary continuum gap excludes only cross distances below two. A worldwide palette recurrence by itself is therefore not yet a geometric contradiction.

The main unresolved step is forcing useful noncircular invisible continua or genuine cut-free triple stars at exact cyclic anchors (or handling mixed/circular and high-support cases). No result here claims that arbitrary exact-three transition cycles satisfy this recurrence, or that the whole plane cannot be six-colored.
