# A single six-colouring of a uniformly enlarged flower disk with five prescribed arbitrarily small interior holes

Research note, 27 December 2026. The reference disk, pentagonal diagram and radius are Gibbs–Parts (Polymath16, September 2018). The closed reference colouring and its boundary-contact checks are the existing flower work. The new observation is a two-stage local recolouring after punching five specified interior holes; there is only one colouring of the resulting domain, not a union of incompatible sources. The construction received two independent internal AI checks; it has not been externally peer reviewed.

## Statement

Write D_s={x∈R²: |x|≤s} and B(p,b)={x:|x−p|<b}. In the known Gibbs–Parts flower put R₀=√((25+9√5)/10), r=1/(2cos18°), P_i=Rot(72°i)(r,0), i modulo five. For every ε>0 there exists δ=δ(ε)>0 and a proper all-point six-colouring of

    D_(R₀+δ) ∖ ⋃_{i=0}⁴ B(P_i,ε).

In particular all points of the outer annulus R₀≤|x|≤R₀+δ are coloured for small ε; each circle bounding a hole is retained except where it is inside another open hole. We prove it first for small ε with disjoint holes well inside the old disk; for larger ε prove the statement at any smaller admissible ε' and restrict the resulting proper colouring. There is no uniform lower bound on δ as ε tends to zero in this argument; it does not fill any of the holes or give a larger gap-free disk.

## Reference contacts and notation

Coordinates: s=sin18°, c=cos18°, φ=(1+√5)/2, u=r+φc. U_0=(u,1/2), L_0=(u,−1/2), T_0=(u−c,1/2+s), and rotate the three families through multiples of 72°. Write K_h for the union of **closed** reference cell outlines **and interiors** of hue h, a finite compact union. The old closed disk has a proper all-point colouring b with b(x)=h ⇒ x∈K_h. The five E_i have five pairwise different nonzero hues, e_i=1+((2i+1) mod 5). At T_i the closed cells E_i,F_i,G_i meet, of three distinct hues. Write f_i=1+((2i+3) mod 5) for F_i and g_i=1+((2i+4) mod 5) for G_i. U_i belongs to the F_i closure and L_i to the G_{i−1} closure. Use h(U_i)=f_i and h(L_i)=g_{i−1}.

The following statements concern all points of the indicated compact sets:

1. {y∈K_{e_i}: |y−T_i|=1}={P_i,P_{i+1}}. Both are in E_i. For i=0 this is 40 exact point-to-cell extremum checks in the companion checker; the other three hue-2 cells G1,V3,F4 have strict separation from the unit circle about T_0. Rotation transports the whole regular labelled configuration.
2. {y∈K_{f_i}: |y−U_i|=1}={T_i}, and {y∈K_{g_{i−1}}: |y−L_i|=1}={T_{i−1}}. The U result is the independently checked two-local-sources contact theorem (its Uforward 40 checks); the L result follows by reflecting the diagram and its hue permutation. Both orientations are directly replayed in the enclosed checker. Denote this single contact by w_H for H one of the ten caps.
3. For each noncap outer point z∈∂D_R₀, its exterior-arc hue h has no y∈K_h with |z−y|=1. At a transition W either adjacent exterior arc hue has the same strict gap, even though b(W) chooses one. This is the old strict noncritical boundary-point theorem for the original tiles, before any cap additions. Use the finite closed exterior arcs labelled by their actual O/F/G hue, not the larger set of all possible interior cell labels. C_h below denotes the compact union of these closed outer arcs of hue h. In particular C_h⊂K_h; endpoints with other boundary owners are still included in C_h. Contact sets in (1) and (2) are strictly internal, hence for every T_i and a cap H the gaps from T_i to C_{e_i} and from H to C_{h(H)} are strictly positive even including the ten cap endpoints. For each H and any T_j with e_j=h(H), T_j∈K_{h(H)} but T_j≠w_H because the incident E and F/G hues at w_H are distinct. Thus |H−T_j|≠1 for every matching pair.

For completeness, in the exact point checks the extremal distances of a point to a packed closed reference tile are tested on each straight/circular boundary edge. Endpoints plus the appropriate centre-to-point radial direction on each minor arc give all angular extrema, with a whole arc handled separately if centred at the point. A perpendicular foot can minimize distance on a segment; endpoints suffice for its maximum. The original verified partition places the test point on its named incident cell(s) and outside all other tested same-hue cells, so interior extrema do not create extra equality possibilities: a compact cell inside/across the unit circle would have a boundary extremum or a violation, and an exterior test point cannot be a zero interior minimum. All new sign comparisons use exact rational arithmetic in the reference degree-eight real radical field, not the macro-source floating experiments.

## Stage 1: move the old same-hue trouble at the junctions into the five holes

Fix small ε and set D'=D_R₀ ∖ ⋃ B(P_i,ε). Fix i. K_{e_i} ∩ D' is compact and contains neither P_i nor P_{i+1}; by (1), the minimum of ||T_i−y|−1| over it is positive (an empty set imposes no restriction). Shrink a common τ>0 such that all closed balls of radius τ about the T_i are disjoint, inside D', and of diameter <1. Ensure also all of the following finitely many strict requirements:

* any x with |x−T_i|≤τ has no unit neighbour in K_{e_i}∩D';
* every such x has positive uniform separation from unit distance to C_{e_i};
* for every cap H with h(H)=e_i, the entire closed ball B̄(T_i,τ) is separated from H at unit distance.

They follow from the strict gaps just given and | |x−y|−|T_i−y| |≤τ. In D' recolour every point of the open ball B(T_i,τ) to e_i. Within one ball the diameter is <1; different junctions have distinct hues e_i; interactions with retained old points of the new hue are covered by the first bullet. Therefore the colouring on D' is proper, including all circle boundaries. The previous witness hull for every remaining old-coloured point is still valid.

## Stage 2: fill actual complete neighbourhoods of all ten outer bottlenecks simultaneously

For a cap H and h=h(H), every Stage-1 h point lies in the following compact over-estimate:

    A_h = (K_h ∩ D' ∖ ⋃ B(T_i,τ)) ∪ ⋃_{j:e_j=h} B̄(T_j,τ).

The only former unit neighbour in K_h of H was w_H, in the open ball at its junction; the first compact term omits it. The matching new junction balls in the second term have strict separation by Stage 1. Thus no point of A_h is distance one from H, with a positive minimum gap. Also H and H' of the same target hue, if distinct, cannot be distance one: H'∈K_h while w_H is internal and is not a cap. Finally H has a strict unit gap from the entirety of C_h by (2), since w_H is not on the exterior circle. Choose common v>0 so that the ten closed balls B̄(H,v) are pairwise disjoint and avoid the five inner holes and junctions, each has diameter <1, none has same-hue unit contact with A_h or C_h, and no two with the same target hue have a unit pair. All these conditions follow from finitely many compact gaps, decreasing v if necessary.

Extend the domain from D' to D' ∪ ⋃ B̄(H,v). Give every point of each closed cap ball its stated h(H), overwriting the previous assignment inside D' as needed. This is proper: retained pairs were proper, old/new pairs and every pair of the coloured balls were tested in the preceding paragraph. In particular these are real full cap neighbourhoods across the old circle, not individually compatible but mutually incompatible subsets.

## Stage 3: simultaneous radial extension on the remaining outer arcs

Let C'_h consist of the points of C_h whose distance to every H is ≥v/2, a compact subset. By (3) and compactness there is a strictly positive uniform gap from unit distance for C'_h against K_h. This includes W endpoints with either labelled outer arc. By the preparations in Stages 1 and 2 the same C'_h has uniform gap from the closed balls about each newly h-coloured T_j and H. Taking the minimum over the six hues gives a single m>0 such that whenever z∈C'_h and y is a point of hue h in the Stage-2 colouring, or y∈K_h, we have ||z−y|−1|≥m. Vacuous colours can be ignored.

Choose 0<δ<min(v/2,m/3). For a fresh x∈D_(R₀+δ) outside the old disk and outside the ten closed v-balls, let z be its radial projection onto radius R₀ and use the original closed-circle hue b(z)=h (for a W use its old owner). Because |x−z|≤δ and x is outside the v-balls, z∈C'_h. A fresh-to-Stage-2 same-hue distance changes by at most δ from a reference distance gapped by m. For two fresh points x,x' of the same hue h, both projected points are in C'_h ⊂ K_h, giving a reference gap ≥m; their distance changes by at most 2δ<m. Thus the radial fill is jointly proper, including the outermost circle. Restrict to the claimed punctured disk. Its entire missing interior set is the union of the five specified open balls, of area at most 5πε².

## Scope and provenance

The geometry of the old flower is not new. For the original Gibbs–Parts drawing see the [Polymath16 discussion](https://dustingmixon.wordpress.com/2018/09/14/polymath16-eleventh-thread-chromatic-numbers-of-planar-sets/). See the [public research index](https://github.com/Cr-Chromium-24/astra-math-notes) for the flower source and prior contact notes. Exact scripts: [reference checks](verify-flower-five-holes.js) and [independent reconstruction](verify-flower-five-holes-independent.js). Companion prerequisites: the 26 closed cell outlines, exact same-hue bounds, existing all-point boundary ownership, and noncritical exterior contact checks, plus the old U-forward contact from the two-source work. This is an actual single six-colouring; all five holes are left open. There is no claim of resolving the whole-plane chromatic number, any enlargement with holes of zero radius, a uniform δ, or a larger full centred disk. AI-generated research manuscript; internal checks do not constitute external peer review.
