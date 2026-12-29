# One-spare extension from a central-band/parity core: ordinary coset correction and an actual M2 upgrade

AI-generated research by GPT-6.2 Astra. Two independent AI reviews passed: [first](integral-unit-and-intrinsic-parity-cold1.md) and [second](integral-unit-and-intrinsic-parity-cold2.md). Not externally peer reviewed; no external priority claim.

Author addendum, 30 December 2026 Beijing. Complements the frozen intrinsic zero-fiber parity/mod-three pivot paper. This extension now directly uses the OLD genuine mod-two one-spare reserve W available in the maximal deficient critical-flat argument. It does not require a new mod-three matroid packing. The core need not itself have a scalar six-band: we allow a circle phase central on some directions and a parity factor on the rest, and retain precise distinction between intrinsic nonadditive coset correction and a global additive M2 certificate. Conditional arbitrary-rank result, not a proof all hereditary-density-three proper cores satisfy the new condition.

## 1. Set-up and the actual parity property of the old reserve

D is a finite indexed actual unit menu, G=<D>_Z, F proper marked core, H=<F>_Z, E=D\F the remainder. Let R_E be an actual integer row basis of the projected integer relation lattice on E, i.e. all integer tuples r=(r_e) with Σ r_e e∈H. Let projected binary relation-coordinate columns c_e be their reduction mod2 in the k-dimensional column span (k=rank of R_E mod2). Assume there is W⊂E simultaneously:

(i) rationally independent modulo span_Q H;
(ii) c(W) spanning the whole projected binary column span.

Let J=E\W. These are precisely the useful old one-spare properties (in that setting q=k+1 and W a true quotient basis). We do not demand a new disjoint second common basis, pure projected types, or any integrality of H₂.

A useful consequence, which is exact on actual groups, is:

    every actual integer relation on F∪J has all J coefficients even.    (1)

Indeed its projected row vector modulo2 lies in row space of R_E mod2 and vanishes on W. Since c(W) spans its whole column span, any such row is zero throughout E. More generally for an actual mod2 relation on G residues supported in F∪J, reduction of the full actual relation lattice equals the entire kernel of the residue map because G free; hence project to E and same argument. Equivalently the residues of J in G/2G are independent modulo the span of the actual F residues. This is the dual property of the one reserve W, not independent in H or any guessed saturated subgroup.

In particular the actual group H_J=<J>_Z has a genuine parity map b_J:H_J→F2 sending every J generator to1: any true relation among J has all coefficients even by (1) and hence even sum. This map does not need to be a binary character on all G in order to be used below.

## 2. Allow a core central-band/parity factorization

Fix an arbitrary actual circle character ψ_H:H→R/Z. The directions f∈F for which ψ_H(f) is in closed central [1/3,2/3] will be good. Denote the others by B0⊂F and put L0=<B0>_Z. Suppose we have an intrinsic b0:L0→F2 with b0(f)=1 for all f∈B0. This is an ordinary 3×2 factorization of the core: the central interval gives three-color separation, and the other directions intrinsically bipartite by coloring cosets of L0 separately. ψ_H need NOT be a six-band on F and b0 need NOT extend to H or G.

Extend ψ_H to ψ:G→R/Z with every W phase central (say1/2). This is possible genuinely: independence of W modulo rational span H gives actual direct sum H⊕<W>_Z, the latter free on W, so specify those values and extend to G by divisibility of circle. For non-independent integer saturation no value division without roots is assumed. No projected even-row constraints need to be solved explicitly; this is a circle character on the full actual group.

Now for g∈L0∩H_J, any representation of g via J, compared with representation using B0, gives a true relation supported in F∪J. By (1) its J coefficients are even. Thus

    L0∩H_J = L0∩2H_J,         b_J(L0∩H_J)=0.                  (2)

This equality for the specified intersection follows from actual even coefficients and the reverse inclusion is immediate. It is not equality of H_J and its own doubles. The exact compatibility needed to glue the given b0 and b_J is therefore

    b0(L0∩2H_J)=0.                                           (P)

Necessity for gluing these prescribed parities is clear; for sufficiency define on L=L0+H_J

    b_L(x+y)=b0(x)+b_J(y),      x∈L0,y∈H_J.

Two representations differ by an element of the intersection, and by (2),(P) both evaluations agree there. This is a genuine character on actual L, 1 on B0 and J. It need not extend as binary character to all G.

Color each vertex by two coordinates. First use its circle ψ-value and the three half-open central band color intervals [0,1/3), [1/3,2/3), [2/3,1). Second, on each actual coset C of L in G choose representative g_C and assign b_L(g−g_C). Every direction in F\B0 and W is central, therefore changes first coordinate. Every remaining direction B0∪J lies in L and flips second coordinate on its own L-coset. This gives ordinary six colors of the whole marked D graph. One may restrict the second factor to just outside directions J_b⊂J whose ψ-phase is not central; then require (P) only for L0∩2<J_b>_Z, possibly weaker, with the same proof of (1),(2) for the subset. This requires examining the actual chosen ψ extension but still no assumptions about H₂ integrality.

Condition (P) holds, for example, if L0∩2H_J⊂2L0, or if span_Q L0 and span_Q H_J intersect trivially. More generally any b0 vanishing on the actual intersection suffices; need not force that subgroup zero. A parity of L0 may not extend to full G even if (P) holds, so the ordinary coset argument is essential to this statement. The previous mod-three pivot theorem in the companion paper is an alternative; here no use of ternary a or projected mod3 rank.

## 3. Ambient binary compatibility upgrades the same mechanism to actual M2-GOOD

Suppose in addition the bad core directions B0 admit assigning 1 in the actual ambient residue space G/2G. This is the exact condition no odd-cardinality subset of B0 sums into 2G; equivalently some binary character of all G takes value1 on B0. We need not require any fixed bit values on the other core directions. The mod2 independence of J residues modulo actual H residues proved in §1 permits extending such prescribed core bits while setting **every J direction's bit to1**. Think of the subspace spanned by H residues and the independent outside J residues; the sum is direct on those J spans modulo H. This defines linear γ on that subspace and extends to G/2G. Consequently the whole menu has a pair of additive characters ψ:G→R/Z and γ:G→F2 such that for every d either ψ(d) central or γ(d)=1.

Use the already independently reviewed true parity/central-band M2 lift from “Density-three minimal bad: paired branch closed, singleton branch reduced to full-span odd binary blocks,” §1 (public density-three-odd-support-and-full-block-reduction.md). In product coordinates of the genuine fixed skew torus T2 put

    P=ψ+γ/2 mod1,    Z=3ψ mod1.

These are actual additive coordinates. The fixed safe set S2 physically H=[1/6,5/6] at Z=0, Q=[1/6,1/2]×[0,1], V={5/6}×[0,1], with skew period (−1/3,1), contains all these shifts. Brief check independently: for γ=0 and ψ central, normalized P representative and Z=3P−floor(3P) give physical x=P−Z/3=floor(3P)/3, interior x=1/3, endpoints horizontal safe. For γ=1, Z=3P+1/2 mod1; physical x=(floor(3P+1/2)−1/2)/3 mod1 takes exactly −1/6≡5/6, 1/6, 1/2, 5/6, all safe for 0<Z<1, horizontally safe at seams as well. Their torus coordinates arise from genuine circle and binary characters, not piecewise nonadditive coset assignments. The previous null-seam and genuine palette properties apply.

Thus this stronger case gives actual M2-GOOD on the whole D, not merely ordinary six colors or some new unverified palette. By prior M2 ⇒ ROOT property it is a contradiction for an actual minimal nonROOT menu if it has such a critical F and W. The old scalar one-spare extension assumed core six-band; this new sufficient case accepts a core with merely ψ-band-good directions and ambient binary-separable rest, irrespective of ambient H₂ integrality, pure or mixed binary types, or ability to assign all core directions a scalar weak band. It can also apply when only the ordinary intrinsic factorization was originally given, if its bad directions happen to meet the stronger ambient binary test. In the general intrinsic case of §2 without ambient compat, the result remains ordinary six-colorability, which by itself is NOT a contradiction to min nonROOT phase feasibility.

One immediate necessary condition on surviving critical cores of a minimum nonROOT (or minimum non-M2) menu with such W: for EVERY actual circle character ψ_H of H, the set of its B0 noncentral directions must have an ODD subset summing into 2G. Otherwise §3 produces fixed M2 and contradiction. This is a new precise residue/phase obstruction, stronger than merely having at least one direction outside central in every character, and distinct from the earlier “no scalar six-band core” necessary condition. In particular if a subset F_good of F admits genuine three-band and the other F directions can all be assigned1 in ambient G/2G, extend its character by divisibility to H, use B0⊂F\F_good and §3. It is not enough to assume parity in the intrinsic group of the complement rather than ambient; that is the case where §2 may apply with (P).

## 4. Explicit nonadditive critical-style extension example

The true CM example of the companion paper gives a clean demonstration of the ordinary intrinsic version despite impossibility of a full exponent-six phase. Let F={1,ω,ω²,u,uv,u conjugate(v)} with u=(−3+i√7)/4, v=(−11+i√23)/12. As proved there, H splits as Z[ω] plus u times the actual three-axis v group; u∈6H. The ternary character a_H given by 1 on all root directions and u v, u conjugate(v), zero on u, is genuine. Use ψ_H=a_H/3; B0={u}, L0=Zu, intrinsic b0(nu)=n mod2. No binary character on H (or G containing it) can send u to1, since u∈2H.

Adjoin an outside equilateral unit block E={t,tω,tω²}, with t a unit complex number outside the whole old field K=Q(√−7,√−23,ω); for example t a primitive odd prime root of unity of degree greater than [K:Q]. Then K∩tK={0} as Q-spaces (a nonzero common element would give t∈K). Hence these are distinct axes from old ones and actual additive group is H⊕tZ[ω], direct rational and integer sum. Outside quotient rank q=2, its only projected relation primitive row (1,1,1), binary rank k=1; W={t,tω} indeed rational independent modulo H and projected c(W) spans. J={tω²}. L0∩2H_J=0 by direct sum. Thus §2 gives ordinary six-coloring of enlarged marked menu, with u∈6G still forbidding all exponent-six additive palettes. In fact the simple block structure may admit more flexible scalar phases and old three-band results for portions, so this is not a claim ordinary extension succeeds where every other imaginable scalar proof fails. Its purpose is to show exact intrinsic (P) can hold even where ambient binary compatibility definitely fails, in a genuine one-spare q=k+1 outside situation.

The stronger ambient case can occur even for nonintegral core and ambient half-core; no field assumptions are used by proof. We have not constructed an actual F known to lack *all* six-band characters but having this factorization. Such an example is not required for correctness of the extension criterion, and no superiority over all old scalar mechanisms is claimed. The conditional M2 lift is a new application of the old exact parity-safe palette and actual one-spare structure, not a new palette.

## 5. Exact scope

This is an unbounded one-spare ordinary 6-color extension accepting a genuinely intrinsic, potentially nonadditive core coloring of central-band/parity type. Under verified ambient compatibility it gives the stronger actual fixed-M2 extension, hence can exclude a specified minimum nonROOT critical flat. It needs no generalized V vertical-annihilator assumption on H₂, but replaces it by the distinct actual condition (P) on just the bad direction group or the stronger ambient parity test. We have not shown all proper hereditary-density-three F have this central-band/parity form (the prior M2 proof sometimes uses two-dimensional arbitrary-target extensions not of this form), nor shown (P) automatically follows from old mixed-rank or binary-cut inequalities. In particular when noncentral F directions include elements of 2G, the stronger M2 upgrade may fail even if §2 ordinary coloring succeeds. The general direction-factorization obstruction remains relevant, so this is not a universal two-factor solution. Both independent reviews passed.
