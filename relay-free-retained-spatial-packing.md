# Spatial packing of eligible unequal-five endpoints in a relay-free sample

Work in one fixed relay-free properly colored dense-open sample in which the [directional private-passage exclusion](relay-free-unequal-five-no-passage.md) holds. A closed hue point has a unique closed short-distance class as in [the relay-free class lemma](relay-free-no-full-site-v1.md); different class closures of the same hue are separated by at least one and each has diameter at most one.

Call a site eligible if it is an endpoint of an unequal exact-five edge in a component of the high unit graph having no four–five edge. Such edges are all retained by the directional theorem at both ends. The conclusions below do not assume any bound on graph distances, or any prescribed order on the rest of the plane.

**Theorem.** For each exact five-list \(S\), distinct eligible points of list \(S\) are at distance at least one. More strongly, if \(Y\) is eligible, every *other* exact-five point of its list, even one not known eligible, is at distance at least one from \(Y\). An exact five-list together with its tuple of five closed short-distance classes occurs at most once among eligible sites. Thus eligible sites form a spatially locally finite locus (at most six in an open set of diameter less than one), and their number in a disk of radius \(R\) is \(O((R+1)^2)\). Each eligible site is isolated among all exact order-five sites. An edge-containing component of the eligible retained graph that is spatially bounded is finite; no conclusion that these components are bounded or exist is made.

## 1. Two roles at an unequal edge

Take an eligible unequal-five edge \(YX\). A common hue has an inward role if the class closures at \(Y,X\) coincide, and outward role otherwise. These roles give full local closed caps at both endpoints: near either vertex all its points of the color share that vertex's one class, whose distances to the other vertex are \(\le1\) if its class is the same, and \(\ge1\) otherwise.

There are both an inward and an outward common hue. If all four common hues have one role, near \(X\) the opposite open side of \(\Gamma_Y\) must be pure in \(X\)'s private hue, by coverage and the absence of any colors not listed there. Its closure gives that private hue through \(X\) on \(\Gamma_Y\), impossible. This proof uses actual closed caps, not true-component assumptions.

## 2. The same classes cannot produce a duplicate vertex

Suppose \(Y'\ne Y\) has the same exact five-list and the same closed class as \(Y\) in each of its five hues. The two opposite roles in §1 force \(|Y'-X|\le1\) in one hue and \(|Y'-X|\ge1\) in another. Therefore \(|Y'-X|=1\) and \(Y'X\) is a second unequal five-edge in the same component. In particular both \(Y,Y'\) retain the four common hues of \(X\), with the **same roles at \(X\)** relative to \(\Gamma_Y,\Gamma_{Y'}\) hue by hue, since they share their classes. The two directions at \(X\) are nonparallel: they are distinct, and \(|Y-Y'|\le1\) by the common class diameter, so they cannot be antipodal.

The two circles intersect transversely at \(X\). In each of the two open local mixed quadrants (inside one disk and outside the other), all four common hues are forbidden by their agreeing full caps. Only \(X\)'s private hue remains there, so it occupies both of those opposite quadrants. Each short punctured half-arc through \(X\) on \(\Gamma_Y\) bounds one of these quadrants, and closure therefore gives the private hue throughout the whole short arc through \(X\). This contradicts the directional passage theorem at \(X\), which has no order-four neighbor in the fixed component. This proof uses the actual colors approaching each half-arc; it does not require a connected set across arbitrary boundaries.

If instead we are only told that \(|Y-Y'|<1\) and the lists agree, separation puts these two points in the same class for each hue, reducing to the preceding contradiction. This proves the claimed spacing and state uniqueness, including for same-class points of distance exactly one.

## 3. Packing and scope

There are six possible five-lists. For each list, open radius-\(1/2\) disks about its eligible sites are disjoint. Comparing their area with the radius-\((R+1/2)\) disk bounds the count in any radius-\(R\) disk; summing over the six lists gives the stated quadratic bound and local finiteness. Near a fixed exact-five point the absent sixth hue is absent on a neighborhood, so every nearby order-five site has exactly the same list. The strong spacing against even noneligible same-list points proves the assertion of isolation in the order-five locus.

These conclusions say nothing about accumulation of different orders or points in components with four–five edges, and do not deduce a graph valency from the number of true contact rays. They leave open both the forcing of an eligible component and any branching or return mechanism needed to contradict the quadratic bound.
