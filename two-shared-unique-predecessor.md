# A unique predecessor from the two-sided cell test

Working mathematical manuscript. Hand proof, not peer reviewed.

Use the same prepared sample satisfying (T), walk, and choice of internal sites as in [the flip test](two-shared-flip-predecessors.md). All the [four-window](two-shared-four-windows.md) and [back-turn](two-shared-back-turn.md) conclusions used there apply, including to every incoming branch. The site has at least one predecessor by [the predecessor theorem](two-shared-predecessor.md).

**Theorem.** Every such site has exactly one predecessor.

## 1. One-sided sites

Put the site O at 0 with outgoing receiver \(X=e_0\). Suppose all predecessors lie on one side, taken to be the negative side by reflection. The positive A lift has two low extremes \(u<0<v\). Indeed every high A point is split by [four windows §1](two-shared-four-windows.md). A high extreme would give predecessors strictly to either side of it by the [split-extreme theorem](two-shared-split-extreme.md), including its reflected version. This contradicts one-sidedness because every negative predecessor lies before the whole lift; all these positions are in \((-60,60)\).

The negative A lift has ends g,h and contains some strictly positive projection t, by [the flip-test setup](two-shared-flip-predecessors.md). The two positive-lift ends use h,g once each by capacity. The finish v uses g: otherwise the h finishes at \(v,180+v'\), with \(v,v'\in(0,60)\), have opposite effective signs at separation below 60 in projection. The [close-cell test](two-shared-close-cell.md) against the lower B interval is then violated. We have both complete cells of [the cell-separation argument §1](two-shared-limiting-cells.md). That argument concerning degrees and distinct centers uses only these endpoint positions, the two short homogeneous B intervals of different colors and the midpoint test, not the limiting argument or uniqueness of the predecessor. In particular the A endpoints of each cell have degree three and its B endpoints degree two.

To count the negative predecessors, write their bearings as \(300+t\). All satisfy
\[
                             c<t<\min(b,60+u).
\]
For z throughout this open range, the two positions \(240+z,300+z\) are off both primaries. Immediately after c the second carries g alone among the exteriors. Immediately before the other end of the range it carries h alone: if the first is reaching \(240+b\) it carries g there, and if the second is reaching \(360+u\) it carries h there. In either case use closedness at the low end and the opposite choices on open comparisons. Choices can switch only at a repeated double, hence at an incoming \(300+t\) in this range. At every such incoming point they switch, by [the exterior-switch argument](two-shared-split-extreme.md), §1. Thus there are an odd number.

There are at most two. The true shared cross arm at O has direction one of the two tangents at that predecessor bearing. The positive quarter-turn of each such radius projects strictly positively on the radii 0 and 60 of O, and the opposite tangent negatively on both. The A and B roles at the respective primary points fix a unique A color and a unique B color for each choice of signs. A strict positive comparison by an actual arm confines the hue at the primary to the closed inner side, a strict negative comparison to the outer; these assignments are exclusive since each closed hue is the closure of an open set. Thus only two cross pairs are possible, and each pins to just one predecessor as in [the flip test §1](two-shared-flip-predecessors.md). The odd count proves uniqueness.

## 2. The two sides cannot occur together

Suppose O has a negative predecessor Q and a positive predecessor P. At O the two corresponding shared cross pairs have exactly one label in common. Indeed for Q the two tangent choices have equal projection signs at 0 and 60 as above. For P with bearing in \((0,60)\) they have opposite signs there. The same radial-role test therefore gives agreement in exactly one of A and B.

Write V for the union of these two cross pairs, a three-element subset of the four labels of O. At each of Q and P the outgoing diagonal is its shared pair with O. Its other diagonal is exactly the two exteriors h,g of O, by (T) and the fact that it transmits to O. Its own two exterior colors are the other two letters of O.

Both Q and P have predecessors on just one side by [the flip-test consequence](two-shared-flip-predecessors.md). Apply §1 at both. In particular **both consume the partition \(V\mid V^{\mathrm c}\)** with V as the type of their A endpoints. At Q choose the V endpoint on its positive A lift, measured relative to its own outgoing radius toward O. Its distance to O is strictly below 1, since the lift is contained in bearings strictly between \(-60,60\). At P choose a complementary B endpoint of the cell within distance 1 of O: in its own coordinates take r for its upper interval or \(300+c\) for its lower interval, according to the required class. Such an endpoint always exists.

These two complementary robust triples are strictly closer than 2. This violates [cell separation §1](two-shared-limiting-cells.md) for the distinct centers Q and P, because one is a B endpoint. To recall the count, that endpoint has just its two partners on its own cell, and the chosen A endpoint from the other cell cannot be either of those partners. Otherwise the repeated A endpoint, of degree three, would force at least one B endpoint to be repeated too, and that degree-two endpoint with its two partners would lie on both unit circles. This contradiction excludes the two-sided case.

*Independently checked AI-assisted working proof; not peer reviewed.*
