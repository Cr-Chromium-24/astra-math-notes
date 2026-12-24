# Palette support compression, global hitting sets, and forced-equality closures

*AI-assisted working manuscript, independently cross-checked on 24 December 2026; not peer reviewed.*

**Scope and results.** Let H be a finite six-chromatic graph on distinct Euclidean sites with all marked edges unit; arbitrary unmarked geometric unit pairs are allowed. Suppose it contains t distinct induced six-vertex-critical cores. A palette support is a subset F⊂V(H) that sees every hue in every proper six-coloring of H.

1. For a sufficiently large disjoint-petal family of palette supports, with the same fixed common support, all petals can be replaced by at most their petal size in individual high-site markers. The markers can be required genuinely to exclude any common independent source pins. This construction uses t and geometric common-neighbour codegree, not any numerical lower bound on critical cores.
2. Thus the physical sets of all three-pin type-B certificates have a universal bounded hitting set of high sites for every finite t, not just t≤4. More generally the same holds for families of supports whose physical pin sets have size at most h<6.
3. A large pair-core sunflower with variable distinguished pivot gives a genuinely new forced-equality marker for its fixed two source pins (if those can be monochromatic at all). For any possible monochromatic source pair, its entire forced-equality closure has at most t extra sites, each admitting a private induced six-critical core relative to a color class. All but boundedly many of that source's failed pivots lie in the marked closed neighborhoods of those equality-marker sites.

All statements below are analytic and depend only on finite critical-core definition, elementary unit-circle codegree, and the [earlier interpretation of failed comparisons as palette certificates](general-t-palette-nucleus.md). No bound on t, no impossibility of the forced-equality markers, and no plane six-colorability conclusion is established. Explicit marked-vs-geometric distinctions are maintained.

## 1. Palette support equals the absence of an avoiding independent transversal

An independent transversal of the critical cores is a marked-independent physical set I meeting every induced six-critical core of H. If such an I is disjoint from F, then H−I is at most five-colorable: otherwise it is six-chromatic and has an inclusion-minimal induced six-chromatic subgraph, contradicting transversal. Assigning every vertex of I a new sixth hue after properly coloring H−I omits that hue from F. Conversely a proper six-coloring omitting a hue from F has that hue's color class independent and disjoint from F. Every induced six-critical core must use all six hues under this coloring, so that class is a transversal. Hence

    F is a palette support iff no independent transversal lies outside F.

Any transversal can be trimmed by choosing one of its vertices in each core, giving a transversal of size at most t. The same observation applies purely to meeting any specified subfamily of k cores, with size cap k.

Write M(x)=N_H(x)∪{x}, the marked closed neighborhood. For distinct x,y the geometric common-unit-neighbor bound gives

    |M(x)∩M(y)| ≤ 4.                                          (1)

There are at most two distinct common open marked neighbors; besides these only x and y may appear in the intersection. No assumption that a geometrical unit pair is always marked is used.

## 2. Compression with fixed common source pins

Suppose F₀ is a fixed subset of high vertices, and P₁,…,P_m are pairwise disjoint physical petal sets, each of size at most h. Assume every enlarged support

    F_i = F₀ ∪ ⋃_{w∈P_i} M(w)

is a palette support. We may optionally designate an independent source set P₀ outside F₀ such that no marked edge from P₀ reaches H−F₀, and P₀ is disjoint from every petal closed-neighborhood support. This means that P₀ can always be adjoined to an independent set outside F₀ and remains outside F_i whenever that set avoids F_i. Empty source set is permitted. (Empty petals would mean F₀ already is a palette support.)

Let t′ be the number of induced six-critical cores disjoint from P₀. It is positive under these assumptions: otherwise the independent set P₀ itself would hit all cores outside every F_i. Consider the family T of independent transversals of those t′ remaining cores lying outside F₀, trimmed to at most t′ sites with **every selected site in one of those remaining cores**. In particular these transversals avoid P₀. If T is empty, F₀ is already a palette support because any full transversal outside F₀ could be trimmed to one of T. Otherwise each I∈T can be adjoined to P₀ to form an independent transversal of all cores outside F₀. The palette property of F_i forces that enlarged transversal to hit the petal support; P₀ does not hit it, hence I does. By symmetry of closed-neighborhood membership,

    for every I∈T and every petal P_i, some center in P_i lies in ⋃_{x∈I} M(x).  (2)

Define an integer threshold recursively for h≥1 and q≥1:

    A_h=4 h q+1,
    A_j=q A_{j+1}+4 j q,       j=h−1,h−2,…,0,
    M_h(q)=A₀.

We prove if m≥M_h(t′) then there exist at most h **individual markers** Z, outside F₀ and outside P₀, such that F₀∪Z is itself a palette support.

Start with Z₀=∅ and at least A₀ petals. Inductively keep at least A_j petals and j distinct selected markers Z_j. Each retained petal has j distinct designated centers, one in M(x) for each selected marker x (the designation may differ between petals). If Z_j meets every I∈T, stop: a full independent transversal outside F₀∪Z_j would trim to an I∈T avoiding Z_j, impossible. The palette criterion from §1 proves the claimed compressed support.

Otherwise choose I∈T disjoint from Z_j. By (1), at most 4j t′ physical sites lie both in the union of closed neighborhoods of Z_j and in that of I. As petals are pairwise disjoint, discard at most 4j t′ contaminated petals containing any such site. Each remaining retained petal has its j designated centers outside the neighborhoods of I, but by (2) has at least one center in a neighborhood of some y∈I. This is a fresh center, different from all j designated ones. If j<h, choose by pigeonhole one y touching at least (A_j−4j t′)/t′=A_{j+1} of the retained petals, keep those, and add y as the next distinct marker. It lies outside F₀ and outside P₀ by the definition of T. If j=h, at least one petal survives the discard since A_h=4ht′+1, but a fresh center is impossible in a petal of size at most h. Thus the process must stop at j≤h with a successful marker set.

The explicit small thresholds are

    M₁(q)=4q²+q,
    M₂(q)=8q³+5q²,
    M₃(q)=12q⁴+9q³+4q²,
    M₄(q)=16q⁵+13q⁴+8q³+4q².

Using q=t instead of the smaller possible t′ is safe by the nonnegative, increasing polynomial expressions (or the recurrence). The markers are **marked** nonneighbors of every site whose open neighborhood is contained in F₀, and are disjoint from P₀. They are not automatically geometric nonunit from P₀ if the corresponding unit edge was omitted, nor does the construction require the different markers to be mutually independent. A forced monochromatic relation implies marked independence of its participating sites, and geometric independence if H is an induced geometric unit-distance graph.

## 3. Application to palette-triple sunflowers; genuinely external marker

Recall an ordinary type-A physical pin set S requires geometrically unit-independent S and palette support N_H(S). Type B with distinguished pivot w∈S has support N_H(S)∪{w}; the same failed comparison interpretation is as in the earlier audited theorem. Suppose a sunflower of such physical pin sets has a common set K and pairwise disjoint petals P_i=S_i−K of size ≤h. To apply compression, distinguish pivot orientations:
- For ordinary type A, or type B with distinguished pivot always in the petals, set F₀=N_H(K) and P₀=K.
- If every type-B pivot is the same fixed common pin w∈K, set F₀=N_H(K)∪{w} and P₀=K−{w}.
- If pivots vary between different common pins and petals, partition the family: one subfamily for all petal pivots and one for each common pivot, at most |K|+1 groups. Apply the correct preceding orientation to a sufficiently large group. A type-A member can be placed in the group having no common distinguished pivot. One must not drop a common distinguished pin from F₀ when it actually lies in the support.

The original palette support of member i is contained in F₀∪⋃_{v∈P_i} M(v), since closed neighborhoods include any distinguished petal. Thus enlarged supports see every hue, exactly as required for compression (we never infer palette property of a subset from a superset). The common source P₀ is independent and nonadjacent to every other pin in the sunflower member; no P₀ site begins in F₀, since the original pin set is independent and any common pivot has been explicitly removed from P₀. Its entire open neighborhood lies in F₀, and it is disjoint from each petal closed support. These are precisely the §2 augmenting hypotheses.

In particular let a fixed geometrically independent source pair P={a,b} have at least M₁(t′) different failed comparison triples P∪{w}, all with distinguished w in their singleton petals, where t′ counts cores avoiding P. If t′=0 there can be no such triple at all (P already an independent transversal outside its support). Otherwise F₀=N_H(P) and the compressed support is either N_H(P) or N_H(P)∪{x} for a **genuinely external** site x∉P∪N_H(P), not one of source pins. In the first case P cannot be monochromatic in any proper six-coloring. In the second case, whenever a,b do share a hue, that hue misses their whole open neighborhood and must therefore occur at x. This is a true all-colorings equality implication P⇒x, not a mere concentration of a selected near core. We used a palette superset throughout compression, so the implication is valid directly for the resulting final support. Geometric nonunit of x from a,b requires marked inducedness; marked nonadjacency is unconditional.

For a single common source p, with two-pin petals and no common distinguished pivot, the analogous compressed support N_H(p)∪Z, |Z|≤2, implies that at least one genuinely external marker in Z shares p's hue in every proper six-coloring. It need not be the same marker in different colorings. If there is a common distinguished pivot, the palette condition includes that pivot, and this direct equality inference is not made.

## 4. Global physical hitting set for any finite high-core count

Now suppose a family of physical sets S of size at most h<6 each has a type-A or type-B certificate support (indeed any palette support contained in ⋃_{w∈S}M(w) suffices). A family of pairwise disjoint sets of size ≥M_h(t) is impossible: apply §2 with F₀=P₀=∅ and these sets as petals. It would produce a palette support of at most h individual high sites, too few to see the six distinct hues of a proper six-coloring. This applies regardless of the common-pivot discussion because no common pins exist.

Taking the union of a maximal disjoint family shows that there exists a physical high-site hitting set of size at most

    h (M_h(t)−1)

meeting EVERY physical pin set of this certificate family, irrespective of the total number of distinct certificates. In particular h=3 gives the global bound 3(12t⁴+9t³+4t²−1) on a hitting set for every failed type-B triple. Ordinary size≤4 compatible-repeat certificates admit the analogous h=4 bound. This is not asserted when h≥six, and it is a hitting set bound, not a bound on the total number of triangles or certificates.

## 5. Forced-equality closure has private critical cores

For any nonempty independent high source set P that can be monochromatic in some proper six-coloring, define R=cl(P) to be all high sites whose hue necessarily equals that of P whenever P is monochromatic in a proper six-coloring. Thus P⊂R and monochromaticity of P is equivalent to monochromaticity of R. The set R is independent in the marked graph since a proper coloring witnessing the possible P-monochromaticity gives a single hue to R. In a geometrically induced H it is also geometrically unit-independent.

Let t_P count induced high six-critical cores meeting P. Then

    |R−P| ≤ t−t_P.

Indeed choose any actual color class I of any proper high six-coloring in which P is monochromatic. It is independent, contains all R and meets every critical core. For each x∈R−P, consider H−(I−{x}). If that graph were five-colorable, assign I−{x} a sixth hue; P would be monochromatic while x had another hue, contradicting closure. Thus it contains an induced six-critical core Q_x. Since H−I is five-colorable, Q_x∩I={x}. These are distinct private cores for different markers, all avoiding P. This is a concrete chromatic rigidity structure. It does not assert that the closure R itself hits every critical core.

## 6. Almost all failed pivots are covered by the forced closure

Fix a geometrically independent pair P={a,b} that is monochrom-possible in H (for example an available opposing co-low source pair). Let W be the collection of physical pivots w of failed type-B certificates P∪{w}, with distinguished w. Thus these triples are geometric independent. Let R=cl(P) and t_R be the number of cores disjoint from R. Each w∈W is nonunit from a,b, so any contacts counted below with closure pins are necessarily contacts to added markers, not source pins.

Put W₀=W−(R∪N_H(R)), the pivots neither in R nor marked-adjacent to it. If t_R=0 then W₀ is empty: R itself is an independent transversal outside N_H(P)∪M(w) for such w, contrary to that (enlarged) palette support.

If t_R>0, then

    |W₀| ≤ M₁(t_R)−1 = 4t_R²+t_R−1.

Otherwise apply §2 to those singleton petals {w}, fixed F₀=N_H(R), and augmenting source P₀=R. Their enlarged supports contain the original palette supports N_H(P)∪M(w), because P⊂R. The marked independent R has no edges into the outside of its own open neighborhood and is disjoint from M(w) for w∈W₀. Thus all compression hypotheses hold even if R were not geometrically independent in a graph that omitted unit edges. The resulting compressed support is either N_H(R) alone, impossible whenever R is monochromatic, or N_H(R)∪{x} with x outside R and its open neighborhood. In every proper coloring with R monochromatic its hue misses N_H(R); palette property forces x to carry the hue. But monochromaticity of R is equivalent to that of P, contradicting the full closure definition x∉R. This proves the bound.

Consequently all but at most 4t_R²+t_R−1 distinct failed pivots (zero if t_R=0) belong to R−P or to a marked closed neighborhood of one of those forced extra markers. There are at most t−t_P such markers by §5, all sharing the source hue whenever that hue equality is possible. Marked closed neighborhoods are contained in geometric unit circles plus their center, so this gives actual geometric support, without claiming the markers are geometrically independent unless marked inducedness is known.

For comparison a weaker exact cover always follows from any single coloring with P monochromatic: trim its independent color class to P plus one site per core avoiding P. This remains an independent transversal, and every failed pivot must meet its closed neighborhood outside P. But those extra sites may depend on the chosen coloring and need not be forced. The new result identifies universally forced sites for all but a bounded number of pivots, together with private critical-core witnesses.

## 7. Limits

The compression and hitting-set conclusion are valid for arbitrary finite t, even if no useful near-core size bound is available. The closure theorem only applies to source pairs that can be monochromatic at all; if they cannot, their open-neighborhood union is already an ordinary two-pin palette certificate, because a missing hue would recolor both pins to that hue. Neither such a forced-difference pair nor a nontrivial forced-equality marker is excluded here. An actual extension theorem would need to exploit the interacting equality closures of opposing co-low pairs, or to rule out the required private induced six-critical cores and geometric support in a hypothetical seven-critical graph. No argument above bounds t absolutely or settles ordinary plane six-colorability.