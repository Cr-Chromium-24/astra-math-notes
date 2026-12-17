# High runs around a spanning five-site

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Scope

Use the fixed sample and assumptions at Y of [the spanning hexagon theorem](five-spanning-hexagon.md), including the [joint preparation](witnessed-triple-preparation.md), [path projections](five-path-1-projection.md) and [central-triple exclusion](five-path-2-triples.md). Thus Y has order five and its active graph contains the path 12,23,34,45, possibly closed by 15. Take a hexagon of unit radius about Y. Assume no order four at its vertices. A high vertex then has order at least five. Call such a vertex retaining if it contains the whole list of Y. Every nonretaining high has order five and a list different from that of Y.

**Claim.** A maximal consecutive run of high vertices containing two neighbors, at least one nonretaining, either has a nonretaining end or consists of three sites with both ends retaining and the middle nonretaining.

We give the angular argument in a form also needed in the [alignment proof](five-spanning-alignment.md). Use degrees, Y=0, e_t of angle t and J positive quarter-turn. Use the short arcs Iᵢ of full limiting directions, and true directions from components through Y, as in the spanning hexagon theorem.

## 2. Which tangent incidences need high witnesses?

For a high W on the hexagon consider the two tangent directions v=±JW at Y on Γ_W, and put A(v)={i : v belongs to Iᵢ}. Only these labels are available on a short arm in direction v. They are bounds, not assumed actual occurrences. The sets for opposite tangents are nonempty and disjoint. Each has at most two labels or is the exceptional set 135. If A(v) is a pair retained by W, call v a pinned pair direction: that pair is compulsory on the actual arm by the singleton test. In particular both have this true direction. A singleton A(v) must consist of the label omitted by W.

Here and below the following tests of [the hexagon proof, §§2–3](five-spanning-hexagon.md) need only the particular high witnesses indicated.

1. There are at most two exceptional directions among the six tangents and, if two, they are consecutive. Indeed the intersection of the three short arcs has length at most 60°, since in its interior neither normal can have a nonsending sample. Otherwise 15 is active, impossible by the intersection, or at least one of 1,3,5 must have a strict sign on its entire arc, impossible by the interior perpendicular. An interval of length greater than 60° forces adjacent senders. This uses no high witnesses at all.
2. Suppose there is an exceptional direction at angle 0°. Reverse the path labels if needed so that I₄ starts and ends before I₂ on (0°,360°). Take the three true contacts of the hexagon proof:
   
                 a for 14,     s for 24,     c for 25,
                 0°<a<s<c<360°,    a<180°<c.

   This uses only the arcs at Y and binary crossing, no high witnesses. If the second exceptional direction is 60° then a>60° and c>240°.
3. A pinned pair direction carrying one of these three pairs must equal the chosen direction for that pair. For instance a different 14 direction would be straddled in 1 or 4 by the chosen contact and a flanking genuine sector. This contradicts nonstraddling against the very W retaining this pair. Likewise for the other two. No witness on the antipode of W is required.
4. If at least one of the high vertices on the diameter with tangent 0° retains 135, there is at most one other pinned pair direction, meaning with a pair not in item 2. Indeed a positive-angle one (0°,180°) can only be 13, before a, since 5 would straddle at the original high witness using c. A negative-angle one can only be 35, after c. Two positive ones would straddle the normal of the later one using 1 at the earlier one and at a. Two negative ones fail likewise, and opposite kinds straddle the original high witness in 3. These are all the other possible pairs of a path-independent set. The tangent 180° itself allows only 2,4.

## 3. The run

If W is retaining and −W is high, at least one of the two tangents is exceptional. Otherwise both are pinned pairs by retention, and −W must omit a label of each. Indeed if it retained a whole pair as well, choose a nonmiddle member with true direction strictly toward one of W,−W. The arm about the opposite site through Y is strictly exterior to the first site's disk off Y, a contradiction. Two required omissions are impossible.

At an exceptional tangent the opposite tangent allows only 2,4, so retention by W forces a pinned 24 there. Consequently W and −W cannot both be retaining. Moreover **at most one diameter** has a retaining high with high antipode: with two diameters the two distinct pinned 24 directions contradict §2 item 3, taking one exceptional tangent as the origin of angles.

The run has length at most five by [the spanning hexagon theorem](five-spanning-hexagon.md). At length four the ends are antipodes and cannot both retain. At length five the ends have high antipodes on different diameters and again cannot both retain. At lengths two and three the asserted alternatives are immediate. This proves the claim.