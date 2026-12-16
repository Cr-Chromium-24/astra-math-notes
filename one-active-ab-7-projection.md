# A projection onto a binary sector and the mixed passage exclusion

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand argument; not peer reviewed.

## 1. A local projection test

Use six disjoint open sets in the Euclidean plane, with dense union, each avoiding distance one. Write Fᵢ for their closures, S(z) for the supported labels and Γ_z for the unit circle. Call a pair robust at z when every neighborhood contains a nondegenerate compact continuum common to their two supports. The robust graph on S(z) is connected and its edge loci are closed; use [the contact tools, §1](equal-four-1-contacts.md). A singleton list is genuine upon enlarging each open to the interior of its closure, and has no unit witness in that closed support. A through-arc in one label forbids a transverse unit witness at an interior point by nonstraddling, as in [the local rules, §1](dual-four-six-1-rules.md).

Take unit neighbors Y,X, a label k at X and two different labels q,g at X other than k. Assume:

* at X all robust neighbors of k belong to Q={q,g};
* a line through Y transverse to Γ_X at Y has a punctured neighborhood of Y on the line lying in open regions of the plane with lists contained in Q;
* on Γ_Y, in a neighborhood of X, no nondegenerate arc carries k throughout.

Then there exist [supported-interface data, §1](dual-four-six-2-local-moves.md) for source k at X with targets in Q. Thus these three conditions cannot hold if k has two nonparallel unit witnesses at X and the supported-interface prohibition is in force there. The existence of the data does not require prior knowledge that the closed k component through X is trivial.

### Proof

Shrink about X so that any nonsingleton list carrying k must also carry q or g, by closedness and connectedness of the robust graph. Parametrize the line by w(t) with w(0)=Y. A small neighborhood of X is foliated by the arcs of Γ_{w(t)} near X: use coordinates

                         z(t,s)=w(t)+e_{a+s},

where e_a=X−Y and e denotes the unit vector of the indicated bearing. This is a local diffeomorphism at (0,0) since the line is transverse to Γ_X. Work in a sufficiently small coordinate rectangle.

On a fixed level t≠0, no two **distinct** points of the level can carry q and g respectively. Indeed if z,z′ did, the arc of Γ_z through w(t) in the Q-only region must carry g throughout (a singleton q would face z). But z′ is a transverse g witness at w(t), since the two nearby radii are distinct and not antipodal. This is impossible.

Choose small s₋<0<s₊ so that z(0,s₋),z(0,s₊) both lack k, by the arc assumption. Shrink the t range so that the two ends at s₋,s₊ always lack k. Keep this compact rectangle. On each level consider the points of singleton list k. These form an open set of the level, empty at t=0. Each interval component has two distinct endpoints in the interior of that level, each with a nonsingleton list containing k, hence q or g. By the level comparison, both endpoints have the **same** member of Q, and no point on that level has the other member. Assign that common member as the target of the interval.

Let B_d for d∈Q be the closure in the rectangle of all singleton k points assigned d. These compact sets lie in F_k and cover F_k in the rectangle interior by density of the original open k points in their support (such open points have singleton list). We check the interface conditions before restricting to a sufficiently small closed disk around X in the rectangle interior.

For b in B_d use a sequence of the assigned singleton points tending to it, and pass to limits of both endpoints of the corresponding intervals. These limits lie on the level of b and both carry d.

* At a singleton k point b the level is nonzero, and its own interval has two distinct endpoints with its assigned target. The level comparison forces d to be that target. Hence pieces with different targets can meet only at nonsingletons.
* At a nonsingleton b of nonzero level, q or g is present. If d were absent the other would be present, contradicting the comparison to an endpoint limit, necessarily distinct from b.
* At level zero the intervals between the approximating singleton points and their endpoints lie in F_k. Thus in the limit any endpoint different from b would give a nondegenerate k arc on Γ_Y, contrary to assumption. The endpoints therefore limit to b, so d is present there as well.

This proves all the required data after restriction to the disk.

## 2. Application to the mixed edge

Use exactly the fixed-sample hypotheses, Y,X, sole active pair P at Y, complementary pair Q=qg and outsiders k,m of [the mixed-edge theorem](one-active-ab-mixed-edge.md). The two common unit neighbors are a low single U with list kP and a low double V containing k,m. Then

**m cannot pass through V on Γ_X.**

Suppose m passes through. The other designated passage, k through U, is known by [Part 5](one-active-ab-5-common-passage.md). By [Part 1 §§2–3](one-active-ab-1-q-frame.md) the only robust neighbors of k at X are q,g: both k links to P and km are active. In particular k has two nonparallel unit witnesses. In the coordinates Y=0, X=e₀, U=e₆₀, V=e₃₀₀, the pair P passes through W₄=e₂₄₀ on Γ_Y. This gives opposite open punctured tangent sectors about Y at 150 and 330 degrees admitting only Q. Their middle line is transverse to Γ_X at Y.

Finally [Part 6 §1](one-active-ab-6-detached.md) rules out k in generic slots on Γ_Y sufficiently near X, exactly the third hypothesis of §1. This invokes the preceding opposite-sign exclusion also at rotated edges on the same component. It is not merely the conclusion that the k component through X is trivial: that alone would not exclude arcs away from X.

We now have the forbidden supported-interface data at X by §1. This proves the assertion, with no change of sample or choice of new component. The remaining possibility is a failure of m passage at the double primary; it is not addressed here.