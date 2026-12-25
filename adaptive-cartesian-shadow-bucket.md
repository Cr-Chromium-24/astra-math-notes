# Adaptive Cartesian-shadow and middle-bucket coloring for finite number-field unit graphs

**Status.** AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. Exact constructive criterion with a connected benchmark family illustrating that it applies where the previously published small valuation-menu tests fail. This is not a guarantee for arbitrary finite graphs, not a new lower-bound graph, and not an unrestricted six-coloring of a number field or the real plane. The criterion colors the **specified unit edges** of its input graph; an unintended extra unit edge must be included separately if an induced unit graph is desired.

## 1. A decomposition that saves palettes

Let \(F\subset\mathbb R\) be a real number field and \(v\) a place of \(F\) where \(L=F(i)\) splits. Write \(K=F_v\), let \(\pi\) be a uniformizer of its valuation ring \(\mathcal O\), let the residue field have size \(q\), and fix \(\tau\in K\) with \(\tau^2=-1\). For a point with coordinates in \(F\) put
\[
 U=x+\tau y,\quad V=x-\tau y .
\]
On an actual unit edge, \(\Delta U\Delta V=1\), and write \(j=v(\Delta U)=-v(\Delta V)\). Use any finite graph \(G\) of actual unit edges, induced or not.

### A single cut

For an integer threshold \(t\), assign to its vertices the labels
\[
 P(z)=U(z)+\pi^t\mathcal O,\qquad Q(z)=V(z)+\pi^{1-t}\mathcal O .
\]
If \(j<t\), the edge changes \(P\) and leaves \(Q\) constant. If \(j\ge t\), it changes \(Q\) and leaves \(P\) constant.

Define \(G_P\) on the distinct \(P\)-labels, putting an edge between the two endpoint labels of every actual edge of the first type; define \(G_Q\) analogously using the second type. These are simple loopless graphs, not necessarily the full graphs of possible local differences. Every edge of \(G\) is mapped to a Cartesian-product edge of \(G_P\square G_Q\); multiplicities of vertices with a label pair are harmless.

Consequently, if \(G_P\) and \(G_Q\) have proper colorings with palettes of sizes at most \(h\), assign their colors in \(\mathbb Z/h\mathbb Z\) and give \(z\) the label
\[
 C(z)=c_P(P(z))+c_Q(Q(z))\pmod h .                              \tag{1}
\]
Exactly one summand changes on any edge, so the label changes. This is the familiar elementary Cartesian-product coloring rule applied to an arithmetic decomposition of the actual field graph. Crucially it uses the **maximum**, not the product, of the two palette sizes. The argument is valid for abstract contraction quotients as well, whenever the opposite edge class is contracted and the resulting kept edges have no loops. The residue labels here give an explicit certificate that there are no loops.

This can be a finite search tool: construct the two actual quotient graphs and test their small-\(h\) coloring independently. No characterization of their actual chromatic numbers by the previous upper bounds is assumed.

### An arbitrary middle interval, with independently colored buckets

For integers \(a\le b\), use instead
\[
 P(z)=U(z)+\pi^a\mathcal O,\qquad
 Q(z)=V(z)+\pi^{-b}\mathcal O.
\]
Now classify edges into **low** (\(j<a\)), **middle** (\(a\le j\le b\)) and **high** (\(j>b\)):

* Low edges change \(P\) and leave \(Q\) constant, since \(-j\ge1-a\ge-b\).
* High edges leave \(P\) constant and change \(Q\).
* Middle edges leave **both** labels constant.

Construct the actual low \(P\)-quotient and high \(Q\)-quotient as before. Suppose each of these can be \(h\)-colored. Equation (1) properly colors all low and high edges and is constant on every product-label bucket
\[
 B_{p,q}=\{z:P(z)=p,\ Q(z)=q\}.
\]
Every middle edge lies within a bucket. Suppose each bucket's middle-edge graph can be \(k\)-colored, using any method and entirely independent choices in distinct buckets. Give each original vertex the ordered pair of its outer label (1) and its chosen inner \(k\)-color. This properly colors **all** edges with \(hk\) colors.

The same test may be applied recursively to the individual middle buckets, with a *different local place, different thresholds, different local valuation menu, or general graph coloring* in each bucket. In particular an outer \(h=3\) construction with bipartite bucket graphs uses six colors, as does outer \(h=2\) with independently three-colorable buckets. There is no requirement that every middle edge throughout \(G\) lies in one common local menu. This is an adaptive mixed-place construction, rather than a uniform coloring of the entire local hyperbola.

One can also discard all actual edges already separated by (1) and color remaining edges inside its hue classes with a fresh palette; the bucket version above is the clean exact certificate and requires no cross-bucket check on inner colors.

## 2. A cheap exact upper bound for each local shadow

For the two quotient graphs above, a sufficient bound can be computed without even listing their actual edges. On the finite distinct \(P\)-labels, put all pairs whose valuation of the \(U\)-difference lies in the selected low menu. Likewise for \(Q\) and the negative of the selected high menu. A valuation of a difference between distinct residue labels is well-defined independent of representatives: for a \(P\)-label difference it is strictly below the quotient ideal's level.

These one-dimensional enlarged graphs have an exact simple coloring recursion. For a finite set of pairwise distinct local labels, consider its rooted residue tree, recursively partitioning a nontrivial cluster at the least valuation of a difference of two members into classes that agree to strictly higher valuation. This process terminates on singletons; all pairs of labels in different children of the cluster have the same valuation \(r\), the current split level. If \(r\) lies in the allowed difference menu, the graph on this cluster is the **complete join** of its child graphs. Its chromatic and clique numbers are respectively the sums of the corresponding child numbers: colors cannot be shared between children, and maximum cliques may be united. If \(r\) is not allowed, the graph is the **disjoint union** of the child graphs, so its chromatic and clique numbers are the respective maxima. Starting at singletons with score 1, induction gives a common exact value of chromatic and clique number. This is the standard join/union cograph recursion, derived here directly from the ultrametric property. It also constructs a coloring of the shadow by disjoint child palettes at join nodes, and reuse of palettes at union nodes.

The result is an upper bound on the *actual* factor graph, not a lower bound on it. A clique in an enlarged shadow need not be a clique in the actual quotient or in the original field graph. An actual quotient solver can find a much better coloring than the enlargement, as in the certificate family below.

For the no-middle test, order the distinct valuation levels of \(G\) as \(j_1<\cdots<j_m\). Let \(A(k)\) be the enlarged \(U\)-shadow score using the first \(k\) levels, and \(B(k)\) the enlarged \(V\)-shadow score using the negatives of the remaining levels. Coordinates can equivalently be kept as distinct actual \(U,V\) values before taking quotient labels: any duplication inside a quotient coset merely gives nonadjacent twins with the same external adjacency, so it does not change the shadow chromatic/clique number. As \(k\) increases, \(A(k)\) is nondecreasing and \(B(k)\) nonincreasing. They have boundary values \(A(0)=B(m)=1\) for a nonempty graph. One can thus optimize the maximum score efficiently near their crossing.

A useful contrapositive is that a non-six-colorable field graph must fail this sufficient no-middle shadow test at every threshold at every considered split place. Let \(k_0\) be the first \(k\) for which \(A(k)\ge7\), which must exist since otherwise \(k=m\) passes. Failure at \(k_0-1\) gives \(B(k_0-1)\ge7\). Thus there is a **common pivot** \(j_{k_0}\): the enlarged lower \(U\)-shadow, including that level, has a clique of seven; the enlarged upper \(V\)-shadow, also including that original upper/lower pivot, has a clique of seven. This is a structural necessary condition on the finite coordinate shadow and gives an efficient constructive test when no such obstruction occurs. The shadow cliques are not asserted to be physical planar cliques.

## 3. Finite adaptive certificates and what must be checked

Here is a precise certificate format, independent of the method for finding a coloring.

* Supply a threshold or middle interval and a split place; form the indicated labels from the actual field positions.
* Supply proper colorings of the two **actual** quotient factor graphs; optionally give the residue-tree coloring of their enlarged versions instead.
* In the middle-interval case, supply inner colorings of every nontrivial middle-edge graph within a product-label bucket. Their choices are independent; they may be supplied by another arithmetic residue-menu construction or by a completely general finite graph solver.
* Verify each actual edge against its class and the indicated factor coloring, and use the modular sum and optional ordered pair as above.

A recursive certificate is a finite tree of these choices with palette budget divided only at genuine middle stages. There is no need for each individual place's full direction menu to be small. Conversely failure of a fixed threshold, failure of an enlarged shadow test, or resource exhaustion of a finite solver is not a certificate of non-six-colorability. No theorem here guarantees a successful certificate for every finite graph.

## 4. A connected explicit family beyond all earlier global small-menu tests

This family is a test of the **adaptive arithmetic certificate**, not a new high-chromatic graph. The abstract graphs in it are already three-colorable Cartesian products. Their importance here is that the actual coordinate menus can evade the earlier uniform single-place and mixed-place simple tests by arbitrarily large margins, so the new decomposition is not merely a different way to prove those same conditions, or a trick of coloring disjoint components.

Use \(F=\mathbb Q(\sqrt d)\) with \(d=635087\), or the other selectable plane-equivalent radicand \(d=11108159\) from the preceding manuscript. Both have \(d\equiv7\bmod8\) and \(d\equiv2\bmod3\). The places \(v_2,v_3\) are the unique places over 2 and 3, and split in \(L/F\); their residue fields are respectively \(\mathbb F_2,\mathbb F_9\). Retain the other split places used in the earlier uniform tests.

### Prescribing rotations

For any finite list of split places, a norm-one element \(\rho\in L\) can have arbitrarily prescribed integer valuations at them (choosing one of the two conjugate primes at each place). This follows from the rational parameterization
\[
 u(t)=\frac{t+i}{t-i},\qquad t\in F,\qquad u(t)\overline{u(t)}=1.
\]
At a split place its \(U\)-value is \((t+\tau)/(t-\tau)\). Pick a nonzero target of the desired valuation that is not 1, then its inverse parameter \(t=\tau(u+1)/(u-1)\) exists. Approximate the finitely many local parameters simultaneously by \(t\in F\), closely enough that no prescribed valuation changes. For completeness this finite-place approximation follows from density of \(F\) in each completion and the ordinary Chinese remainder theorem: first choose approximants \(t_v\in F\) individually, clear a common integer denominator to make them integral, choose sufficiently deep congruences at the finitely many distinct prime ideals, apply CRT in the ring of integers, and divide the denominator back. The rational parameterization is continuous wherever the denominator does not vanish. Here the actual global \(t\) is real, so the complex denominator never vanishes.

Multiplying planar positions, represented by \(z=x+iy\in L\), by \(\rho\) is a real unit rotation. It shifts all valuations of nonzero \(U\)-differences by the prescribed local integer, and all valuations of nonzero \(V\)-differences by its negative.

### A concrete odd unit cycle with uniform 3-adic level

Take any odd integer \(k\) divisible by 3, put \(T=k\sqrt d\), and write \(u=(T+i)/(T-i)\), so \(|u|=1\) as a real planar complex displacement. Then
\[
 u+\bar u=\frac{2(k^2d-1)}{k^2d+1},
\]
a positive real number. Let \(M=(k^2d+1)/4\) and \(N=(k^2d-1)/2\). These are positive integers, with \(N\) odd, since \(k^2d\equiv7\bmod8\). The walk with \(M\) successive steps \(u\), \(M\) steps \(\bar u\), and \(N\) steps \(-1\), closes. Its three subdivided sides form a nondegenerate simple real triangle (positive horizontal displacement on each equal side, opposite nonzero vertical components), so its intermediate vertices are all distinct except the final return. Use only its successive unit edges. This is a simple odd cycle of length \(2M+N=k^2d\), with all vertices in \(F^2\). Additional unit pairs, if any, are not included as graph edges.

At \(v_3\), the element \(T\) is divisible by the uniformizer since \(k\) is divisible by 3 and \(\sqrt d\) is a unit there; \(T\pm\tau\) are both units. Thus \(u,\bar u,-1\) all have \(U\)-valuation zero. The entire odd cycle has the single level zero at \(v_3\). It is indeed three-colorable (also directly by the previous \(\mathbb F_9\) single-level trit).

### The three finite factors

Take a connected factor \(A\) consisting of that odd cycle and a path attached to one of its vertices. Choose the path's step directions through the prescribed-rotation property so that the path alone contains as many distinct \(v_2\) levels as desired (at least six), all with \(v_3\)-level zero. The path can be made collision-free: at each step prescribe its \(U\)-valuation at \(v_2\) strictly below the valuations of all nonzero differences from the current endpoint to the previously used vertices. Its displaced endpoint cannot coincide with any of them by the ultrametric inequality. Thus \(A\) is an explicit connected three-chromatic specified-edge graph. Construct a second \(B\) similarly. If using the selectable field's extra mixed tests at the two places over 5, also prescribe zero valuation there for all path directions in each factor (not needed of their odd-cycle directions).

Take \(C\) to be a path of three steps. Choose each step to lie in one of two prescribed levels at \(v_2\) (say levels 0 and 1), but use three distinct levels at \(v_3\), at each considered place over 5, and each considered place over 13,17,29. This is possible simultaneously by the same local parameter approximation. Choosing the three \(v_3\)-levels decreasing strictly below those of previous endpoint differences makes the path collision-free. This path is bipartite and has the exact binary pair-menu coloring at \(v_2\).

### Separate the three factors geometrically and arithmetically

Rotate the finite configurations \(A,C,B\) separately by global norm-one elements. Use the local prescription lemma to set:

* at \(v_3\), the rotation of \(A\) has valuation 0 and that of \(B\) valuation 1, so the entire two cycles-plus-path factors are each at one, but different, selected level; \(C\) may use any shift;
* in the selectable field, shift the path directions of \(A\) at both places over 5 to level 0 and those of \(B\) to level 1;
* at \(v_2\), let the rotation of \(C\) have shift zero. All nonzero \(U,V\)-differences of vertices in each factor have finite valuations, because the local splitting maps are injective field embeddings on \(L\). Choose integers \(a\le b\) so that every \(C\)-difference has \(v_2(U)\ge a,\ v_2(V)\ge-b\).
  Then choose the shift for \(A\) sufficiently negative that all its \(U\)-differences have valuation \(<a\) and all its \(V\)-differences have valuation \(\ge-b\). Choose the shift for \(B\) sufficiently positive that all its \(V\)-differences have valuation \(<-b\), all its \(U\)-differences valuation \(\ge a\), and in fact all its \(U\)-differences have valuations greater than the largest nonzero \(U\)-difference valuation in \(C\).

All prescriptions for a given rotation are simultaneous finite prescriptions, so they are consistent by the lemma. These strict valuation inequalities hold for all **pairwise vertex differences**, not only for the chosen edges. Translating the factor point sets by anchors if convenient does not affect them.

Form the specified-edge graph of the Cartesian product \(A\square C\square B\) at the actual positions
\[
 p_{i,\ell,j}=\rho_A a_i+\rho_C c_\ell+\rho_B b_j\in L .
\]
It is injective: if two tuples have different \(A\)-coordinates, the \(A\) contribution has unique strictly smallest \(U\)-valuation compared with all nonzero other contributions; if their \(A\)-coordinates coincide and \(C\)-coordinates differ, the \(C\) contribution similarly dominates \(B\). If only \(B\) differs it is nonzero outright. The ultrametric inequality with a unique least valuation shows that these sums cannot vanish. Thus distinct product tuples are distinct real planar points. A chosen Cartesian product edge changes just one factor along its unit edge, hence is an actual unit edge; distances between other product pairs are immaterial and are not claimed nonunit.

At the selected \(v_2\) interval \([a,b]\), the \(P=U\bmod\pi^a\) labels distinguish exactly the \(A\)-factor vertices (the other factors project to constants). The \(Q=V\bmod\pi^{-b}\) labels distinguish exactly the \(B\)-factor vertices. The actual low quotient is consequently \(A\), the actual high quotient \(B\), and each middle bucket consists of one copy of \(C\), with its path edges. Our arithmetic algorithm colors the outer quotients by their different \(v_3\) single-level trits and sums them modulo 3; the middle buckets receive binary path colors (or the exact \(v_2\) pair-digit). It therefore gives six colors for the entire connected graph. The known Cartesian product structure also directly shows that its actual chromatic number is three, since \(A,B\) contain odd cycles and all factors are at most three-colorable. We do not portray the example as a graph actually requiring six colors.

Nevertheless the **preceding uniform menu tests do not suffice on these coordinates**: the full \(v_2\) menu is arbitrarily large by the attached paths; deleting any one \(v_3\)-level still leaves at least one whole long \(A\) or \(B\) path with at least six distinct \(v_2\)-levels, so the earlier binary-pair plus one ternary global test fails. The middle path has distinct levels at all the other selected split places, defeating the earlier global single-level tests there. For the selectable field, its three distinct 5-adic levels also defeat the global two-level five-color tests, and the two outer paths defeat the mixed \(v_2\) pair plus single 5-adic trit tests by the same deletion argument. Yet the adaptive certificate works because it recognizes the three different substructures rather than paying a product palette for all of them at once or trying to fit the full graph into one local menu.

This family can be arbitrarily large while connected; the argument is a symbolic exact finite certificate, without storing its enormous list of product vertices. It illustrates a capability of the criterion, not a proof that arbitrary finite unit graphs decompose this way.

## 5. Scope and remaining global problem

The additive sum coloring on a Cartesian product is classical: see Sabidussi (1957), Lemma 2.6, [DOI 10.4153/CJM-1957-060-7](https://doi.org/10.4153/CJM-1957-060-7). The join/union clique-coloring recursion is standard cograph theory; see Corneil et al. (1981), [DOI 10.1016/0166-218X(81)90013-5](https://doi.org/10.1016/0166-218X(81)90013-5), and (1985), [DOI 10.1137/0214065](https://doi.org/10.1137/0214065). We do not claim to invent these constructions. The specific application here is the arithmetic fact that opposite local valuations force complementary invariant residue labels of actual field unit edges, and the adaptive use of actual quotient graphs and independently colored middle buckets across different places.

It is natural to search for such certificates in real finite field embeddings, perhaps using actual quotient SAT/coloring rather than the coarser shadow scores. But a finite graph may have interlaced valuation menus at every split place and large, overlapping projected quotients; no theorem shows that these factor graphs or buckets always fall into the desired palette budgets. The prior local spectral and ordinary local impossibility results already prohibit simply treating the whole local hyperbola as globally six-colorable. A successful whole-field construction would need a way to guarantee a successful adaptive decomposition for **every** finite embedded unit graph, or another mechanism. That step is still missing.

[Independent small-shadow replay](independent-adaptive-shadow-replay.js) compares 4,084 shadow graphs and 2,553 quotient-twin instances against direct finite checks. The constructions in this document use only elementary local field definitions, finite graph colors and weak approximation for finitely many prescribed valuations. The external number-field/full-plane equivalence is needed solely if one eventually proves six-colorability for every finite graph over a chosen equivalent field; none of the present examples or sufficient tests constitutes such a proof.
