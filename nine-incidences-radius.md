# Nine prescribed palette incidences and a radius of 8.04

*Working manuscript, 15 December 2026. Prepared with GPT-6.3 Astra Persistent; independently checked in a separate review. Not peer reviewed.*

We improve the [8.77 recurrence bound](all-twenty-radius.md) to **8.04** for arbitrary proper six-colorings on the real and real-algebraic planes. The key is a local contact theorem for dense-open samples: at a true triple, all nine palettes meeting it in one label have genuine occurrences with that common label approaching the point. This is a hand argument; no further enumeration is used. Six-color existence remains open in this argument.

Use the dense-open conventions of [524287 part 1](524287-1-activation.md). For a triple H of labels call a site p **incident in the limit** to H if for every ε>0 there is a genuine unit equilateral triangle with those three labels and with **one** vertex in B(p,ε). The vertex label that approaches p need not be prescribed in the definition.

## 1. Local projected triangle

Let the labels be 1,2,3 and the high block H=456. At a site p suppose there are simultaneous true contacts
                   A=12,      B=1H,      C=2H.
Thus there are nondegenerate compact connected subsets through p of the three indicated intersections of closed hues or projected closed blocks. **Then p is incident in the limit to H.**

Assume the contrary and take p=0. No genuine all-high unit triangle has a vertex in some open ball about p. Use the angular proof of [524287 part 6](524287-6-triangle.md) with the following two changes and locality checks.

First, for a row lacking 3, B,C require 2 and 1 respectively. They cannot share a slot: then the other slot has only highs, so B forces 2 in the first slot, C forces 1 there and A forces high. Three disjoint radial demands on two sides are impossible. This uses the true arms; a projected demand is uniform over the available literal roots. It replaces the use of a prohibition on triple continua at the rim. Thus the row is X=1H against Y=2H, with at most two highs per such slot by disjointness. On X the projection signs satisfy a=b opposite c and on Y they satisfy a=c opposite b, with the lowercase letters denoting limiting rays on A,B,C. As usual choose generic parameters off the perpendiculars.

Second, omit the far-apex comparison in the repeated word in §1 there. Replace it by §2 below. The rest of that proof uses only the new local hypothesis. To clarify:

* True projected cuts and the rigid propagation of a receiving wheel use genuine high guards approaching p. Any small perturbation can be confined to the chosen ball at the guarded vertex. The two other vertices need not lie in that ball. Binary comparisons do not assume the projected high block proper globally.
* In the ordinary switch argument of §2 there, the B,C hits use roots near p. The small apex from the final X summand tends to p as both offsets shrink; choose the held offset small enough before taking the other limit. These are the only all-high tests used for the reverse switch.
* The isolated-switch receiving wheels and the two high-sector contradictions in §§3–5 there are likewise at high guards approaching p, including the near apex h. The crossed-guard test of §§6–7 likewise uses h near p. The other angular exclusions are consequences of ordinary one-hue properness and the signs of the three true contacts.

This removes the only test at which no vertex of a prohibited triangle was already being taken close to p.

## 2. The repeated word without a far apex

In a repeated word X,Y,D,X,Y,D the D slots carry 3. Use the rigid B order as in [524287 part 6 §1](524287-6-triangle.md). It extends on a full length-60° interval off a perpendicular to b modulo 60°. The D arcs then carry 3 throughout by closedness. On the other four slots adjacency excludes 3, and the B order fixes the same X,Y assignment on both lifts throughout the interval of generic charts. In particular the consecutive open arcs carry 1 on X, 2 on Y, 3 on D.

Take a unit ray a on A. The signs of a on X and Y cannot change through their interiors by nonstraddling on the respective low arcs. Nor can they differ at their common end: using the positive lifts at that end and its antipode, the component of the corresponding low through p lies in the closed unit disk centered at each interior radius point of its positive arc. Indeed some A displacement has distance less than one from that radius point. Passing to the two endpoints puts the nondegenerate common A contact in two opposite closed unit disks meeting just at p.

Choose the lift where a projects positively on X and Y. Write e(t)=(cos t,sin t), now **using radians**, qⱼ=e(jπ/3). Place X at (−π/3,0), Y at (0,π/3) and D at (π/3,2π/3). Thus a·q₀>0 and a·q₁,a·q₅≥0, at least one strictly positive. By reflecting and exchanging 1,2 if necessary take a·q₁>0. The ray c on C must project negatively throughout X and positively throughout Y, off the perpendiculars, by the earlier signs. Thus c=(0,1). The true 2 component through p lies in the closed unit disk about q₀ by passage to the endpoint from Y.

Choose C displacements z of length ε tending to zero in that direction. Write z=(δ,η), so
                    δ≥ε²/2,     δ=o(ε),     η/ε→1.
The first inequality is the disk comparison just proved, since z belongs to the 2 component. Put t=−ε/4 and
                   y₀=z+e(t),      y₁=z+e(π/3+t).
These two points are unit apart and both strictly outside Γ_p:
              |y₀|²−1 = ε²+2δ cos t+2η sin t ≥ (3/2+o(1))ε²,
              |y₁|²−1 = (√3+o(1))ε.
At both points the fixed A bracket excludes 1 and 2. Indeed fix sufficiently short nonzero A displacements with strictly positive projections at q₀,q₁ and distances <1 to those points before shrinking ε; the opposite bracket end is p.

Both y's also avoid 3. For j=0,1 solve
                    |yⱼ−e((j+1)π/3+αⱼ)|=1
near αⱼ=0. The derivative in α is nonzero there at the limiting configuration. Expanding half the squared-distance excess gives
               αⱼ=t−(2/√3)(qⱼ−qⱼ₊₁)·z + O(ε²).
Hence α₀=(3/4+o(1))ε and α₁=(−1/4+o(1))ε. Both contacts are transverse to the same actual 3 arc (π/3,2π/3), from its two ends, so neither y can carry 3. Thus both have open high-only margins.

Finally z lies in the closed high block. Replace z by a sufficiently close genuine high, translating y₀,y₁ together within their strict margins; take a generic arbitrarily small additional common translation if necessary to make the two outer vertices genuine as well. This gives a genuine all-high unit equilateral triangle with a vertex arbitrarily close to p, the required contradiction.

The projection and switch proof is now complete for the local hypothesis, proving §1.

## 3. Nine incidences, and the numerical recurrence bound

If the three literal pairs of L are true at p, then **all nine triples meeting L in exactly one label are incident in the limit at p**. For each such H use its common label with L as the high end of both projected contacts and the other two labels of L as 1 and 2. No condition on other supports at p is needed. When the support at p is exactly L, the vertex tending to p necessarily carries the common label.

For the disk problem with H forbidden wholly in B(0,R), §1 rules out the projected triangle at every depth >1, instead of >√3. In Part I §1 of [the radius argument](all-twenty-radius.md), (iii) consequently needs only depth >2 for the square width proof: the endpoint triangle test needs depth >1 at each neighboring endpoint, the rim common-star test also needs >1 there, and the rigid far-apex comparison at the square center needs only depth >√3. Its reciprocal squares at unit neighbors therefore exclude a square at depth >3. In (iv) the remaining uses of the far apex at the simultaneous site and nearby sites need only >√3 there, and rim common-star tests at most >2. Thus no lit low occurs at depth >3. No purported elimination of the far apex for a **merely robust** 12 arm in that simultaneous-site argument is used.

Replace 2+√3 in the clearance of Part I §2 there by 3. The very same aperture k and two successive one-unit buffers give
                   R > 5 + √(23/4+2√3).
In particular **R=8.04** works. Part II is unchanged, so the numerical bound holds for arbitrary proper six-colorings of the real and real-algebraic planes and also gives uniform positive pose mass per palette in weak measurable samples as there.

## 4. A prescribed approaching hue

There is a stronger conclusion in the literal case. For **any** true triple L and any triple H meeting it in just k, every neighborhood of p contains a **k-labeled vertex** of a genuine unit equilateral triangle with palette H. This does not require the support of p to be exactly L.

Write L={1,2,k}, H={k,m,n}. Suppose no such k vertex occurs in an open ball about p. Use A=12, B=1k, C=2k literally. A genuine k guard in that ball still gives all the projected restrictions on its unit triangles, with 1,2,3 as the lows and H as the high block. In particular all true-wheel and moving-apex comparisons at B or C may translate into the **specified** high k. The receiving-wheel tests use genuine k approximations, as does the shift of §2 here. The crossed-guard test of [524287 part 6 §§6–7](524287-6-triangle.md) is needed only with guards from the B or C arms, so restrict that test to the closed hue k rather than the entire high block.

For the comparisons deriving a high near vertex instead of starting with a guard, one must check its label. Here are those checks, with the positions as numbered in [524287 part 6](524287-6-triangle.md).

* In the reverse ordinary switch of §2 there, the last small apex uses the high output near position 2 and the high choice on the X summand near position 1. Neither can be k. Indeed the forced blank charts have X,Y,X in some order of the two outer labels at the consecutive non-3 positions, one per projective axis. At each axis the B,C projections oppose. The switch is ordinary, off all the perpendiculars, so the fixed opposite signs give open exclusions of k about both limit positions by nonstraddling on the common k component. If the small apex is high it must therefore be k by properness, contrary to the local hypothesis. In using the summand choices, take genuine approximations with the other two vertices in their open color margins. Thus the same conclusion that the apex is low applies.
* In §5 there with A₁ pinned, x₀ is tested on a wheel about a genuine k approximating C. At x₁, k is excluded since b∈[210°,270°] and c=30° project strictly oppositely on q₁. With A₁ negative on a sequence, use the genuine k approximations of C and B in the two neighboring constructions, so both outer positions exclude k. In either case when the near apex h is in the high region it must be k on genuine poses, since the two exterior high colors are different and not k. The open high margins and arbitrarily small generic translations give the forbidden k vertex.

This proves the prescribed-hue statement. For example, at a point carrying all six true pair contacts among four named labels, fix any one k of them. Each of the seven pairs formed by the two outside labels together, or by one outside label and one of the other three named labels, occurs in genuine triangles whose k vertex approaches the point. Choose the other two members of the true triple among the named labels not used in the pair.
