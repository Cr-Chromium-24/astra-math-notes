# A rational sparse-hole stock and a reciprocal-chart selector obstruction

AI-assisted working note, not peer reviewed. We give an exact rational Pritikin-type partial six-coloring covering \(>99.9829\%\) of the plane, then test an overlay of it with a specific phase-shifted copy. The representative translated phase \(t=(.4,.18)\), using the same hue matching, survives several finite short fixed-direction probes but is **not** a valid two-layer selector: an exact connected reciprocal chart forces the contradiction. The value of this experiment is the exact transport mechanism, not a purported exhaustive phase search.

## 1. Certified reference stock; primary scope

[Parts, *What percent of the plane can be properly 5- and 6-colored?*, §2.3](https://arxiv.org/pdf/2010.12668) gives a Pritikin-type pentagonal skeleton and a further nonconvex curved refinement whose reported uncovered fraction is approximately \(0.000143017209\). Its optimized higher-dimensional parameters in that section are printed as rounded values and the text specifies active/tight geometric constraints; those decimals alone do not give certified strict inequalities. This note uses **a separate straight-sided rational instance of the base skeleton**, not the numerical optimizer or its additional arrowhead/circular modifications. It agrees with the published qualitative sparse-hole geometry, not with the exact record layout. As Parts explains, these are proper *partial* six-colorings: how many extra colors the holes would need if filled as extra whole tiles is a different question.

Take
\[
 x=.9217,\quad z=.05,\quad H=.5,\quad r=.0057,\quad l=.0138,\quad W=2x
\]
as exact rationals and the open convex heptagon \(P\) with cyclic closure vertices
\[
 (0,l),(r,0),(x-z,0),(x+z,H/2),(x-z,H),(r,H),(0,H-l).
\]
For each pair-column \(i\) and row \(j\), the \(A_j\) tile is \(P+(iW,3Hi/2+jH)\), and the \(B_j\) tile is the horizontal reflection \(u\mapsto W-u\) of \(P\) followed by translation \((iW,3Hi/2+jH-H/2)\). Hue indices on each side are modulo three; the two palettes are disjoint. Untrimmed pentagons fill the column pair up to interfaces: their sawtooth bounds match because the top-to-bottom triangular-wave graph \(f(s)=x-z+8z\min(s,H-s)\) for \(s\bmod H\) obeys \(f(s)+f(s+H/2)=2x\). Across the vertical spine \(x=iW\), the adjoining horizontal row levels agree modulo \(H\): the right edge bands from pair \(i-1\) have shift \(3H(i-1)/2-H/2\), differing from \(3Hi/2\) by \(2H\). Four trimmed corners there leave a diamond open hole with axis vertices \((\pm r,0),(0,\pm l)\) relative to each spine-row junction. There are no other open gaps. Interfaces are omitted. The repeating unlabelled geometric cell has area \(WH\) and one hole of area \(2rl\); its hole fraction is \(rl/(xH)<.000171\). Its actual labelled periods include \(T=(W,3H/2)\) and \((0,3H)\).

Propriety is checked exactly. The maximal vertex-pair squared distance in \(P\) is \(99999133/10^8<1\); convexity makes the same a bound everywhere. In one column of a given side, equal hues used in different rows have open vertical separation \(>2H=1\). The horizontal gap for same-side tile pairs spanning at least two columns is greater than 1, as is the vertical gap for adjacent columns with relative row shift magnitude at least \(9H/2\). Thus only the \(A\)-\(A\) adjacent pair with shifts \((W,\pm3H/2)\) remains, with the analogous \(B\)-case following by reflections. Let \(n=(.25,.1)\) (not a unit vector). The difference between the minimum support of \(P+T\) against \(n\) and the maximum support of \(P\) is
\[
 n\cdot T+\min_{u\in P}n\cdot u-\max_{u\in P}n\cdot u
   =.269305,\qquad .269305^2>.0725=|n|^2.
\]
This exceeds the minimum unit clearance by projection. Reflect vertically for shift \((W,-3H/2)\), and use horizontal reflection and interchange of endpoints for \(B\). It follows that the colored open set is genuinely proper, with no use of float comparisons. The open hole fraction gives coverage ignoring null seams; no special optimization or seam completion is assumed.

## 2. Reciprocal components convert exact geometry to forced choices

Overlay the proper stock and a translate, with no global remapping of hues in this test. From a point in a translated open hole the original layer is forced. More generally a true directed unit arc \(p\to q\) forces original choice at \(q\) whenever the original hue at \(p\) equals the translated hue at \(q\). A directed path from a translated hole to an original hole is an obstruction. The same finite strict witness defeats weak measurable selection: small common translations preserve all needed statuses, and local \(L^1\) translation continuity makes the normalized defect zero for each fixed direction if it vanishes for almost every direction.

Consider two open charts \(U,V\) whose ordered hue lists are \((A,B)\) and \((B,A)\), respectively. Then every unit edge between them has both directions. If \(q\in V\) and \(\inf_{u\in U}|q-u|<1<\sup_{u\in U}|q-u|\), for connected open \(U\) this implies a nonempty open arc of possible unit neighbors in \(U\). All sufficiently close points of \(V\) lie in the same even-walk component from \(q\). In detail, choose two nonparallel unit directions from \(q\) into \(U\) and traverse two out-and-back visits. Keep the two outgoing displacements fixed and vary the return directions independently; at their initial angles the endpoint derivatives are the nonparallel tangents to these two circles. The inverse function theorem makes the nearby endpoints an open neighborhood of \(q\). Every intermediate site still lies in the assigned open chart. The equivalence classes of reciprocal finite even walks therefore give a relatively open partition along any connected path of such active points of \(V\), and all points of the path lie in one class. We only use this implication for a connected curve with strict inequalities supplied by fixed near and far sites, not an assumption that all active regions are connected.

## 3. Exact example avoiding misleading finite meshes

Set \(t=(.4,.18)\). Put
\[
\begin{aligned}
 U&= A_{0,0}\cap(t+B_{-1,1}),&
 V&=B_{0,1}\cap(t+A_{0,0}),\\
 p&=t,&q&=(.00513,0),\\
 v_0&=p+(63,16)/65,&v_m&=(1.24,.36),&
 v_f&=q+(24,7)/25 .
\end{aligned}
\]
Here \(A_{i,j},B_{i,j}\) denote the tile indices of §1, not just hues. The point \(p\) is in the translated hole at the origin and in the original tile \(A_{0,0}\), hence forces the original hue \(A_0\). Its unit neighbor \(v_0\) lies in \(V\), so \(v_0\) is forced original hue \(B_1\). The point \(q\) is in the original hole at the origin and in \(t+B_{-1,1}\), where the translated hue is \(B_1\). The vectors from \(p\) to \(v_0\) and from \(q\) to \(v_f\) are exactly unit by their rational square sums.

The path \(v_0\to v_m\to v_f\) as a **continuous pair of straight segments** lies wholly in \(V\), since all endpoints are strict and \(V\) is the intersection of two convex tile interiors. Along the first segment use the reciprocal chart \(U+T\), translated by a common labelled period, with near and far witnesses
\[
 R_{\rm near}=(.02,.10)+T,\qquad R_{\rm far}=(.397,.17)+T.
\]
They are both strictly above and to the right of \(v_0,v_m\), and both coordinates decrease along the segment. Their distances increase along it, and the endpoint inequalities
\[
 |R_{\rm near}-v_m|<1<|R_{\rm far}-v_0|
\]
therefore hold in the required order along the entire segment. On the second segment use \(U\) itself and witnesses
\[
 L_{\rm near}=(.39,.16),\qquad L_{\rm far}=(.0005,.014).
\]
They are below and to the left of both endpoints, so distances decrease along this second segment. We have
\[
 |L_{\rm near}-v_m|<1<|L_{\rm far}-v_f|.
\]
All stated membership and distance inequalities are strict rational checks, replayable by the small standalone Fraction script. Section 2 now gives a reciprocal directed even walk from \(v_0\) to \(v_m\) and another to \(v_f\). Because \(v_f\) is forced original hue \(B_1\), the final actual unit edge \(v_f\to q\) forces an original hue at an original hole: contradiction. This rules out the specific overlay without any periodicity or regularity restriction on its selector. The strict witness also persists for some small phase and geometry perturbations keeping its stated chart memberships, but no explicit perturbation radius is claimed.

The data only concern a rational Pritikin-type stock near the primary source geometry. Short sampled walks fail to find this contradiction because some angular chart arcs are narrow; their negative search results were not evidence of feasibility. Other shifts and arbitrary hue permutations remain open for this sparse-hole stock, as does the original curved optimizer. The reciprocal-component reduction is a concrete way to compress the exact continuum arrows in future configurations; nonreciprocal chart transitions still have to be handled separately.

