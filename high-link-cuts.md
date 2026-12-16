# Boundary cuts for high support lists

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Take six disjoint open sets in the real plane, dense in union, each avoiding distance one. Write Fᵢ for their closures, S(p) for the list of the closed hues at p, Γ_p for the unit circle centered there, Hₘ for the closed set |S|≥m. A hue i at p is **witnessed** if Γ_p meets Fᵢ.

Call h∈S(p) **cuttable at p** if some neighborhood of p has no nondegenerate compact connected set common to all hues in S(p)∖{h}. A pair of labels of p is **active** if it occurs as the exact list throughout some open arc of Γ_p.

**Claims.**

1. H₄ is totally disconnected.
2. At every p of order |S(p)|≥4, any unwitnessed hue of p is cuttable.
3. Every hue at an order-five or order-six site is cuttable. At any site, a hue omitted by some active pair there is cuttable.

The second claim concerns all the remaining supports at the center, not just the absence of a hue along a single arc. It is useful when the center has four labels and a witness fill must avoid creating new fourfold points on the cut.

## 1. Two outside hues

The fourfold case is the unrestricted-list specialization of the [common-star obstruction](common-star-no-genuine-support-continuum.md): on the two remaining labels there is at most one edge. We give a short direct argument, including a version with one further hue absent near the whole rim. For related comparisons see [Sokolov–Voronov, §§4–5](https://arxiv.org/pdf/2502.01958) on straddling and six shifted changes under map hypotheses, and [Kooshi, SixRing, Orbit](https://github.com/kooshi/hadwiger-nelson/blob/main/Proofs/HadwigerNelson/Plane/SixRing/Orbit.lean) on witnessed four-cycles and outside palettes in the weak measurable model. Here we use only the open sets and their closures. No priority claim is intended.

Suppose K is nondegenerate compact connected and lies in every support of a set of labels A. Suppose that in a neighborhood of the union of Γ_p over p∈K the only available labels outside A belong to a fixed pair b,c disjoint from A. We prove this impossible.

Use [the elementary contact tools, §1](equal-four-1-contacts.md). In particular, distances from any point of a closed hue to a connected subset of that hue cannot strictly straddle one. Indeed approximate the point by open points and use connectedness; an open point cannot be a unit from a point of its own closed hue. This also excludes two same-hue points at the ends of a unit chord transverse to a through-arc of that hue at either end.

For all but countably many p∈K, every w∈Γ_p, except possibly on a single diameter, has distances to points of K both below and above one. To see this, if two nonparallel directions u,v at p fail, both squared excesses

                   |z−p−u|²−1,        |z−p−v|²−1

have fixed weak signs for z∈K. Choose signs making them nonnegative. Their signed gradients at p are independent. Every limiting unit secant of K at p has nonnegative projection on both gradients and hence strictly positive projection on their sum. The set of limiting unit secants is compact, so a rational vector has strictly positive projection on all of them. Thus p uniquely minimizes its linear functional on the portion of K in some rational open ball containing p. The vector and ball count only countably many such points. This is the rational-extremum argument for two transverse witnesses, here used for two failed strict brackets.

Choose p outside that countable set; K is uncountable by projecting distances from one point. Every w∈Γ_p carries b or c. Otherwise a ball about w uses only A. Pick q∈K distinct from p arbitrarily near p, a point of Γ_p in the ball off Γ_q, and perturb it slightly within the ball to give strict opposite comparisons to p and q. This excludes all of A by nonstraddling.

Consider simultaneous offsets of the six positions on Γ_p spaced by 60°. A dense open set of offsets has locally constant list memberships at all six positions, by deleting the relative boundaries of finitely many closed sets. At such offsets each position carries exactly one of b,c, alternating: neighboring lists are disjoint by the transverse chord. Both patterns occur by shifting 60°. Their closures cover the connected parameter circle and meet, so at some offset all six positions carry both b,c.

At least four positions strictly bracket K, hence two adjacent ones do. Each has a neighborhood in which all of A are excluded by the persistence of strict comparisons. Thus one position has exact list bc, which is robust there by connectedness of the robust graph (contact tools, §1). In other words there are arbitrarily near nondegenerate compact connected subsets of F_b∩F_c. The other position gives a ball meeting the first unit circle and using only b,c, contrary to the two-label ball test in the same section. This proves the obstruction.

## 2. Consequences for cutting

Apply §1 with any four labels as A to rule out a nondegenerate compact continuum in their intersection. The same holds in H₄, a finite union of such intersections: on a proposed continuum one intersection would have relative interior there and thus contain a nondegenerate subcontinuum by the compact-space observation of the contact tools, §1. On every compact disk H₄ therefore has a basis of relative clopen sets. This also gives total disconnectedness in the plane: use an interior clopen cut in a disk separating a point from the disk boundary and any specified second point in that disk.

Now take p of order four with unwitnessed h. A neighborhood of the compact circle Γ_p misses h. Thus for every sufficiently small ball around p, the unit circles centered in the ball all stay in that neighborhood. A common continuum in the three remaining hues in such a ball would violate §1 with just the two labels outside S(p) available in addition. This proves claim 2 at order four. At orders five and six the intersection of the remaining supports lies in H₄, proving both claims there. Finally an active pair cannot have common continua arbitrarily near p by the two-label ball test. This proves the last assertion.

For any nonempty finite family of cuttable targets at p, choose a sufficiently small closed disk admitting just the center labels. For each target h its closed bad set there is

                         ⋂_{i∈S(p)∖{h}} Fᵢ.

Their union in the disk is compact totally disconnected by the same finite-union argument. For arbitrarily small r>0 one can therefore choose an open patch Ω containing the closed r-ball around p, with closure in the open 2r-ball and boundary missing all these bad sets. Indeed within the compact part of the union in the closed 2r-ball, take a relatively clopen part containing its intersection with the closed r-ball and avoiding the outer circle. Adjoin the inner ball to that part and the outer circle to the remaining part. A sufficiently small open neighborhood of the first resulting compact set gives the required patch. The same construction avoids H₄ itself, or any locally compact cut obstruction of this totally disconnected form.

In particular, if every point of the cut can gain at most one label and any such gain belongs to that chosen nonempty family, this choice makes the boundary free of order |S(p)| after the change, using only the original center labels. No discreteness of H₄ or preservation of prescribed points is implied.