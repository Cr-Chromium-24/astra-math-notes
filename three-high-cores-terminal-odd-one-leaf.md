# A terminal odd block and one opposing leaf force three high six-critical cores

*AI-assisted research note; independently checked, not peer-reviewed.*

**Theorem.** Let G be a finite seven-vertex-critical planar unit-distance graph on distinct sites with exactly two nonempty degree-six components, allowing unmarked geometric unit edges. If one low component has a sole or terminal odd-cycle block and the other has at least one leaf, the induced high graph H has at least **three distinct induced six-vertex-critical cores**.

Consequently the exactly-two-high-core case cannot be mixed leafless/leafful. Together with the previously frozen shape results, its two possibilities are now:
1. Both low components are leafless nonsingleton cacti, whose rich sites lie in the shared 12-position menu and whose total low size is at most 24.
2. Both low components have exactly two leaves and are nontrivial linear chains of bridges and internal triangles, with a bridge at each end. Neither can be a lone bridge.

The new theorem does not decide either residual case. It uses the audited existence of at least two high cores, the robust overlap theorem giving at most two distinct physical failed comparison triples if there are exactly two high cores, and the whole-block palette theorem. The argument is purely analytic.

## 1. One-leaf pinning to at most two exceptions

Let W be the target odd block and U a chosen collection of its non-cut lows (all sites of a sole block count as non-cut). A high pin is partial if it attaches by marked edges to some but not all of U; let X be the partial high set. Every u∈U has four high pins. Let B be the five pins of an opposing low leaf with center b.

For each w∈X\B, w's unit circle meets the distinct B-ring in at most two sites. Among its at least three remaining B sites some pair P is geometric nonunit. The independent triple P∪{w} is a failed comparison of the known type: testing a hue c absent from its open marked high-neighborhood and different from w's initial hue, recoloring P gives the other component a repeat and extends that component. If adding w makes a repeat at any target low, the target also extends immediately. Otherwise the c-bearing lists in the two target assignments differ by losing all attachments of w. Both bad list assignments' respective colors c are covered by disjoint whole original blocks. The first cover must choose W through a touched non-cut u∈U, and the second cannot; as no other blocks cover any non-cut site of W, all U would lose c. This contradicts the partial attachment of w. Thus every such triple fails, giving its previously proved local palette certificate.

Each w outside B gives a distinct triple (it is the sole site outside B), so under exactly two high cores we have |X\B|≤2. If there are two such w, then EACH has exactly one nonunit pair among the B pins not unit from it. Otherwise that w and its two different pairs give two triples of their own, plus one from the other w. With at least three B pins surviving, and at least three nonunit pairs among any four unit-ring pins, exactly three survive, and the other two B pins are the geometric contacts of w. The three survivors have unit graph a path of two edges, hence consist of three consecutive ±60° directions on Γ_b. The contacts form the complement of that consecutive triple in B. Since b and w are distinct common unit neighbors of the two contacts, in complex coordinates w is their sum minus b.

## 2. An odd cycle of length at least five

Choose four consecutive non-cut lows U along W. This is possible for terminal W of length at least five (remove the one articulation) and for a sole cycle. Each of the four low unit circles intersects Γ_b in at most two points, so B accounts for at most eight high-pin incidences with U.

If no high is universal on U, all 16 incidences involve partial sites X. The B portion contributes at most eight, and at most two sites outside B each contribute at most three. This gives at most 14, a contradiction.

Otherwise a universal high q exists and is unique, and all others see at most two U sites by common-circle codegree (two distinct high sites cannot share three low unit neighbors). The four U points on Γ_q are four consecutive hexagon directions: a reversal of a ±60° step would revisit a vertex. Among the six U pairs, the antipodal endpoints have no common unit neighbor besides q. The two pairs skipping a single path site each have their other common apex at that intervening LOW site: in directions 1,ω,ω²,−1 around q, 1+ω²=ω and ω−1=ω². Thus at most three pairs can have a common high beyond q; consequently at most three partial high pins can attach twice. But there are 12 non-q incidences and |X|≤5+2=7. If all partial pins count one incidence plus at most three extra, there are at most ten. This contradiction settles the long-odd-block case.

## 3. The triangle case: exact geometry on the opposite leaf ring

Choose the two non-cut tips u,v of a terminal triangle, or any two tips of a sole triangle. They have at most one actual shared high (the third low already occupies one common geometric unit apex). Thus their single-tip high set X has size six or eight. The B-ring meets each of the two tip unit circles at most twice, so |X∩B|≤4. As |X\B|≤2, equality is forced: |X|=6, B contains exactly four members of X, and there are two exterior partial pins w₁,w₂. Each tip sees two different B pins and the two tip pairs are physically disjoint. The two exterior pins attach to different tips, since the singles divide three per tip and B provides two to each. Both strictly outside B, they give exactly two distinct failed triples.

Normalize b=0, so all B pins are unit directions. By §1, each exterior w has exactly two contacts among B, leaving a consecutive three-site path as survivors. Their two contact sets are distinct, since the same two B pins cannot have b,w₁,w₂ as three common neighbors. Thus there are two different consecutive three-site subpaths of the B unit graph. On five points the internal unit graph is a forest of hexagonal paths; two distinct length-two paths require either a path of four and one isolated site, or five consecutive directions in one path.

An exterior w that is itself unit from b=0 cannot attach to a tip u having two B pins x,y. Indeed u=x+y by the two-apex formula (the other apex is b, and u is distinct from b). The unit condition |u−w|=1 would give another decomposition of the nonzero u into two unit vectors w and u−w. Uniqueness of the unordered decomposition forces w=x or y, impossible since it is outside B. This observation needs no inducedness: w might be a geometric missing pin at b, but it cannot have the target attachment.

**Five consecutive B pins.** Write them as 1,ω,ω²,ω³,ω⁴ with ω=e^{iπ/3}. The middle consecutive triple leaves contacts {1,ω⁴}, whose other apex 1+ω⁴=ω⁵ is unit from b, just ruled out. The two remaining possibilities are the hubs ±(1+ω), which are 2√3 apart. They cannot be unit from adjacent target tips on different sides, because the three unit segments through the tips would put their distance at most three.

**Four consecutive pins and one isolated pin.** Normalize them to B={1,ω,ω²,−1,r} where r is isolated in the internal unit graph. The only two consecutive triples leave hubs w₊=r+1, w₋=r−1. For a target tip u attached to w₊, its pair x,y∈B gives u=x+y and must satisfy |x+y−1−r|=1. We claim the only possibility is {x,y}={r,ω}:
- If r is one pin, the other must be a unit neighbor of 1 inside {1,ω,ω²,−1}, namely ω.
- If 1 is one pin but r is not, the other must be unit from r, against isolation.
- For the three pairs using neither 1 nor r, the candidate centers in |x+y−1−r|=1 are x+y−1=2ω², ω²−1, or ω²−2, respectively. In the first case the unit circle about 2ω² touches the unit ring only at ω², forcing r to be that existing pin. In the second the unique unit decomposition of ω²−1 forces r∈{ω²,−1}; in the third |ω²−2|=√7>2 makes the unit condition impossible.

By the reflection z↦−conj(z), the tip attached to w₋ must correspondingly use {r,ω²}. Both require r, contradicting their disjoint B pin pairs. This finishes the triangle and hence the main theorem.

## 4. Consequences for the residual shape

If one component is leafless and the other has a leaf, the leafless one is nonsingleton (the singleton theorem already forces ≥3 cores) and has a sole or terminal odd block: a multiblock leafless Gallai cactus cannot end in a bridge. Apply the theorem, excluding mixed.

If both have leaves, neither can have a sole or terminal odd block (each has an opposing leaf). A nonsingleton cactus whose every terminal block is a bridge has at least two leaves if multiblock; a sole bridge itself has two. Thus both have at least two leaves. The prior common-triple leaf theorem and odd-noncut-block theorem give exactly two leaves per side, no lone bridges, and both block-cut trees paths with only bridges and internal triangles. The both-leafless menu is the earlier separate theorem. No under-the-hood placement guarantee or full-plane claim is implied.

Proof dependencies: [two high cores](five-rings-two-low-cores.md), [robust overlap](three-high-cores-singleton.md), [local comparison triples](high-core-local-triples.md), [common-triple families](three-high-cores-many-leaves.md), [odd-block and chain reduction](three-high-cores-terminal-blocks.md), and [leafless candidate menu](two-high-cores-leafless-menu.md).
