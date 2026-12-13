# Closed-disk restrictions under trivalence alone

Work under the single trivalence hypothesis of [the paired-cluster switch](trivalent-paired-cluster-switch.md): each site of the robust cycle locus \(Z\) supports exactly three of the six labels. That triple is called its type. Two sites sharing two labels **may** be at unit distance. We establish three conclusions.

* For a fixed type, distance strictly below one is an equivalence relation. Each class is compact of diameter strictly below one. A closed unit disk centered on \(Z\) meets at most two classes of a fixed type.
* **No fork.** The closed unit disk at \(p\in Z\) cannot contain two sites whose types, together with that of \(p\), are three distinct triples from four labels.
* **Private pair.** Some pair in the type of \(p\) is retained only by its own type among the sites of \(Z\) in this **closed** disk.

## 1. Transverse contacts and the switched angular degree

Use a center \(p\) of type \(A\), complementary triple \(B\), and the angular traces of [the paired-cluster switch, §5](trivalent-paired-cluster-switch.md). In particular each event for \(ij\subset B\) is at a point carrying that robust edge and has the low and high witness endpoints of [the torus trace, §2](switched-torus-trace.md). No site in the fixed narrow annulus about \(\Gamma_p\) carries all of \(B\), by the complementary gap. We verify the changes needed to use the earlier degree and transport proofs.

Consider sites \(p,p'\) of type \(A\), possibly identical, and a unit contact \(r\in\Gamma_p,\ s\in\Gamma_{p'}\) transverse on both circles. If both have the same two labels \(i,j\) of \(B\), they cannot both be in \(Z\). Otherwise their two triples are \(ijc,ijc'\) with \(c,c'\in A\); the third labels are different since an identical-type unit pair is impossible by complementary circle coverage. Thus \(F_c\) contains a through-arc of \(\Gamma_s\) at \(r\) by [the gate observation, §1](trivalent-paired-cluster-switch.md). This is impossible against \(p\in F_c\) by transversality.

This supplies the only shared-pair exclusion needed in [the switched degree proof, §§1–3](switched-three-hue-degree.md) and in [the cross-contact argument, §1](switched-equal-type-signs.md). Explicitly, for a common \(B\) event edge at two contacting positions, at least one point is outside \(Z\) so its witness is nondegenerate and has a strict comparison to the other point. The resulting simultaneous absence of both labels on one small side of the other position, and actual \(B\)-coverage of that circle, place all three \(B\) labels there, hence it too is outside \(Z\). The comparison and chamber proofs therefore apply with the same inequalities. For the intrinsic \(60^\circ\) shift the two contacts are automatically transverse.

The resonance argument in [the switched degree proof, §4](switched-three-hue-degree.md) forces each of the six positions \(r_j\) to be in \(Z\), with at least two \(B\) labels. Hence it has precisely two. Jumps of magnitude two still fail, and jumps of magnitude one would give types \(a_j b_j b_{j+1}\) in cyclic notation. If \(a_j=a_{j+1}\), the circle about \(r_{j+1}\) has a through-arc of \(b_j\) at \(r_j\). But \(r_{j-1}\) supports \(b_j\) and gives a transverse unit witness. Thus all neighboring \(a\)'s differ and [the six-switch lemma](six-complementary-switches.md) excludes this pattern as before. This proves \(d\equiv3\bmod6\) for every such monotone lifted trace.

The proof of [degree transport, §§1–3](switched-degree-transport.md) now gives (i) no \(W_{ij}\) repeated at a \(60^\circ\) shift, (ii) literal projection \(d\,\partial B\) for the switched circulations at sufficiently late stages, and (iii) impossibility of covering \(W_{ij}\) by two arcs of length at most \(60^\circ\). Indeed the common-edge proof and its three consequences are established above, and the late finite diagrams, endpoint and terminal assertions are supplied by the paired-cluster construction. The transport proof uses these diagrams, not which cells were added to obtain them.

The [equal-type sign theorem, §§1–4](switched-equal-type-signs.md) applies as well. The cross-contact chamber argument uses precisely the transverse observation above. For the case of equal-type centers at distance two with midpoint in \(Z\), that midpoint carries **at most** two \(B\) labels; the argument there needs only that bound (a nonstationary jump in its fiber then forces exactly two). Consequently all the degree comparisons and the first conclusion of this note follow. There are uniformly \(O((R+1)^2)\) classes meeting a disk of radius \(R\), by separation within each type.

## 2. Terminals and complementary vetoes on the boundary

Fix \(p\in Z\) and its switched finite sums using [the paired-cluster switch, §5](trivalent-paired-cluster-switch.md). For a pair of \(B\) labels, the limiting inside terminals attached to its event set must include at least two types. Otherwise they lie in at most two proximity classes by §1. Within each class the circle points assigned to these terminals are mutually within one: the true same-hue components of the terminals include the assigned points, and their cross distances are at most one by [the component sign lemma](short-lifted-cycle-barrier.md) and the strict proximity inside a class. Thus each class's event bearings lie in one arc of length at most \(60^\circ\), contradicting (iii). This is the terminal argument of [the two-common-label proof, §1](two-shared-unit-pair.md). The terminals lie in the closed unit disk and none has type \(B\).

Use cyclically indexed triples \(A=(a_1,a_2,a_3)\), \(B=(b_1,b_2,b_3)\). Write
\[
               U_{jz}=[a_j,b_{z+1},b_{z+2}],\qquad
               V_{jz}=[b_z,a_{j+1},a_{j+2}]
\]
for complementary types with the indicated orientations. If \(V_{jz}\) occurs anywhere in the closed unit disk, \(U_{jz}\) cannot be one of the limiting inside-terminal types for the corresponding pair. This follows from the complementary gap unless the two positions are antipodes on the unit circle. That last case is excluded by the extra terminal property of the paired-cluster switch. Consequently at most one \(V\) type occurs per column in this **closed** disk, since at least two \(U\) types per column supply limiting terminals. This is no-fork.

We need a slightly more uniform version for the private pair. Whenever \(V_{jz}\) occurs in the closed unit disk, then for all sufficiently late stages of the switched sum there is **no** nonzero cell contribution centered at type \(U_{jz}\) in the inner disk or among the selected cells. Indeed any such sequence has a subsequence of centers tending to this type in the closed unit disk since the selected centers have radius at most \(1+\tau\). The complementary gap would again require antipodes. At the antipode the only \(A\) cluster is of hue \(a_j\), and the last paragraph of the paired-cluster proof excludes **all selected clusters of this hue** in a fixed neighborhood there, not merely clusters carrying limiting event terminals. The inner disk has fixed radius below one, also impossible.

## 3. The private pair

Suppose no pair is private. The occurring \(V\) types in the closed disk then occupy all three rows and at most one place in each column. Reorder \(A,B\) to make them diagonal, adjusting orientations; \(d\) remains odd. For all sufficiently late stages there are no other \(V\) types contributing: the finitely many types missing the closed disk are absent in some neighborhood of it by closedness. Also all diagonal \(U\) types are excluded from the sum by §2.

The literal boundary equations of [the two-common-label proof, §2](two-shared-unit-pair.md) apply to these inner and selected cells. Writing \(U,V\) now for their total oriented coefficients, \(L\) for the total on \(A\), and \(R\) for the displayed skew matrix there, they give
\[
          {\bf1}^{t}U=d{\bf1}^{t},\qquad V{\bf1}=-L{\bf1},\qquad UR=-RV.
\]
Indeed the summed boundary is \(d\,\partial B\) by (ii), and there is no type \(B\) among the contributing centers. Hence \(V=-LI\), \(U_{jj}=0\), \((U-LI)R=0\); the constant rows of \(U-LI\) have value \(-L\), forcing \(d=-2L\), impossible. This proves the private-pair conclusion.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
