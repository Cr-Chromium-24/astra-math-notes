# Broad sparse-hole phase exclusions by reciprocal transport

AI-assisted working note, not peer reviewed. The exact sparse-hole proper stock of [sparse-hole-reciprocal-port.md](sparse-hole-reciprocal-port.md) has hole fraction \(3933/23042500\) and is distinct from the rounded curved optimizer in the primary source. Here an affine family of reciprocal-chart walks excludes the natural equal-hue overlay for **3840/9217** (over 41.6%) of its labelled phase torus. Each of the four certified phase rectangles also excludes 67 hue matchings by specified fixed labels. The proof uses genuine strict unit arcs, not existence/nonexistence conclusions from a finite direction mesh.

## 1. Continuous affine port

Use the old stock notation \(W=1.8434,\ T=(W,.75),\ H=.5\), with labelled periods \(T,(0,1.5)\). In the normal phase rectangle
\[
 {\cal R}=[.13,.85]\times[.04,.44],
\]
take the second layer to be the old stock translated by \(t\). Divide \({\cal R}\) into three closed branches on \(t_y\), with boundaries \(.04,.12,.25,.44\). Define reciprocal charts
\[
 U=A_{0,0}\cap(t+B_{-1,1}),\qquad
 V=B_{0,1}\cap(t+A_{0,0}).
\]
The prescribed matching for this proof fixes the two actual hues \(A_0,B_1\); all other hues can match arbitrarily. Every unit edge between these charts, or between \(V\) and \(U+T\), is bidirected in the selector implication relation.

Begin at \(p=t\), a strict translated hole with original hue \(A_0\). The first forced site is
\[
 v_0=t+(63,16)/65\in V.
\]
The end site \(v_f=q+u\) is also in \(V\); its neighbor \(q\) is a strict original hole with translated hue \(B_1\), and \(u\) is exactly unit. Use the following branch choices:
\[
\begin{array}{c|c|c|c|c|c}
t_y & v_m & R_{{\rm near},0} & q & u & L_{\rm far}\\\hline
[.04,.12] &(1.02,.282)&(.02,.02)&(.00513,0)&(24,7)/25&(.0005,.014)\\
[.12,.25] &(1.02,.36)&(.02,.10)&(.00513,0)&(24,7)/25&(.0005,.014)\\
[.25,.44] &(1.02,.49)&(.02,.10)&(0,.01242)&(15,8)/17&(.0058,.0001)
\end{array}
\]
For each branch set
\[
 R_{\rm near}=R_{{\rm near},0}+T,\quad R_{\rm far}=t+(-.003,-.01)+T,\quad L_{\rm near}=t+(-.01,-.02).
\]
Both \(R\) witnesses lie in \(U+T\), both \(L\) witnesses in \(U\), and \(v_0,v_m,v_f\) all lie in \(V\). Membership is strict: these are affine functions of the two real phase parameters, and each required point-in-tile comparison is an affine strict half-plane inequality throughout each branch. Checking each at the four rational phase corners proves it throughout the closed box. The strict hole checks for \(p\) and \(q\) are independent of phase after the relevant translation.

The successive endpoints decrease simultaneously in both spatial coordinates:
\[
 \max(L_{\rm near},L_{\rm far})< v_f<v_m<v_0<\min(R_{\rm near},R_{\rm far}),
\]
with vector inequalities coordinatewise. More precisely, on each of the three branches the two near/far endpoint tests are
\[
 |R_{\rm near}-v_m|<1<|R_{\rm far}-v_0|,\qquad
 |L_{\rm near}-v_m|<1<|L_{\rm far}-v_f|.
\]
The only varying distance here is the left near test (the right far difference is phase independent). Its squared norm is a convex function of the phase, so the four rational corners suffice, as do the affine ordering tests.

Now along the segment \(v_0v_m\) the strict near/far tests with the right chart persist by coordinatewise distance monotonicity. Along the segment \(v_mv_f\) the same holds using the left chart. Both segments are in \(V\) by convexity. On either segment the two strict distance inequalities to a connected open reciprocal chart give a genuine open arc of unit neighbors in that chart. Two nonparallel directions in such an arc give exact four-step local returns, with the final endpoint mapping of full differential rank by jointly varying the two return angles. Hence the finite reciprocal-walk classes are relatively open along the whole segment, and the entire connected segment lies in a single class. In particular \(v_0\) forces the original layer at \(v_m\), then at \(v_f\), and the final actual unit edge to \(q\) forces the original layer in a strict original hole. This is an obstruction to all selectors, also weak measurable ones by common translation of the finite strict witness.

The standalone Fraction replay is

    python3 verify_sparse_phase_rectangles.py

run from this directory. It imports the exact base-stock checker and verifies all corner conditions just specified. The smallest squared-near slack across each branch is, respectively, \(1263311/25000000,\ 1214411/25000000,\ 153/1250\); the far checks are exact as well. No sampling claim is needed for the phases between corners.

## 2. Reflections, matching scope and exact phase area

The stock has simultaneous reflection relabelings for both layers. Reflection \(x\mapsto -x\) sends pair-column \(i\) to \(-i-1\) and exchanges the left and right pentagons. A direct row-shift calculation gives \(A_j\mapsto B_{j+2}, B_j\mapsto A_{j+1}\) modulo three. Reflection \(y\mapsto H-y\) preserves pair-columns and sends \(A_j\mapsto A_{-j}, B_j\mapsto B_{1-j}\). Each reflection is applied simultaneously to both layers; it transforms the phase by its linear part and conjugates the hue matching. Thus equal matching stays equal. In the labelled period parallelogram represented by \(0\le t_x<W,\ 0\le t_y<1.5\) with shear wrap \((W,.75)\), the four certified rectangles have \(y\) ranges
\[
 [.04,.44],\quad[1.06,1.46],\quad[.79,1.19],\quad[.31,.71]
\]
respectively for identity, horizontal-axis reflection, vertical-axis reflection, and both. The first two have \(x\in[.13,.85]\); the latter two have \(x\in[W-.85,W-.13]\). They are pairwise disjoint. The exact union fraction is
\[
 \frac{4(.85-.13)(.44-.04)}{W(1.5)}=\frac{3840}{9217}.
\]

Finally, translating both layers by \(jH\) cycles each triple's hue indices, leaving the phase itself unchanged. Thus on the first rectangle the two fixed-label matches can be any of the three pairs \(A_j,B_{j+1}\), for the same \(j\) modulo three. Each pair gives \(4!\) hue bijections; imposing two of these disjoint pairs gives \(2!\), and imposing all three gives one. Inclusion-exclusion gives \(3\cdot4!-3\cdot2!+1=67\) excluded matches on that rectangle. Each reflected rectangle has the same count with the corresponding relabeling of its two fixed hues. Shifting only the second layer by \(H\) additionally cycles its hue indices, so it gives the shifted analogue with the appropriately composed permutations, not a larger claim for one fixed identity matching.

No conclusion about the remaining phase/matching pairs follows from this atlas. A certified point outside the atlas would need an additional port, a nonreciprocal path, or (on the constructive side) an exact invariant separating both forced hole sets.

