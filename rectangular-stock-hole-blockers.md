# A dense exact partial rectangular coloring and its hole blockers

AI-assisted working result, not peer reviewed. A possible escape from the regular-hexagonal overlay architecture is to overlay different rectangular six-color maps which are each independently proper on a dense partial domain. The basic stock case covers \(8/9\) of the plane with just six labels. We prove two distinct obstructions:

* At maximal within-cell diagonal, **every interior hole point already sees all six hues** at exact unit distance from the retained cores. This remains true with different, arbitrary horizontal offsets for the two palettes. More quantitatively, for a concrete family the central half of every hole still sees each hue in positive angular measure even with all cores eroded by \(0.015\). Any weak proper six-coloring must edit some of those eroded cores, not just fill the holes from a third layer.
* A standalone exact closed-parameter verifier excludes pointwise selection between any **two** stock rectangular layers of heights chosen independently in \([.78,.80]\), every translated phase, and every one of the \(720\) possible hue matchings. Some of these are strictly noncongruent overlays; no assignment within an overlap chart was frozen.

This does not exclude three-layer selection with core edits or other constructions.

## 1. Stock map, exact boundary assignments, and availability

Fix vertical period \(T\), band height \(h\), horizontal bin width \(w\), and horizontal period \(L=3w\). In each relative vertical period, first band \([0,h)\) uses palette \(A\) of three hues on horizontal half-open bins of width \(w\) alternately \(A_0,A_1,A_2\); second band \([h,2h)\) uses disjoint palette \(B_0,B_1,B_2\) the same way; and \([2h,T)\) is an unavailable hole. The two palette bin phases may differ but each must repeat across its own palette's vertical periods. All conventions are literal modulo periods. Assume
\[
 T-h\ge1,\qquad 2h<T,\qquad 2w\ge1,\qquad h^2+w^2\le1 .
\]
The partial coloring is exactly proper, including its assigned lower sides. Two same-hue sites in a single bin and band have \(|\Delta x|<w,|\Delta y|<h\); same-hue bins of one band otherwise have horizontal separation \(>2w\); same-hue bands in different periods have vertical separation \(>T-h\). All strict conclusions follow from the half-open endpoint convention, even at parameter equality. In particular \(h=.8,w=.6,T=1.8,L=1.8\) has coverage fraction \(2h/T=8/9\).

For two such layers of the same periods and arbitrary translation, their half-open partial domains literally cover the plane whenever their half-open horizontal holes are disjoint; e.g. at heights \(h_0,h_1\in[.78,.8]\), a vertical slide of \(.9\) does this. If one discards every original interface instead, joint vertical-seam versus horizontal-hole points do occur, irrespective of the phase choices. Those interfaces form a null set, so disjoint open hole interiors still give conull coverage. A proper selector on that strict conull domain would suffice for ordinary plane six by simultaneous small translation of any finite unit graph into the domain and compactness, without prescribing any boundary lists. The negative proofs below use only strict core or hole interiors; they apply equally to these two boundary treatments.

## 2. Every saturated hole point sees all six hues

Set \(T=1+h\), \(w=\sqrt{1-h^2}\), and assume
\[
 (\sqrt{61}-4)/5\le h\le\sqrt3/2 .
\]
Then a strict hole point at relative height \(y=2h+t,\ 0<t<1-h\), has a strict unit neighbor in the core of **each** hue. To see this for an arbitrary \(A\)-hue and any horizontal location, the \(A\) band just below the hole, at heights \((0,h)\), permits horizontal magnitudes \([0,a)\) with \(a=\sqrt{1-(h+t)^2}\). Indeed \(y>1\), \(y-1\in(0,h)\), and the unit circle's lower intersection can run through all relevant lower-band heights from \(y-1\) up to but not including \(h\). The \(A\) band just above the hole, at heights \((T,T+h)\), permits horizontal magnitudes in the open interval
\[
 (b,c)=\bigl(\sqrt{1-(1-t)^2},\ \sqrt{1-(1-h-t)^2}\bigr).
\]
Both horizontal signs are realized in both cases. Here \(b<w\) because \(1-t>h\). Also
\[
 c>\sqrt{1-(1-h)^2}\ \ge\ 3w/2=L/2
\]
by the lower bound on \(h\) (equivalently \(5h^2+8h-9\ge0\)). We have \(c<L\) since \(w\ge.5\). On the horizontal circle of circumference \(L\), the signed far shifts therefore cover the **entire open arc \((b,L-b)\)**: the positive interval \((b,c)\) and its negative modulo \(L\), \((L-c,L-b)\), overlap strictly, with \(b<L/2<c\). The signed near shifts cover the open circle arc \((-a,a)\), including zero. The complement is contained in at most two closed gaps each of length at most \(\max(0,b-a)<w\) (possibly degenerate singleton endpoints). Every actual open \(A\)-hue bin of length \(w\), after subtracting the hole point's horizontal coordinate and reducing modulo \(L\), must meet the allowed shift arcs. The resulting unit endpoint lies in the strict bin and the strict vertical band. Reflection \(y\mapsto 2h+T-y\) maps the hole to itself and the two adjacent \(A\) band positions to the corresponding \(B\) positions; the latter's horizontal phase is unconstrained. This proves the same claim for every \(B\)-hue.

Consequently no interior hole point can receive **any** of the six labels while its stock colored cores remain fixed. Extra layers, independently proper or not, do not avoid this particular obstruction unless they also edit the retained cores. The exact statement makes no inference when such edits are allowed.

## 3. Eroded cores, uniform angular blockers, and necessary edits

For a differently useful uniform bound take the fixed periods \(L=T=1.8\), width \(w=.6\), and any \(h\in[.78,.80]\). Retain for this test only each open colored rectangle eroded by \(\epsilon_0=.015\) on its four sides. Its horizontal bin length is \(.57\). Consider the central half of the horizontal hole, with heights
\[
 2h+\tfrac14 g < y < 2h+\tfrac34 g,\quad g=T-2h .
\]
Its lowest possible height is \(1.62\) and its largest is \(1.75\). The near shift magnitude from the prior eroded \(A\)-band is \(a=\sqrt{1-(y-h+\epsilon_0)^2}>.22\), since \(y-h+\epsilon_0\le .975\) (indeed \(y<.75T+.5h\)). The preceding band contains \(y-1\) in its eroded interior. The far arc from the next eroded \(A\) band uses
\[
 b=\sqrt{1-(T+h-\epsilon_0-y)^2}<.566,\qquad
 c=\sqrt{1-(T+\epsilon_0-y)^2}>.9 .
\]
For \(b\), the vertical argument lies between \(.825\) and \(.945\) by the bounds on \(y\) relative to \(h\); for \(c\) the vertical argument lies between zero and \(.195\). Thus the same signed near and far shift arcs apply. If the two gaps between them are nonempty, each has length \(<.566-.22=.346\); their two separating available arcs have lengths \(>.44\) and \(>1.8-2(.566)=.668\). An open eroded hue bin of length \(.57\) meeting at most one gap has allowed intersection length \(>.57-.346=.224\); if it meets both gaps, it contains one complete intervening available arc, also exceeding \(.22\). Degenerate gaps only improve the estimate. Reflection about the middle of the hole preserves the central half and exchanges the vertical \(A,B\) band arrangements; again each palette may have its own horizontal shift.

The allowable direction set for each target hue therefore has angular length \(>.22\). In fact its horizontal-coordinate image modulo \(L\) contains that intersection, and the map from angle to horizontal projection modulo \(L\) is \(1\)-Lipschitz for arc length. Hence normalized angular measure is at least \(.22/(2\pi)=11/(100\pi)\), uniformly in the hole point, hue, and phase.

For any measurable trial six map \(c_*\), let \(E\) denote the set of eroded stock core points at which \(c_*\) differs from the stock hue. Let \(H_*\) be the union of central halves of the holes, and \(W^{+1}=\{y:\operatorname{dist}(y,W)\le1\}\) for a bounded measurable window \(W\). Then
\[
 \frac{11}{100\pi}|H_*\cap W|
 \ \le\ |E\cap W^{+1}|+
 \int_{H_*\cap W}\int_{S^1}\mathbf1_{\{c_*(x)=c_*(x+u)\}}\,d\sigma(u)\,dx ,
\]
with normalized angular measure \(\sigma\). At every counted root apply the angular estimate to its actual chosen hue \(c_*(x)\); each suitable direction either finds an edited endpoint or gives a monochromatic pair. For each fixed direction translate the root sets before bounding endpoint edits by \(|E\cap W^{+1}|\), and integrate. In particular a weak proper six map has \(E\)-area in every such collar at least the displayed hole-mass term. This quantifies what a third or later layer would have to change; it does not exclude a three-layer selector which genuinely edits cores.

## 4. Noncongruent two-layer obstruction, all phases and hue matches

Use \(w=.6,T=L=1.8\), both heights independently anywhere in \([.78,.8]\); here the horizontal palette grids within each layer use the stock common bin origin, and the second layer translates by an arbitrary two-dimensional phase. The prior analytic hole proof allowed independent per-palette horizontal offsets; the following finite certificate does **not** assert full two-layer exclusion with such offsets.

As earlier for hexagons, a joint strict hole forbids coverage; otherwise a true directed unit walk from the second-layer hole to the first-layer hole defeats every selector respecting that hue matching. A step \(x\to y\) is admitted only when the nonzero layer-0 hue at \(x\) equals the matched layer-1 original hue at \(y\). All individual layers are proper. Two opposite-layer endpoints of a monochromatic pair are exactly such an implication violation; starting at a forced layer-0 site and ending at a forced layer-1 site gives contradiction. The strict finite certificate also forbids a weak selector on the interiors, by common small translation of the witness and local \(L^1\) translation continuity in every fixed direction.

The standalone replay is

    g++ -O2 -std=c++17 verify_rectangular_partial_double.cpp -o /tmp/rect2
    /tmp/rect2 20 7 3500 7800 8000 50

All arithmetic is integral. The code uses the entire Cartesian grid of denominator 20 modulo the two common periods \(9/5\), and 12 exact available grid vectors: \((\pm1,0),(0,\pm1)\), and both coordinate orders of \((\pm 3/5,\pm4/5)\). Each transition is a true physical unit step from the coordinate square-sum check. A finite quotient walk is used only as a directed implication certificate and lifts by adding its indicated physical unit vectors: the quotient wrap changes the site by a common period, preserving both lists. This is not use of periodic output as a premise.

The full closed phase square \([0,1.8]^2\) is adaptively partitioned into dyadic closed cells. For each cell, choose only grid sites whose status in each layer is the **same strict status for every phase and every independent height in the indicated intervals**, with physical coordinate inset \(50/10000=.005\). The position half-width is accounted for explicitly about the phase midpoint. E.g. a point in the second vertical band must have its lowest possible height strictly \(>h_{\max}+.005\) and its highest strictly \(<2h_{\min}-.005\), modulo the period. The analogous first band and hole tests, and both horizontal bin boundaries, are exact and strict. The midpoint reduction modulo \(T\) poses no seam problem because these inequalities forbid crossing a period cut. A site with both statuses zero rules out the entire closed cell; otherwise the code checks the 720 hue correspondences by direct unit edges or directed reachability. A matching already excluded is inherited by all descendant cells. If there were any unresolved cells after the capped replay one could only report an incomplete certificate, not a feasible selector.

The replay checks **853 visited** boxes (internal subdivisions included), with **640 covering leaves**, comprising 32 strict joint-hole leaves and 608 directed leaves. No depth leaf remains unresolved, and no box remains unprocessed. Every certificate is a genuine walk of at most eight unit steps or a strict hole witness. In particular the proof covers the two heights independently, not merely equal \(h\). By periodically translating a witness first site within \(1.8/\sqrt2<1.3\) of any desired point, the same positive-inset obstruction can be localized inside each radius-10 disk of this architecture. No conclusion about any arbitrary six-coloring, any three-layer overlay, or selections outside these stock templates is claimed.

