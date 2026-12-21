# Universal leaf keys never cross, excluding any pure three-bridge low path

Related notes: [chain structural reduction](three-high-cores-both-leafless.md), [even-block parity and universal pins](two-high-cores-leafful-parity.md), and [two three-bridge chains](three-high-cores-two-p4-chains.md).
**Theorem.** In the existing exactly-two-high-core two-chain residual, neither of the two universal high pins of one component's leaf pair can be a marked high pin of a leaf in the other component. Consequently, if the degree-six graph of a finite seven-vertex-critical marked planar unit-distance graph has exactly two components and either is a four-vertex path, the induced high graph contains at least three distinct induced six-vertex-critical cores. The opposite component can be a longer bridge/triangle chain; no assumption on its length or number of triangles is needed.

Dependencies already audited: the structural residual (under exactly two high cores both low components are chains with exactly two leaves each); the two leaf-cluster common triples and their universal-pin pairs; the two-pin type-A exclusion; and the signed short-path consequence from [signed chain conservation and shortest triangle](two-high-cores-signed-chain-short-triangle.md). The new argument below is analytic and needs no finite search. All actual ring memberships mean marked high-pin incidences, while unit-compatibility tests always use geometric distances.

## 1. Setup and key-pair geometry

Let A={a₁,a₂} be the two marked high pins common to both leaf rings on one side C, and B={b₁,b₂} the counterpart on side D. They are disjoint, and each is the entire physical intersection of its same-side pair of leaf rings, by two-circle geometry. Put K=A∪B.

Every compatible repeat union (two high pins from each of a chosen pair of opposing leaf rings, with geometrically unit-independent physical union) contains one of the two fixed distinct three-site common triples T₁,T₂. Both triples are subsets of K, with union K, and both geometrically unit-independent because each is contained in a compatible union. Thus among the four key sites there is **at most one geometric unit pair**: the pair of the two distinct pins omitted by the two respective triples is the only pair not inside either. In particular, any compatible choice containing fewer than three physical key sites is impossible. The stronger audited prohibition of a two-site type-A certificate is consistent with, and also directly follows here from, that same mandatory-triple property.

For geometric use, the two leaf low sites of C are precisely the two common unit neighbors of the two points of A. Hence no high pin can be geometrically unit from both A keys, whether or not arbitrary geometric unit pairs would be marked. The analogous statement holds for B.

## 2. A marked cross key would require a unit edge to one own key

Suppose some C leaf L has an actual marked pin b∈B. If a D leaf contains a key a∈A, their two common marked pins include a and b. Were |a−b|≠1, choosing that pair from both rings gives a compatible physical union of only two pins, impossible. Thus any A key that occurs in any D leaf ring is geometrically unit from b.

Since K has at most one unit pair, at most one particular A key can occur anywhere in the D leaf rings. That key cannot occur in both rings, because the intersection of the two D rings is exactly B, disjoint from A. Therefore some D leaf ring J has no A key. It contains B and three non-key pins. The internal unit graph of any unit ring has maximum degree two (only angular neighbors at ±60°), so one of its non-key pins y is geometrically nonunit from b.

For each a∈A geometrically nonunit from b, the pair {a,b} is selectable at L and {b,y} at J. If also |a−y|≠1, these pairs are compatible and their physical union {a,b,y} contains just two key sites, impossible. Thus y is geometrically unit from each A key nonunit from b. It cannot be geometrically unit from both A keys, since their two common unit neighbors are low sites. We conclude that b IS geometrically unit from one A key, call it a, and is geometrically nonunit from the other A key a′. This identifies ab as the sole geometric unit pair among all K. Every A key appearing in a D leaf ring must be this same a, by the first paragraph.

## 3. The two opposite leaves cannot supply their required common high point

The C leaf ring at L contains A and b, and cannot contain the other B key: L is distinct from the two D leaf centers, which exhaust the geometric common unit neighbors of B. Therefore it has exactly two non-key pins. As b is already geometrically unit from a on this ring and has internal degree at most two, at least one of the two non-key pins, call it x, is geometrically nonunit from b.

Consider either of the two D leaves. It has at least one non-key pin y geometrically nonunit from b. Indeed if the ring has no A key, it has three non-keys and b can contact at most two. If it does contain an A key, that key must be a; there are two non-keys and b already has unit contact to a within that ring, leaving at most one of those two contacts.

The pairs {a′,b} and {x,b} are both selectable in the C ring at L. Compare each to the selectable pair {b,y} in the D ring. If |a′−y|≠1 then the first comparison succeeds as compatibility, making a three-site union with only two key sites. If |x−y|≠1 then the second comparison also succeeds, making a union with only one key site; this covers x=y too, since physical identity is not a unit edge. Both are impossible. Hence y must be geometrically unit from both a′ and x.

The distinct pins a′ and x are both unit from the low site L. By two-circle geometry they have room for at most one common high unit neighbor. But each D leaf requires such a y, and those y's cannot be the same non-key physical site because the two D rings have intersection exactly B. Contradiction. This excludes any marked B key in any C leaf ring. The proof with sides reversed excludes all marked A keys in D leaf rings. It does not assert that a key cannot be geometrically unit from an opposite leaf if that edge is unmarked.

## 4. Exclude a four-low three-bridge path on either side

Suppose one degree-six component is a pure path a-u-v-b of four lows. Under the exactly-two-high-core hypothesis the structural residual places the other component in the two-leaf chain setting. The just-proved no-cross property says a contains exactly its own two key pins, so its other three high pins are all non-keys. Put signed block weights +1,−1,+1,−1 on a,u,v,b respectively. Each bridge has weight zero. The signed conservation theorem says each non-key pin at a has signed marked-neighbor sum zero. Such a pin cannot attach to b, because the own two keys already occupy both geometric common unit neighbors of a,b. It therefore must attach to u to cancel its contribution at a (v has the same sign and cannot help). This would give three distinct shared high pins of a,u, exceeding their geometric codegree of two. Contradiction.

Thus exactly two high cores are impossible whenever one low component is a four-vertex path. The prior at-least-two result makes the actual lower bound at least three, even if only one component is short. Under exactly two high cores a surviving pure bridge component has at least five bridges, using the independently proved odd bridge count. Longer chains are not excluded by this proof.

*AI-assisted research, independently checked; not peer-reviewed.*
