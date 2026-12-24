# Two further subbranch obstructions at exactly three high critical cores

*AI-assisted working manuscript, independently cross-checked on 24 December 2026; not peer reviewed.*

**Scope.** These are two analytic exclusions in the remaining both-leafless, two-low-component hypothetical seven-critical unit-distance graph. They are companion results to [three-core-packing-mixed-four-cores.md](three-core-packing-mixed-four-cores.md), which proves that exactly three high six-critical cores permit at most three physical failed-type-B palette triples. They do NOT exclude all both-leafless configurations. In particular long sole odd components, configurations without a terminal triangle on either side, and overlapping failed triple pools are not resolved here. Preserve the conditional hypotheses of the second theorem.

Assume throughout G finite seven-vertex-critical, with distinct sites and marked unit edges, geometric nonedges allowed; its degree-six induced graph has exactly two nonempty leafless components, both non-singleton. The high graph H is six-chromatic and has exactly three induced six-critical cores. We use the just-proved three-physical-failed-triple cap, and the earlier Gallai low-component shape and whole-block partial-pin comparison. All dependencies have explicit marked-versus-geometric scope as in the main manuscript.

For any rich low center b (low degree two), its four marked high pins B lie on its geometric unit circle. When considering noncut vertices U of an opposing odd block, each exterior partial pin w outside B supplies some failed triple P∪{w}, distinguished w, unless it has no compatible geometrically independent source pair P⊂B. Such an exceptional w is a special hub: it contacts exactly two B pins geometrically, and the other two are unit apart. It is the other apex of its contact pair besides b. At most two special hubs occur for a four-site B; this is the earlier checked geometric hub classification ([three-high-cores-both-leafless.md](three-high-cores-both-leafless.md)). Distinct exterior failures give distinct physical triples, because each triple has exactly one pin outside this fixed B, so at most three distinct such failure pivots exist.

## 1. A sole triangle opposite any rich low is impossible

Suppose one low component is a triangle, with all three vertices noncut. Its high-pin sets each have four sites. No geometric high site is unit from all three lows: their unique equidistant point is the circumcenter at distance 1/sqrt(3). Thus every high pin of the triangle is partial on U consisting of all three lows. Each pair of lows has the third low as one of its common geometric apices, leaving at most one high pin common to the pair. Consequently the twelve high incidences produce at least nine distinct partial high pins X (at most three doubled incidences, no triple incidences).

There is a rich low in the other nontrivial leafless component: its sole odd block or any terminal odd block supplies a noncut vertex of low degree two, and terminal bridges cannot occur in a leafless component. Fix its B of size four. The partial-pin comparison yields

    X ⊂ B ∪ Hub(B) ∪ {at most three failure pivots}.

The right side has at most 4+2+3=9 sites. Hence X has exactly nine, all four B pins lie in X, and two distinct special hubs outside B both lie in X.

Normalize the target triangle low centers for local calculations as u=0,v=1,z=ω=exp(iπ/3), or translate/rotate/reflect them as needed. A unit edge from a high pin x on the unit circle at u to a high pin y on the unit circle at v (u,v adjacent) is necessarily the translation match y=x+v−u. Indeed for u=0,v=1, y=1+t, the unit-sum equation 1−x=(y−x)+(−t) has the unique unordered two unit summands {1,−x}, as x≠1 (a high cannot be the low center). The alternative y−x=−x would give y=0 low. This reasoning works with any chosen assigned unit circles, even if a high point belongs to more than one geometric ring, as long as the centers are distinct and adjacent.

### No B-contained angular path of length two inside X

Suppose three consecutive B pins on the ring about b lie in X. Normalize instead b=0 and the three pins to 1,ω,ω². Each pin is geometrically unit to at least one of the three target triangle lows. Say a geometric unit edge between consecutive B pins is shared-ring if its two endpoints have a common target triangle low center (regardless of markings). For such an edge, that common low is the other geometric unit apex beside b, the sum of its two pins.

If both path edges are shared-ring, their common target lows are the two distinct sums 1+ω and ω+ω², at distance sqrt(3), impossible for two vertices of the target unit triangle. If neither is shared-ring, choose any target center for the middle pin and one for each endpoint. The centers differ along the path by the translation matches ω−1=ω² and ω²−ω=−1, respectively. Hence the endpoint centers differ by ω²−1, a nonzero vector of length sqrt(3), again impossible. If exactly one edge is shared-ring, reflect the three-pin path if necessary so it is the first edge. Its common low center is u=1+ω. For the cross edge from ω on Γ_u to ω², choose any target low v incident geometrically to ω². It must be distinct from u because that edge is not shared-ring. The translation relation forces
     
    v−u=ω²−ω=−1, so v=ω,

impossible because ω is a high B pin. Thus B cannot contain a consecutive angular path of length two.

Since B has two special hubs, it has at least two distinct geometric unit edges as their complementary pairs. Without a two-edge path, its unit graph consists of exactly two disjoint edges. The two special hubs therefore have disjoint contact pairs, each of which is itself one of these unit edges (complement of the other).

### Two such disjoint-contact hubs cannot both be target high pins

Take one of the hubs h and its unit contact pair x,y∈B⊂X. The two pins cannot have a common target low geometric center, because b and that low would be their two common unit apices, leaving no space for the distinct high h. Choose distinct target lows u,v respectively supporting x,y; these lows are adjacent. Normalize u=0,v=1,z=ω as above with z the third target low. Then x=d',y=1+d' for |d'|=1, by the unit-edge translation match. Their two common geometric unit apices are exactly z+d' and o+d' where o=u+v−z=1−ω. These apices are h and b.

In fact h cannot equal o+d'. If it were geometrically unit from u, the unit-sum condition with o=ω^−1 gives d'=ω or d'=−1 (the two unit vectors differing by 120 degrees from o). These choices put x=z or y=u, respectively, impossible high pins. If h were unit from v, use h−v=−ω+d': d' must equal ω² or 1, again putting y=z or x=v. If h were unit from z, then |−i sqrt(3)+d'|=1 gives Im(d')=sqrt(3)/2, so d'=ω or ω², placing x or y at z. These are all target rings. Therefore h=o+d' would not lie in X, contradiction.

Thus necessarily h=z+d', and b=o+d'. In other words b is unit from the fixed other-apex point o of the chosen pair of target lows. Repeat the argument for the other disjoint-contact hub. There are only three candidate o points, one per target low pair; any two distinct such points are at distance two and their midpoint is the shared target low of the two pairs (directly from o=u+v−z). If the two hubs use different o points, b must be their unique geometric common unit apex, that target low, impossible. If they use the same o, b fixes the same d'=b−o and hence fixes the same physical contact pair of high pins (the target pair corresponding to o is unique). This contradicts that the two contact pairs are disjoint.

We have excluded every possibility for B⊂X and two hubs in X. Consequently a sole triangle in one low component is impossible at exactly three high cores when the other component is nontrivial leafless. Other sole odd blocks are not excluded by this proof.

## 2. Three disjoint failed triples cannot support eight rich lows opposing terminal triangles

The second obstruction has the following precise additional hypotheses:
- each of the two low components has at least one terminal triangle;
- there are at least eight distinct rich lows in their union;
- the at-most-three physical failed triples of H are pairwise disjoint.

The first two conditions hold, in particular, if both are multiblock leafless cacti each having at least one terminal triangle (each has at least two terminal odd blocks with at least two noncut vertices each, hence ≥4 rich lows per side). We do not assume or prove that every t=3 low cactus has a terminal triangle.

For any rich low with pins B, compare it to a fixed opposing terminal triangle. The triangle's two noncut tips have at most one marked common high, because their third low already consumes one apex. If they share none, their eight partial singles have at most four in B and at most two special hubs, leaving at least two exterior failures. If they share one high, their six singles intersect B∪Hub(B) in at most four, by the audited exact special-hub lemma in [three-high-cores-both-leafless.md](three-high-cores-both-leafless.md) §1; again there are at least two distinct exterior failures. Each such failure gives a physical triple with exactly two members in B and one outside, and distinct exterior singles give distinct triples. Hence EVERY rich low must use at least two distinct global triples in this manner.

Since these physical triples are disjoint, a four-pin B using two triples consists exactly of two pins from each. Thus each rich low has a unique category {i,j} of its two triples. For any category there are at most THREE such low centers: two centers in that category sharing the same pair from one triple would also share at least one pin from the other triple (each has two of its three pins), exceeding geometric codegree two. Hence they must use distinct pin pairs within both triples, with only three possible pairs. If fewer than three global triples existed, eight rich centers would already be impossible. Name the three disjoint triples T1,T2,T3. There are three categories, each size at most three; with total at least eight, relabel the triples so categories {1,2} and {1,3} each have exactly three centers and category {2,3} has at least two.

Write T1={A_1,A_2,A_3}, S=A_1+A_2+A_3, as complex positions. For each pair i,j of distinct indices, let u_ij be the unique low center in category {1,2} using A_i,A_j, and v_ij the corresponding unique center in category {1,3}. All three pairs are used exactly once in each full category. Since u_ij,v_ij are distinct geometric common unit apices of A_i,A_j,

    v_ij=A_i+A_j−u_ij.

Within category {1,2} the three low centers use all three different pairs of T2. Label its pins B_i as the unique shared T2 pin of u_ij and u_ik (where {i,j,k}={1,2,3}); these are distinct as the three used pairs are all distinct. Then B_i and A_i are the two distinct common geometric unit apices of u_ij,u_ik. Hence

    B_i=u_ij+u_ik−A_i.

Similarly label T3's pins C_i=v_ij+v_ik−A_i. Put

    U=u_12+u_13+u_23,
    V=v_12+v_13+v_23=2S−U,
    t=U−S.

A low center z of category {2,3} using B_i,B_j is a distinct common apex of those pins besides u_ij, because u_ij uses A_i,A_j and cannot be a center of another category (its four marked high pins are exactly the corresponding two pairs from disjoint triples). Therefore

    z=B_i+B_j−u_ij
      = U−S+A_k
      = t+A_k.

By its pair of T3 pins (some pair C_r,C_s), it also has form −t+A_l since V−S=−t. Consequently all category {2,3} centers lie in (T1+t)∩(T1−t). At least two distinct such centers exist. The vector t is nonzero, since for t=0 these centers would be high sites of T1.

The three-site set T1 and its nonzero translate by 2t now intersect at least twice. This forces T1 to be a three-term arithmetic progression along t: draw the directed edges a→a+2t whenever both sites belong to T1. There are at least two edges, each in/out-degree at most one, and no cycles for a nonzero translation. On three vertices the two edges must be a single path of length two. Thus the three sites are collinear and equally spaced.

Translate/rotate and relabel to A_1=−d,A_2=0,A_3=d on the real axis, with d>0. The outer pair has two distinct common unit apices u_13,v_13, implying 2d<2, hence d<1. The three centers u_12,u_23 have real coordinates −d/2,d/2 and imaginary coordinates independently ±h, where h=sqrt(1−d²/4). The center u_13 has real coordinate zero and imaginary coordinate ±k where k=sqrt(1−d²). Here 0<k<h. Since S=0, the vector t=U−S is purely imaginary with imaginary part ±h±h±k, never zero (the first two signs give 0 or ±2h, incompatible with ±k). This contradicts that t is parallel to the real-axis progression T1. 

Thus the three disjoint global failed triples cannot support the stated eight rich lows opposing terminal triangles. This theorem is conditional on the precise hypotheses above; it does not exclude overlapping triples or an opposing leafless cactus without a terminal triangle.
