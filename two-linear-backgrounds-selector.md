# Two line-constant background maps: arbitrary selector needs at least eight labels
*Developed with GPT-6.2 Astra Ultra; independently checked. Not peer reviewed.*

This is a restrictive two-choice construction model, not a bound for unconstrained plane coloring.

## Definitions
Let u and v be nonparallel Euclidean unit vectors. Let F,G be arbitrary label-valued functions on the whole Euclidean plane; F is constant on each line parallel to u, and G on each line parallel to v. No relation is required between labels on different lines; F,G may be nonmeasurable, aperiodic, or initially allowed to use overlapping palettes. At every point p choose a single actual color c(p) in {F(p),G(p)}. The choice may vary arbitrarily in the plane, with arbitrary boundaries and no regularity. We test whether c avoids every monochromatic unit edge.

**Theorem.** If c is proper, the ranges of F and G are disjoint and each contains at least four labels. Thus no such six- or seven-label coloring exists. This does not construct an eight-color example. Moreover if F or G has finitely many labels and is Lebesgue measurable or has the Baire property in its line index, no proper selector exists, regardless of the number of labels of the other background.

## 1. Exact switching; coincidence impossible
Choose a Boolean selector σ, writing A when c originates from F, B for G, with a fixed arbitrary tie if both labels equal c. For every p,
- σ(p)=A forces σ(p+u)=σ(p−u)=B: taking A there gives the same label F(p) at distance 1.
- σ(p)=B forces σ(p+v)=σ(p−v)=A.

For each ε,η∈{−1,1}, σ is invariant under the translation εu+ηv. Indeed at A follow εu then ηv, and at B follow ηv then εu; both have two flips and reach the same point by commutativity. In particular σ(p+u)=σ(p+v) by the period u−v. When σ(p)=A the first displayed implication makes them both B; when σ(p)=B the second makes them both A. Hence each translation u and v (also their negatives) flips σ at every point.

If F(p)=G(p)=a, its actually assigned color is a. The neighbor p+u then cannot be assigned F, and the neighbor p+v cannot be assigned G. Their selectors would be opposite, contradicting σ(p+u)=σ(p+v). Thus the maps cannot agree at a point. Because any u-parallel line meets any v-parallel line, any label in both ranges would occur on two such meeting lines, an impossible point of agreement. Every offered F label is actually selected: on its supporting line at least one of p,p+u selects F by the unit flip. The same argument with v applies to G. The disjointness conclusion uses nonparallelism; the local flipping and no-coincidence results do not.

## 2. A forbidden distance set for labels of parallel lines
Use orthonormal coordinates (x,t) with t increasing in direction u. Write F(p)=f(x). If f(x)=f(x+d) for some 0<d<1 and r=√(1−d²), write s_x(t)=1 for selecting A at (x,t). For all t the exact unit edges ((x,t),(x+d,t±r)) cannot select A twice. Also s_x(t+1)=1−s_x(t), and likewise in the other column. Applying the same no-double-A restriction at t+1 shows no pair can be B twice either: the two selectors at t+1 are the complements of the two at t. Thus
s_{x+d}(t+r)=s_{x+d}(t−r)=1−s_x(t).
Consequently 2r is a period of s_{x+d}. If r=p/q∈(0,1) in lowest terms with even denominator q, then p is odd and (q/2)·2r=p is an odd integer period, contrary to the unit antiperiod. Therefore every such f avoids as monochromatic differences all distances in D={√(1−r²): 0<r<1 rational with even reduced denominator}. Switching the roles of G and F gives the same conclusion in G's own orthogonal coordinate, even when u,v are not perpendicular.

## 3. Three explicit distances already forbid three labels
Put λ=√7/88. The integers 5,13,18 give distances 5λ,13λ,18λ in D: the corresponding r values are 87/88,81/88,37/44, as follows by squaring (88²−7k²=87²,81²,74² respectively). All have even reduced denominator. On x+λZ the line labels f must therefore give a proper coloring of the integer distance graph with steps 5,13,18. If it had at most three labels, triangles (0,5,18) and (0,13,18) on this integer graph share their 0 and 18 vertices: the remaining two labels must match. Translating the argument to every integer gives period 8. Triangles (0,5,18) and (5,18,23) similarly give period 23. Their greatest common divisor is 1, so all labels are identical, contradicting any forbidden edge. At least four F labels and four G labels are required. These are graph triangles on the integer index set with edges of three different lengths; they are not claimed to be Euclidean unit triangles.

## 4. Independent obstruction to regular finite backgrounds
D is countable and dense in (0,1). For example numbers with reduced denominators a power of 2 and odd numerators are dense in (0,1); apply the continuous decreasing bijection r↦√(1−r²). If f has a finite palette and each label fiber on R is Lebesgue measurable, at least one fiber has positive measure in some compact interval. By the Steinhaus difference theorem its difference set contains an open interval about 0, violating avoidance of D. Separately, if every fiber has the Baire property, at least one is nonmeagre, and the Piccard–Pettis difference theorem gives the same contradiction. “Has the Baire property” means differs from an open set by a meagre set, not a claim about Baire class one. The offending fiber need not be the same for Lebesgue measurability and for the Baire property. No regularity of the selector was used.
Thus a possible finite-color selector (of size at least eight) would require BOTH line-background maps to have a non-Lebesgue-measurable fiber and a fiber without the Baire property. This does not rule out all arbitrary finite maps when ≥8 labels are available.

## Consequences for construction
The test is for a pointwise union of two singleton labels from two arbitrary straight-line foliations. It is not the earlier product/intersection model prescribing two triples per point. The actual selected color sets in this test may have genuinely wavy boundaries or be nonmeasurable. To continue a six-color construction, allow a genuinely bivariate background, curved leaves with noncommuting unit relocations, or more than two choices. Simply allowing overlap or a complicated switching rule on the two straight backgrounds cannot help.
