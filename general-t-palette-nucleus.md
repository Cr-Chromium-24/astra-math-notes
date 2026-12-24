# General high-core number: quadratic near radius and a bounded-nucleus dichotomy

**Scope and results.** Let H be any finite six-chromatic graph on distinct planar sites with every marked edge of length one; geometric unit pairs need not be marked. Suppose it has exactly t distinct induced six-vertex-critical vertex sets. There is a proved independent-transversal threshold M_t, with r(t)=M_t−1 at most (t−1)^2+1 for t≥4, sharpened to (t−1)^2 for t≥8; small values are listed below. Every local palette certificate has an assigned induced high critical core missing at most r(t) vertices from its certificate support, and avoiding its designated source pins.

Define

    B(r)=max(10r+20,12r+13),
    L(r)=max(10r+40,15r+30).

Then either H has a six-critical induced core of at most B(r) vertices, or at most t distinct physical failed-type-B triples occur. Likewise, if every high six-critical core has more than L(r) vertices, every assigned cluster of ordinary at-most-four-pin type-A certificates has a common triple. In the exactly-two-low-component seven-critical setting, this has two concrete consequences: (i) if both nontrivial low components are leafless and all cores exceed B(r), they have at most 6t rich lows in total and at most 18t−12 total lows; (ii) if both components have leaves and each has more than 3t leaves, at least one high six-critical core has at most L(r) vertices. The new general dichotomies are necessary conditions, not an exclusion of finite seven-color witnesses.

For t=3 an earlier independently checked much stronger unconditional result is retained: there are at most 27 physical failed triples, and the corresponding both-leafless low total cap is 474.

Dependencies: marked unit-circle codegree; the Gallai palette test interpretation; the earlier elementary critical-core hitting observation (reproved below); the geometric no-mandatory-triple theorem for every pair of five-pin unit rings ([five-rings-no-mandatory-triple.md](five-rings-no-mandatory-triple.md) and [its exact verifier](verify_five_rings_no_mandatory_triple.js)), which has **no restriction on t or low component count**; and for the stronger t=3 bound the audited six-chromatic unit-distance lower bounds v₆≥42 and e₆≥182 (de Grey–Parts, [arXiv:2303.14714](https://arxiv.org/abs/2303.14714), p. 3). The general-t radius and nucleus bounds use none of the numerical chromatic lower bounds and no LLL or probabilistic result.

## 1. Independent transversals in any marked unit graph

An independent transversal of collections of sites means an independent physical set matching every collection; collections may overlap and one vertex may meet several. For every two distinct sites there are at most two distinct common marked unit neighbors, so K_{2,3} is geometrically impossible.

Sufficient equal collection sizes are M₁=1 and M₂=3: for two collections failure means the collections are disjoint and completely joined, impossible for 3+3. Also M₃=6. For completeness suppose three six-site collections A,B,C had no independent transversal. For each a∈A, its marked nonneighbor sets B_a,C_a must be completely joined (even a common physical site would already give a transversal). Therefore at least one has at most two members, by K_{2,3} prohibition. Thus each a has at least four neighbors towards B or C. At most three A vertices can have at least four B neighbors: if two such vertices exist they must each have exactly four, since otherwise their shared neighborhood exceeds two, and their two B-nonneighbor pairs must be disjoint. Symmetrically at most three are high to C. Covering all six requires exactly three in each group, disjoint, with degree exactly four toward its own group and at most three toward the other. Its two nonneighbor sets then have sizes two and at least three, contradicting complete joining. This proves M₃=6.

For the general induction suppose M_{t−1} is sufficient for t−1 collections. In t equal n-site collections with no independent transversal, each a in the first collection must have at least

    d = n − M_{t−1} + 1

marked neighbors towards at least one other collection B: otherwise in every other collection at least M_{t−1} nonneighbors survive, and their independent transversal can be adjoined to a.

There is a universal upper bound on the number q of first-shore vertices with at least d neighbors in any fixed n-set B, provided d²>2n and n≥2. Let e be the marked edge-incidence sum from those q vertices to B, counting labels if the two collections overlap. Then e≥qd and, by common-neighbor codegree and Cauchy,

    e²/n − e ≤ 2q(q−1).

Indeed the degree of each B site into the distinct q-vertex set counts its pairs of common-neighbor contributions; same physical vertex labels do not undermine the codegree count. If qd≥n/2, the left side is increasing on e≥qd, so substituting qd and dividing by q>0 gives

    q ≤ n(d−2)/(d²−2n).

If qd<n/2 then q<n/(2d), and this is no larger than the displayed upper bound: after clearing its positive denominator the required inequality is (d−2)²+2n−4≥0. Thus the bound holds in either case. Consequently any n with d²>2n and

    (t−1) floor[n(d−2)/(d²−2n)] < n                           (1)

is a sufficient threshold M_t, since the t−1 high-target groups cannot cover the entire first collection.

This elementary recurrence gives much smaller constants than a local lemma bound. For a uniform explicit threshold choose n=(t−1)²+2, using M_{t−1}≤(t−2)²+2 inductively, so d≥2t−2. At this minimum d,

    (d²−2n)−(t−1)(d−2)=2t−6>0  for t≥4.

Its left side increases with d, so (1) holds. The base t=3 has M₃=6. The same argument with n=(t−1)²+1 works for t≥9 if the previous value obeys the corresponding improved threshold, since the difference then is 2t−4>0. The verified base t=8 has M₈=50=(8−1)²+1: using M₇=38 gives d=13 and floor[50·11/69]=7, hence 7·7<50.

The following are sufficient bounds, NOT assertions of optimal thresholds. For t≥4 these small entries are obtained by trying n in increasing order above the previous listed M and applying the integer test (1):

    t       1   2   3   4   5   6   7   8   9   10  11   12
    M_t     1   3   6  11  18  27  38  50  65   82 101  122
    r(t)    0   2   5  10  17  26  37  49  64   81 100  121

These constants also hold when collection subsets overlap or when the graph omits geometric unit edges; only the common-neighbor upper bound was used.

## 2. General near core selection

Let S be a geometrically independent subset of H, either a type-A certificate with F=N_H(S), or a type-B certificate with a distinguished w∈S and F=N_H(S)∪{w}. The certificate condition is that F sees every hue in every proper high six-coloring. Write P=S in type A and P=S−{w} in type B. The marked open-neighborhood union is N_H(S). No independent set outside F can meet all t induced six-critical cores, for after deleting that set the remaining graph would have no induced six-critical core and so be five-colorable. Assigning the deleted independent set a sixth hue would omit it from F, contradiction.

The independent source set P is outside F and has no marked edges to any other site outside F. Collect all cores meeting P; there must be some remaining cores avoiding P (otherwise P would already be an independent transversal). If the outside-F parts of those remaining cores had an independent transversal, adjoining P would hit all t cores while remaining independent, contradiction. By §1 some remaining core Q therefore has |Q−F|≤r(t); one may use the sharper bound r(k) if there are only k non-P cores. This Q avoids P. Thus geometrically Q is covered by the |S| unit circles about S and at most r exceptions in type A, or at most r+1 exceptions including the distinguished w in type B.

Choose one permissible assignment once per physical certificate set (and one pivot per physical triple if there are several pivots). This gives at most t near-core clusters.

## 3. A bounded core alternative for failed three-pin certificates

Consider distinct type-B three-site sets S,T assigned to one Q, and k=|S∩T|≤2. Intersection of their geometric covers puts every Q point not on the k common circles into one of at most 2(3−k)^2 intersections of different circles, or at most 2(r+1) combined exceptions. If k=0 this gives |Q|≤2r+20. If k=1 and the common center p is outside Q, at most e≤2r+10 points lie off its circle. Each ring site needs at least three off-ring neighbors by degree at least five in a six-critical graph, and each off-ring site sees at most two ring sites. Hence |Q|≤(5/3)(2r+10). If p∈Q, it must be distinguished in both, so at most e≤2r+8 off sites outside the circle and {p}; each ring site needs at least two off neighbors, giving |Q|≤4r+17.

If k=2 and neither common center is in Q, let e≤2r+4 be the outside population. The base of two circles gives at most four base neighbors per site and so needs at least one outside neighbor per base site; each outside site hits at most four base sites. Hence |Q|≤5e≤10r+20. If one common pin p∈Q, it is distinguished in both and the other t is outside Q. Put E outside both circles and {p}, X=Q∩Γ_p, Y=Q∩(Γ_t−(Γ_p∪{p})). Then e≤2r+2. Each Y vertex sees at most four base neighbors and not p, so |Y|≤2e by its need of E contacts. Each X vertex sees at most two X neighbors and p, needs two others among Y,E, and so |X|≤|Y|+e≤3e. Thus |Q|≤1+6e≤12r+13.

The maximum of these bounds for r≥0 is B(r)=max(10r+20,12r+13). Therefore if every induced six-core exceeds B(r), each of the t clusters has at most one distinct failed physical triple. Equivalently more than t failed triples forces one induced six-core with at most B(r) sites. This is a bound on the size of a core, not on |V(H)|.

For the exactly-two-low-component hypothetical seven-critical graph, if both components are nontrivial leafless Gallai cacti, the previously audited [terminal/sole odd-block comparison](three-high-cores-both-leafless.md) produces at least one failed triple for every opposing rich four-pin ring, using a pair on that ring (the no-failure geometric contradiction is independent of the number t). Thus if all cores exceed B(r), ≤t triples give at most 3t distinct support pairs and at most 6t common unit-neighbor positions for rich low centers in both components. The elementary leafless cactus degree budget n≤3R−6 on each side gives total ≤18t−12. This consequence deliberately requires the large-core hypothesis.

## 4. Common-triple clusters and a general leaf-count dichotomy

Take two ordinary type-A at-most-four-pin certificates S,T assigned the same Q. By §2 the core avoids both sets. If their overlap k is zero, at most 32+2r Q sites occur. If k=1 there are at most 18+2r outside the shared circle, giving total ≤(5/3)(18+2r) by the previous single-ring min-degree count. If k=2 there are at most 8+2r outside the two shared circles, giving total ≤5(8+2r). Thus **overlap ≤2 forces |Q|≤10r+40**. More generally type-A sets of size at most s obey the corresponding threshold max[2s²+2r,(5/3)(2(s−1)²+2r),5(2(s−2)²+2r)] at overlap ≤2 (for s≥2), though this alone supplies no existence theorem for certificates covering more low components. A sole two-site type-A certificate gives ≤5r vertices by the two-circle base argument.

Consequently, if all H cores exceed 10r+40, each of the at most t clusters of ordinary leaf compatible unions has sets of size three or four, pairwise 3-intersecting. If a cluster has any three-set it is a common triple. Otherwise the elementary four-set intersection classification says it either has a common triple or lies in a fixed five-site pool. To see the latter, distinct four-sets are T∪{u},T∪{v} for a triple T. Any member omitting a pin of T must contain both u,v and two pins of T, so all four-sets then lie in the fixed five-pool.

In a five-pool cluster with no common triple let m=3,4,5 be its number of distinct four-sets and k=5−m the size of their common center set. The assigned Q avoids the entire five-pool. Outside the k shared unit circles (and at most mr summed exceptions from the m covers), every Q point must be unit from at least two of the 5−k noncommon centers, since its unique noncommon center would be omitted by one certificate. Thus the off-base population obeys

    e ≤ 2 binom(5−k,2) + mr.

For k=0 this bounds |Q|≤20+5r. For k=1 the same single-ring minimum-degree calculation gives total ≤(5/3)(12+4r). For k=2 the two-circle calculation gives total ≤5(6+3r)=30+15r. In all cases a no-common-triple five-pool implies |Q|≤30+15r. Hence if every core exceeds L(r)=max(10r+40,15r+30), all nonempty clusters admit a common triple: select one such triple per cluster.

Now specifically assume the degree-six graph of the hypothetical seven-critical unit-distance G has exactly two components C,D, each with leaves. Any leaf has five marked high pins. For each fixed pair of opposing leaves, each geometrically compatible choice of a pair from each ring is an ordinary type-A certificate, because recoloring that independent union to any hue missing its marked neighborhood gives repeats in both low components and extends G. This uses connected Gallai degree-list surplus only, no inducedness. The audited [(5,5) selection theorem](five-rings-two-low-cores.md) assures existence of compatible choices; the no-mandatory-triple theorem is pure two-circle geometry and forces that **not all** compatible choices at a fixed opposing pair can contain the same physical triple. This remains true for any number t of high cores and even if the opposing leaf rings share physical pins.

Under the large-core hypothesis just considered, there are at most t selected common triples across the clusters. For any such triple T, its menu consists of geometric low-center positions unit from two of its three sites. There are at most six sites in this menu. A compatible union containing T forces at least one of the two leaf centers into its menu: the union is two actual pins per leaf, so one of its source pairs must contain at least two of T (physical overlap between the source pairs cannot invalidate this). For each fixed opposing leaf pair, compatible unions must involve **at least two distinct selected common triples**, or the unique triple contained in every one of them would violate the no-mandatory-triple theorem.

If one C leaf lies outside the union of all selected menus, every D leaf must therefore lie in the menus of at least two distinct selected triple labels (counted with multiplicity if their geometric position sets coincide), allowing at most 3t D leaves by the 6t bound on total menu memberships. The symmetric statement holds if a D leaf lies outside. If every leaf lies inside the union, the combined leaf count is at most 6t and again at least one component has at most 3t leaves. Thus if both components have >3t leaves, at least one induced high six-critical core has at most L(r) vertices.

For clarity, this argument uses no cross-key theorem from the exact-two-core setting. The common triple for one cluster is not asserted to occur at every leaf pair when t>2; only the at-least-two distinct menus condition for each fixed opposing pair is used. No conclusion for more than two low components follows from the type-A repeat source, unless a different certificate independently supplies its hue condition.

## 5. Keep the much stronger unconditional t=3 result

For t=3, r=5. B(5)=73 and L(5)=105. Under no large-core hypothesis, the independent packing argument gives **at most 27** distinct physical failed-type-B triples by edge counts. We summarize the proof to maintain the sharper distinction here.

In §3 at r=5, overlap zero gives at most 30 vertices; overlap one gives at most 33 (common center outside Q) or 37 (shared pivot in Q). The lower v₆≥42 therefore forces each assigned cluster of triples to be pairwise 2-intersecting. Such a family either has a common pair {p,t} or is contained in a four-set with at most 4 members: take two sets {p,t,u},{p,t,v}; a set missing one common pin must include u,v and the other pin, forcing all further members into their four-pool.

For a common-pair cluster of m triples with distinct third centers w_i, let E be the sites off the two shared rings and any shared center included in Q. If both shared centers are outside Q, at least e−6 of these off-sites lie on each Γ_{w_i}, so m·binom(e−6,2)≤e(e−1) for e≥6 (count unordered E pairs having at most two common unit neighbors). If m≥9 this forces e≤11. Each base vertex needs an off-base neighbor so base size ≤4e. Edge count ≤2·44+4·11+31=163<182: 31 bounds edges of any at-most-12-site unit graph by degree Cauchy, since 32 edges give Σ d(d−1)≥64²/12−64>2·12·11. Thus m≤8.

If a shared center p belongs to Q, it is distinguished in every triple. Only five ordinary off-support exceptions remain per cover. Hence m·binom(e−5,2)≤e(e−1) for e≥5. If m≥10, then e≤9. In the notation of §3, |X|≤3e, |Y|≤2e. Edge count ≤2(|X|+|Y|)+4e+|X|+edges(E)≤17e+20≤173<182; the 20-edge bound on at-most-nine sites follows because 21 edges give Σ d(d−1)≥42²/9−42>2·9·8. So m≤9. Either way every cluster has ≤9 triples, giving the unconditional 27 across three cores. The both-leafless c=2 total-low cap is consequently 18·27−12=474, regardless of core sizes.

## 6. Honest implication for the actual open problem

These statements produce a quantitative, uniform structural dichotomy rather than a solution. Near radii grow only quadratically in t, not with H's total vertex count. A large multiplicity of failed palette tests, or sufficiently many opposing leaves, forces a bounded-size **induced six-critical nucleus**; if all cores are larger than the indicated threshold, the associated low structure is quantitatively restricted. But the currently checked lower bounds do not exclude cores below B(r) or L(r) once t≥3, and the number t of induced six-critical cores in a possible finite witness has no upper bound here. Even the condition “at most t failed triples” or low count ≤18t−12 is not itself a contradiction. A route to an actual no-witness theorem would need an independent restriction on high-core sizes/counts, or a way to exploit a bounded-size nucleus to extend the overall six-coloring; neither is presently supplied. The plane six-colorability problem remains unresolved.

*AI-assisted mathematical research, independently checked but not peer-reviewed. The underlying Hadwiger–Nelson question remains open in this manuscript.*
