# Complete exclusion of all translation phases for the sparse identity overlay

AI-assisted research note, not peer reviewed. Let the two partial stocks be exactly the [rational sparse six-stock](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/sparse-hole-reciprocal-port.md) and a translate, with identity matching on their six hue names. **No translation admits a proper pointwise selector, even a weak proper measurable selector.** This statement is about this stock pair and matching, not arbitrary hue matchings or the general six-versus-seven problem.

A selector assigns every point one of the hues available from the two layers at that point. No regularity or periodicity is assumed for a proper selector. The stock by itself covers more than 99.9829% of the plane.

The earlier exact atlas and [mixed-entry bound](#proof-archive) leave only the signed-reflected representatives with
\[
 .42<\tau<.486,\quad g=.5-\tau,\quad .0044<d\le.4g,\quad d+.4g\le .0131
\]
outside joint holes. In particular \(d\le.00655\). We now close this entire residual by physical reciprocal paths on an open strip. The crucial distinction from the earlier parameter clipping is that the reciprocal middle need not be unit from both a point and its translate by \(-T\).

## Force an entry in the left mixed strip

Use \(W=1.8434,\ r=.0057,\ l=.0138\) and the earlier notation \(f(y)=.8717+.4\operatorname{dist}(y,.5\mathbb Z)\). The [mixed-left entry](#proof-archive) through its first two normalized arrows applies independently of its later inequality \(d+.4g>.0131\). For clarity, the checks needed for this small residual are:
* First enter through \(p=(d+.0001,\tau-.012)\) in a shifted hole. The diagonal A descent and horizontal A rail reach old \(A_0\) forced at \((d+.0001,.020+2.5d)\). The initial .37 comoving descent is strict because \(d\le.4g\), as in that note. During the small descents the old seam is above \(.8796+d\); the shifted ordinate modulo the half-row is at least \(.020+2.5d+g-.000001>.0450\) at the low end, giving the conservative shifted seam bound \(>.889\), more than enough for all small-descender x abscissae \(<.8753\). The initial large-descender's shifted x \(<.915\) has its own margin at \(f(-.132)=.9245\). Horizontal rails with arbitrarily small upward drift stay in those margins and can end at the exact anchor height.
* A left/downward unit with vertical magnitude .2575, reduced by \(P=(-W,-.25)\) (hue shift \(+1\)), reaches normalized \(u=(d+X_0,.0125+2.5d)\), where \(X_0=.0001+W-\sqrt{1-.2575^2}\). This site's old \(B_0\)/shifted \(A_2\) tests read \(.00050<X_0-.8767<.00053<d+.4g\), so the physical step forces old \(B_0\).
* A second left/downward unit reduced by \((0,-.5)\) then reaches \(b=(d-.0002,B+2.5d)\), with \(B=.5125-\sqrt{1-(X_0+.0002)^2}\in(.03277,.03279)\). Its normalized palette is old \(A_0\), shifted \(B_1\), which lifts to shifted \(B_0\) on this last physical unit, so old is forced at \(b\). In the residual parameter range \(.032<b_y<.06\) and \(0<b_x<d\).

As always, lifts merely add a common geometric period to every follower, preserving palette equalities and true unit displacements even for arbitrary nonperiodic selectors.

## A physically reciprocal interval larger than the period-port region

Consider any point \(z=(x,y)\) in the connected strip
\[
 0<x<d,\qquad .032\le y\le .06.
\]
Its strict palette is old \(A_0\), shifted \(B_1\): the old intrinsic height is at least .032, and the shifted B intrinsic height \(y+g\in(.046,.14)\) in the preceding column is also away from both chops.

For \(w\in[.23,y+.25]\) put
\[
 m=z+(-\sqrt{1-w^2},-w),\quad R=.75+y-w,\quad
 X=W+x-\sqrt{1-w^2}.
\]
Then \(R\in[.50,.58]\). In the original column \(-1\), \(m\) has old local x \(X\) and old y \(R-.75\in[-.25,-.17]\), in the \(B_{-1,1}\) height band. In the shifted column \(-1\), its x is \(X-d\) and its intrinsic y is \(R-\tau\in(0,.16)\), in the \(A_{-1,0}\) row. Both abscissae lie between .86 and .91, away from chops. Here the sawtooth identity is especially simple:
\[
 f(R-\tau)=f(R)+.4g,\qquad \text{since } .50\le R\le.58,\quad
 0<R-\tau<.25.
\]
Write \(G(w)=X-f(R)\). At \(w=.23\) one has \(G<0\): \(X<.877\), while \(R\ge.552\) gives \(f(R)\ge.8925\). At \(w=y+.25\), \(R=.5\), \(w\ge.282\), and \(G>.01\) by direct squaring of \(W-.8717-.01>\sqrt{1-.282^2}\). By continuity choose a real intermediate \(w\) with \(G(w)=.001\). Since \(d+.4g>.0044\), this gives
\[
 f(R)<X<d+f(R-\tau).
\]
The middle has strictly old \(B_1\), shifted \(A_0\), exactly the reverse of the palette of \(z\). The two points are at true unit distance, with implications in **both physical directions**.

Each \(z\) thus has an open arc of reciprocal neighbors in the strict open middle chart. Select two directions on that arc with nonparallel tangents. The reciprocal four-step out/back walk using both directions returns to \(z\). Vary the two return directions slightly and hold the forward vectors fixed, regarding each direction as a unit vector added to the current site. Strict openness keeps the first middle and the second middle in their actual charts and the two near-\(z\) sites in the original strict left chart. The derivative of the final displacement with respect to the two varied angles has the two nonparallel tangent vectors as columns, hence is invertible. The local inverse-function theorem gives nearby forced endpoints in both directions of this reciprocal graph. Therefore every reciprocal component is relatively open in the connected strip (paths themselves may leave the strip), so the strip is contained in one component. In particular there is a finite reciprocal path forcing old at \(z_*=(.00001,.032)\) from \(b\), physically lifted by the same common periods accumulated on the entry path.

## Finish and audit scope

The [terminal lens](#proof-archive) from \(z_*\) to the old hole at \(q=(W+.0043,.7533)\) uses only \(d>.0044,\ \tau<.486\), not the former clipping inequality. Its actual middle is old \(B_1\), shifted \(A_0\), hence the force reaches the old hole via the two true unit edges. This rules out the full residual. The strictly valid finite witness persists after common small translations (omitting a null set at potential chops). A weak proper measurable selector has zero local monochromatic overlap for each fixed unit direction by continuity of the overlaps in displacement, so almost every small common translation would have zero defect on the finitely many actual directions, contradicting the forced endpoint. No periodic selector hypothesis is used.

The underlying rational comparisons for this final closure are in \(\texttt{verify_sparse_identity_complete.py}\). The [scope and replay index](#proof-archive) lists the previous exact proofs, their independently runnable scalar checks, and the disjoint phase decomposition. The residual at the end of that earlier index is now completely excluded by this proof. The use of an exact inverse-function theorem is local and qualitative, not sampled or numerical reachability.


## Sign normalization, rank, and weak boundary avoidance

With original bottom heights \(A_{i,j}:\ .75i+.5j\) and \(B_{i,j}:\ .75i+.5j-.25\), reflection \(x\mapsto-x\) sends these respectively to \(B_{-i-1,3i+j+2}\), \(A_{-i-1,3i+j+1}\). Reflection \(y\mapsto .5-y\) sends them to \(A_{i,-3i-j}\), \(B_{i,1-3i-j}\), respectively, by reflecting the original upper edge. In each case the intrinsic polygon maps as prescribed (horizontal reflection exchanges A/B; vertical reflection preserves its type), and the hue permutation is independent of the column. Thus simultaneous reflection of both stocks changes independently either phase sign without changing identity matching. Reduce by \(T,(0,1.5)\) to the signed representative rectangle; duplicated edges have no effect. The earlier closed low and upper bands handle \(|\tau|=.42,.50,.75\), with the low band also covering \(\tau=0\). Equality in joint-hole or mixed-entry clipping is included in the final closure when not already excluded.

For the reciprocal openness argument, given independent reciprocal directions \(u_1,u_2\), the exact endpoint under two varying return angles is
\[
 z+u_1+\mathcal R_\alpha(-u_1)+u_2+\mathcal R_\beta(-u_2).
\]
The forward vectors stay fixed, while the start of the second forward step moves slightly. Its middle stays in the same actual open reverse palette. At zero angles the endpoint is precisely \(z\) and the derivative columns are \(-Ju_1,-Ju_2\), independent because the two chosen directions are nonparallel. Even the artificial horizontal edges of the strip lie in strict tiles, so the resulting open neighborhood can be intersected with the strip. Reachability classes and their complements (unions of other open classes) are relatively open; connectedness gives one class. Every such connection is a finite walk, not a limit of walks. This operation uses no hull-boundary assignment or crossing of actual chart seams.

For a measurable selector let \(E_j\) denote the set using hue j. For every bounded disk \(K\),
\[
 D_K(h)=\sum_j\int_K {\bf1}_{E_j}(x){\bf1}_{E_j}(x+h)\,dx
\]
is continuous in the unit displacement \(h\) by local \(L^1\) translation continuity on a larger disk. Weak propriety gives its zero circle average; by nonnegativity and continuity, \(D_K(h)=0\) separately for each unit h. Place the physical finite witness and a small disk of its common translations within one bounded \(K\). For each fixed edge the translations making it monochromatic are null; the exceptional points of availability and exact chart seams are null as well. All required open regions and endpoint holes persist for a small disk of such translations, so a common translation with no monochromatic edge exists, contrary to the endpoint implication. This makes the recovery independent of measurable boundary choices.


## Proof archive

[Download the complete exact atlas and replay scripts](sparse-identity-exact-replay.zip).
The bundle contains the full phase partition, the exact construction of the
stock, and all supporting arguments for bands used here. The checkers use
only Python's standard library. Extract the archive, enter the
`sparse-identity-atlas` directory, and run `python3 replay_all.py`.

The [earlier partial phase atlas](sparse-two-layer-atlas.md) established an
exclusion of at least 73.873% on this normalization. The complete result
covers **every phase**, including boundary phases; it is not obtained by
rounding a percentage or restricting the selector. For background on sparse
partial six-colourings see [Parts, §2.3](https://arxiv.org/abs/2010.12668).
The stock here is the specified rational one rather than any numerical stock
in that reference.
