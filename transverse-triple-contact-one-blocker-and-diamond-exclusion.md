# Transverse contact exclusion at rank three: at most one typical ghost hue, genuine two-free-colour cover, and elimination of the apex diamond

GPT-6.2 Astra Ultra theorem, 29 December 2026. Two independent Cold reviews passed; not peer reviewed. This supplies a substantial new exclusion in the unrestricted six-colour proof route, using planar density and a two-parameter circle change of coordinates. In the prepared maximal overlapping open representative, on the fixed common conull domain of the previously reviewed no-arc complement-cycle theorem, every typical uncovered rank-three point has AT MOST ONE hue whose unit contact set meets the typical uncovered domain. In particular all typical uncovered points have AT LEAST TWO genuinely freely assignable hues in one common family defined only by the nondegenerate-component and no-typical-uncovered-contact criteria. No arbitrary old residual colouring and no combinatorial palette selector is required for coverage. The previously surviving actual four-site apex diamond is excluded. More generally within the surviving ghost graph, each typical rank-three unit neighbor pair shares their sole blocked hue, and its common equilateral apices are genuine actual missing-hue points on common generic translations. This does not prove the last remaining one-blocked-hue alternative impossible, or settle the six-versus-seven problem.

## 0. Precise inputs and common domain

Use U_i open individually maximal unit-independent overlapping hues, H_i=cl U_i, O=union U_i dense open, X=plane\O closed. H_i cover the plane. I(p)={i:p∈H_i}, K_i(p)=S(p,1)∩H_i, C_i^{comp}(p) the WHOLE connected H_i component when p∈H_i. F_i={p∈H_i:diam C_i^{comp}(p)>0}. All six labels fixed. Do not equate actual U, closed support H, free memberships B or ordinary density P. At a point p with exact support palette, a sufficiently small neighborhood has no other support labels, by finite closedness.

Actual already double-reviewed dependencies:
1. [Maximal-open residual-core lamination](https://raw.githubusercontent.com/Cr-Chromium-24/astra-math-notes/main/maximal-open-residual-core-lamination.md), §§2,4,5,9–10. U_i=int H_i=plane\(H_i+S^1); if x∈U_i, y∈H_i then |x−y|≠1. The prepared core gives, outside one planar-null exceptional set, for EVERY supported hue at an uncovered point, at least one UNCOVERED unit contact (not all contacts covered). A density-one point of H_i cannot be unit adjacent to ANY point in a nondegenerate whole connected H_i component (the pointwise positive-sector lemma §5). No uncovered point has a singleton support palette, and at ANY uncovered exact-two point both whole own components are nondegenerate (pointwise local hole-fill §9; no genericity/tangent hypothesis). We use that pointwise theorem precisely at an auxiliary point which may be atypical; we do NOT apply the area-a.e circular lamination to that auxiliary point.
2. [Free hues and rectifiable center traces](https://raw.githubusercontent.com/Cr-Chromium-24/astra-math-notes/main/measure-free-hues-and-rectifiable-center-trace.md), §§2–4: F_i Borel via closed whole-component relation and compact diameters; genuine measurable free-family and ordinary density extension lemma for any common conull availability family individually unit-independent. Their §5 center-narrowing theorem not needed here.
3. The fully double-reviewed preceding **No-arc residual palette separation, directed-cycle free hues, and forced five-union apex diamonds** (same project, proof frozen and reviewed before this new argument). Its specific facts used here:
   - After simultaneous planar-null deletion, one fixed **sigma-compact conull Borel T** includes precisely good typical sites under the following guarantees: x∈T∩H_i is density-one H_i; no supported arc center in T; global L4 removed; prepared residual-core contact property holds on T∩X; all lamination exceptions removed. Every x∈T∩X has rank2 or3, and each exact palette stratum E_J={x∈T∩X:I(x)=J} is ordinary planar density-one at EVERY one of its points, via removal of the finite differentiation exceptions for the precise strata before choosing T. This latter guarantee is essential for simultaneous microtranslations.
   - If x,y∈T∩X and unit adjacent, each support palette differs from the other's by at least two labels. Therefore all unit pairs involving an exact-two site have disjoint support palettes. At rank3, intersection at most one. Proof used no-C complementary whole-circle inclusion and typical supported-center whole-component classification; this is an actual pointwise constraint on the common T, not arclength genericity.
   - Define global free criterion
       G_i={x∈X∩H_i : x∈Den_1(H_i), K_i(x)∩X∩T=empty}.
     It is Borel because T sigma-compact, closed supports and X; failure of contact absence is countable union of compact unit shadows (see preceding work). Call a supported hue at x∈T∩X "blocked" here iff it fails this particular G_i test, not iff absent from every conceivable free family. For a typical x this is exactly existence of a same-hue unit neighbor in X∩T.
   - In a five-union overlap-one typical rank3 pair, common good microtranslations preserving both exact palettes and making their common unit apex(es) typical have density one in translation space. Any covered apex must be actual in unique missing hue m; any typical uncovered apex has rank3, m plus one from each exclusive pair of source palettes. At center distance sqrt(3), the two apices are unit adjacent. Then both must be uncovered, and their four sites form a genuine diamond with six distinct pair-incidence labels and five true unit edges, each having exactly one common support hue, mutual singleton contacts. We will now exclude that diamond directly, and strengthen the general apex statement.

We work with this fixed T and G_i definition throughout the main proof. We do not silently change T while evaluating G_i. In particular T is area-conull; no assumption that its complement meets any fixed circle in a set of arclength zero. Every use of T on a finite collection of actual points either given by hypothesis or ensured by a common planar translation.

## 1. Main geometric lemma: two full-density contacts veto an independent third radial contact

**Transverse triple-contact exclusion.** Suppose p∈X has exact support palette I(p)={i,j,k} (three distinct labels). There are q_i∈H_i, q_j∈H_j with
  |q_i−p|=|q_j−p|=1, q_i∈Den_1(H_i), q_j∈Den_1(H_j).
No typicality of p needed in this statement beyond its exact-three uncovered palette. Suppose there is q_k∈K_k(p), and that both unit radial vectors e_i=q_i−p and e_j=q_j−p are NOT PARALLEL to e_k=q_k−p. Parallel includes both same and opposite directions; e_i and e_j may themselves be parallel. Then this configuration is impossible.

Proof. Translate p to origin for notation, or retain p as below. By finite closedness, take ρ>0 such that B(p,ρ) meets no support except H_i,H_j,H_k. Since q_k∈H_k=cl U_k, for every small r>0 choose a TRUE actual point q'_k∈U_k with |q'_k−q_k|<r (no continuity or measurable selection required; choose separately per r). Let R_s denote positive planar rotation by angle s, and J the quarter-turn. Parametrize a short unit arc centered at q'_k by
  z(s)=q'_k+R_s(p−q_k)=q'_k−R_s e_k,          |s|≤r.        (1.1)
Then |z(s)−q'_k|=1 exactly for all s; z(0)=p+(q'_k−q_k); and |z(s)−p|≤|q'_k−q_k|+|R_s e_k−e_k|<2r for |s|≤r. Choose 2r<ρ, hence only i,j,k can support any z(s).

For each ℓ=i,j independently define on the parameter square [-r,r]^2
  Ψ_ℓ(s,t)=z(s)+R_t e_ℓ
           =q'_k−R_s e_k+R_t e_ℓ.                        (1.2)
Thus each Ψ_ℓ(s,t) is EXACTLY unit distance from z(s), and
  |Ψ_ℓ(s,t)−q_ℓ| ≤ |q'_k−q_k|+|R_s e_k−e_k|+|R_t e_ℓ−e_ℓ| < 3r.          (1.3)
Fubini/density argument below uses the SAME first coordinate s for i,j but the two second coordinates are completely independent. No need to impose any distance or coincidence between the two contact points.

The derivative columns at (0,0) are −J e_k and J e_ℓ. Their determinant has magnitude |det(e_k,e_ℓ)|>0 by nonparallel hypothesis. Let A_ℓ be that fixed invertible linear matrix, λ_ℓ>0 its least singular value. Derivative of Ψ_ℓ at (s,t) has columns −J R_s e_k and J R_t e_ℓ, so its operator-norm difference from A_ℓ is bounded by a constant times r uniformly on the square. This is independent of q'_k, which is ONLY an additive translation of the whole map. For sufficiently small r with sup difference≤λ_ℓ/2, and any two parameters u,v in the convex square, integrate derivative along segment:
  Ψ_ℓ(v)−Ψ_ℓ(u)=A_ℓ(v−u)+E,   |E|≤(λ_ℓ/2)|v−u|.
Therefore
  (λ_ℓ/2)|v−u| ≤ |Ψ_ℓ(v)−Ψ_ℓ(u)| ≤ (||A_ℓ||+λ_ℓ/2)|v−u|.             (1.4)
In particular each map is bi-Lipschitz on the ENTIRE square, and inverse Lipschitz constant bounded independently of small r and of q'_k. This makes the density pullback uniform even though q'_k changes with r. The exact two-dimensional Jacobian does not collapse; if a radial were parallel this proof could not be used.

Let V_ℓ=H_ℓ∩Den_1(H_ℓ) (or H_ℓ∩T if q_ℓ density-one H_ℓ and T conull; either suffices). At q_ℓ,
  |B(q_ℓ,3r)\V_ℓ|=o(r²),
because q_ℓ density-one H_ℓ and the difference H_ℓ\V_ℓ planar-null by differentiation. By (1.3) the full image of Ψ_ℓ lies in B(q_ℓ,3r); by (1.4) inverse Lipschitz measure bound in dimension two,
  |{(s,t)∈[-r,r]^2 : Ψ_ℓ(s,t) notin V_ℓ}|=o(r²).          (1.5)
Explicitly a Lipschitz map on subsets in R² maps sets of area/outer measure at most a constant L² times their area/outer measure (cover by small squares or use area formula). Apply this to inverse on its image; constants uniform by (1.4). V_ℓ measurable/Borel (Lebesgue density set), maps continuous, so all Fubini sets measurable. This is exact planar density, not assumed density along a pre-existing fixed circle.

For ℓ=i,j let B_ℓ^{bad} be the measurable set of s∈[-r,r] for which the t-section of GOOD points in (1.5) has measure zero. On such s the bad t section has full length 2r. Fubini with (1.5) gives
  |B_ℓ^{bad}|≤o(r²)/(2r)=o(r).
The union of two bad-s sets has size o(r), strictly less than 2r for all sufficiently small r. Choose one s outside both. Then there exists t_i with Ψ_i(s,t_i)∈V_i and independently t_j with Ψ_j(s,t_j)∈V_j (indeed positive-length such sets). Set z=z(s), v_i=Ψ_i(s,t_i), v_j=Ψ_j(s,t_j). These are genuine planar points, |z−v_i|=|z−v_j|=1, v_i/v_j each density-one their H. This is the required simultaneous common-s selection; no claim every s works, no independent point selections for incompatible z, no treating planar null sets as fixed circle-null.

Now the contradiction is entirely pointwise:
- z is unit adjacent to q'_k∈ACTUAL U_k, so z∉H_k by open-to-closure exclusion.
- z unit adjacent to v_i∈H_i, v_j∈H_j, so z∉U_i∪U_j (same open-to-closure exclusion).
- In B(p,ρ) no label outside {i,j,k} supports z. Therefore z is uncovered (not any U), and its exact support palette is a subset of {i,j} (k absent). H supports cover every point, and an uncovered point cannot have just one support. It follows I(z)={i,j}.
- The earlier pointwise exact-two local-hole theorem forces C_i^{comp}(z) AND C_j^{comp}(z) nondegenerate. No genericity needed; in particular we have **not** ensured z∈T or applied circular-component classification to z.
- But v_i∈Den_1(H_i) has a unit contact at z on that nondegenerate connected whole H_i component, impossible by actual positive-sector lemma. Already i alone gives contradiction, with j used to make z uncovered exact-two.
This proves transverse triple-contact exclusion.

The small displacement q'_k to actual U_k is crucial: using only q_k∈H_k would exclude U_k but not H_k, and could leave rank3 at z; the argument would then fail. Two independent planar products are crucial: requiring actual H_i density only at isolated contacts without using a bi-Lipschitz parameter product would not give simultaneous s. This proof uses two FULL-density contacts, any third support contact, and only the transverse condition relative to that third. It makes no same-hue independence claim for closed H themselves.

## 2. At most one blocked hue at any typical rank-three uncovered point

Fix p∈T∩X rank3 P. Since all supported H densities one on T, a hue h∈P is blocked (fails G_h) exactly when a q_h∈K_h(p)∩X∩T exists. Each such witness q_h is a typical uncovered unit neighbor, density-one H_h, and its support intersects P in exactly that one label h by the reviewed no-arc support-neighbor theorem. In particular witnesses for DIFFERENT blocked hues cannot coincide. Their whole H_h comp and p's own H_h comp singleton by the sector lemma both directions. Neither claim means every possible assignment at such sites excludes h; only the genuine G test fails.

### 2.1 Exclude three blocked hues

Suppose p has all three i,j,k blocked. Choose one q_h∈K_h(p)∩X∩T for each h=i,j,k, all distinct by sole-common-support. Consider their three unit radial LINES (opposite orientations identified). If all three lie on one line through p, that line intersects S(p,1) in only two points, impossible for three distinct q_h. If not all three lines equal, there is one line different from BOTH others (three distinct lines choose any, two equal choose the unique different). Call its hue k after relabeling. Then q_i,q_j density-one H_i/H_j and q_k∈H_k has radial nonparallel to both. This is exactly the impossible configuration of §1. Thus no typical rank-three site has THREE blocked hues. At least one G criterion true. This step uses no residual-core contact existence beyond actual blocked witnesses.

### 2.2 If two blocked, third contact menu must be finite

Suppose p has two blocked i,j and remaining hue k. Fix actual typical witnesses q_i,q_j. The transverse exclusion shows that **every** q∈K_k(p) has radial parallel to either q_i−p or q_j−p. Otherwise use q as third contact (it need not typical nor uncovered) in §1. Since unit radials, this gives pointwise full contact-set containment
  K_k(p) ⊂ {q_i, 2p−q_i, q_j, 2p−q_j}.                 (2.1)
This is for the actual ENTIRE K_k(p), not just a chosen contact set. If q_i,q_j opposite on one line, menu has two possible points; if their lines differ, four. In fact q_i,q_j themselves cannot support k because their typical support overlap with p is the sole i or j, so they cannot belong K_k(p). But we will not need that sharper observation; including them in finite menu is safe.

The new key is to make *all* these possible contact candidates typical by a single tiny common translation while preserving the two genuine blocked witnesses. We cannot assert that antipodes at original p are typical merely because p and q_i are. The common-density translation below is essential.

### 2.3 Exclude even two blocked hues

Suppose i,j blocked at p with actual witnesses as above. Let E_P, E_{I(q_i)}, E_{I(q_j)} be their exact typical uncovered strata defined on T. EVERY one of p,q_i,q_j density-one its own stratum by construction of T. For any small ε>0, the set of common translating vectors t∈B(0,ε) such that simultaneously
  p+t∈E_P,
  q_i+t∈E_{I(q_i)},
  q_j+t∈E_{I(q_j)}
has complement measure o(ε²) in the disk (sum of three respective vanishing deficits). Additionally require
  (2p−q_i)+t∈T,     (2p−q_j)+t∈T.
Each of these two failure sets is a translate of planar-null T complement, exactly null, irrespective of original antipodes. Thus for sufficiently small ε there exist such GOOD t, indeed positive area set. No need to ensure original t=0 works. Fix any such t and write P'=p+t, Q_i'=q_i+t, Q_j'=q_j+t, keep P as palette label set. All these are actual points in X∩T, with their exact original support palettes. Unit relations remain exact and i,j still blocked at P'. In particular Q_i',Q_j' density-one H_i/H_j. Apply §2.2 afresh to THIS actual P' and Q_i',Q_j':
  K_k(P') ⊂ {Q_i', 2P'−Q_i', Q_j', 2P'−Q_j'}
          = {q_i+t,(2p−q_i)+t,q_j+t,(2p−q_j)+t}.
All four possible positions now lie in T. The **prepared residual-core theorem** applies at P'∈X∩T, for its actual supported hue k∈I(P'). It says K_k(P')∩X is NONEMPTY, not just K_k(P') nonempty. Indeed we chose T removing core exceptions. This is necessary: a covered contact would not itself witness G failure. Since the whole menu is within T, this guarantees K_k(P')∩X∩T≠empty. Thus third k also blocked at P'. Contradicts §2.1.

Consequently EVERY p∈T∩X rank3 has AT MOST ONE blocked hue. At least TWO support incidences satisfy true G criterion. This is a pointwise statement on the chosen T after exact stratum density deletions, not merely area-a.e or requiring all antipodes original typical.

At exact-two p∈T∩X both G criteria hold as well: if either failed, its actual typical uncovered unit neighbor would share a support label with rank2, contrary to previously proved no-C neighbor disjointness. Alternatively use sector lemma because p's own components nondegenerate, neighbor density1. Hence every typical uncovered point has at least two genuinely G-free hues.

## 3. A new common two-free-colour family and graph structure

Define on the ORIGINAL fixed T
  B_i^new = (F_i∩T) ∪ (G_i∩T).                          (3.1)
No arbitrary old singleton A assignments, no palette selector necessary for coverage. Both constituent sets measurable and contained H_i∩T. Every actual U_i∩T⊂F_i∩T retained; hence covered O∩T all have some available hue. Every x∈X∩T has at least two support G criteria true by §2, so residual coverage and >=2 simultaneous memberships pointwise. Exact support of entire B family remains H_i since includes U_i∩T and every H_i neighborhood meets actual U_i with positive area, T conull, while B_i⊂closed H_i.

Exact same-hue independence: if either endpoint belongs F_i and the other H_i∩T, latter density-one H_i, sector lemma excludes unit contact to that whole nondegenerate component. If both belong G_i they are uncovered and in T, so their exact unit contact would violate each other's target condition. F/G mixed already excluded by F's property. Thus a genuine simultaneous family on common conull T. No hidden conflict with arbitrary singleton labels, because they are not included unless G.

At typical rank3 x with one blocked h, h does not belong F_h either: its actual unit neighbor q∈X∩T in H_h is density-one H_h, so sector lemma forces own H_h comp at x singleton. Therefore the B^new memberships at this x are EXACTLY the other two support labels (both G true). If none blocked, all three true G and B includes all three. At exact2 exactly both. This is a precise membership fact, not yet density equality at every original T site of a newly defined B; Lebesgue differentiation below handles ordinary density.

Every unit pair of typical rank-three residual sites must have exactly one common supported hue: by old no-C separation their overlap≤1, and overlap0 would be complementary triples at distance1, forbidden by previously proved strict cross-gap>2 (on T). Their sole common hue h fails G at BOTH endpoints, and is their UNIQUE blocked hue by §2. Therefore:
- Every typical rank-three residual unit-edge belongs entirely to ONE blocked-hue stratum. No unit edge between rank-three sites with different blocked labels.
- Rank-three site with none blocked is isolated in the induced typical rank-three UNIT graph (can still have exact-two or covered unit neighbors).
- Within a blocked-hue stratum h, actual unit edges join exactly-disjoint two-remainder-palette classes, graph homomorphism to the two-subset disjointness graph of the five other labels (Petersen graph), as previously proved. In particular the h-component graph is triangle-free and auxiliary 3-colourable. No assertion every Petersen edge realized, or that blocked graph has no edges.
- Unit edges to typical exact-two residual sites have disjoint support palettes by old no-C theorem.

This is a substantial reduction to a single ambiguous hue per typical rank-three residual point, with actual two free hues simultaneously and coverage wholly independent of choosing any ambiguous singleton.

### Optional but useful exact density refinement and local supplementation

For future use fix (3.1) first and keep its G_i tests relative to ORIGINAL T. Let T_1 be a conull subset of T after deleting finite density-disagreement sets for each measurable B_i^new (both B_i outside Den_1(B_i) and Den_1(B_i) outside B_i, null by differentiation), and of exact finite strata
 Y_{P,h}={x∈T∩X : I(x)=P rank3, UNIQUE blocked hue h},    h∈P,
 Y_{P,0}={x∈T∩X : I(x)=P rank3, none blocked}.
Remove each Y minus its density-one set, and optionally exact-two density failures (already removed in T). Then every x∈T_1∩X has actual ordinary density palette of B^new exactly its B memberships, ≥2. Every x∈Y_{P,h}∩T_1 density-one that stratum intersect T_1. T_1 measurable conull. This is one fixed refinement and does not redefine G_i with T_1 as target, so no subtle circular redefinition. Graph conclusions for T hold in subset.

For any fixed hue h, consider any measurable unit-independent subset A_h⊂X∩T∩H_h, consisting e.g. of unique-h-blocked sites. It can be adjoined to B_h^new without conflict with the baseline: F_h∩T unit-separated from ALL H_h∩T by sector lemma; G_h∩T unit-separated from all X∩T∩H_h by its very target test. Different hue sets independent separately; adding across several h's for their own independent subsets simultaneously has no extra same-hue issue. Coverage already guaranteed, essential supports unchanged. This allows local completion of missing third hue WITHOUT a new global selector/coverage constraint.

Specifically take any finite set of marked typical rank-three sites x_v∈T_1∩X. Assume no two have unit distance (or equivalently for our purpose no two with same unique blocked hue have unit distance; any true rank3 unit edge has same shared blocker). For each that has a missing hue h, choose tiny open ball B_v about it with diameter<1. For fixed h, choose radii so that balls for distinct marked sites with blocked h have all cross distances ≠1 (positive margins since actual center distances ≠1; finite choices). Define A_h as union over those balls of Y_{I(x_v),h}∩T_1∩B_v. Each such subset support h and independent internally (diam bound) and across same-hue balls (margin). For coincident duplicate marks merge. Then adjoin all A_h to (3.1), giving ONE simultaneous free family. At every marked x_v, its previous TWO free memberships density-one by T_1; added h density-one since x_v density-one its actual Y-stratum∩T_1 and ball open containing it. If no blocked hue, already full D in baseline. Therefore each marked site gets ALL THREE genuine density hues simultaneously in this common family. Exact-two sites can be included automatically via baseline D on T_1. Ordinary whole-plane support-respecting set-palette extension follows from prior compactness as usual.

This is stronger than the old purely fixed-group cycle selector for finite sites: no need groups complementary; can fully complete any finite set of NON-unit-connected typical rank-three sites simultaneously. It still cannot complete both endpoints of a genuine surviving unit ghost edge; same h-blocked at both and adding both forbidden. No merging of different ordinary extensions.

## 4. Strong missing-hue actual apex theorem and elimination of the diamond

Let p,q∈T∩X exact rank3, P=I(p), Q=I(q) with exactly one common label h and union5. Let m unique missing hue, distance d=|p−q|∈(0,2], common unit neighbor(s) w (two distinct if d<2, tangent one if d=2). These need not be unit-adjacent p,q in this statement. As in previously reviewed complement-cycle theorem, define for small ε good translations
  E_ε={t∈B(0,ε): p+t∈E_P, q+t∈E_Q, and every w+t∈T}.
Both centers density-one their exact E by choice of T, finitely many T conditions conull by translation, so |B(0,ε)\E_ε|=o(ε²). For each good t the actual translated common neighbor W=w+t is unit to both actual center sites.

If W covered, the only possible ACTUAL colour is m since all other labels supported at one of the centers and open-to-H exclusion. Thus W∈U_m. If W uncovered, W∈T∩X. Old two-new-label support restriction applied to both centers forces
  I(W)={m,u,v},   u∈P\Q,   v∈Q\P.
Indeed need ≥2 labels outside each source palette among ≤3 support labels, complementary sets intersect in only m, so must include m plus one from each exclusive pair. Now u at W has actual typical uncovered unit contact p+t, and v at W actual typical uncovered unit contact q+t. They are distinct labels, hence TWO blocked G hues at this same rank-three typical W. Contradiction to §2.3. Therefore EVERY good translated common neighbor is ACTUAL OPEN U_m (not just H_m).
By good set deficit, for each original common neighbor w,
  |B(w,ε)\U_m| ≤ |B(0,ε)\E_ε| = o(ε²).
So w is ordinary planar density-one in U_m (and therefore belongs H_m). This does not imply w∈U_m because density-one boundary possible. If original w itself belongs T, we can apply the pointwise dichotomy directly to p,q,w (no translation) and conclude w∈U_m exactly. Without typicality only density-one ACTUAL U_m (stronger than old density-one H_m) and closed support membership asserted. This holds including the tangent d=2 case.

If d=sqrt(3), the two common neighbors w_+,w_- are themselves exactly unit adjacent; for each good t they would BOTH be actual U_m, impossible. Good set nonempty, contradiction. Thus for ALL typical uncovered rank-three sites with support overlap exactly one,
  |p−q|≠sqrt(3).                                         (4.1)
This independently also follows from §3 local supplementation and ordinary union-five density rule at T_1, but the direct argument valid on entire ORIGINAL T and strengthens actual apex density. It does not rely on T_1. The previously reviewed positive-area-translatable four-site diamond at distance sqrt3 is eliminated. In fact any all-T diamond with five true unit edges and six incident labels is pointwise impossible: its apex vertices each have three distinct blocked contact labels (already §2.1 excludes), and §2.3 is stronger. No residual exceptional original diamond with unproven typicality is incorrectly declared gone; the actual positive-area-translatable structure forced by prior theorem contains genuine all-T diamonds, now impossible.

In particular in any surviving genuine typical rank3 singleton mutual unit edge p,q (exact overlap-one, sole blocked hue h), its equilateral apices w_± have density-one in ACTUAL U_m, missing label. For generic common translations both covered in that hue, and when original apices in T also actual covered. Their mutual separation sqrt3 (since d=1) does not itself forbid actual U_m. Thus the last ghost-edge alternative is not excluded by this result; it has acquired two strongly constrained covered equilateral apices. The old no-C overlap-one residual and rank-four normal traces are now more restricted but not fully closed.

## 5. Precise scope, why breakthrough is not the full plane solution, and next target

The decisive new observations are (i) transverse generation of an exact-two uncovered point from two density contacts and one ACTUAL-open contact, with that exact-two point forced to have contradicting whole-component size, and (ii) when there are two blocked hues, the entire third menu is only a finite set of candidate actual positions, so common translation can force the prepared uncovered third contact onto T. This uses existing exact-two pointwise theorem where area-typical information about the auxiliary point would not work. It is not merely a local counting of palette labels.

Remaining typical rank-three sites may still have exactly one blocked hue. For this hue there is at least one genuine low-rank mutual singleton T contact, and all other hues truly G-free. Such a unit edge couples two sites with same sole blocker h, five-label union, actual missing-hue equilateral apices on generic placements. Our transverse exclusion needed TWO density-supported contacts in DISTINCT hue labels at the same p; with only one blocked hue, such contacts in other colours may be exceptional high/arc centers and not density-one H_i, so the key planar product argument does not automatically apply. Prepared core only guarantees uncovered contact for those other hues, which can lie in T complement. The new two-free family and local completion let one force genuine entire triples on selected independent strata, but cannot put h into both endpoints of a surviving unit ghost edge. Some global obstruction involving the sole-blocked-hue graph, actual missing hue apices, and the two remaining high/exceptional contact menus is still required.

This result also cannot be applied directly to rank-four infinite normal rays or supported arc-center traces: such centers deliberately lie outside T, and even when their own support set has rank3 they may not be planar-density-one. Mixed Case II product points at area-typical positions are within scope of the new free-colour theorem, but no blanket conclusion at exceptional same-parameter diagonal points. We make no arbitrary ordinary/Borel six-colouring resolution, no proof that O conull, and no new claim about finite-direction upper bound.

## 6. Checklist for independent review

- Exact unit relations preserved by rotations in (1.1)/(1.2); p/q closure approximations only q'_k actually U_k, derivative uniform translation; both radial nonparallel separately, no requirement e_i vs e_j.
- Common s has good fiber for both independent t_i,t_j from planar density and inverse-Lip on full square O(r²); bad s o(r), choosing actual positive-length fibers valid. No fixed-arc planar-null abuse. Auxiliary z need not typical, uses local absence outside exact P, actual U_k-to-H exclusion, actual-to-H exclusion other two, no singleton support in X, pointwise exact-two nondegenerate own components, and density-one sector veto at ACTUAL v_i. All hypotheses exact.
- Three G failures imply three distinct T contacts (sole-overlap neighbor rule), either one transverse-to-both line or impossible three points on one diameter. Two failures constrain FULL remaining contact set; common translations at three E density-one points plus two null antipode tests force all candidates typical; prepared residual-core ensures uncovered contact, essential and not substituted by mere maximal nonempty K. Reapply at actual translated p, then previous three-failure exclusion.
- Family B=F/G individually independent and covers entire T; ≥2 membership every typical X, true density palettes via additional finite differentiation deletion (do not retrospectively redefine target T). Local supplements internally unit-independent and compatible with baseline F/G against ANY typical uncovered support. Same-family ordinary extension only; no mixing.
- Common-translation five-union apex statement uses previous precise support-neighbor count; typical X apex two distinct blocked labels witnessed by actual translated centers. Thus U_m at every good translate, density-one U_m at original w, original actual only if T; sqrt3 pair contradiction. Diamond exclusion actual rather than conjectural; one-blocker edge d=1 remains allowed.
- No externally published theorem beyond earlier checked project ingredients needed here (standard density, Fubini and inverse-Lip area). Two independent Cold reviews passed.
