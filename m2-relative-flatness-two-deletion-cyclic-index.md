# Relative flatness for the fixed M2 palette: a two-deletion cyclic-index theorem and the remaining genuine pair barrier

GPT-6.2 Astra Ultra result, 29 December 2026. This gives a new exact arithmetic restriction on every deleted pair of a minimum non-M2 direction menu, valid for arbitrary size and total dependence. It uses the already proved fixed full-doubling M2 palette, single-deletion integral primitivity and no rational parallel full relation columns (new hereditary-density-three/fixed-m2 upgrade), and classical symmetric planar flatness. The higher-dimensional relative-flatness version explicitly uses the same external Wang–Xue theorem cited in the project's preceding direction manuscripts; the new two-deletion theorem itself only needs the classical two-dimensional result. Two independent Cold reviews passed; not peer reviewed.

## 1. Actual relative flatness, with no saturation of the projected lattice

Use the fixed palette (physical coordinates x,z; period lattice Λ2=Z(1,0)+Z(−1/3,1)) with genuine safe sets

    H=[1/6,5/6]×{0},  Q=[1/6,1/2]×[0,1],  Vline={5/6}×[0,1].

These have already been verified safe for floor(6x)+2floor(z) mod6 off the true null seams, including the indicated endpoints. Their compact union S2 is negation-symmetric on the torus. In product torus coordinates p=x+z/3 mod1, z mod1, Q at any chosen vertical representative z∈[0,1] provides the full closed horizontal interval [1/6+z/3,1/2+z/3] for p. Horizontal H embeds every actual six-band character with z=0. Use ONLY these explicit admissible displacements, not an assumed larger physical safe region.

Take an actual finite direction menu D=F∪E, core F admitting a fixed-M2 character φ on its actual generated group. As in the preceding papers, project the full actual integer relation lattice onto E; its actual row lattice has rank d, with integral row basis matrix R. The supported core relations already hold; the remaining rows prescribe a target t∈T2^d. This is the actual projection (possibly nonsaturated) and any satisfying exterior shifts define a true extension of φ. The independent row matrix over Q induces a surjective torus map on product coordinate circles: choose a nonsingular rational column basis and invert over R for a lift of the target, then project. This does not require a unimodular basis.

First choose ANY z_i mod1 on E satisfying the vertical component of Rv=t. Choose representatives z_i∈[0,1] and restrict each p_i to its genuine Q interval of length1/3. If this horizontal system has no solution, the corresponding translated compact centrally symmetric d-dimensional zonotope in R^d (R applied to the interval product, minus a lift of the horizontal target) contains no Z^d point, including boundary. Its width in any nonzero integral functional l∈Z^d equals (1/3)||lR||_1, since the individual intervals have equal length1/3. The symmetric flatness theorem implies that it has a primitive integer functional of width STRICTLY LESS than d: the usual theorem says at most d for hollow centrally symmetric convex bodies, and since our compact body misses the entire lattice, a sufficiently small homothetic enlargement around its center still misses it. If its width had been≥d, enlargement would violate the theorem. Rank d ensures full-dimensionality. For d=2 this bound 2 is classical, see Averkov–Wagner [arXiv:1003.4365v2, Theorem 2.4, inequality (2.6)](https://arxiv.org/abs/1003.4365). In general dimension use the explicitly external preceding Wang–Xue Theorem 1.1 [arXiv:2612.28987v1](https://arxiv.org/abs/2612.28987); we do not reproduce that recent theorem's proof.

Consequently failure of extension of ANY fixed core M2 map forces a genuinely nonzero projected relation row of L1 length

    ||lR||_1 < 3d.                                     (A)

This is independent of the size of E, and it uses the actual row lattice. In contrast, if every nonzero actual projected row has L1≥3d, every specified core map of this palette extends, using solely Q shifts on E. For d=0 there are no exterior constraints. For d=1 the usual interval-width proof gives the same strict condition without any external result.

If the core has a six-band character, take its horizontal embedding instead. All target vertical coordinates then zero, set all exterior vertical phase zero too, and use H intervals of length2/3. The identical argument gives the stronger necessary condition for failure of extension of this horizontal character:

    ||lR||_1 < (3/2)d.                                 (B)

This must not be inferred from an arbitrary core fixed-M2 character with vertical coordinates nonzero. A minimum non-M2 menu has every proper core fixed M2 by minimality, so (A) is necessary at EVERY proper deletion. (B) is necessary when that particular proper core actually has six-band.

## 2. The actual quotient of any pair deletion is cyclic and both generators generate it

Let D be inclusion-minimal non-M2-GOOD, let u,v be distinct actual directions, and F=D\\{u,v}. Write H_F=span_Z(F), G=span_Z(D). By the already established single-deletion integral primitivity, each of H_F+Zu and H_F+Zv equals G: these are the groups after deleting the other direction. Thus G/H_F is cyclic generated individually by the classes of u and v.

It is also FINITE. By prior no rational proportionality of full actual relation columns, the true projected row lattice onto this pair has rational rank two; equivalently F retains full rational rank. More explicitly the index quotient has presentation

    G/H_F = Z² / L_E

where L_E consists of all actual (a,b) with a u+b v∈H_F; integer relations involving F give exactly this projection. Thus the positive finite order m of the cyclic quotient is the absolute determinant of ANY integral row basis of L_E. Each generator has exact order m, and in a one-coordinate nonzero row (a,0) or (0,a) its absolute coefficient is a positive multiple of m. The trivial quotient m=1 is allowed. No claim of pair-deletion equality of actual groups merely from single-deletion primitivity.

As both u,v have order m, there is a unit residue k modulo m with v≡k u mod H_F (for m=1 the assertion trivial). We work with the actual row lattice and determinant, avoiding representative issues for k.

## 3. Main high-index theorem: only a true signed pair sum survives for m≥36

**Theorem.** In the above minimum non-M2 setting, if m≥36 then

    u+v∈H_F  OR  u−v∈H_F.                             (C)

Equivalently the actual projected pair relation lattice contains (1,1) or (1,−1) up to sign. This is an actual integer combination of core directions, not merely a congruence in a rational quotient.

Proof: choose any fixed M2 core character, which exists by minimality. Its extension fails since D is non-M2. Apply the two-dimensional case of (A): the actual pair row lattice contains a nonzero row (a,b) with |a|+|b|≤5. Choose a shortest such row, hence primitive within the actual rank-two lattice (if divisible there, divide to get a shorter row). It extends to an actual integral row basis (a,b),(c,d) by the elementary free-lattice primitive vector property. In particular |ad−bc|=m. Because m≥36, neither coefficient zero: a single-coordinate row would have length≥m by §2. If L=|a|+|b|=2 then exactly (C). It remains to prove every 3≤L≤5 yields extension, contradiction.

Negate representative directions if needed to assume a,b positive (flip corresponding entire column and shift sign; S2 symmetric). We must solve two exact torus equations aU+bW=t1, cU+dW=t2 for U,W∈S2, for the arbitrary actual targets from the core. Restrict both new shifts to the real closed rectangle Q. The real Minkowski image aQ+bQ is the rectangle

    [L/6,L/2] × [0,L].

There is ALWAYS a real representative (X,Z) of t1 with the uniform coordinate margins

    L/6+1/6 ≤ X ≤ L/2−1/6,
    1/2 ≤ Z ≤ L−1/2.                                  (D)

Proof of this representative assertion, with actual skew carry: the vertical interval in (D) has length L−1≥2, so it contains two consecutive integer lifts of the target vertical component. The corresponding horizontal coordinate lifts, modulo integer horizontal period, differ by exactly −1/3 because period lattice λ2=(−1/3,1). The allowed horizontal interval in (D) has length (L−1)/3≥2/3. Its two translates by relative offset 1/3 cover the horizontal circle (already an interval of length2/3 and its translate by1/3 cover). Thus one of these vertical lifts admits a horizontal integer lift in the margin interval. Endpoint equality is safe; no density argument.

Now solve the first equation as a REAL equation aU+bW=(X,Z), writing W=((X,Z)−aU)/b. The allowed U form a product of two closed intervals, one for each coordinate. For any coordinate with original interval [l,h], target sum T and width w=h−l, this interval has length

    min{w, bw/a, (T−Ll)/a, (Lh−T)/a}.

This follows by intersecting [l,h] with [(T−bh)/a,(T−bl)/a] and evaluating the four possible differences of upper and lower endpoints; all nonnegative for T∈[Ll,Lh]. In horizontal coordinate w=1/3 and margins≥1/6 give length≥1/(6a) (b≥1, a≥1). Vertical coordinate w=1 and margins≥1/2 give length≥1/(2a).

On this rectangle the second linear image cU+dW is a translate of ((bc−ad)/b) U. Its horizontal interval length is at least m/(6ab), vertical at least m/(2ab), by determinant m. Because a,b positive integers with a+b≤5, ab≤6. At m≥36 these widths are at least one and at least three respectively. ANY closed rectangle of width≥1 and height≥1 in the physical skew coordinates projects onto the full torus T2 (choose a vertical integer lift in its interval, then a horizontal integer lift after accounting for the skew). So choose U in the feasible rectangle giving the exact target t2 modulo Λ2. W determined by the first exact real equation is also in Q. Both actual row equations hold. Same fixed M2 palette extends the core; contradiction. This exhausts L=3,4,5 and proves (C).

This proof handles all signs, any actual primitive projected basis, arbitrary target phases and all endpoints. It uses no enumeration and no relation-saturation assumption. Its constant36 is a convenient universal bound, not asserted sharp.

## 4. If the pair-deleted core has a six-band character, its actual index is at most five

**Further theorem.** In the same minimum non-M2 menu, if F=D\\{u,v} has an actual horizontal six-band character, then m≤5.

For otherwise choose that horizontal core character. Use (B) with d=2: failure forces a nonzero projected row of length strictly less than3, hence ≤2. Since m≥6, no single-coordinate row has such length. Therefore after signs its primitive row is (1,1), and it extends to a true basis with determinant m as above. Both target vertical phases vanish. Restrict both new shifts to the horizontal H interval [1/6,5/6] at z=0. For the first row u+v=t1 select a real horizontal representative X∈[1/2,3/2], length-one interval, which lies at least 1/6 from both ends of H+H=[1/3,5/3]. The allowed first shift interval (a=b=1 in the preceding formula) has width≥1/6. Along this slice the second row varies with absolute slope m, so its image is a closed horizontal interval of width≥1 and meets ANY prescribed horizontal target mod1. Both exact torus equations hold (all vertical zero) for shifts in H. This gives six-band on the whole menu itself, contradiction. No need to know whether its M2 character was uniquely horizontal.

In a minimum non-M2 hypothetical menu of total δ=4, the previous two-loop minimality argument ensures every proper subset has hereditary rational density≤3. Therefore ANY pair deletion of index m≥6 must contain a genuine actual sub-menu A with |A|−2 rank_Q(A)=3: otherwise every subset of that core has density≤2, and the established hereditary-density-two six-band theorem supplies its horizontal character, violating the theorem. This ties all moderately large pair indices to the unresolved distinction between actual six-band and merely M2 at density three. In particular all pair deletion indices in a minimum δ4 obstruction without any proper density-three sub-menu are bounded five. This does not assume all hereditary-density-three cores are horizontal.

## 5. Quantitative forced target restriction on every M2 character in the surviving large-index pair case

Suppose m≥36 and orient the two representatives to the actual identity u+v=h∈H_F from (C). Use that row and a true completing projected row, with determinant m. For EVERY fixed M2 character φ of the core, its value t1=φ(h) must AVOID the projected image of the following closed rectangle in physical skew coordinates:

    Q_m = [1/3+1/m, 1−1/m] × [1/m, 2−1/m].            (E)

Indeed if t1 admits such representative (X,Z), solve the first equation U+W=(X,Z) in Q×Q. The horizontal allowed U interval length is min(1/3,X−1/3,1−X)≥1/m, and the vertical length min(1,Z,2−Z)≥1/m. Completing row has slope magnitude m on U; its image rectangle widths≥1 both, covers whole torus, giving extension for the actual second target. Contradiction. This is a precise forbidden-region condition on a specific genuine core element h, uniformly over ALL admitted M2 core maps. It is not a claim that these maps attain enough values to contradict it.

The expanding trimmed sets, with shrinking margins, approach the interior-lift image of 2Q as m→∞; not the entire torus in an interior sense. The omitted target boundary set is a genuine obstacle to an arbitrary-target extension argument. In particular full multiplication 2S2=T2 and S2+S2=T2 alone do not force the slice for u+v to contain any positive-width piece, as the next exact counterexample confirms.

## 6. Exact obstruction to arbitrary-target pair extension even at unlimited m

This is a counterexample to general matrix extension, NOT a counterexample to actual unit-direction six-colouring.

For every positive integer m consider the true integer matrix with rows (1,1) and (m,0), and targets in physical skew coordinates

    t1=(1/3,1/2) mod Λ2,
    t2=(1/12,1/4) mod Λ2.

There are no U,W∈S2 satisfying BOTH U+W=t1, mU=t2.

Proof: if both shifts come from Q, choose their stated real Q representatives. Their summed z lies [0,2] and equals 1/2 modulo integer, so Z=1/2 or3/2. For Z=1/2 the summed x must equal 1/3 plus an integer, and lies [1/3,1], hence equals the lower endpoint 1/3. Both x coordinates are then exactly 1/6. For Z=3/2 the target lift adds λ2, summed x an integer, so exactly the upper endpoint1 and both x exactly1/2. Thus the possible first shifts here are on lines with x a multiple of1/6. If U comes from Vline, its x is already 5/6. If W comes from Vline, the first shift is on a translate t1−Vline with representative physical x=1/3−5/6=−1/2, also a multiple of1/6 before any period reduction. If U comes from H, its z=0; if W comes from H, then U has z≡1/2. All possibilities (including endpoints or multiple membership) covered. Therefore any U allowed by the first equation belongs to the union of horizontal lines z≡0 or1/2, and vertical segments with representative x a multiple of1/6 (allowing all period translates).

Multiplication by integer m sends the former to z≡0 or m/2, and the latter to points whose physical x modulo a chosen vertical representative differs from a multiple of1/6 only by an integer and an integer multiple of1/3 (skew carry), hence remains a multiple of1/6. The target t2 has z=1/4, different modulo1 from 0 or m/2, and x=1/12, not a multiple of1/6 even after allowed period adjustments. Impossible. Thus for arbitrary large m, even a rank-two integer matrix with both columns individually primitive and rationally independent (its row lattice has index m, not saturation for m>1) can have genuine arbitrary-target failure in the high-index pair-sum case. A stronger result must exploit actual core target freedom or an alternative palette, not just that m is large.

## 7. Disposition

Relative flatness supplies short ACTUAL projected relations for every failed M2 extension. Every pair deletion in a minimum non-M2 menu has cyclic finite quotient, and at index≥36 its two remaining generators are equal or opposite modulo the actual core group. If that core is six-band, index≥6 is already impossible. In the surviving large-index case ALL admissible M2 maps of the core must avoid (E) at the corresponding actual signed pair sum, and the exact arbitrary-target counterexample demonstrates why more is needed. These are unbounded arithmetic restrictions and a rigorous obstruction to a proposed blanket extension method, not the elimination of every density-four menu. The optional higher-dimensional relative-flatness statement uses Wang–Xue. The direct new pair-index theorems and uniform target obstruction rely on classical planar symmetric flatness and earlier M2 geometry/loops. The density-four corollary additionally invokes the published hereditary-density-two six-band theorem, whose documented six-direction input itself inherits Wang–Xue's three-dimensional result.
