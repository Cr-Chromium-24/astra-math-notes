# Arbitrary labels in the one-tile curvature theorem

*Research note, 12 December 2026. Developed with Astra and independently checked within the project; not peer reviewed.*

This supplement to the [one-tile torus argument](one-tile-torus-pin-obstruction.md) removes the periodic-label assumption in its regular curvature case **without** using a local finite-window polygon theorem.

**Theorem.** Let the uncolored plane subdivision satisfy the one-face translation hypothesis of the linked note and the curvature-splitting hypotheses of [synchronized tangents, §1](synchronized-tangent-noncircles.md). No assignment of at most six hues to its connected open faces avoids monochromatic unit pairs in their union. The labels can be arbitrary and the same hue need not be separated across different copies.

## 1. Impose displacement constraints, not periodic colors

Suppose there is a valid assignment. Fix one original open face $T$. Its diameter is at most one by connectedness and propriety, so it has trivial translation stabilizer. Write $T_v=T+v$, $v\in L$, for all open faces. Set
$
             \mathcal D=\{w-v:\ T_v,T_w
                           \text{ have the same hue}\}.
$
Include zero. For each $d\in\mathcal D$ the distances across $T_v\times T_{v+d}$ are either all below one or all above one, **with the same alternative for every $v$**. Indeed this is true in some occurrence by connectedness and propriety, and the geometric products are translates. Give all corresponding pairs of original tags the resulting near or far constraint on their closures, whether or not their actual labels coincide. Keep the original hue on each individual tag. The constraints, unlike the hues, are translation invariant.

Apply the [periodic normal-form argument, §§1–3](periodic-double-pin-normal-form.md), stopping before any recoloring of low-palette centers. In those steps replace every requirement to preserve a same-hue pair by the requirement to preserve a constrained pair. Here are the details of why the change is valid.

* The synchronized tangent and inscribed chord arguments use only the indicated inequalities for the individual tested pairs, including the self diameter. They do not combine two tests by transitivity of color equality. The edge eligibility checks refer to existence of a near or far partner in the tested pairs. Make these checks using the constrained pairs as well. A single partner is required for each test, not one translation witnessing all original color equalities.
* The tags, protected centers, edge decisions and tested pairs now have periodic geometry. Only finitely many pair orbits can be close enough for a distance violation, since each original face is bounded and the lattice is discrete. Thus all finite-orbit choices and limiting arguments of those sections apply. If a tag is disconnected by a step, keep the parent constraints on all fragments. Do not add any new tests based on labels or combine different parents into a tag.
* The descent creates no new curved edges, protects every marked center from entering an originally absent tag and preserves the side tags on surviving curved pieces. It stops with straight edges and possibly original unit subarcs. The only conclusion needed from §3 is the existence of both geometric partners for each surviving arc, inherited from the original constrained tags. No same-color conclusion about a triple or quadruple of faces is needed.

All original same-color pairs are among the tests. If the resulting subdivision is all straight, its open pieces therefore still have the original admissible six labels. The same non-strict inequalities on closures suffice here, since open products cannot attain their maximum or positive minimum distance at an interior pair. This is impossible by the global polygonal obstruction as in the linked normal form; that obstruction does not assume a periodic labeling.

## 2. A geometric double pin already suffices

Hence some original unit arc with center $p$, inner face $I$ and outer face $O$, has an original partner face $N$ incident at $p$ near $I$, and another face $F$ incident at $p$ far from $O$. They witness
$
             |n-i|\le1\quad(n\in\overline N,\ i\in\overline I),
         \qquad
             |f-o|\ge1\quad(f\in\overline F,\ o\in\overline O).
$
These need not be simultaneous hue coincidences.

Every point of $I$ lies strictly inside $C_p$, the unit circle about $p$, and every point of $O$ strictly outside, by openness and the two inequalities. In particular the faces are distinct. On the arc both side closures meet, so $N$ and $F$ are distinct as well: an open face cannot lie on a single unit circle about an arc point.

We verify the needed degree at $p$ directly. Use a shortened arc $p+u_\theta$ for $|\theta|\le\alpha$ in rotated coordinates with $0<\alpha<\pi/2$. On a small circle about $p$, the two angular gaps near the perpendicular directions have distances strictly bracketing one to the arc endpoints, as in §4 of the torus argument. Neither $N$ nor $F$ may occur there by the displayed inequalities. Both faces do meet this small circle by connectedness. A point $p+ru$ of $N$ has $u\cdot u_0\ge r/2>0$. A point of $F$ lies strictly in the left semicircle for $r<2\sin\alpha$, by the far test against the whole short arc. Thus one encounters $N$, a gap, $F$, and the other gap in cyclic order, forcing at least four departing germs. This degree conclusion concerns the **uncolored** subdivision.

Now repeat §§2–4 of the one-tile torus argument. The Euler count needs degree at least four, not four actual hues. The entire edge between consecutive junctions stays on $C_p$ because its adjacent faces $I,O$ have no points on $C_p$. The two partner inequalities then apply to the entire edge in their respective side closures. Translating its endpoint germs to $p$, the long interval between them contains the two angular gaps where $F$ cannot occur and, between the gaps, a point of $F$. The same two intervening germs are required where alternation permits only one. This contradiction proves the theorem.

The argument only uses translation invariance of the **tested geometric pairs** and of the one-face subdivision. It does not turn an arbitrary coloring into a periodic one or extend to general tilings with several cells per translation fundamental region.
