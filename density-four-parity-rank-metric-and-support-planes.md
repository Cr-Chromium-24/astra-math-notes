# A rank-metric parity-cut obstruction, intersecting support planes, and rank-three anchors at density four

GPT-6.2 Astra Ultra structural result, 29 December 2026. It uses the actual fixed full-doubling M2 palette and the previously verified theorem that every actual unit direction menu of relation rank at most two admits a three-band character. No assumption is made that all proper density-three cores have six-band characters (the new hereditary-density-three theorem gives fixed M2, not necessarily six-band). This manuscript gives a new unbounded necessary condition and a sharp structural dichotomy for minimum non-M2 menus with a full-rational-span binary relation-column basis at total density four. It does not prove density-four sufficiency or that every such minimum menu necessarily has a full-span binary basis.

## 1. Actual parity-cut criterion

Let D be a finite menu of distinct unoriented genuine unit directions in the plane, orient its representatives once, and G=span_Z(D) its actual finitely generated free group. Let N=|D|, r=rank_Q(G), s=N−r. Its full actual relation lattice L is the kernel of Z^D→G, hence primitive of rank s. Take an integral basis of this lattice, reduce its row matrix modulo 2 and call the resulting column matrix C. Its rank over F2 is s because G is free and the quotient relation exact sequence splits over Z. All columns below are these actual relation columns, with actual indices retained. Let V=Σ_{d∈D} c_d in F2^s.

Recall the explicit fixed M2 palette from the published full-doubling-two-loop-sixband-palette theorem; period lattice Λ2=Z(1,0)+Z(−1/3,1), colour floor(6x)+2 floor(z) mod6, off-seam safe union H=[1/6,5/6]×{0}, Q=[1/6,1/2]×[0,1], and Vline={5/6}×[0,1]. Use product torus coordinates (p,z) with p=x+z/3 mod1. For any actual circle character ψ and binary character γ of G, the previously proved map

    p=ψ+γ/2,   z=3ψ

is safe at every direction with γ=1, for arbitrary ψ there, and safe when γ=0 if ψ lies in the closed central band [1/3,2/3]. For completeness, if γ=0 and p is central, the physical x representative is floor(3p)/3, giving x=1/3 in Q at nonseam vertical phase and endpoints in H. If γ=1, z=3p+1/2 mod1, so physical x=(floor(3p+1/2)−1/2)/3 takes one of 5/6,1/6,1/2,5/6 modulo1, in Q or Vline, including the endpoint reductions by Λ2. The map is an actual torus homomorphism and does not require ψ to be a real physical projection.

**Parity-cut lemma.** If a subset F⊆D admits a three-band character on its own actual generated subgroup, and V∈span_F2{c_f:f∈F}, then D is M2-GOOD. Indeed express V as sum of a subset of the indexed columns in F. Let β be its binary indicator, zero outside F, and γ=1+β on all generators. Cγ=V+V=0, so γ is a genuine binary character of G (annihilates every actual relation). In particular γ=1 outside F; the γ=0 directions are a subset of F. Extend the three-band character from the actual subgroup G_F to G using divisibility of R/Z (free-group Smith normal form, choosing roots on each invariant-factor basis generator). Apply above map ψ,γ. Thus actual M2-GOOD with the SAME fixed safe palette. No rational saturation or extension of a binary character from a possibly nonsaturated subgroup was used; γ is constructed on full G directly.

Whenever D is non-M2-GOOD, therefore, every F whose C-column span contains V lacks a three-band character. In particular every such F has actual relation rank at least three, by the established actual rank-two three-band theorem. This criterion is stronger than merely testing the parity of a single fundamental cocircuit, and is valid for any total dependence or direction cardinality.

## 2. Relative relation-rank metric bound for every binary basis

Fix ANY C-column basis J of size s, write B=D\\J. Express C and V in the basis J, so c_j=e_j for j∈J. Put r_J=rank_Q(J), ℓ=s−r_J, the rank of the actual relations supported on J. For each j∈J let a_j denote its coordinate column in an arbitrary rational basis matrix of this ℓ-dimensional rational relation space. All ranks of a_j hereafter are over Q, not over F2. A zero a_j means exactly that j is a rational coloop of J. Note that ℓ≥s−r=δ if total density δ=N−2r=s−r.

For any subset P⊆B let

    q_P=rank_Q(span_Q(J)+span_Q(P))−r_J,
    h_P=|P|−q_P,
    T(P)={j∈J: (V+Σ_{b∈P} c_b)_j=0}.

Here h_P≥0 counts the increase in actual relation rank when adding P to a full rational spanning subset of J. It may be small even for large P when J has deficient actual rational span. If D is non-M2-GOOD and ℓ≥3, the following necessary bound holds:

    rank_Q{a_j:j∈T(P)} ≤ ℓ−3+h_P.                       (A)

For h_P≥3 the displayed bound is automatic because rank cannot exceed ℓ. Otherwise suppose it fails. Choose within T(P) an independent set I of a-columns of cardinality ℓ−2+h_P, which is between 1 and ℓ. Deleting I decreases the dimension of the rational relation space by exactly |I|: the coordinate restrictions are independent linear equations on that space. Consequently J\\I still spans the SAME rational space as J (both direction count and relation dimension decrease by |I|). Thus F=(J\\I)∪P has actual rank r_J+q_P and relation rank

    |J|−|I|+|P|−r_J−q_P=ℓ−|I|+h_P=2.

Because I⊆T(P), the vector V+Σ_P c_b is zero on I, hence is in the binary span of J\\I. It follows V is in the span of F. This violates the parity-cut lemma via the actual relation-rank-two three-band theorem. Proof complete. It also works for smaller relation ranks if the bounds are interpreted directly through the contradiction, but the stated ℓ≥3 suffices here. No minimality or full-span hypothesis in (A).

For total density four, if a particular C basis J ALSO spans the full rational rank r, we have ℓ=4 and q_P=0. Thus
- all zero coordinates of V correspond to a-columns spanning dimension at most ONE;
- for each b∈B, its agreement set T_b=T({b})={j:c_b[j]=V_j} corresponds to dimension at most TWO;
- for any two distinct b,c∈B, their binary sum's agreement with V corresponds to dimension at most THREE.

The same statements apply to every full-rational-span C basis if more than one exists. They remain true even if D is actually six-colourable outside the fixed M2 class. Nothing inferred about arbitrary non-six-colourable sets without selecting this relation setup.

## 3. The support planes must form a projective star or a three-space clique

Continue with a full-span C basis J at total density four. Let U_b={j∈J:V_j=1 and c_b[j]=1}. Its a-column span P_b has dimension at most two by §2, since U_b⊆T_b. Consider just b with dim P_b=2.

These rational two-planes in the four-dimensional relation-coordinate space intersect pairwise in positive dimension. If P_b∩P_c={0}, no shared j∈U_b∩U_c can have a_j nonzero, so the nonzero a-columns in the symmetric difference U_b△U_c span P_b+P_c of dimension4. For each such j, V_j=1 and (c_b+c_c)[j]=1, so these are all in T({b,c}), contradicting its rank≤3.

Elementary subspace geometry now implies the entire family of rank-two P_b is of ONE of these two types (possibly both):
1. All contain one fixed rational line L.
2. All are contained in one fixed rational three-space W.

Proof if two distinct planes P,Q exist, set L=P∩Q, W=P+Q; dimensions one and three. Either every family member contains L, done, or some R does not. Then its intersections with P and Q are distinct lines not equal L, and span R, whence R⊂W. Any two-plane U not contained in W has intersection with W dimension at most one. To intersect P,Q,R positively, that single line would have to lie in all three; P∩Q=L while R does not contain L, impossible. Hence all family members in W. If at most one plane exists, either formulation can be chosen in the ambient four-space. This is exact rational intersection, not a combinatorial intersection of direction index sets.

Rank-one supports need not lie in that star or clique. Nor do the planes' independence properties establish any true relation geometry outside J. The result replaces arbitrary two-dimensional exchange supports by a sharply restricted projective family.

If V has a nonzero a-column at a zero coordinate, all such columns lie on a single rational line L0 by §2. If a rank-two P_b does not contain L0, then c_b must equal 1 at EVERY V=0 coordinate with nonzero a_j: otherwise such zero-value coordinate would contribute L0 to T_b, increasing its rank to at least3. This is another necessary exact binary restriction.

## 4. Rank-two agreement forces genuine rank-three bad submenus and actual index at most two

Still assume J spans full r and ℓ=4. For b∈B suppose rank{a_j:j∈T_b}=2. There MUST be a j∈T_b with V_j=1 and a_j≠0, since all a-columns at V=0 coordinates span at most dimension1. For this j, c_b[j]=1. Exchange j for b in the binary basis, obtaining a C basis J'=(J\\{j})∪{b}. The exchange is valid as the indicated coefficient is one. Since a_j≠0, J\\{j} retains full rational rank; thus J' also spans r and has actual relation rank four.

In new binary C-basis coordinates, the fixed V transforms as

    V'_b = V_j =1,
    V'_i = V_i+c_b[i]    for i∈J\\{j}.

Hence T_b\\{j} consists of zero coordinates of V'. Applying §2 with P empty to J', its new actual rational relation columns span dimension at most ONE. This forces a substantive actual rational consequence

    b ∈ span_Q(J\\T_b).                                (B)

To see it, write b=Σ_{i∈J} x_i i with x_j=0, possible because deleting j retains full span. Let R_J be the old rational relation space. The relations on J' consist exactly of the old supported space R_0={r∈R_J:r_j=0} (dimension3), plus the independent relation b−Σ_{i≠j}x_i i=0, whose b coefficient is 1. In a basis of that direct sum, the new column for i≠j is (a_i restricted to R_0, −x_i). On T_b\\{j} the first components span exactly dimension1: their original columns together with a_j spanned2, and restriction to ker(a_j) takes this two-space quotient to one-space. Since their entire new columns have rank≤1 as just shown, there exists r∈R_0 with r_i=x_i for all i∈T_b\\{j}. Explicitly pick a nonzero restricted column, select r attaining its required scalar, and proportionality of all new columns gives all its other coordinates there (including those with zero first component). Also r_j=x_j=0. Subtract this true relation vector from the old coefficient representation of b. All coefficients at T_b now zero, proving (B). Only rational span claimed at this step.

Let H=span_Z(J\\T_b), and F_b=(J\\T_b)∪{b}. Deletion of T_b, not necessarily independent as an index set, leaves relation rank ℓ−rank(a_{T_b})=2. Adding b within its rational span increases relation rank by exactly one, so F_b is a genuine actual rank-three menu. Also V∈span_C(F_b) because V+c_b vanishes on T_b. Hence F_b has NO three-band character by the parity-cut lemma. It follows that the least positive integer m with mb∈H satisfies

    m∈{1,2}.                                           (C)

Indeed J\\T_b has an actual three-band character. If m≥3, multiplying the central phase interval [1/3,2/3] by m covers the circle, so any such character extends to b with a central phase: choose a root of χ(mb), and use the exact cyclic-index extension from G_F+Zb. This would give a three-band on F_b, contradiction. If m=1 then for every three-band χ on H, χ(b) is outside the closed central band. If m=2 then for every such χ the value χ(2b) is STRICTLY central, in (1/3,2/3), because its two half roots both miss the closed central band exactly when its doubled value is in that open arc. Endpoints allowed.

This is an actual integer (not rational denominator heuristic) dichotomy. In particular if c_b[i]=0 for every i∈J\\T_b, then m=2, not 1. The complement B of a C basis is a basis of G/2G by exact binary duality. In that residue basis the coefficient of b in each j is exactly c_b[j] (from the kernel matrix [I|C_B]). Therefore mb∈H evaluated in this binary coordinate forces m even. This hypothesis on c_b holds whenever V_j=1 for ALL j∈J, since outside the agreement set c_b[j]=1−V_j. It need not hold just because V=1 on the noncoloop part of J. The assertion m=2 uses precisely the stated version.

The result thus converts every rank-two agreement into a new bona fide rank-three bad-three-band core, with index bounded two and an exact forced-phase condition on its rank-two subbase. It is not an arbitrary bad-pair uniqueness assertion; known genuine rank-three bad-three-band examples are compatible with it.

## 5. Rank-three parity-anchor dichotomy and odd-block branch

Call an actual rank-three subset F⊆D with V∈span_C(F) a **parity anchor**. In a non-M2 menu this is necessarily bad for three-band, but could be M2-GOOD and ordinarily six-colourable itself. The terminology does not assert it is a six-colour obstruction. If V's zero coordinates in a full-span J have nonzero a-rank, this rank is exactly1, and deleting all these coordinates leaves an actual rank-three submenu whose column span contains V: a parity anchor. If any b has rank-two agreement, §4 gives another parity anchor, with the stronger index information.

Conversely, if a hypothetical density-four non-M2 menu contains NO parity anchor at all, the proof of (A) improves for its full-span C bases J to

    rank_Q(a_{T(P)}) ≤ |P|  for P⊆B, |P|≤3.            (D)

Indeed choose |P|+1 independent agreement positions if possible. Deleting those retains full rational span, and adding P gives relation rank 4−(|P|+1)+|P|=3, with V still in its binary span: a prohibited parity anchor. Hence every noncoloop j in such J has V_j=1; and the support of every b on the noncoloop core meets only a single rational parallel class of nonzero a-columns, since its agreement dimension≤1. This is a conditional strong analogue of the old density-three odd-cocircuit mechanism. It does NOT require the unsupported assumption that a rank-three menu always has three-band.

In particular suppose such a J has no rational coloops and no two proportional nonzero actual relation columns within J. Then every V_j=1; every c_b has support on at most one J coordinate. All full actual C columns are nonzero for minimum non-M2 by the single-deletion primitivity theorem (new fixed-M2 manuscript); even outside minimality a zero column would require separate handling here. Therefore, under minimality, the binary C matroid is exactly a partition into s parallel blocks, one per basis column. The sum vector V means every block is odd. The actual residue matroid is dual to this partition matroid, as usual; each odd block yields exactly one full block relation in the actual binary residue group G/2G, singleton blocks are residue-zero directions. This gives a genuine odd-block branch at density four in the absence of parity anchors and of coloop/series defects in some full-span J. It does NOT establish that every hypothetical minimum menu lies in this branch, nor the index-two transversal half-menu conclusion of the former density-three proof: here a rank-three remaining transversal subbase can itself lack three-band unless more is established.

## 6. Scope and remaining work

(A) is an unbounded actual rank-metric necessary condition for non-M2 menus, including binary bases with deficient rational span. At full-span density four it yields support-plane star/clique structure, and every rank-two agreement produces an actual rank-three parity anchor with integral index≤2. In the no-anchor case the stronger (D) restricts all exchanges to single rational classes, yielding the conditional odd-block form. These are nontrivial algebraic restrictions not requiring every proper core to be six-band. They isolate the new problem of genuine rank-three parity anchors and the possible lack of a full-span C basis in a minimum obstruction. Neither branch is globally closed here. No rank-threshold increase or arbitrary-plane solution is claimed. Two independent audits of the exact binary duality and full real/rational exchange proof passed; not peer reviewed.
