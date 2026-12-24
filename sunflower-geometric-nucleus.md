# A sunflower alternative forces a geometric two-circle nucleus for arbitrary high-core count

**Theorem.** Let H be a finite six-chromatic geometrically marked planar unit-distance graph with exactly t induced six-vertex-critical cores. A palette triple is a geometrically independent high three-set S, with a distinguished w∈S, such that N_H(S)∪{w} sees every hue in every proper high coloring. Use the earlier general independent-transversal near radius r=r(t): r(1)=0,r(2)=2,r(3)=5,r(4)=10,r(5)=17,r(6)=26,… with r(t) at most (t−1)^2+1 for t≥4 and (t−1)^2 for t≥8. Define m₀=ceil(3(r+5)^2/2).

If there are more than 6t(m₀−1)^3 distinct physical palette triples, then one induced six-critical core admits a geometric support on at most two prescribed unit circles, with only r+O(1) off-sites, as specified below. This is stronger in form than the prior general bounded-nucleus size alternative. It is not an exclusion of arbitrary t or of a finite seven-chromatic graph.

Dependencies: audited general near-core assignment with source avoidance, [general-t-palette-nucleus.md](general-t-palette-nucleus.md); and the ring-deficit geometric bounds in [ring-deficits-three-four-core-packing.md](ring-deficits-three-four-core-packing.md) (companion proof, with its Gallai/codegree assumptions). The sunflower argument is analytic. No geometric inducedness is assumed.

## 1. Large certificate families admit a large sunflower

Choose a pivot for each physical certificate set and an assigned induced six-critical core Q avoiding the other two source sites, with at most r sites outside F=N_H(S)∪{w}. The earlier proof used only the bound on the number t of induced critical cores and the independent-transversal theorem. There are at most t clusters.

Recall the elementary sunflower lemma for n-uniform finite set families: more than n!(m−1)^n distinct sets imply m sets whose pairwise intersections are all the same common core K, equivalently disjoint petals S_i−K. For completeness induct on n. If there is a matching of m disjoint sets, use the empty common core. Otherwise take a maximal disjoint family of at most m−1 sets; its union U of size at most n(m−1) meets every member. For each x∈U the sets containing x, with x removed, form an (n−1)-uniform family admitting no m-sunflower (else re-adjoin x). Induction bounds that family by (n−1)!(m−1)^(n−1), and summing covers the entire family. The n=0 base is immediate for m≥2.

Thus the given triple count forces a sunflower of m=m₀ members all assigned to the same core Q. Its common core K has k≤2 pins because distinct triples cannot have a common core of size three. Its petals have size h=3−k and are mutually disjoint, with all mh petal centers distinct.

## 2. The shared-circle basis leaves few off-sites

Let E be the Q sites outside all k unit circles centered at K, and exclude a common center in Q from E if one exists. At most one common center can belong to Q: any shared center in Q must be the distinguished pin in every certificate, since Q avoids their source pairs. There are two cases:
- If no common center belongs to Q, each certificate has at most R=r+1 possible off-support exception sites in E (r outside F, plus its one pivot).
- If a common center belongs to Q, it is distinguished in every certificate and already excluded from E. Each certificate then has at most R=r off-support sites in E.

Write e=|E|. For each certificate all but at most R of the E sites must be geometrically unit from at least one of its h petal centers. Over the mh distinct petal centers, let d_j count E sites geometrically unit from that center. If e>R and L=e−R, this gives D=Σ d_j≥mL. Any two E points have at most two common geometric unit neighbors, so

    Σ_j d_j(d_j−1) ≤ 2 e(e−1).

If e≥R+h+1 then L≥h+1, and Cauchy gives

    m L(L−h)/h ≤ 2 e(e−1).

Indeed D²/(mh)−D is increasing for D≥mh/2, and at D=mL equals the displayed lower bound on Σ d_j(d_j−1). This calculation also allows a petal center itself to be an E-site; self is not a unit neighbor.

Set e₀=R+h+1. For e≥e₀, L=e−R≥((h+1)/e₀)e and L−h=e−R−h≥e/e₀. Thus the inequality would require

    m < 2h e₀²/(h+1) ≤ (3/2)(r+5)² ≤ m₀,

a contradiction to m=m₀. (The strict inequality uses e(e−1)<e²; e₀≤r+5 and h≤3.)

Therefore e≤R+h. In the case no common center is in Q this is e≤r+4−k; in the common distinguished center case it is e≤r+3−k. We have located a core on a common basis of at most two circles plus a bounded set of actual off-circle sites and at most one included common center. This is geometric support, not just total order.

## 3. Quantitative application of ring deficits

The companion ring-deficit bounds give the following explicit alternatives for a core obtained above. They use only the marked per-ring hexagon structure, Gallai low-degree forest of a six-critical graph, two-circle geometry and the previously audited edge lower bound e₆≥182.

- k=0: there are no shared circles, so |Q|=e≤r+4. This is impossible when r≤37 by v₆≥42.
- k=1, shared center outside Q: e≤r+3 and e≥28 outside its circle; the ring population is at most floor(12e/19), so |Q|≤floor(31e/19). This alternative is impossible when r≤24.
- k=1, shared center in Q: e≤r+2 and e≥25 outside its ring-plus-center; the ring population is at most floor(12e/13), giving |Q|≤1+floor(25e/13). This is impossible when r≤22.
- k=2, both centers outside Q: e≤r+2 and e≥15. In fact the base population b satisfies 14b≤44e+3 for any e: every base vertex has at least one off-neighbor, and light sites with exactly one are degree-five and base-degree-four; the Gallai low forest in the two circles has at most four triangular blocks (as proved in the companion). Its edge count yields 3b−3≤11r_B, where r_B counts base sites with at least two off-neighbors, and e-to-base incidence gives r_B≤4e−b. Hence |Q|≤e+floor((44e+3)/14), stronger than just order B(r). This case is impossible when r≤12.
- k=2, one shared distinguished center p in Q: e≤r+1 and e≥12 outside both rings and p. With the partition X=Q∩Γ_p,Y=the other ring excluding X,p, the ring bounds give |Y|≤floor(12e/7) and |X|≤floor(12(|Y|+e)/13). Thus Q has size at most 1+e+Y_max+floor(12(Y_max+e)/13). This case is impossible when r≤10.

These conclusions specifically require the two shared centers to be distinct and count the common center included in Q separately. Geometric contacts unmarked in H do not affect the upper bounds.

For t≤4 all alternatives are excluded by the established off-circle lower bounds and their small r, recovering finite certificate packing in a much looser quantitative way than the sharper earlier 18/12,672 theorems. Those sharper bounds remain preferable.

For **t=5**, r=17. The zero- and one-circle alternatives are both impossible. Thus if a huge failed-triple family exists (at the displayed sunflower threshold), there must be an actual induced six-critical core on two common geometric unit circles with at most 19 off-sites (both centers omitted), or with one distinguished center included and at most 18 off-sites. The corresponding order caps are 78 and 93: for e=19 the no-center base cap is floor((44·19+3)/14)=59; for e=18 the included-center cap gives Y≤30 and X≤44. Despite the very large threshold on family size, this geometric alternative is sharper than the earlier raw bound B(17)=217 and identifies a structured nucleus as the obstruction.

For t=6,7 a huge family cannot have a zero-circle nucleus because r≤37, so at least one common circle is required, with the stated bounded off-sites. For still larger t the same explicit formulas hold. They do not exclude the alternative nuclei: one would need an independent extension/colouring argument or stronger structural lower bounds on such near-circle six-critical cores. The theorem supplies no upper bound on t itself and does not settle any ordinary full-plane six-colorability question.

*AI-assisted mathematical research, independently checked but not peer-reviewed.*
