# Polar order, absence of mixed triods and a metric budget for the actual two-protected-color interface

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 1 January 2027 (Beijing).

Fix one selector and the internally supplied reciprocal switch chart of *All side-support crossings are fresh; at most four opposite-protected contacts on a mixed continuum* §§1–4 (Crossings). There is a collective obstruction not seen by looking at one source circle: on a small target patch swept by an uncountable family of sources, one can order all double-fresh contacts along an actual arc by a single pole coordinate, including through arbitrarily many changes of fresh hue. A triod with such a contact away from its hub on each arm is impossible, and a Jordan curve is entirely of one fresh hue. There is also an upper, not merely lower, metric budget for disjoint double-ended links and their contact sets. A wild connected boundary need not contain an arc, and the fresh transitions forced in *Paired boundaries across pure circular bands and a linear lower bound for fresh interfaces* need not have double-fresh ends; these distinctions matter.

## 1. Polar tests and a finite collective obstruction

Write B=H_c∪H_d for the ordinary side supports, H_k,H_l for the two fresh ordinary supports, X=B∩(H_k∪H_l), and Z=B∩H_k∩H_l. These include the actual incident fresh edges in the relevant crescent; no edge or cell charge is inferred from ordinary membership alone. The source x in Crossings supports the two inverse poles of each z∈B with 0<|z−x|<2:

    q_±^x(z) = (x+z)/2 ± √(1−|z−x|²/4) R((z−x)/|z−x|).

Here R is fixed positive right-angle rotation; the poles are distinct on this open annulus, lie in S(x)∩S(z), and q₊+q₋=x+z. S(u) denotes the unit circle centered at u.

We recall the precise tests used below. If a connected T in this annulus lies in B∩H_k, each nonconstant pole footprint of T lies in S_l (the essential support, contained in H_l), is a circular interval of length at most π/3, and each point of T∩H_l projects to an endpoint of that interval. The same holds after exchanging k,l. This follows from the inverse rule F⊂S_k∪S_l and the same-hue point–connected sign law: a transverse unit neighbor z in the same ordinary hue as an open arc about q on S(x) would force z−q to be normal there, whence z=x or 2q−x, both excluded. It also follows that, for every z∈Z in the annulus, BOTH pole values lie in the closed nowhere dense subset

    N_x = ∂_{S(x)}(H_k∩S(x)) ∪ ∂_{S(x)}(H_l∩S(x)).

The whole Z in the annulus is zero-dimensional: z embeds via its two poles in N_x×N_x with continuous inverse by their sum. In particular Z contains no relative open interval of an embedded arc.

Here is the finite bound. If a connected T⊂B∩H_k contains three distinct sites u,v,w of H_l, then there are at most **12 distinct internally supplied centers** whose open annuli contain all of T, and the same holds with the fresh hues exchanged. For each such center the three plus-pole values are at most two endpoints (or one constant), so a pair coincides; the same holds on the minus branch. The two tied pairs cannot be the same, by the sum identity. They consequently have exactly one site h in common. The two poles p=q₊(h) and q=q₋(h) are distinct. If the other two sites are b,d, one pole belongs to S(h)∩S(b), the other to S(h)∩S(d), and x=p+q−h. For each of three choices of h there are at most 2×2 sums, independent of which summand is the plus pole. This proves the bound, even for cocircular sources. Thus a common annular patch for 13 sources already limits each such connected piece to **two** opposite-fresh contacts. No generic-position condition and no local connectedness of T are used.

## 2. A simultaneous set of ordered probes, with a uniform inverse estimate

Let z₀ be a target location for which an uncountable set of internally supplied centers lies in 0<|x−z₀|<2. Shrinking the family into a small source neighborhood and taking a target ball U at z₀, one may suppose all tested distances are uniformly away from 0 and 2. Indeed a countable cover of the open annulus by arbitrarily small relatively compact balls has an uncountable member. Locally each branch has a smooth real angle α(z)=arg(q^x_±(z)−x) in a single short chart, jointly in source and target, and the angle maps have a uniform Lipschitz constant L on U. Every polar branch and interval below is in its own fixed angular coordinates.

There is a neighborhood U and constants L,C such that for **any countable set of distinct nominated physical points** W⊂U one can choose finitely many such probes α₁,…,α_m, with the following three simultaneous properties:
1. Each individual α_j is injective on W.
2. For all z,w∈U, |z−w|≤C Σ_j |α_j(z)−α_j(w)| and |α_j(z)−α_j(w)|≤L|z−w|.
3. The constants and m≤5 can be taken independent of W, and hence of any later choice of countably many links inside U.

To see this, the exceptional pole locations p at which two distinct nominated points have a common unit neighbor form a countable set: each pair supplies at most two. Equality of their values under a branch requires its source x to lie on S(p) and the common pole to be p.

If no unit circle contains uncountably many of the selected centers, remove the countably many bad circles; this discards only countably many centers. At a surviving x take both probes. The sum identity and the Lipschitz estimate of the angle-to-point map on the unit circle give property 2 directly.

Otherwise retain an uncountable source subset on one S(p₀). Choose a condensation point of that subset inside the valid charts. At z₀ the two poles are distinct, so pick one branch e whose pole is not p₀ there. Shrink the target ball and source neighborhood so branch e stays uniformly away from p₀ throughout their closures, keeping uncountably many centers. Choose five distinct condensation points of this circular subset in the smaller source neighborhood, and five disjoint small compact source neighborhoods around them, each still meeting the subset uncountably. Such points exist since at most countably many points of an uncountable subset of a second-countable space are not condensation points. Each other exceptional circle meets S(p₀) in at most two points, so in each neighborhood choose one actual center x_j avoiding all exceptional circles other than S(p₀). All five branch-e probes have property 1; p₀ itself never occurs on the chosen branch.

For the inverse estimate put Q_j=q_e^{x_j}(z). At any z∈cl U, all five Q_j lie on S(z), and none equals p₀. A single Q can occur for at most two centers since those centers belong to S(Q)∩S(p₀). Thus at least three of the Q_j are distinct and noncollinear. The largest area of a triangle of the five has a strictly positive uniform lower bound by compactness, even allowing the five centers to vary independently in their respective compact neighborhoods on S(p₀). For w∈U, |w−q_e^{x_j}(w)|=1 yields

    | |w−Q_j|²−1 | ≤ C₀ |q_e^{x_j}(w)−Q_j| ≤ C₀ |α_j(w)−α_j(z)|.

with one uniform C₀. Subtract two such squared-distance tests (their values at z are all 1); this bounds |(w−z)·(Q_i−Q_j)| by C₀ times the maximum angle change. Two independent differences from the area-controlled triangle now give property 2. The circular-source alternative is essential: removing every bad circle without this case split could remove every source.

## 3. Exact complementary intervals on an arc; cycles and branching

For a compact arc γ⊂X∩U with two distinct endpoints in Z, write D=γ∩Z. The complement in γ consists of at most countably many open interval gaps; their closures each have distinct endpoints in D and lie entirely in one of B∩H_k, B∩H_l. Indeed outside D the fresh label is locally unique relative to X, hence constant on a connected interval. The set D is compact and zero-dimensional. Nominate both endpoints of γ and of every gap. One may do this at once for any countable collection of arcs, and include any countable set of further marked sites as well.

For each good probe, the closed image of each gap closure A is **exactly** the interval between the two distinct endpoint values. The moving footprint is an opposite-hue interval by §1; each of the endpoint pole values must be on its boundary, so they are its two ends. Its open angular interior contains the projection of **no** physical Z site in U. Indeed its circular interior is an ordinary open subarc of the opposite fresh support, and a Z site carrying that hue cannot have its transverse unit pole there. The open interval is therefore a complementary interval of α(D) with endpoints in α(D). We do not need to identify it as a gap of the larger nowhere dense set N_x. Open image intervals of any two nominated gaps, even from different curves or test sets, can overlap only if they coincide: no marked endpoint can lie in the interior of the other. Coincidence in turn requires the same **two physical endpoints**, by injectivity on the nominated points.

It follows that every α is strictly monotone on D along the arc. Gap endpoints and terminal endpoints are dense in D. On this set a reversal at three ordered marked sites u,v,w would put an open range between α(v) and both outside values. Choose a value there outside N_x. The two subarcs from u to v and from v to w both take this value inside gaps; those two different gaps would have equal endpoint pairs, impossible on an embedded arc. This proves strict order on the dense marked set. Continuity gives weak order on all of D; equality between distinct members would collapse the ends of at least one nonempty gap between them. The assertion is strict on D, not that the original curve is monotone inside each individual gap. In particular the image of the entire curved link is bounded by its two terminal values.

Two consequences hold without a bound on the number of changes of fresh hue.

* An embedded triod in X∩U cannot have a Z site on each arm strictly away from its hub. If the hub is not in Z, the three initial branches to their first Z sites are in one ordinary fresh hue and attach three distinct contacts to a connected piece, contrary to §1. If the hub is in Z, truncate at one marked site on each arm. Nominate the four sites and all gaps of the three arcs simultaneously. At least two arms project across a common nonempty open interval on the same side of the hub value. At a value outside N_x both have a gap there; coincidence would identify both endpoints of two gaps in arms meeting only at the hub, impossible. This includes Cantor alternation all the way into the hub.
* Every embedded Jordan curve J⊂X∩U is contained wholly in one ordinary fresh hue, with at most two sites in the other. If |J∩Z|≤1 then its complement on the circle is connected (the case J⊂Z is impossible). If |J∩Z|≥2, nominate all circular gap endpoints. For one gap and the complementary closed arc, test a value strictly between the gap's endpoint projections outside N_x. Both portions must meet it, in two gaps with identical physical endpoint pairs. On a circle this is possible only when there are exactly two Z sites and the two complementary gaps share both endpoints. If those gaps had different fresh hues, their common nonempty open image interval would be an arc in both fresh supports. A site of either moving gap mapping into it would have a unit neighbor transverse to a same-hue subarc, impossible by §1. Thus the two gaps have the same fresh hue. A loop contained in one fresh support is not excluded.

## 4. A local metric upper budget without a perimeter hypothesis

For any ball B(y,r) contained in U and any countable collection of pairwise disjoint compact double-ended links inside X∩B(y,r), one has

    Σ_ν diam(T_ν) ≤ C₁ r.

Here a link is either (i) any embedded compact arc with two distinct Z endpoints, allowing arbitrarily many fresh-hue changes inside, or (ii) any compact connected set entirely in one fresh hue with two distinct Z sites, with no arcwise-connectivity assumption. This bounds diameters, not the full interface length within every link.

Nominate all terminals and all arc gaps simultaneously. In case (ii) the nonconstant interval on each good probe is exactly bounded by the two marked values by §1, just as for one arc gap. For each probe the full image ranges of pairwise disjoint links have disjoint open interiors: if two overlapped, a value in their common interior outside N_x would be hit in an arc gap or a monochrome interval of each. Coincidence of the associated open intervals would identify both physical endpoints across two disjoint links. Hence the sum of image widths for this probe is bounded by its total range on B(y,r), at most 2Lr. The inverse estimate in §2 gives diam(T_ν)≤C Σ_j width_j(T_ν); add and use m≤5. The same proof bounds a finite family and its constants are independent of it. It rules out infinitely many disjoint macroscopic double-ended links, even in the presence of infinitely many tiny links or unbounded pure-hue boundary length.

A further consequence concerns actual contact sets. Let Y be ANY subset of X∩B(y,r) and decompose Y into its ordinary **path components** (paths must stay in Y). The path components P with at least two distinct Z sites are at most countably many. Their contact sets Z∩P are each bi-Lipschitz equivalent to a bounded subset of the real line, and

    Σ_{P: |P∩Z|≥2} H¹(P∩Z) ≤ C₂ r.

No asserted bound here includes contacts in components meeting Z just once. To see countability and Σ diam(P∩Z)≤2C₁r, take any finite list of components and in each join two of its Z sites at more than half its contact diameter by an embedded arc there (a path between distinct points in a metric Hausdorff space contains an arc between them). These arcs are physically disjoint, so the preceding bound applies. Positive contact diameters are thus countably summable.

For a fixed such P, take a countable dense list W₀ in D_P=P∩Z, beginning with two distinct points. It lies on an increasing union of compact arcs in P with endpoints in W₀: start with an arc between the first two. For a new list point outside the current arc, take an embedded arc from it to the old arc and stop at first contact (the old arc is compact). An interior attachment would form the triod of §3 with three distinct Z terminals. Thus it can only attach at an endpoint and extend the arc. List points already on the arc need no addition. Nominate all gaps of this countable family of nested arcs together with W₀, and take the probes of §2. Every α_j is strictly monotone on their marked contacts, with a consistent orientation once the first two sites are fixed. Therefore signs ε_j can be chosen so that on W₀, and by continuity on D_P, the scalar G=Σ ε_j α_j obeys

    |G(z)−G(w)| = Σ_j |α_j(z)−α_j(w)|,   |z−w|/C ≤ |G(z)−G(w)| ≤ mL|z−w|.

This proves the embedding, and bounds the Hausdorff one-measure of D_P by C·diam G(D_P)≤CmL·diam D_P, also for outer measure if needed. Together with the diameter sum it proves the displayed estimate. In particular these contacts are countably 1-rectifiable (the inverse on a subset of the line is Lipschitz and extends coordinatewise to a Lipschitz planar map on its interval hull). This statement is about the path components in the specified patch; a path leaving the patch is not being tested.

## 5. Scope for the switch residual

In a perfect-source subchart a strictly interior point of a fresh crossing from *Paired boundaries* near a chosen internally supplied center lies in such a common annular patch whenever the neighboring internally supplied centers there are uncountable. Sections 2–4 use precisely that additional abundance, whereas §1 needs only the stated finite set of centers. All arguments take place on one actual selector; no regularity or finite perimeter of its entire interface, countability of its ordinary components, or conservation of an auxiliary charge is used.

The earlier lower budget gives continua on the boundary of an exclusive phase with at least one fresh incident hue throughout. They need not be arcwise connected, nor have two contacts carrying BOTH fresh hues, nor have their contact-to-contact paths inside one tested ball. One-ended or single-hue interfaces can have large length or pathological connectedness. Thus the new upper and old lower do not yet bound the same object by conflicting quantities. A contradiction on all charts, and the six-color question on the plane, remain open.
