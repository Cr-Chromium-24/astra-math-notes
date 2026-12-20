# Odd low blocks versus two opposite leaves, and the final linear-chain residual

*AI-assisted research note; independently checked, not peer-reviewed.*

Let G be a finite seven-vertex-critical planar unit-distance graph with exactly two nonempty degree-six components, permitting unmarked geometric unit edges. Suppose the high graph H has exactly two induced six-vertex-critical cores. Use the prior robust certificate theorem: there are at most two different physical failed comparison triples, because each distinct triple would have pairwise pin-overlap at most two with any other. We prove:

- A low component with at least two leaves cannot face any opposite odd block having **at least three non-cut lows**, or an opposite terminal/sole triangle. Here “non-cut” means belonging just to that block, so all vertices of a sole odd cycle count.
- If both low components have at least two leaves, both have exactly two, neither is a sole bridge, and each is a **linear chain of bridges and internal triangles**, with a bridge at each end.

These are structural restrictions under exactly two high cores; they do not exclude a pair of such chains.

## 1. Partial high pins versus two opposing leaves

Let W be an odd block C on one side, and select a set U of at least two of its non-cut lows. Each u∈U has internal degree two and four high pins. Let X be all high sites attaching to some but not all U, using the actual marked edges. For any high w∈X and any independent nonunit pin pair P of one opposite low that is geometrically independent from w and distinct from it, S=P∪{w} is a failed comparison triple. Indeed recoloring P to a permissible hue σ would extend its component; if adding w as well does not create a repeat in the target C, it removes σ availability at exactly the target neighbors of w. In a bad target coloring whose lists have degree sizes, the σ-bearing sites are unions of whole original blocks (audited Gallai palette lemma). A touched non-cut site in U forces W into the first cover and out of the second, so ALL non-cut sites then lose σ. Since w misses some U this is impossible. The arguments of the palette theorem give the same conclusion even when σ was used elsewhere in the high graph, as long as the compared hue initially differs from w's hue.

Fix any opposite leaf B5. For w∈X\B, at most two B pins are unit from w, so at least three survivors contain a geometric nonunit pair P. Thus each distinct w outside B gives a distinct failed triple, having exactly that one member outside B. It follows that |X\B|≤2. With two opposite leaf rings B₁,B₂, their physical overlap has at most two pins (distinct ring centers), so

    |X| ≤ |B₁∩B₂| + |X\B₁| + |X\B₂| ≤ 2+2+2=6.

When equality holds, necessarily |X∩B₁|=|X∩B₂|=4 and the two four-subsets together cover all X. Indeed each sees ≥4 X, and their intersection cannot exceed two; if either saw ≥5, the sum would exceed six plus two.

## 2. Three non-cut lows are already enough

Choose U={u₁,u₂,u₃}. There are 12 high-pin incidences. If no high pin attaches to all three, each meets at most two U, and all are in X. Thus equality |X|=6 holds, each of its six sites hitting exactly two U. On a ring B of either opposing leaf, the four members of X would then contribute eight U incidences. But its unit circle meets each of the three U unit circles in at most two points, totaling at most six. This is impossible.

Otherwise there is one universal high q at the three U lows, unique by unit codegree. There are nine other incidences to distribute among |X|≤6. At most three other highs can hit two of U, since each low pair already has q as a common unit neighbor and allows at most one other. Therefore |X|=6, with one shared high h_ij for each U pair and one private high p_i for each u_i (the counts exactly exhaust each low's four pins). In complex coordinates the two unit-circle apices of u_i,u_j are q and h_ij, so h_ij=u_i+u_j−q.

An opposing leaf ring B contains four sites of X. It cannot contain all three h's (their U-incidence total six and any fourth contributes another); it cannot contain no h (only three p's). If it contains one h, it contains all three private p's. If it contains two h's, they meet at some u_i, and it must contain the two private pins from the other two lows, because B can intersect Γ_{u_i} in at most two places. If both B₁ and B₂ contain two h's, each ring has two such pins through some u_i and its center is the other unit apex

    b = h_ij + h_ik − u_i = u₁+u₂+u₃−2q.

This makes their centers equal, impossible. Both cannot contain just one h, since their union must cover all six X. In the mixed case relabel so B₁ contains h₁₂ and all p's. To cover the other hubs B₂ contains h₁₃,h₂₃ and p₁,p₂. The two pairs at u₁ and u₂ give its same center as

    b₂ = h₁₃ + p₁ − u₁ = u₃−q+p₁,
    b₂ = h₂₃ + p₂ − u₂ = u₃−q+p₂,

contradicting the distinct private sites p₁,p₂. This rules out every odd block with at least three non-cut lows opposite two leaves.

## 3. Terminal or sole triangle

Choose its two non-cut tips u,v (any two in a sole triangle). Each has four high pins; they share at most one actual high because the third triangle low is already one of the two common unit apices. Hence the set X of pins attached to precisely one tip has 6 or 8 members. By §1 it has six, so the other common apex is an actual shared high. Neither geometric common unit neighbor of u,v belongs to X: they are the third low and that shared high. Thus X splits into two disjoint three-site sets on adjacent-center unit circles, with none on both. For each opposing leaf ring B, |X\B|=2, each outsider produces a failed comparison triple by §1, and these two triples must be the same fixed physical triples across all B. In particular each outsider gives exactly one surviving nonunit pair as in the bridge-plus-two-leaves calculation.

These are precisely the geometric hypotheses of the frozen `[three high cores bridge two leaves](three-high-cores-bridge-two-leaves.md)` contradiction from the paragraph normalizing the two target sites to 0 and 1 onward. There the rest uses only: adjacent centers, six singles split three per tip with none on both geometric rings, opposing five-pin rings, exactly one surviving nonunit pair per outside single, and at most two global failed triples. It does not use the target low lists again. For clarity, the identities in that calculation label the two opposing B's X parts as {x₀,x₂,y₀,y₂}, {x₀,x₁,y₀,y₁}; their two fixed triples must be {x₁,x₂,y₀}, {y₁,y₂,x₀}, since a surviving nonunit pair cannot have both ends on one tip ring and still admit a high middle in B (the tip and B center would already be the two common apices). Writing target lows as 0,1 gives x₁+x₂=y₀−x₀ and {y₁−1,y₂−1}={−x₁,−x₂}. Unit cross matches between the adjacent tip rings preserve directions, so x₁,x₂ each must hit x₀ to have its two required B contacts. Then x₁+x₂=x₀ yields y₀=2x₀, |y₀−1|=1 and x₀=1, impossible. Thus terminal or sole triangle also contradicts exactly two cores.

## 4. Shape of the surviving both-many-leaves case

By the separate two-common-triples leaf theorem, if both low components have at least two leaves then each has exactly two under exactly-two-high-core hypothesis. By the lone-bridge-plus-two-leaves theorem neither is a sole bridge. Every terminal block must be a bridge: a terminal odd cycle is either a triangle, excluded in §3, or has at least three non-cut lows, excluded in §2. Thus the block-cut tree of each component has exactly two leaves, corresponding to its two terminal bridges. A finite tree with exactly two leaves is a path. Every internal odd block consequently has exactly two cut vertices, so an odd cycle of length ≥5 would have at least three non-cut lows, forbidden by §2. The only allowed internal blocks are bridges and triangles.

This is a structural restriction in the exactly-two-core, both-at-least-two-leaves branch. No assertion of disjointness of high cores or full-plane colorability is made.
Background: [two high cores](five-rings-two-low-cores.md), [selection](two-ring-pair-threshold.md), [no mandatory triple](five-rings-no-mandatory-triple.md), and [robust overlap](three-high-cores-singleton.md).
See also [the common-triple families](three-high-cores-many-leaves.md).
