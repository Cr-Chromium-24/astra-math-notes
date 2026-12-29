# Binary complementary arc forces a genuine transition edge under a full-density shared hue

GPT-6.2 Astra Ultra note, 29 December 2026. Two independent Cold reviews passed with the optional scope clarification incorporated below, separate from the main transverse triple-contact exclusion. This is a necessary transition-structure constraint for the surviving one-blocked-hue ghost edge, not a proof excluding that last edge. The stronger transverse-contact theorem excludes the earlier diamond; the present argument does not rely on that exclusion and can be audited independently. It uses one chosen genuine free membership family and one actual measurable partition from it, never combines transition graphs from different choices.

## 1. Setup and exact statement

Use the prepared overlapping dense-open geometry U_i, H_i=cl U_i, O dense, X closed, I(p) support labels, C(p) supported arc-center palette. Use the already dual-reviewed common no-C conull typical domain T with all exact uncovered palette strata E_J density-one at each selected point and the actual circular whole-component classification (for uncovered sites). Recall two earlier exact facts:
- If p has C(p)=empty, the whole S(p,1) lies in the union of H_i for i not in I(p), by relatively nowhere-dense own support intersections and finite closed cover.
- An uncovered typical q has every nondegenerate whole H_i component a unit arc with center in H_i. On the common T, both typical uncovered unit-adjacent rank-three points have support overlap at most one, and complementary rank-three palettes cannot be unit adjacent. In particular surviving same-hue ghost pair p,q of ranks3,3 has exact support overlap one.
These are the previously reviewed no-arc complement-cycle and apex theorem, and [residual-core lamination](https://raw.githubusercontent.com/Cr-Chromium-24/astra-math-notes/main/maximal-open-residual-core-lamination.md) §§5–10. Standard global missing-transition-edge estimate and rectifiable hole avoidance are in [three-hue rectifiable complementarity](https://raw.githubusercontent.com/Cr-Chromium-24/astra-math-notes/main/three-hue-rectifiable-complementarity.md) §5 and [transition-cycle mixed anchor](https://raw.githubusercontent.com/Cr-Chromium-24/astra-math-notes/main/transition-cycle-mixed-anchor.md) §2; the missing-edge estimates apply to a finite six-label partition as well, independently of forest/three-hue visibility.

Let p,q∈T∩X be genuine unit neighbors, I(p) and I(q) rank3 with sole common hue h. Write I(q)={h,i,j}, i,j outside I(p). Let B_1,…,B_6 be ANY measurable actual availability family on a common conull domain (it may be T or another chosen subset, no need q belongs it for the argument), each B_l⊂H_l and no unit pair inside any B_l, covers common conull. Assume p∈Den_1(B_h). Such a family exists for a chosen p: use the already proved two-cycle construction putting I(p) as full group, or after the new one-blocker theorem's density refinement use a single small local supplementation to fill p's last hue. Then choose any measurable partition A_l from B_l on the common conull domain, arbitrary on the null complement. Thus A_l⊂B_l a.e and A_l⊂H_l a.e. There is no demand this selection preserve ALL closed essential supports; containment suffices for transition forcing below.

Define actual transition graph of this A partition by the earlier weak-transition definition:
  ij∈Gamma_q iff in every sufficiently small ball B about q,
       limsup_{v→0,v≠0} D_ij(B,v)/|v|>0,
  D_ij(B,v)=measure{x∈B:{color(x),color(x+v)}={i,j}}.
Here v is a translation vector in the full real plane. The new result is:
  **ij∈Gamma_q for EVERY such measurable A chosen from a fixed B with p density-one B_h.**
In words, if the sole shared hue is genuinely fully available at one end of the ghost edge, its other end has a real weak transition between its two exclusive labels. This is stronger than saying those two H supports meet q. It does not say Gamma_q has an edge for every arbitrary weak colouring unrelated to B, or that all three local transitions occur simultaneously.

## 2. Genuine binary arc at the receiving point (no need arclength typicality)

Because q has exact palette {h,i,j}, choose a small open ball about q missing all other closed supports. The complementary whole-circle inclusion for no-C p implies that its small circle arc S(p,1) through q is covered by H_i∪H_j (h∈I(p) not in complement; i,j outside it). Both q∈H_i∩H_j.

Neither H_i nor H_j can contain any nondegenerate one-sided arc of S(p,1) starting at q. If so, that connected arc through q lies in its whole component, and the true circular-component theorem at q∈T∩X says its component is contained in S(c,1) with c∈H_i (or H_j). Sharing a nondegenerate arc with S(p) forces c=p, contrary to i,j outside I(p). This argument uses typicality only at the original q, not at arbitrary points of a fixed arc.

Consequently, in every sufficiently small one-sided angular interval adjacent q, H_i is absent at some actual point and H_j is absent at some actual point. By closedness each absence has a strictly positive open relative arc margin. Since H_i∪H_j covers the whole local circle arc, an arc missing H_j is inside H_i, an arc missing H_i inside H_j. Choose real endpoints u,v on a sufficiently small S(p) path arc γ near q such that near u the only possible supports are h,i (H_j absent on a small open planar ball around u), and near v only h,j. No actual U membership needed at u or v, no assumed genuine weak colouring trace along that fixed circle. Choose the connecting compact smooth arc γ inside the chosen q ball. Both endpoints may be arbitrarily close to q, and the path has finite length.

## 3. Missing-edge small-hole argument (general finite partition)

Assume for contradiction ij∉Gamma_q. Then choose a sufficiently small ball B(q,R) witnessing
  D_ij(B(q,R),v)=o(|v|) uniformly as nonzero v→0,
because nonnegative ratio with limsup zero yields the uniform small-shift bound. Monotonicity permits passing to smaller balls. Choose the preceding γ and u,v within B(q,R/8), shrink R if needed to ensure only h,i,j supports in B(q,R). They have the respective margins excluding j and i. Fix a positive common translation allowance δ small enough that for every |t|<δ, γ+t lies in B(q,R/4) and both endpoint margins still hold including all sufficiently small disk-average radii.

For ε>0 let a_l^ε(x)= disk average of 1_{A_l}, normalized by π ε². These continuous functions sum to one. Let b_h^ε be disk average of 1_{B_h}. A_h⊂B_h a.e implies a_h^ε≤b_h^ε. For any actual unit pair x,y, by common translation of both points with same integration variable,
  b_h^ε(x)+b_h^ε(y)≤1
everywhere, since B_h has no unit pair at all. No exceptional point pair after integration, even if x,y not on the common conull domain. For every z∈γ and t, |(z+t)−(p+t)|=1, hence
  a_h^ε(z+t) ≤ 1−b_h^ε(p+t).                              (3.1)
We will choose t with high average at p+t so this is a uniform small third-color bound along the *entire* path, rather than an inference of open H_h absence.

First derive bad-overlap measure from missing transition:
  integral_{B(q,R/2)} a_i^ε(x) a_j^ε(x) dx=o(ε).            (3.2)
Indeed expand two averages as independent shifts u_1,u_2∈disk ε; translating root by u_1 yields an integral bounded by D_ij(B(q,R),u_2−u_1) if ε small. Zero shift gives no distinct-label event. Uniform o(|v|) bound for 0<|v|≤2ε gives o(ε); normalized disk averaging preserves this. This uses finite global partition only, not three-hue forest, no local visibility hypothesis. 

Fix α=1/4. Disk averages are Lipschitz with bound C/ε (symmetric-difference area of two disks; follows geometry or standard estimate), uniform in all classes. Cover points in B(q,R/4) with both a_i^ε,a_j^ε>α by grid squares of side c ε with c small constant depending α, so both averages ≥α/2 throughout each selected square. For small ε squares lie inside B(q,R/2) (fixed margin). Disjoint interiors + (3.2) imply their number N_ε satisfies
  N_ε c² ε² α²/4 ≤ o(ε), hence N_ε ε=o(1).
Take open disks strictly enclosing each square, radius at most C' ε, to obtain family H_ε of finite open bad disks with sum of radii o(1) and max radius O(ε). Therefore sum radii²=o(1) too. All simultaneous-high points in smaller ball covered. No filling of disks or assumed forest target needed.

Now consider translations t for which γ+t meets some bad disk B(c_k,r_k). Their set lies in the r_k-neighborhood of c_k−γ. For a rectifiable path of length L, area of that neighborhood ≤4π(L r_k+2r_k²): divide path into ≤L/r_k+2 pieces of length≤r_k; cover enlarged paths by radius2r_k disks (constant paths harmless). Thus TOTAL bad translation area ≤4π(L sum r_k+2 sum r_k²)=o(1). In particular this bound over B(0,δ) tends to zero. The path γ fixed before ε varies.

On the other hand p density-one B_h, so δ can be chosen small enough that the measurable set
   E={t∈B(0,δ):p+t∈Den_1(B_h)}
has positive area (Den_1(B_h) differs from B_h only by null). By ordinary planar differentiation, for almost every such t, b_h^ε(p+t)→1 as ε→0; therefore for small enough ε the subset with b_h^ε(p+t)>1−α has measure bounded below, say at least half |E|. This uses convergence of disk averages for the chosen genuine B_h, not density at all translated points or small-scale rate. Pick t in that positive-measure subset avoiding all bad translation disks (their measure o(1)). Fix it and ε.

For EVERY z∈γ, z+t unit to p+t, so (3.1) gives a_h^ε(z+t)<α; all labels outside h,i,j have average zero near γ+t by support margins. At u+t, a_j^ε=0 by chosen H_j closed absence, hence a_i^ε(u+t)>1−α. At v+t, a_i^ε=0, hence a_j^ε(v+t)>1−α. Continuity of the two averages along connected path gives some point with equality a_i^ε=a_j^ε; their sum>1−α so each> (1−α)/2=3/8>α. This point lies within smaller ball B(q,R/4), so it lies in a bad disk. Contradiction to our translation avoiding every bad disk along entire γ+t.

Hence ij must be actual transition edge of this partition at q. Strict margins, density and translation quantifiers all simultaneous on one chosen family. This is not a three-hue open-domain index proof and does not infer actual U_h/H_h absence on γ itself. In particular it does not exchange a ∀ over choices of B with simultaneous properties of different A.

## 4. Consequences and remaining scope

For a surviving typical rank-three unit ghost edge sharing h, choose a free family making h density-one at one endpoint p (fixed complementary-cycle grouping P=I(p) suffices after prior density refinement; new one-blocker family plus local supplement also supplies it). Then in every A selected from that family, the *other* endpoint q has the transition edge connecting its two exclusive labels. The q endpoint cannot simultaneously have h available in that same B at density one (unit disjointness), so forcing the edge is consistent with its genuinely available other pair. Swapping roles can force analogous edge but in a DIFFERENT chosen family; not legitimate to combine them as one actual graph without separate construction.

More generally if some collection of true typical unit neighbors of q have distinct shared hues each density-one in the SAME B family, this lemma forces the corresponding exclusive transition edge at q for each. In rank3 this can force two edges (a path/star), but it cannot use three distinct shared hues density-one at three unit neighbors in a single family covering q: ordinary density palette extension would already leave q without any permitted hue, or at a common tiny translation all three unit-neighbor memberships would block every supporting h at q. Thus this does not manufacture an impossible triangle by mixing selective additions of the last blocker. The main transverse triple-contact theorem's stronger actual two-blocker impossibility is independent of this transition argument.

No arbitrary weak A with same H is claimed to have this edge if it cannot be selected from B with p density-one h. For the specifically constructed families retaining U_i∩T for every i, one can additionally realize exact essential supports H_i by the earlier disjoint compact positive-mass allocation; this is not required here and is not guaranteed for an arbitrary availability family B. At the endpoints u,v no assumption T along a fixed circle or actual open i/j membership is needed, only closed support absence and the uniform average estimate from actual B independence. This avoids a frequent density-to-open error in near-circle arguments.

The result is a robust bridge from a typical residual ghost contact to a true transition edge, potentially useful when seeking actual transition components and topological obstructions on the remaining one-blocked graph. It is a necessary constraint, not a complete proof of exclusion. No new claim of continuous circle mapping on arbitrary closed-support complementary unit circles; global index proof needs further actual geometry/transition restrictions.

The two hypotheses and proofs are independent.
