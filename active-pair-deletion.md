# Deleting an active pair: a two-sector preparation

Working mathematical manuscript. Hand proof. Not peer reviewed.

## 1. Statement and model

Take six disjoint open sets in the Euclidean plane with dense union, each avoiding distance one. Write Fᵢ for their closures, S(p) for the labels present in these closed sets at p, Hₘ for the closed locus |S|≥m, and Γₚ for the unit circle centered at p. The open sets need not exhaust the plane. A closed link is a pair of points at distance one with a specified common label in their lists.

Two distinct labels of S(p) are **robust** at p if every neighborhood of p contains a nondegenerate compact connected subset common to their two closed supports; attachment to p is not required. This defines a graph on S(p). A pair Q={a,b} of its labels is **active** if some open arc of Γₚ has exact list Q. We shall use both the robust graph and its induced subgraph on S(p) minus Q.

For each interior radius n of such an active arc, sufficiently small opposite open punctured sectors about the two tangent directions ±Jn at p (J is positive quarter-turn) miss both a,b. In each sector every list lies in one fixed component of the induced graph, as verified below.

**Rule.** At each p of order m=|S(p)|≥4 and for each activated pair Q and interior radius n, every component of that induced graph is represented by one of the two sectors. In particular, it has at most two components. If it has two, those components occupy different sectors, for every such n.

**Local theorem.** A failure of the rule admits an arbitrarily small change of open sets which preserves the model, creates no new closed link, and clears Hₘ on the entire closed patch, using only the old center labels. In particular the rule holds in any fixed sample forbidding these local changes. The construction transfers a whole missing component to two possible targets, not necessarily one source label to one target.

**Replacement theorem.** Starting with any sample as above, there is a sample satisfying the rule simultaneously at all the indicated points and pairs, with closed links contained in the original ones. The proof in §5 uses these moves alone. No individual site, label list, or high-graph component is asserted to survive; the starting sample need not itself satisfy the rule. This result is a preparation statement, not a nonexistence result for six colors.

## 2. Tools

We recall the basic comparisons with short proofs. A point in an open hue cannot have a unit witness in its closure, by translating both ends to approximate that witness by an open point. The interiors of the six closures are still proper and disjoint (use density of each original open set in its enlarged one and a common small translation). Thus singletons are genuine in this sense. From any closed point of a hue, distances to a connected subset of the same closed hue cannot strictly straddle one: approximate the point by open points and apply connectedness. Hence a through-arc in a hue bars a transverse unit witness at its interior point, by strict first-order comparisons to the two sides.

The robust graph is connected at every point, as proved in [the contact tools, §1](equal-four-1-contacts.md). Its edge loci are closed by definition. A ball meeting Γₚ and using only a,b precludes robustness of ab at p: from a sufficiently close common continuum take two distinct points; the unit circle of one meets the ball in points not unit from the other. Perturb one such meeting point slightly to get a strict bracket, excluding both labels. In particular Q is locally nonrobust.

Translate p to zero. Fix n as above. Two points of the open Q arc bracketing n give opposite strict comparisons to all sufficiently close nonzero displacements in the two tangent sectors, so those sectors miss Q. Shrink near zero to admit just the center labels and exclude all robust edges between different components of the induced graph. At any point whose list misses Q only one component is represented, by connectedness of the robust graph there. On a connected set of such points the component is constant, since the alternatives are disjoint relatively closed sets.

We will also use a projection comparison. Sufficiently near zero, two points in Fₐ and F_b respectively with the same projection on n must coincide. Otherwise their unit circles intersect transversely near n, since the joining segment is perpendicular to n. There is a ball at this intersection using only a,b, by the exact list at n. On the first circle b is compulsory there, since a alone would be a singleton facing its own label. This gives a through-arc against the second center, impossible.

## 3. Projected targets

Suppose a component G is missing from both tangent sectors. Use orthogonal coordinates (c,t) along n,Jn. In a sufficiently small closed rectangle

                     |c|≤δ,      |t|≤h

with δ sufficiently small compared with h, the top and bottom are in the sectors. Make all the comparisons of §2 valid in the rectangle. On c=0 only the origin can carry a member of G.

Call a point **internal** if its entire list belongs to G. This is open in the plane. On a line of fixed c containing an internal point in the open rectangle there is at least one Q occurrence in the rectangle on each side of that point. Indeed the top and bottom lack G, and a connected segment missing Q cannot change component. By the projection comparison, the two distinct occurrences imply that only one member of Q occurs anywhere on that segment of the vertical line in the rectangle. Call it q(c). This assignment is locally constant on the open set of projections of internal points in the open rectangle: the other member is absent on a compact segment, so absent on nearby segments.

For d=a,b let B_d be the closure of the internal points in the open rectangle assigned d. Work in a strictly smaller neighborhood of the origin. These two closed pieces cover the union of the closed supports in G there: each original open point of G is internal and these open points approximate the whole union. The pieces lie in that union. Crucially,

* a point of B_d which is not internal already carries d;
* an internal point is in only its assigned piece.

For the first assertion a noninternal point of the union must carry Q by §2. Approaching it by internal points of target d and taking a subsequential limit of Q occurrences on their vertical segments gives a point in d on the same segment. If the given point carries the other Q label the two points must coincide, proving the assertion in every case. The second follows from local constancy. In particular pieces can meet only at points already carrying both targets. This addresses a possible collapse of the two projected occurrences at a change of target.

## 4. Clearance, the closed cut and the successor

For each d there is a small ball about the origin where no point of B_d has a unit witness in the original open hue d. If not, take points approaching zero in the piece with open witnesses zⱼ tending, on a subsequence, to z∈Γ₀. Each Γ_{zⱼ} misses the entire closed d support, hence the origin. On its connected short arc inside a fixed small ball about zero, membership in B_d is both closed and open: by §3 a point in the piece there is internal, with locally constant assignment. Hence the whole arc belongs to B_d. Its limit contains a through-arc on Γ_z at zero in the union of G. That arc cannot be tangent to c=0, since both tangent sectors miss G. If transverse, each approximating arc crosses c=0 near zero, again impossible since the origin is the only G point there and is avoided. This proves clearance.

Choose an open patch Ω containing a ball of radius r about zero, with closure in the concentric ball of radius 2r, diameter less than one, and inside this common clearance neighborhood. Require that its boundary avoid the old Hₘ. This is possible for arbitrarily small r. Indeed locally Hₘ lies in Fₐ∩F_b since only the m center labels are admitted. Its compact intersection with a sufficiently small closed disk is totally disconnected by local nonrobustness. Such a compact set has a basis of relatively clopen sets (the compact component argument in [the contact tools, §1](equal-four-1-contacts.md)). In the closed disk of radius 2r separate the Hₘ points of the closed r-ball from those on the outer circle by a clopen partition of the compact Hₘ part. Adjoin the respective inner ball and outer circle to the two compact parts, then take a small open neighborhood of the first compact set whose closure avoids the second and stays inside radius 2r.

Remove the closed patch from the original opens in G. Transfer their old open points inside Ω to their assigned targets, leaving all other opens in place. The assignments are locally constant there; the new sets are open, disjoint and dense in union (the patch boundary is nowhere dense). Properness follows from clearance and diameter. All changes of supports are in the closed patch, and any gain of d is in B_d. Such a gain is at an old internal point by §3, and it is the only possible gain there. There is no new closed link. Indeed a new d point with a closed d witness must have an old witness by diameter. Approximate the witness by original open d points and translate the new point by the same small displacements, remaining internal of the same assignment, contradicting clearance. This also works on the patch cut.

Inside Ω the G labels vanish. On the boundary any increase occurs only at a list contained in G and adds at most one label. Since at least one other component is present in the tangent sectors, |G|≤m−3. Thus the entire closed patch is Hₘ-free afterward. All ranks Hⱼ for j≥m, and their labeled versions Hⱼ∩Fᵢ, decrease weakly. We make no corresponding monotonicity claim for lower ranks in a single such change.

## 5. Standalone simultaneous replacement

For completeness we give the rank argument for this move family alone, in the form of the marked-link preparation method. Use ranks H₆,H₅,H₄ in decreasing priority, and the literal open sets (no enlargement during the construction). At a successor make any available move, of rank Hₘ at its center as in §4, with r<1. At a countable limit retain the opens where they have locally stabilized on a preceding tail, with those stabilized values. Thus an open ball missed by all patches on a tail remains unchanged there through intermediate limits.

Here are the induction details. At each stage:

1. Only finitely many preceding patches of radii r bounded below by any fixed positive constant meet a given bounded region.
2. Closed links decrease globally. On any open ball and interval of stages free of moves of strictly higher priority than Hₘ meeting the ball, Hₘ and each Hₘ∩Fᵢ decrease there.
3. At a limit, the locally stabilized locus is dense and each limit support membership at a point held at that point on a preceding tail.

Successor monotonicity is §4. At a limit λ first prove 1, descending from H₆. If infinitely many moves of a given rank of radii ≥ε meet a bounded region, take an increasing sequence of their stages with centers tending to w, of supremum μ≤λ. Work below μ. Exclude higher ranks near w on a tail one rank at a time, highest first. A sufficiently late move of the sequence clears each rank under consideration on a fixed ball about w by nesting. Once still higher moves are absent there, previous monotonicity keeps it empty before μ. A move of that rank reaching a smaller ball must have a positive minimum radius, since its center is outside the first ball; pass the finitely many such moves by the already established higher-rank case of 1. After all higher ranks have been excluded the same clearance of the sequence's own rank precludes further centers near w. This proves 1.

Near any point w one may now descend the ranks. On a tail excluding higher moves, failure of membership in the current closed rank gives a rank-free neighborhood by previous monotonicity up to but not including λ. Use 1 as above to pass moves of that rank reaching a smaller neighborhood. Thus either w has a neighborhood free of all moves on a tail, or w survives throughout a tail in a rank Hₖ there with no higher moves meeting the neighborhood. Stabilization is dense by the same finite descent on any initial ball: shrink at each step to avoid the current closed rank, nowhere dense since contained in the nonsingletons. Retained opens are disjoint and proper by simultaneous local stabilization at any proposed conflicting points.

It remains to prove support retention at a survivor w. Suppose label d is absent at w at a stage on its surviving tail. It stays absent there up to λ by prior labeled-rank monotonicity. Choose a neighborhood initially free of d at that stage. Descend from Hₖ through H₄, shrinking the neighborhood so all preceding higher-priority patches **since that stage** whose centers carry d miss it. At the start this is true already. At the current rank Hⱼ, no point of Hⱼ∩F_d can first appear there before λ. Moves of this or lower priority preserve that labeled rank, and any higher-priority patch reaching the neighborhood omits d throughout its closed patch before and after, with other points untouched. At an intermediate limit, prior 3 gives all requisite finitely many labels on a common preceding tail. Thus there are no such Hⱼ centers carrying d there. Only finitely many patches of that rank with d at their centers reach a smaller neighborhood by 1. Each closed patch misses w, since it cleared Hⱼ on its entire closure and w survived in Hₖ⊆Hⱼ. Shrink past them. At the end no move can add d in the remaining neighborhood, and the literal limit opens cannot introduce it either. This proves absence at the limit, hence 3.

A limit link therefore held on a common preceding tail and so was present earlier by induction. Similarly a limit membership in a rank or labeled rank uses finitely many labels, giving 2 at the limit on any ball as specified. This completes the induction.

If moves continued through all countable ordinals, the highest closed rank could strictly decrease only countably often by second countability, and every move of that rank strictly decreases it. Beyond the countable supremum of these stages apply the same reasoning to the next rank, then the last. This is impossible. The terminal sample therefore satisfies the rule everywhere. This proof does not require any numerical palette bound or imply preservation of any particular configuration.

---

**Publication note.** This AI-assisted hand proof has not been peer reviewed. For related angular and boundary constraints, see [Sokolov–Voronov, *On the chromatic number of the plane for map-type colorings*](https://doi.org/10.1016/j.disc.2026.115321) (locally finite map-type colorings) and [Kooshi, *FS124: the unit arc*](https://github.com/kooshi/hadwiger-nelson/blob/main/plans/FS124-derivation.md) (local witness and straddling geometry in weak colorings). Those references provide context; the scope and dependencies of the present argument are stated above.
