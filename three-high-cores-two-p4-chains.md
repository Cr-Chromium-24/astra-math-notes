# Two three-bridge low paths force at least three high critical cores

Related reductions: [both leafless](three-high-cores-both-leafless.md), [mixed leafless and leaf-bearing](three-high-cores-terminal-odd-one-leaf.md), and [many leaves](three-high-cores-many-leaves.md).
**Theorem.** Let G be a finite seven-vertex-critical graph drawn on distinct sites in the Euclidean plane, allowing unmarked geometric unit pairs. Suppose its degree-six graph consists of exactly two four-vertex paths (three bridges per component). Then the induced high graph has at least three distinct induced six-vertex-critical cores. This does not exclude one four-vertex path opposite a longer chain.

Dependencies: the independently checked at-least-two high cores theorem, the two-cluster universal key conclusion, the full-intersection result that every failed type-B physical triple is one of two fixed triples among the four keys, the signed whole-block comparison, and its short-path consequence stated and proved in [two high cores signed chain short triangle](two-high-cores-signed-chain-short-triangle.md). We repeat the short-path argument to clarify needed marked and geometric incidences.

Assume exactly two high cores and denote the low paths a-u-v-b and d-e-f-g. Let A={A₁,A₂} be the two common marked high pins of a,b and B={B₁,B₂} the two common marked high pins of d,g. The pairs are disjoint and K=A∪B is the fixed four-key pool. Their respective two common low neighbors exhaust the possible geometric common apices.

## 1. Leaf-edge apex saturation and the nonzero pins

On a-u-v-b use weights +1,−1,+1,−1. For a non-key high pin at a, marked adjacency to b is impossible (the two A keys already occupy all common unit neighbors of a,b). Signed conservation therefore requires that pin to meet u and not v. The leaf a can contain at most three keys, its own two plus at most one B key, since the two geometric common low neighbors of B are d,g, which exclude a. Hence it has at least two non-keys. Its distinct consecutive low u can share at most two high pins with it. Therefore a has exactly two non-keys, both marked at u, and exactly one B key. The same holds for b and v; b's B key must differ from a's, or that key would join the two existing common pins of a,b.

For geometrical purposes this saturates the two common apices of a,u by their two non-key pins, and of b,v by theirs. In particular neither A key can even be geometrically unit from u or v, because both A keys are unit from both leaves. Also a's B key cannot be geometrically unit from u; its only possible other marked neighbor on the path is v (b lacks that B key, and u excluded). Both a and v have positive weight, so this B key has strictly positive marked neighbor-weight sum. The B key of b analogously has negative sum. **Both B₁,B₂ are nonzero for the signed comparison on the first path.** No assumption is made about their high-graph hues.

The same geometric apex-saturation argument on the second four-vertex path shows that both B keys are geometrically nonunit from its internal cuts e,f. It also gives exactly two non-key common apices of d,e and two of f,g.

## 2. Both keys must be special hubs at each of the opposite internal cuts

Take the four-pin high ring R at e (and then likewise at f). It contains neither B key, by §1. It contains at most one A key because the two geometric common low neighbors of A are already a,b, not e. Just as in the signed comparison proof, for either nonzero B key B_i, any geometric nonunit pair P in R whose two sites are nonunit from B_i would make a failed type-B physical triple P∪{B_i}. The triangle inequality is not needed: one recolors P to give a repeat at the cut e, which suffices to extend the entire connected low component by the standard degree-list surplus argument. Adding B_i then changes signed hue availability by a nonzero amount on the first component, impossible in two bad whole-block covers. But every failed physical triple consists of three keys, while R has at most one key. Such a pair cannot exist.

Thus B_i hits every geometric nonunit pair of R. Its unit circle intersects the unit circle centered at e at most twice. Any three R pins include a geometric nonunit pair (no unit triangle lies on a unit circle), so B_i has exactly two geometric contacts in R, and the two noncontacts form a unit pair. This is exactly its status as a special hub, distinct from e and outside R. The argument applies to each B_i at both cuts e,f.

## 3. The shared outer keys force the internal bridge to have length three

At e, take the two non-key apices r,s of its marked unit bridge d-e. Write z=e−d and ω=exp(iπ/3); then r=d+ω z, s=d+ω̄ z, so |r−s|=sqrt(3). A special hub B_i for the ring at e cannot miss both r,s, since its complementary noncontacts must form a geometric unit pair. It cannot hit both because d,e are already their two common geometric unit neighbors and B_i is a distinct high site. It therefore hits one of r,s. Since B_i lies on the unit circle about d, its unit contact with r gives only the possibilities d+z=e and d+ω²z, and similarly a contact with s gives e and d+ω^(-2)z. It is not the low e. Hence the two distinct hubs B₁,B₂ are exactly d+ω²z,d+ω^(-2)z. Their sum is 2d−z. The two unit circles centered at B₁,B₂ have common neighbors d,g, hence by the two-apex sum identity

    d+g = B₁+B₂ = 2d−z,     so g=2d−e.

By the same argument at f using adjacent leaf g, we obtain d=2g−f. As |e−d|=1 this gives |d−g|=1, but also

    |e−f| = |(2d−g)−(2g−d)| = 3|d−g| = 3,

contradicting the unit bridge e-f. Hence exactly two high cores are impossible. This proof is analytic, uses no inducedness of geometric edges, and does not decide the longer pure-chain or mixed-chain branches.

*AI-assisted research, independently checked; not peer-reviewed.*
