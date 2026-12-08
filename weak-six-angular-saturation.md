# Uniform separation of saturated angular families in weak colorings

Research note developed and independently checked with OpenAI GPT-6.2 Astra Ultra; not peer reviewed. These statements hold without regularity of the color classes; they do not settle whether a weak six-coloring exists. The main generalization is from a binary label selection to one-sided transport of the occurrence mask of an arbitrary intersecting family.

## Primary inputs, exceptional sets, and interpretation

Let \(P_x(e)\) denote the nonempty maximal palette at direction \(e\) and fixed center \(x\), as in [OpenAI, *The Euclidean plane is not five-colorable*, §5](https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/palettes.tex). The definition and the proofs of Palette Transfer (1)–(3), eqs. (10)–(11), and Sixty-degree Exclusion, eq. (12), apply to any finite label set (the arguments use finitely many labels and a countable family of traces per label). We write \(\kappa=\pi/3\), \(R(e)=e^{i\kappa}e\), and \(\sigma\) for angular probability.

The three inputs used below are:
- At each fixed \(x\), for almost every independent angular pair \((e,f)\) one has \(c(x+e+f)\notin P_x(e)\cup P_x(f)\).
- For any two fixed centers \(x,y\), a smooth representation \(y+f=x+s(f)+t(f)\) by nonparallel unit directions with \(s\) an angular local diffeomorphism gives \(P_y(f)\cap P_x(s(f))=\varnothing\) almost everywhere on its domain. This is Palette Transfer (3), not an assertion only for almost every pair of planar centers. Its proof perturbs the smooth inverse of the two-angle sum map along a realizing sequence for a trace at \(y\), uses the density statement (2) and strong \(L^1\) pullback continuity, then passes to that trace. The remark after the proof explicitly permits \(t(f)\) constant. A finite/countable cover of arcs suffices at each *fixed pair* \(x,y\).
- At each fixed \(x\), \(P_x(e)\cap P_x(Re)=\varnothing\) almost everywhere (the representation \(x+e=x+Re+R^{-1}e\)).

We use the extension of the Palette Cardinality proposition to \(|P_x|\le k-3\); its written proof works verbatim by taking a \((k-2)\)-subset of a too-large palette and producing uniformly separated binary centers with the fixed complementary pair. For six labels this is \(|P_x|\le3\).

## 1. Uniform separation of saturated masks

**Proposition.** Let \(\mathcal F\) be any fixed family of nonempty label sets such that every two of its members intersect. (The family is finite because the label set is finite.) Put
\[
 b_x(t)=\mathbf 1_{\{\exists D\in\mathcal F,\ D\subseteq P_x(e^{it})\}}.
\]
Then \(\int b_x\,d\sigma\le1/2\). There is an absolute \(\delta>0\), independent of the family, labeling, and number of labels, such that any two distinct centers with mass \(1/2\) for that same family are at least \(\delta\) apart. In particular this applies to the angular occurrence mask of a single fixed label. No agreement between \(b_x,b_y\) is assumed.

**Proof.** Disjoint palettes cannot both contain a member of \(\mathcal F\). Sixty-degree Exclusion gives \(b_x(t)+b_x(t+\kappa)\le1\) almost everywhere. Integrating gives the mass bound. At a saturated center it gives
\[
 b_x(t+\kappa)=1-b_x(t) \quad\hbox{a.e.}                      \tag{1}
\]
Fix two saturated centers \(x,y\). Rotate the common coordinates to make \(y-x=d>0\). For \(d<1/2\), set
\[
 \Theta_d(t)=t+\operatorname{Im}\log(1+de^{-it}),\qquad
 \alpha_\pm(t)=\Theta_d(t)\pm\arccos(|d+e^{it}|/2).
\]
Here the logarithm uses its branch near 1. The exact identity
\(y+e^{it}=x+e^{i\alpha_+(t)}+e^{i\alpha_-(t)}\) has nonparallel summands: their difference in argument is strictly between 0 and \(\pi\) since \(0<|d+e^{it}|<2\). The maps \(\alpha_\pm\) are smooth lifts of degree one and their derivatives converge uniformly to one as \(d\downarrow0\). They are orientation-preserving circle diffeomorphisms for all sufficiently small \(d\).

Apply Palette Transfer (3) using \(s(t)=e^{i\alpha_+(t)}\) to this pair of fixed centers. Disjointness followed by (1), with \(g(t)=\alpha_+(t)-\kappa\), yields \(b_y(t)\le b_x(g(t))\) almost everywhere. For \(g_j(t)=j\kappa+g(t-j\kappa)\), shifting the inequality by \(j\kappa\) and applying (1) at both ends gives
\[
 b_y(t)\le b_x(g_j(t))\quad (j\ \mathrm{even}),\qquad
 b_y(t)\ge b_x(g_j(t))\quad (j\ \mathrm{odd}).
\]
All needed null sets can be removed finitely and their pullbacks under these diffeomorphisms are null. Hence for \(j=0,2,4\), composing \(b_x(g_{j+3}(t))\le b_x(g_j(t))\) with the inverse of \(g_{j+3}\) gives
\[
 b_x(s)\le b_x(F_j(s)) \quad\hbox{a.e.},\qquad
 F_j=g_j\circ g_{j+3}^{-1}.                                 \tag{2}
\]
The indices here are taken modulo six; translating a lift by \(2\pi\) in the conjugation changes nothing.

For absolute constants the expansions in uniform \(C^2\) are
\[
 \Theta_d=t-d\sin t+O_{C^2}(d^2),\qquad
 |d+e^{it}|=1+d\cos t+O_{C^2}(d^2),
\]
and \(\frac{d}{dr}\arccos(r/2)|_{r=1}=-1/\sqrt3\). With \(a(t)=-\sin t-\cos t/\sqrt3\), this gives
\[
 g_j(t)=t+d a(t-j\kappa)+O_{C^2}(d^2),\quad
 g_j^{-1}(t)=t-d a(t-j\kappa)+O_{C^2}(d^2),\quad
 F_j(t)=t+2d a(t-j\kappa)+O_{C^2}(d^2).
\]
Inversion and composition have uniform remainders because they depend smoothly on \((t,d)\) on the compact circle and a small closed interval in \(d\); for inversion \(g_j'\) stays bounded away from zero. The last formula uses \(a(t-\pi)=-a(t)\). The amplitudes of \(2a\) and \(2a'\) are \(4/\sqrt3\); for each argument the three phases spaced by \(2\pi/3\) have maximum at least half the amplitude. Thus there is an absolute \(d_1>0\) such that for \(0<d<d_1\) and all \(t\)
\[
 \max_j(F_j(t)-t)\ge d,\qquad \max_j F_j'(t)\ge1+d,\qquad
 |F_j(t)-t|,\ |F_j'(t)-1|,\ |F_j''(t)|\le4d                 \tag{3}
\]
for \(j=0,2,4\). Indeed the limiting maximum after division by \(d\) is at least \(2/\sqrt3>1\) and the individual quantities after division have limits bounded in absolute value by \(4/\sqrt3<4\). Choose \(\delta=\min(d_1,1/32)\); this is a strictly positive absolute quantity, without an optimized numeric \(d_1\).

Here is the one-sided distortion argument, including why equality in (2) is unnecessary. Let \(A=\{t:b_x(t)=1\}\); it is \(2\pi\)-periodic with mass \(\pi\) per period. Equation (2) yields \(F_j(A)\subset A\) modulo null sets, and hence \(F_j(I)\setminus A\subset F_j(I\setminus A)\) modulo null sets for any interval \(I\). These conclusions also hold for any finite composition \(G\) of the three maps; the maps and their inverses send null sets to null sets, and there are only countably many finite words.

Set \(L=1/4\) and take any interval \(I_0\) of length in \((0,L)\). While \(\ell_r=|I_r|<L\), choose one of the three \(F_j\) whose derivative at the midpoint is at least \(1+d\), possible by (3), and let \(I_{r+1}=F_j(I_r)\). On \(I_r\), the slope is at least \(1+d-4d\ell_r/2\ge1+d/2\). Thus a first interval \(I_N\) of length at least \(L\) occurs after finitely many steps and \(\ell_N\le(1+4d)L\le(3/2)L\). Write \(G\) for the composition. Since all \(F_j'\ge1/2\), the pointwise derivative of \(\log F_j'\) has absolute value at most \(8d\). The chain rule gives
\[
 \operatorname{osc}_{I_0}\log G'
 \le 8d\sum_{r=0}^{N-1}\ell_r
 \le 8d\,\frac{\ell_N}{d/2}
 \le 24L=6,
\]
where the reciprocal geometric sum uses \(\ell_{r+1}\ge(1+d/2)\ell_r\). Forward inclusion and change of variables give
\[
 |I_N\setminus A|/|I_N|
 \le (\sup_{I_0}G'/\inf_{I_0}G')\ |I_0\setminus A|/|I_0|
 \le e^6 |I_0\setminus A|/|I_0|.
\]
Choose \(I_0\) shrinking about a density point of \(A\). Translating their terminal intervals by integral periods and passing to convergent endpoints gives an interval \([u,v]\) of length at least \(L\) on which \(A\) is conull: symmetric-difference measure of these intervals with the limiting one tends to zero, and their complementary fractions above tend to zero.

Now whenever \(A\) is conull on \([u,v]\) of length at least \(L\), select \(F_j\) with \(F_j(v)\ge v+d\), using (3). Since \(F_j(u)\le u+4d<u+L\le v\), the intervals \([u,v]\) and \(F_j([u,v])\) overlap. The latter is conull in \(A\) by forward inclusion, so \(A\) is conull on \([u,F_j(v)]\). Keep \(u\) fixed and repeat; each right endpoint advances by at least \(d\). After finitely many iterations this gives an interval of length at least \(2\pi\) conull in \(A\), contrary to its mass \(\pi\). This proves separation.

## 2. Two consequences for weak six-colorings

**No maximal pair mixed with an outside triple.** At any \(x\), if a fixed pair \(D\) occurs in \(P_x(e)\) on a set of angular measure \(1/2\), then no fixed triple \(T\) disjoint from \(D\) can occur in \(P_x(e)\) on positive angular measure.

Indeed suppose there are positively many such \(e\), and write \(\{q\}\) for the complement of \(D\cup T\). By Palette Transfer (1) at the fixed base \(x\), Fubini over the *two independent angular variables* shows that for almost every such \(e\), the actual sampling \(f\mapsto c(x+e+f)\) avoids \(T\) for almost every \(f\). The same Fubini argument shows it is typical for almost every \(f\): the preimage of the plane-null atypical set under \((e,f)\mapsto x+e+f\) is product-null, because the determinant is \(\sin(\arg f-\arg e)\ne0\) off a product-null set and the map has locally smooth inverses there. For each of the resulting positive-measure set of \(e\)'s, the constant-sequence sampling at \(z=x+e\) and radius one is therefore a trace at \(z\), and \(P_z(f)\) hits \(D\cup\{q\}\) almost everywhere. For this now *fixed* \(z\), Palette Transfer (3) applied to \(z+f=x+f+e\) gives \(P_z(f)\cap P_x(f)=\varnothing\) almost everywhere (omitting \(f=\pm e\)); the first endpoint is the identity and the second is constant. Thus the \(q\)-mask of \(z\) contains the full \(D\)-occurrence set at \(x\) modulo null sets. As its mass is at most \(1/2\), it is saturated. This is true for each individually selected \(z\); no common angular exceptional set over all \(z\) is needed. The positive-measure collection of \(z\)'s on the compact circle contradicts Proposition 1 for \(\mathcal F=\{\{q\}\}\).

**Dense transition locus.** Define \(\Gamma_x\) as in [OpenAI §6, Definition “Transition graph”](https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/transitions.tex): \(ij\) is an edge when for every centered ball the limsup of the area of \(i\leftrightarrow j\) transitions divided by displacement length is positive. The proof of “An edge has an avoiding trace,” eq. (15), works for six labels as written (only the two endpoint indicators are used). In particular \(P_x(e)\) is not contained in any edge of \(\Gamma_x\), almost everywhere.

In six colors two complementary triples cannot both occur on angular sets of positive measure at the same \(x\): their product has positive angular product measure and contradicts Palette Transfer (1), which would exclude every color at almost every associated sum. After discarding the finitely many angular-null triple types, Sixty-degree Exclusion therefore forbids adjacent triple slots.

Now let \(\overline{\Gamma_x}\) have matching number at most one. The family \(\mathcal F_x\) of nonempty sets of size \(\le2\) not contained in any edge of \(\Gamma_x\) is intersecting: its pairs are missing edges, hence pairwise intersecting. Its only possible singleton is an isolated \(\Gamma_x\) vertex \(a\) (two such vertices would yield two disjoint missing edges by choosing distinct other labels). If there is such an \(a\), every missing pair contains \(a\), because a missing pair avoiding \(a\) is disjoint from one of the five missing edges incident to \(a\). Hence the singleton also intersects every member. The \(\mathcal F_x\)-mask is exactly the set of small-palette angles modulo null sets. Adjacent small slots are impossible by intersection, and adjacent triple slots are impossible as above. The mask therefore alternates, has angular mass \(1/2\), and \(\mathcal F_x\) is nonempty. For each fixed family the corresponding centers are uniformly separated by Proposition 1. There are finitely many families on six labels, so the locus \(\{x:\nu(\overline{\Gamma_x})\le1\}\) meets every compact set in a finite set. This is not local finiteness of *all* cyclic centers; a triangle cycle alone is not covered.

Finally \(\Gamma_x\) cannot contain \(K_6\) with just one edge \(D\) removed. There are no isolated vertices and the only possible small palette is \(D\); it must occur on exactly half the angles by alternating as above. Every triple slot is disjoint from an adjacent \(D\) slot, so some fixed triple disjoint from \(D\) occurs on positive measure. This contradicts the first consequence. In particular \(K_6\) itself is excluded. These are necessary restrictions, not a classification of the remaining transition graphs.

## 3. Bipartite disjointness criterion and a matching-two case

At a fixed center let \(G(P_x)\) be the graph of positive-angular-measure palette types, with an edge between disjoint types. Null types can be discarded because there are finitely many. If this graph is bipartite, each side in any bipartition is an intersecting family, and any two adjacent angular slots belong to opposite sides by Sixty-degree Exclusion. The family mask of either side is therefore saturated. Since the total number of families is finite, all centers with bipartite \(G(P_x)\) together meet each compact set in finitely many points. This criterion concerns the full disjointness graph, not just whether particular disjoint types occur adjacent at that center.

In particular, suppose the missing edges of \(\Gamma_x\) are exactly two disjoint pairs \(D,E\). There are no isolated vertices. Every small palette is \(D\) or \(E\). For almost every triple slot its next slot is small, so its triple is disjoint from at least one of \(D,E\). It cannot be disjoint from both, because their union has four labels. The palette types thus partition into the fixed intersecting families
\[
 \mathcal F_D=\{D\}\cup\{T:|T|=3,\ T\cap E=\varnothing\},
 \qquad
 \mathcal F_E=\{E\}\cup\{T:|T|=3,\ T\cap D=\varnothing\}.
\]
Each family is intersecting because all its triples lie in one four-set, where they must also intersect the indicated two-set. Sixty-degree Exclusion alternates the two sides, giving saturation for the fixed \(\mathcal F_D\). For each exact pair \(D,E\) the centers are uniformly separated. This is not a statement for a general missing-edge graph of matching number two. For example missing pairs \(12,34,25,13\) already permit the induced abstract disjointness five-cycle \(456,12,34,25,13,456\); the matching number of those missing pairs is two. This is a combinatorial limitation, not an angular realization or a coloring.
