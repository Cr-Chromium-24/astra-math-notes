# A sharp one-point insertion bound on an open set of six-dimensional prismatoid seeds

7 December 2026 · AI-assisted mathematical research note · Not peer reviewed

[Download the offline certificate and three checkers](hirsch-anchor-neighborhood.tar.gz).

**Abstract.** Delete rows 17 and 18 from Venkatesh's rational 21-point, six-dimensional width-seven prismatoid certificate. The remaining 19 labeled vertices can each move independently in their original base hyperplane. We prove that, on an open neighborhood of the seed in this 95-dimensional parameter space, inserting any point strictly between the base hyperplanes gives base-facet distance at most seven. The same rational insertion attains seven with 20 vertices throughout a neighborhood. The continuous problem reduces to a single checked visibility refutation: positive affine dependences persist under motion of the anchors by a common-zero rank test. This excludes an open family of candidates for a 13-dimensional bounded Hirsch counterexample via Santos's generalized strong \(d\)-step theorem.

## 1. The family and the sharp result

Write \(p_1,\ldots,p_{21}\in\mathbb Q^6\) for the rows, in their original order, of [Venkatesh's exact coordinate supplement](https://raw.githubusercontent.com/valenvenk/solved-problems/3f08bf673175f8b8c99de0d647678e62ed915da6/preprints/A-counterexample-to-the-Hirsch-conjecture-in-dimension-14-November-28-2026/certs/prismatoid21_dim6.txt). The 21 exact rows are also included as `source21.txt`. They are the six-dimensional, 21-vertex example in [Venkatesh, *A counterexample to the Hirsch conjecture in dimension 14*, v2, §8, p. 12](https://hexagonmath.org/pdf/2611.01335v2), not the 20-point lift in his Table 2. Let
\[
P=\operatorname{conv}\{p_i:i\ne17,18\},\qquad
P_x=\operatorname{conv}(P\cup\{x\}),\qquad -1<x_6<1.
\]
Write \(B^\pm=P\cap\{x_6=\pm1\}\). The two are disjoint facets of both polytopes and contain respectively 10 and 9 vertices. Facet distance is graph distance under adjacency along ridges.

**Theorem (open family).** There exists an open neighborhood of the seed in the space \(\mathbb R^{19\cdot 5}\) of the 19 labeled horizontal anchor coordinates, with each anchor's sixth coordinate held fixed at its original sign. For every anchor set in this neighborhood and every real insertion point in the open slab, the two base facets have distance at most seven. The same fixed rational insertion below attains distance seven with 20 extreme vertices for every anchor set in a possibly smaller open neighborhood. No numerical radius is asserted.

For sharpness take
\[
t=\frac{111514220460881503433599}{680498368132685312438187404},\qquad
x=p_{17}+2t e_6=(-0.354584,-0.206642,-0.250285,0.053665,0.001125,-1+2t).
\]
Use label 17 for the *inserted* point at this position, not the original row 17, and leave label 18 unused. One shortest path consists of the following eight facets:
```text
1 2 3 4 5 6 7 8 9 10
1 2 6 8 9 20
1 2 8 9 12 20
2 8 9 12 13 20
2 4 9 12 13 20
2 4 11 12 13 20
4 11 12 13 16 20
11 12 13 14 15 16 19 20 21
```
The exact verifier reconstructs 370 facets, confirms all 20 points are vertices, checks this path, and rules out paths of length six or less by breadth-first search.

For relevance to the Hirsch problem, [Santos, *Annals of Mathematics* 176 (2012), 383–412, Remark 2.7, p. 393](https://annals.math.princeton.edu/wp-content/uploads/annals-v176-n1-p07-p.pdf#page=11) starts with a \(d\)-polytope on \(n\) vertices with two disjoint facets that together contain \(m>2d\) vertices at distance \(\ell\). It gives a bounded polar polytope of dimension \(m-d\), with \(n+m-2d\) facets and diameter at least \(\ell+m-2d\). For \((d,n,m)=(6,20,19)\) these are dimension 13, 27 facets and diameter at least \(\ell+7\). If \(\ell\ge8\), the guaranteed diameter would be at least 15, exceeding the Hirsch bound \(27-13=14\). Distance seven falls one short of this guarantee; the theorem here is not a statement about the actual diameter of a further suspension, nor about other dimension-13 routes.

## 2. Certifying all generic inputs simultaneously

Translate a strictly interior point of \(P\) to the origin and write \(K=P^\circ\). Then \(P_x^\circ=K\cap\{y:x\cdot y\le1\}\). The Boolean variable for an old facet is true when its outward affine form is positive at \(x\), or equivalently its corresponding old vertex of \(K\) lies on the excluded side. For now suppose none of the old forms vanish. The facets of \(P_x\) are the retained old (negative) facets and the pyramids \(\operatorname{conv}(R\cup\{x\})\) over old ridges \(R\) whose incident facet signs differ. These correspond, respectively, to the retained old vertices and the crossings of old edges of \(K\) by the cut. The two bases have permanently negative signs.

A path of length at most seven is certified by requiring the negative signs of its old intermediate facets, and suitable opposite signs of the two old facets of each new ridge-pyramid. Its absence therefore requires the clause negating those simultaneous sign conditions. The check of adjacent labels is exact: every five old anchors are affinely independent. If a proposed adjacency uses four common old labels and \(x\), all four belong to an old strictly visible support plane while \(x\) lies off that plane, so the shared hull has dimension four. Thus every short path used in the proof persists throughout the locus satisfying its listed strict signs. There are 517 inherited short-path clauses and 49 additional checked clauses, with overlaps.

The other clauses also hold for every geometric sign assignment. For each side the corresponding strict cap of the old polar graph is connected when nonempty: a generic small perturbation of its linear objective preserves all signs and gives a strictly monotone edge path to a unique maximizer. Therefore two vertices on the same side separated by a graph cut require at least one boundary vertex on that side. The certificate uses 858 such graph cuts. For each relevant cyclically ordered quadruple in a polar polygon, both alternating sign patterns are excluded; for each pattern this is checked by an exact positive dependence of the signed affine forms. There are 13,268 distinct quadrilateral clauses. Finally 6,722 conflicts are checked by exact positive integer dependences among signed old facet forms and the strictly positive slab forms. In homogenized coordinates \((u_1,\ldots,u_6,h)\) the latter are \(h,h+u_6,h-u_6\). If all forms in such a dependence had the assigned strict signs, their positively weighted sum could not vanish.

Together with the two base units, these yield 21,390 distinct necessary Boolean clauses for distance at least eight. The appendix code reconstructs every geometry clause from the rational anchors and the compressed certificate. It regenerates a DIMACS file whose additional leading clause uses a free fresh variable and leaves satisfiability unchanged. The supplied proof trace establishes inconsistency: 532 strengthened input encodings and 43,807 subsequent additions are verified by reverse unit propagation, ending in the empty clause. In particular, formulas generated by numerical LPs, and the SAT solver's own output, are not accepted as proof premises. The search heuristics and exhaustive chamber enumeration are not needed in this replay.

## 3. Wall points, also within the slab

Use the same interior origin and approach any wall point \(x\) by \(x_\varepsilon=(1-\varepsilon)x\) for positive \(\varepsilon\). For small \(\varepsilon\) all strict signs are unchanged and all zero signs become negative. This stays in the open slab and the perturbed short path may be chosen with fixed old face labels. In the polar a retained old vertex stays unchanged and a new cut vertex tends to an old wall endpoint or a crossing of an old edge. The other endpoint of that old edge remains strictly outside the limit cut. Thus each limit vertex is genuine. An edge of the perturbed cut is a portion of an old edge or arises by cutting an old polygon; this is the standard minimum-old-face characterization, since an intersection through a relative interior reduces dimension by one. The polygon in the second case contains a strictly outside vertex in the limit, so it is not contained in the limiting plane. Two distinct limit vertices of the edge therefore span an edge of the limiting cut; otherwise the edge collapses. The two base vertices remain fixed. Removing repetitions gives a path of length at most seven for the original wall point. Arbitrary perturbations of the wall, or insertions on the slab boundary itself, are not needed.

## 4. Why the certificate survives anchor motion

The 315 original facets consist of two bases and 313 lateral simplices, with strict support against every other anchor. With heights fixed, both bases and all lateral simplices persist on their original labels for sufficiently small perturbations. Nor can another lateral facet arise arbitrarily close. Otherwise take a sequence approaching the seed with a new lateral facet, select six affinely independent defining labels in that facet, and pass to a subsequence fixing the labels and converging in unit supporting normals. The six labels have mixed heights, since six affinely independent labels on one base plane would define the base itself. Their limiting support face meets both heights and is contained in an original lateral facet. That facet was a simplex with precisely those six labels and persists with strict inequalities, a contradiction. This proves stability of the labeled facet sets, and hence of their graph because any five old labels are still affinely independent. Exposure of every old vertex is also open, by keeping its original strictly exposing objective.

The path signs and cap graph cuts therefore give the same clauses for the moving anchors. The alternating quadruples still belong to the corresponding polar polygons in the same cyclic order, so their two excluded patterns remain geometrically impossible. It remains to address the 6,722 signed affine dependencies; merely preserving the facet graph does not establish their persistence.

Consider one dependence of (k) signed homogeneous affine forms regarded as rows of a matrix with seven columns. Its seed rank is (k-1), with a strictly positive dependence. If the rows vanish on (q=8-k) independent common homogeneous anchor vectors and continue to do so, their rank at nearby anchors is at most (7-q=k-1). Independence of those homogeneous anchors persists, and an originally nonzero minor keeps the row rank at least (k-1). Fix (k-1) coordinate columns realizing this rank. The signed cofactors of the resulting rectangular matrix give its unique dependence; by the rank equality this is also a dependence of the full matrix. Every coefficient is nonzero and the signs agree at the seed, so the dependence remains strictly positive nearby. The case (k=8) needs no common zeros, since the ambient rank is at most seven.

For a signed facet form its zero anchors are precisely its facet labels. The slab form (h) has no finite zero anchors; (h+u_6) and (h-u_6) vanish respectively on the lower and upper anchors, even after horizontal motion. The exact verifier checks the original (k-1) rank and the required rank of the common zero set for every support:

| Support size (k) | Common homogeneous anchor rank (q) | Count |
| ---: | ---: | ---: |
| 8 | 0 | 6,409 |
| 7 | 1 | 306 |
| 6 | 2 | 5 |
| 5 | 3 | 2 |

A finite intersection of these open conditions suffices: all 21,390 geometric clauses remain valid throughout the resulting neighborhood. The same checked propositional refutation applies without any new SAT computation. For each perturbed anchor set the inward wall argument from section 3 applies separately. The sharp insertion at the original seed has strictly nonzero old visibility signs, all of which persist after a sufficiently small anchor perturbation. With the same signs, labeled old graph and generic ridge rank checks, its inserted graph has the same distance, and its 20 vertices remain extreme by strict exposure.

## 5. Relation to earlier work and scope

[Bremner, Deza, Hua and Schewe, *More bounds on the diameters of convex polytopes*, Optim. Methods Softw. 28 (2013), 442–450, preprint §§1–2](https://arxiv.org/abs/0911.4982) already use SAT and forbidden shortcuts for combinatorial path embeddings into oriented matroids. Here the variables encode visibility in one fixed rational hull, and clause certificates address the continuous freedom of one real insertion. General SAT shortcut arguments, polarity, and Farkas/RUP verification are not new here. The instance illustrates a reusable scheme for certifying insertion bounds: witness paths and exact geometric conflicts can be learned without enumerating all cells, and the inward limit removes the genericity restriction. The present theorem covers an **open neighborhood of one specific labeled seed in the fixed-height parameter space**. It does not address unconstrained changes of height, all six-dimensional prismatoids, all 20-vertex polytopes, or all candidates for dimension 13. The reusable step is to certify moving rank for each signed dependency and reuse one propositional proof over that neighborhood, rather than rerunning a search independently at each anchor set.

The data, the standalone replay and integrity hashes are described in [README.md](README.md).
