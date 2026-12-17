# Reciprocal heights: excluding a four-cycle in the five-site active graph

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Statement

Use the same [ordinary terminal sample](nonfull-edge-preparation.md) and definitions as in [the robust cut-vertex theorem](robust-articulation.md). At any order-five site Y:

* The active graph cannot contain a four-cycle.
* If the active graph is a three-edge path plus an isolated vertex, the two ends of the path are robust neighbors.

There is no assumption about an edge from Y to a high site. The assertions concern the prepared sample, not arbitrary five-sites before preparation.

## 2. The projection test

Translate Y to zero. If ij is active, take a closed nondegenerate interval of interior unit radii n in an exact ij arc. For x∈Fᵢ and z∈Fⱼ sufficiently near zero,
                   
                    (x−z)·n=0      ⇒      x=z

uniformly on this interval. This is the test of [active-pair deletion, §2](active-pair-deletion.md). Indeed for distinct x,z the circles Γₓ,Γ_z have a transverse intersection at (x+z)/2 + n√(1−|x−z|²/4), near the compact arc in a neighborhood permitting only i,j. All points of Γₓ there must carry j since a singleton i faces x. This gives a through-arc against the transverse witness z, impossible.

## 3. A forbidden configuration at a cut vertex

Suppose deleting h leaves robust components {a,c} and {b,d}, and that ab,ad,cb are all active. We derive a contradiction. By [the cut-vertex theorem](robust-articulation.md), in rotated coordinates the curves
                   
                x(y)=( f(y), y),      z(y)=(−f(y), y),
                f(y)=1−√(1−y²),

are covered near zero by a,c and by b,d respectively. This means at least one letter of the indicated group, with no restriction on extras.

On either branch of sign σ=±1 write X(u)=x(σ/u), Z(v)=z(σ/v), for large positive u,v. For each of the active cross pairs ij above there is a bounded closed interval Iᵢⱼ of **positive length**, possibly different on the two branches, such that for all sufficiently large u,v
                   
              v−u ∈ Iᵢⱼ     ⇒     not (i at X(u) and j at Z(v)).

Indeed take the compact radius interval in §2 avoiding horizontal radii. The slopes −n₁/n₂ of its perpendiculars sweep a nondegenerate interval. The slope of the chord between X(u) and Z(v) is
                   
                 σ(v−u) / [uv ( f(1/u)+f(1/v) )].

For bounded v−u the denominator tends uniformly to one, since f(t)/t² tends to 1/2. Choose Iᵢⱼ so its σ multiple is compactly inside the slope interval, then apply §2. The chord endpoints are distinct.

The letter a occurs for arbitrarily large u on at least one branch: otherwise c passes through zero on this entire circular arc, impossible against a transverse witness from its activation cb. Fix such a branch. Write I,J,L for I_ad, I_cb, I_ab. From a at X(u) the first interval forces **b** at every Z(v) with v∈u+I, since d is barred. By the second, a is then compulsory at X(w) throughout w∈u+I−J. Here differences denote all pairwise differences. Iteration gives a throughout
                   
                          u + N(I−J)

in the X parameter, where the sum uses N copies of the interval. It suffices to iterate a fixed finite number of times. Choose N so the resulting length N(length I+length J) exceeds |i₀−l₀| for fixed i₀∈I, l₀∈L. Start with a so far out that all parameters used in the N steps and one extra shift are above the uniform cutoffs; all increments are bounded.

The final interval has two parameters w,w′ with w+i₀=w′+l₀. At this Z parameter both d and b are barred, contradicting coverage. Thus the stated cut configuration cannot occur.

## 4. Consequences

Write the four-cycle in question as a,b,c,d,a and the remaining letter as h. The robust edges cannot cross between {a,c} and {b,d}, since all four cross pairs are active. Moreover ac and bd are robust: each of a,b,c,d is incident with two active pairs and must have robust degree at least two by [terminality, §3](nonfull-edge-preparation.md). Deleting h therefore gives exactly the forbidden configuration.

For a path d,a,b,c with h isolated, the same degree argument at a,b again gives robust ac and bd. If cd were not robust, deletion of h would again give exactly these two components with ab,ad,cb active. This proves the second assertion as well.
