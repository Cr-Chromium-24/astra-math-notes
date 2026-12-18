# An equal five-label high triangle cannot have two strict vertices

*AI-assisted work on the [Hadwiger–Nelson problem](https://www.erdosproblems.com/508), independently checked and not peer reviewed.*

In one fixed ordinary-terminal dense-open six-hue sample, let \(W,X,U\) be an actual unit equilateral triangle with **the same exact five-hue closed list** \(S\) at all three vertices. At a site an edge of the robust graph means arbitrarily near nondegenerate common closed continua; an active edge is an exact two-hue list on an open arc of the site's unit circle, with both hues supported at the site. Say a five-site is strict if its robust graph is exactly a chordless pentagon and its active graph is exactly a three-edge path plus an isolated hue.

**Theorem.** At most one of \(W,X,U\) is strict. In particular, no equilateral common unit neighbor with the same exact five-list can complete an edge between two such strict sites. The third vertex need not have an independently known graph. No constraint on other high neighbors, no-four–five component, or new sample selection is needed. No claim is made for an unequal-list triangle or for a full third vertex.

## 1. From two strict vertices to signed cuts

Suppose \(W,X\) are strict. Take \(W=0,\ X=e_0,\ U=e_{60^\circ}\). Use the [strict true fan](exact-pentagon-path-full-fan-v1.md), [strict nontrapping](exact-pentagon-no-trapped-germ-v1.md), and [closed-support contact tools](equal-four-1-contacts.md). At each of \(W,X\), fix an actual compact connected set through the site for each robust edge, common to its two colors. Every hue component through either site has arbitrarily near points off any tested witness circle through the site. Since the witness is in that hue, nonstraddling confines the component to one closed radial side; its strict off-circle points determine its inside/outside role. Conversely, one such strict point in the anchored component confines the full closed support near the retaining witness to the same closed side of the circle about the source: for a nearby point of the color in the opposite strict side, its distances to the source and to that fixed point would straddle one.

For each of the two retaining witnesses at either strict site there are actual hues of both roles. Otherwise all five full supports near that witness would be confined to the same side and the absent sixth hue could not cover the other. Call a pentagon edge a cut for a witness if the roles are opposite. Its fixed true common continuum is locally pinned on the witness circle. By taking its compact component through the site in a small closed disk (boundary bumping), it contains a one-sided nonempty circular arm there. On a sufficiently short punctured part the outsider is absent, and closedness of robust edge loci gives a neighborhood with no robust pairs outside the source's pentagon. On the pinned arm any third hue has no interval: an interval would yield at least one such robust nonedge there. Thus the pair is exact on a dense open subset of that arm, and it activates at the witness.

The cuts for one witness are disjoint edges. If two incident cuts use the same tangent side, the corresponding arcs coincide initially and give the forbidden chord between the two other colors. If they use opposite sides, the common hue has a through-arc on that witness circle, strictly straddling the actual other nonparallel witness in that hue at the strict site. Cycle parity and the presence of both roles now give exactly two cuts. The two disjoint cut pairs cannot occupy the same tangent side: their overlapping initial circular intervals would carry all four hues and again give forbidden robust nonedges. Hence exactly one pinned cut pair is present on each of the two sides. Cuts for the two different witnesses at one site are edge-disjoint: the same fixed nondegenerate continuum through that site cannot be locally pinned on both transverse circles. To see this even for a large continuum, restrict to its component in a small disk as above.

The radial partition along \(WX\) agrees hue by hue: a strict point from the W-component confines the full support at X to the corresponding closed side, and X's own actual off-circle point takes that same role. The two disjoint cuts give a common two-set \(A\) and three-set \(B\) of hues (either can be inside). The robust pentagon at each strict site has one internal edge \(A\), a two-edge path on \(B\), and its two mutual cuts. The cuts toward \(U\) are disjoint from the mutual cuts and must be a matching; hence they use \(A\) and one of the two path edges on \(B\). Every mutual cut at one center is active at the other and so is not robust at the other.

Write \(M_W,M_X\) for the actual inside masks at W and X toward \(U\). One additional sign relation holds for each hue appearing in mutual cuts at both sites. Write \(p=W+v\) on the selected true arm on \(\Gamma_X\) and \(q=X+w\) on that on \(\Gamma_W\). The exact identity
\[
 |p-q|^2-1=-2v\cdot w
\]
comes from the two unit-circle identities. Their directed tangents are both vertical. For a hue inside along \(WX\) the tangents must agree: otherwise take a fixed sufficiently near \(p\) on that arm and \(q\) arbitrarily near X on the other arm; \(|p-q|>1\), whereas an actual strict inside point of the W-component remains strictly within distance one of such \(q\). This would straddle. For a hue outside along \(WX\) the same argument with signs reversed forces opposite tangents. Direction \(90^\circ\) at either center has positive projection toward U, and direction \(270^\circ\) has negative projection. Thus membership in \(M_W,M_X\) agrees for a mutual-cut hue inside along \(WX\), and disagrees for one outside. This argument uses exact true circular arcs, not weak directional inequalities.

## 2. Local masks and six simultaneous columns

At \(U\) use the four open local quadrants cut by \(\Gamma_W,\Gamma_X\). Number the full cap masks \(Q_0,Q_1,Q_2,Q_3\) by giving hue \(i\) index
\[
 {\bf1}_{i\in M_W}+2{\bf1}_{i\in M_X}.
\]
In each open quadrant the list is a subset of its own mask (not necessarily the whole mask). Each mask is nonempty by local coverage and absence of the outsider near \(U\). On a short punctured boundary arc between quadrants \(j,j'\), the list is confined to \(Q_j\cup Q_{j'}\) and meets both masks, by approaching that point from each adjacent open quadrant and using closedness of the finite cover. This uses actual circular quadrants, not approximation by tangent sectors.

For every generic small positive or negative \(t\) take \(e_j=e_{60j^\circ+t}\), and the three rows of lists at \(W+e_j,X+e_j,U+e_j\), with \(j=0,\ldots,5\). Generic means each of these finite circle memberships is locally constant on the phase interval and the unit comparisons being used are transverse. Such phases are dense open on both sides, by avoiding relative boundaries of the finite closed memberships and finitely many exceptional angles. Adjacent slots of a row and corresponding slots in different rows are pairwise disjoint: their unit chords are transverse to the actual carrying arcs at the generic phase.

Any nonsender (a slot without the sixth hue \(k\)) has at least two labels against its center. Every column has exactly one \(k\)-sender: at most one by disjointness, and if none then three nonsenders need six distinct labels from five. Thus a sender has one or two labels and a nonsender two or three. An exact nonsending pair activates at its center. All these statements follow within these columns alone, with no hypothesis on other high points of a row.

For any opposite two slots in a row the union of their central hues has size at most three: [opposite-slot comparison](equal-five-triangle-1-fan.md#1-opposite-generic-slots). Indeed their carrying arcs bar every hue of that union in both opposed tangent sectors near the row center. Four hues in the union would leave just one or none there, since \(k\) is absent near the center. A lone hue is forced on short open sectors which strictly straddle the unit distance to the fixed other triangle vertex in that hue. Take phases avoiding the finitely many tangent ties. This rule only uses the existence of that retaining witness.

All forced slots are listed here. A strict-site cut on a specified arm gives an exact pair at generic small phases; the other two rows use the boundary rule from this section. In the table “inside” is the common \(WX\) role; “toward U” gives that site's \(M_W\) or \(M_X\). A boundary pair, if exact, must be active at the row center; a boundary triple is allowed without any further restriction.

| Row, slot and nearby vertex | Positive \(t\) | Negative \(t\) |
| --- | --- | --- |
| W, 0, near X (tangent 90° for \(t>0\)) | X mutual cut inside toward U | X mutual cut outside toward U |
| X, 3, near W (tangent 270°) | W mutual cut outside toward U | W mutual cut inside toward U |
| W, 1, near U (tangent 150°, strictly away from X) | \(Q_0,Q_1\) boundary | \(Q_2,Q_3\) boundary |
| X, 2, near U (tangent 210°, strictly toward W) | \(Q_1,Q_3\) boundary | \(Q_0,Q_2\) boundary |
| U, 4, near W (tangent 330°, strictly toward X) | W–U cut inside along \(WX\) | W–U cut outside along \(WX\) |
| U, 5, near X (tangent 30°, strictly away from W) | X–U cut outside along \(WX\) | X–U cut inside along \(WX\) |

Precise tangent convention: each listed bearing is the limit of the positive-phase displacement at the named nearby vertex from that row's slot at \(t=0\). For negative phases reverse it. At a strict vertex a cut pair for the tested circle has a common role toward the *other* witness because the two cut matchings are disjoint. The sign of the shown actual tangent against that other radius selects the correct arm.

## 3. Exact list check

Normalize the five labels so W's robust cycle is \(0,1,2,3,4\) and \(A=\{0,1\}\); its edge \(A\) permits this cyclic relabeling. The accompanying [exact integer replay](equal-five-triangle-two-strict.js) enumerates:

1. all twelve undirected labeled pentagons for X, retaining the \(A\) edge and a B path; both exact active paths on five hues (not necessarily their same relabeling), with each mutual cut active at the other site and disjoint from its local robust graph;
2. both choices of the common inside \(WX\) side, and **independently** each of the 32 inside masks toward U at each strict site. Test the cut matchings, their disjointness, the reciprocal equality/opposition rule, and the open quadrant masks above;
3. every maximum-degree-two active graph at U containing all mandatory cut pairs. The maximum degree follows at this exact five-site because each activated hue has at least two robust neighbors by [ordinary terminal preparation, §3](nonfull-edge-preparation.md#3-witnesses-interfaces-and-active-pairs), and robust and active pairs are disjoint. No further shape of U's robust/active graph or strictness is assumed.

For each graph-and-sign menu, the six list slots of each row are filled from all possible masks specified in §2, rejecting shared labels at consecutive slots (including slots 5 and 0) and central union above three at opposites. The final three-row check asks whether the three surviving rows can have pairwise disjoint same columns. Menus with an empty forced slot on either side are already impossible. The replay otherwise counts 488 oriented menus and finds **zero** compatible positive phase and **zero** compatible negative phase. Each phase is tested independently; no synchronization or constancy of the unspecified slots across the two phases is required. Any actual triangle would give one of the menus and at least one generic sufficiently small offset on each side. Thus already the positive-phase failure proves the contradiction, and the separately checked negative count guards the opposite orientation as well.
