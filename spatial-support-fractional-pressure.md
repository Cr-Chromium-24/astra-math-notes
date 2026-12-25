# Spatial essential-support pressure in a hypothetical weak six-coloring
This is an unrestricted necessary condition on a weak measurable proper six-coloring of the plane. It does not decide whether such a coloring exists. 

## 1. Results

Let \(A_1,\ldots,A_6\) be a weak measurable proper coloring of the plane, \(H_i\) the closed spatial essential support of \(A_i\), and
\[
s(x)=|\{i:x\in H_i\}|,\qquad L_j=\{x:s(x)\ge j\}.
\]
The sets \(L_j\) are closed. They are spatial supports of the original color indicators, not angular trace palettes and not the positive-coordinate/available-label support of a fuzzy energy minimizer.

For every finite unit-distance graph \(G=(V,E)\) embedded in this plane, every nonnegative vertex weighting \(w\), and the usual weighted independence number \(\alpha_w(G)\), define \(\alpha_{2,w}(G)\) to be the maximum weight of a vertex subset whose induced subgraph is bipartite. Then
\[
\boxed{\sum_{v\in V}w(v)\bigl(2+1_{L_5}(v)+1_{L_6}(v)\bigr)
\ \le\ 6\alpha_{2,w}(G)\ \le\ 12\alpha_w(G).}
\tag{1}
\]
In fact the vertices admit a deterministic heterogeneous multicoloring with 12 tagged hues, demanding at least two at all vertices, three at \(L_5\), and four at \(L_6\). The locus \(L_6\) itself has a two-fold coloring with six hues on every finite subgraph, and \(L_5\) a three-fold coloring with twelve. Thus their fractional chromatic numbers are at most 3 and 4 respectively. Formula (1), with bipartite rather than only independent sets, permits finite certificate strengthening.

Using the known \(0.2470\) density cap and Li–Su's finite-independence asymptotic,
\[
\boxed{\limsup_{R\to\infty}\ \sup_{z\in\mathbb R^2}
\frac{|L_5\cap B(z,R)|+|L_6\cap B(z,R)|}{\pi R^2}
\ \le\ 0.964.}
\tag{2}
\]
Consequently the open set \(O_4=\mathbb R^2\setminus L_5\), consisting exactly of points with a neighborhood using at most four hues a.e., has disk lower Banach density at least \(0.036\). More precisely, uniformly in the large-disk limit its density minus that of \(L_6\) is at least \(0.036\). Independently of the precise numerical cap, any fixed graph of independence ratio below \(1/4\) forces every translate of that graph to have a vertex in \(O_4\); hence \(O_4\) is relatively dense.

A topology refinement for exact-support open domains follows in Section 5. In particular for each fixed quartet \(I\) of hues, the open region where exactly those four spatial supports are present throughout local neighborhoods cannot contain any open disk of radius exceeding one. If there is no open patch using at most three hues, then every open disk of radius \(>1\) meets \(L_5\), while \(O_4\) remains open and has the positive lower density above. No uniform positive inradius of the individual low-support patches is claimed.

### Sources and priority

The palette and transition arguments used below are from OpenAI, *The Euclidean plane is not five-colorable* (September 23, 2026):
https://github.com/openai/math/tree/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026
The relevant source statements, with short proofs restated for clarity of six-hue scope, occur in:
https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/palettes.tex
https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/transitions.tex

G. Ambrus, A. Csiszárik, M. Matolcsi, D. Varga, P. Zsámboki, *The density of planar sets avoiding unit distances*, arXiv:2207.14179v3, Theorem 1, Mathematical Programming (DOI 10.1007/s10107-023-02012-9), https://arxiv.org/abs/2207.14179, proves \(m_1\le0.2470\) for measurable 1-avoiding sets.

S. Li and Y. Su, *Every n points in the plane contain (m1 + o(1)) n points with no unit distance*, arXiv:2610.15424v1 (11 October 2026), https://arxiv.org/abs/2610.15424, proves \(f(n)/n\to m_1\), where \(f(n)\) is the least independence number over \(n\)-point planar unit-distance graphs. The authors report a Lean 4 formalization; this manuscript uses their stated theorem and does not independently replay their formal files.

Á. Dúcz and D. Varga, *A unit-distance graph in the plane with independence ratio below 1/4*, arXiv:2606.28157v1, https://arxiv.org/abs/2606.28157, proves existence of a finite graph with \(\alpha(G)/|V(G)|<1/4\). This provides a strict, nonnumerical fallback without needing the Li–Su asymptotic.

The new contribution is linking spatial essential-support multiplicity to the angular-palette fold demand and its weighted independence consequences, then to the quantitative spatial density and conditional exact-support topology. The cited fractional and measurable independence bounds themselves are imported. Targeted literature search found these direct sources but no identical high-support locus inequality; this is not a conclusive priority claim. The earlier quantitative four-support ground-state result concerned positive fuzzy coordinates/available labels, not these closed sets \(H_i\).

## 2. Transition graph and singleton restriction

Let \(T\) be the conull proper set of density-one points of their color classes. Write \(a_i=1_{A_i}\). For a ball \(B\) around \(x\) and a shift \(h\), define
\[
D_{ij}(B,h)=|\{v\in B:(c(v),c(v+h))\in\{(i,j),(j,i)\}\}|.
\]
An edge \(ij\) occurs in \(\Gamma_x\) when the limsup of \(D_{ij}(B,h)/|h|\) as \(h\to0\), \(h\ne0\), is positive for every such ball. This is the OpenAI transition definition. An edge implies both \(x\in H_i\) and \(x\in H_j\), by using small balls and shifts with positive transition mass.

Conversely, if \(i\) is isolated in \(\Gamma_x\), take one smaller ball \(B\) on which \(D_{ij}(B,h)=o(|h|)\) simultaneously for every \(j\ne i\). Such a ball exists by the definition of each of the finitely many missing edges and monotonicity in the root ball. Hence
\[
\int_B |a_i(v+h)-a_i(v)|\,dv=o(|h|).
\]
Testing the two coordinate difference quotients against smooth compactly supported functions shows all distributional derivatives vanish. By mollification in nested smaller balls, \(a_i\) is constant a.e. on \(B\). Therefore either \(x\notin H_i\), or the coloring is a.e. monochromatic of hue \(i\) near \(x\).

In particular where \(s(x)\ge2\), the nonisolated vertices of \(\Gamma_x\) are exactly the support labels. More generally the induced transition graph on the support labels is connected: otherwise partition its present labels into two nonempty parts with no cross edges, and include all absent labels on one side. There is a small ball on which all cross-transition counts are \(o(|h|)\). The indicator of either group then has zero distributional gradient, contrary to positive measure of a hue in each group in every neighborhood of \(x\).

Use OpenAI's maximal angular palettes \(P_x(e)\): the essential union of the positive coordinates of all weak-* limiting circle samples from centers approaching \(x\) and radii approaching one, sampled at typical density-one points. Each \(P_x(e)\) is nonempty a.e., and measurable in the unit direction \(e\) for each fixed \(x\). The traces form a compact weak-* family with countable generators for each label, so assertions about all palette members can be made modulo one angular null set for any fixed center. We do not assume joint measurability in \(x,e\).

We use the following two OpenAI statements, with proofs that are independent of whether there are five or six hues.

* If \(ij\in\Gamma_x\), there is a trace with both coordinates \(i,j\) zero a.e. In particular \(P_x(e)\not\subseteq\{i,j\}\) a.e. This follows from the local circle-average translation estimate
\[
\|\mathcal S(a_i-a_i(\cdot+h))\|_{L^2(B)}=o(\sqrt{|h|}),
\quad \mathcal Sg(v)=\int_{S^1}g(v+e)\,d\sigma(e).
\]
Indeed the circle multiplier has \(O((1+|\xi|)^{-1/2})\) decay, and after using a fixed cutoff on the local \(L^2\) window the squared multiplier for the translate difference divided by \(|h|\) is uniformly bounded and tends pointwise to zero. At a typical \(i,j\)-transition, the circles at the two roots avoid their respective endpoint labels, so the first circle's \(i,j\)-mass is bounded by the sum of those two translate differences. Cauchy–Schwarz over a transition root set of area at least \(c_B|h|\) yields mean \(o(1)\); then shrink the ball and choose first a sufficiently small shift for that ball, followed by a good root. A weak-* trace subsequence gives the claimed avoidance. This is the avoiding-trace lemma of the cited transition section.

* Let \(R\) be \(60^\circ\) angular rotation. Adjacent angular palettes are disjoint:
\[
P_x(e)\cap P_x(Re)=\varnothing\quad\text{a.e. }e .
\]
Also if \(|x-y|=1\), then
\[
P_x(e)\cap P_y(e)=\varnothing\quad\text{a.e. }e. \tag{3}
\]
Both are immediate from the palette-transfer lemma of the cited palettes section: a representation \(z+f=x+a(f)+b(f)\) with unit, nonparallel directions and \(a\) a local angular diffeomorphism forces \(P_z(f)\cap P_x(a(f))=\varnothing\) a.e. To recall the justification, for typical circle traces approaching \(x\), unit properness of typical points excludes matching hue between a sample and its unit shift. The two-angle sum map has nonzero Jacobian away from parallel directions. Local change of variables gives strong \(L^1\) convergence in the shifted factor, so one can pair it with the weak-* first factor. Countable trace generators give two-angle exclusion for each palette label. For an angular density-one direction of a palette label, this exclusion implies zero spatial density of that hue at each nonparallel sum, by the local inverse branch of the sum map. Finally nearby sampling circles at \(z\) have smoothly perturbed sum representations, with uniformly bounded inverse derivatives of \(a\); pulling back angular density sets and using typical samples transfers the exclusions. For the first displayed disjointness use \(x+f=x+Rf+R^{-1}f\); for (3) use \(y+f=x+f+(y-x)\), with the first direction the variable \(f\). Only finitely many exceptional parallel directions occur. All measure arguments apply unchanged for six hues.

It follows that a singleton palette \(\{i\}\) is possible only if \(i\) is isolated in \(\Gamma_x\), since there are finitely many incident edges to exclude. In fact
\[
P_x(e)=\{i\}\ \Longrightarrow\ x\notin H_i
\quad\text{for a.e. such }e. \tag{4}
\]
For \(s(x)\ge 2\), this was proved above. If \(x\in H_i\) and \(i\) is isolated, a ball about \(x\) is a.e. monochromatic \(i\). In any nearby typical sample circle with root \(y\) and radius \(r\) close to one, the point \(y+re\) has the unit neighbor \(y+(r-1)e\) inside that monochromatic ball, a density-one point of \(A_i\). Thus the sampled point cannot be hue \(i\) when typical, and all limiting traces have zero \(i\)-coordinate. This proves (4) in the remaining case as well.

## 3. Weighted independence and deterministic fold demand

At a point \(x\in L_6\), (4) forbids all singleton palettes, so \(|P_x(e)|\ge2\) a.e. At \(x\in L_5\setminus L_6\), only the unique missing hue can be singleton. Since palettes at \(e,Re\) are disjoint, they cannot both be singleton there. At all other points they are at least nonempty. Therefore
\[
|P_x(e)|+|P_x(Re)|\ \ge\ d(x):=2+1_{L_5}(x)+1_{L_6}(x)\quad\text{a.e. }e.
\tag{5}
\]
In particular \(\int |P_x|\,d\sigma\ge1+\tfrac12(1_{L_5}+1_{L_6})\).

Fix any finite unit-distance graph placement and choose one common angle \(e\) satisfying (3), (5) and the angular disjointness at all its finitely many vertices and marked edges, also (3) at angle \(Re\). This is legitimate by intersecting finitely many angular conull sets. Give vertex \(v\) the tagged hue set
\[
\mathcal Q_v=\{(i,0):i\in P_v(e)\}\ \cup\ \{(i,1):i\in P_v(Re)\}.
\]
These sets are disjoint at adjacent vertices by (3) in each layer; their sizes meet the deterministic demands (5). Thus the asserted 12-hue heterogeneous fold coloring exists. At all vertices restricted to \(L_6\) a single layer already gives a \((6,2)\)-coloring after trimming to size two; at those in \(L_5\) both layers give a \((12,3)\)-coloring after trimming to three. The fractional conclusions use the ordinary finite-subgraph supremum definition for infinite graphs; a global fold coloring of each locus also follows by the usual finite-constraint compactness, though not needed.

For each original hue \(i\), the vertices whose palettes contain \(i\) at \(e\) form an independent set \(S_{i,0}\), and similarly \(S_{i,1}\) for \(Re\). These two sets are disjoint (angular disjointness) so their union induces a bipartite subgraph. Therefore for any fixed nonnegative vertex weights \(w\),
\[
\sum_vw(v)d(v)\le \sum_vw(v)|\mathcal Q_v|
=\sum_i\sum_{v\in S_{i,0}\cup S_{i,1}}w(v)
\le6\alpha_{2,w}(G)\le12\alpha_w(G).
\]
This proves (1) without center measurability. The bipartite strengthening can improve numerical bounds if a finite weighted graph with a sufficiently small maximum induced bipartite weight is available; no such improvement beyond the cap below is certified here.

For an unweighted graph with \(n=|V|\), this yields in particular
\[
|V\cap L_5|+|V\cap L_6|\le 12\alpha(G)-2n. \tag{6}
\]
For example, the seven-vertex Moser spindle, of independence number two, gives right side ten under (6), while the single-layer \(L_6\) demand directly gives \(|V\cap L_6|\le 6\cdot2-7=5\). The general single-layer demand used here is one at every vertex, two at \(L_6\). The weighted inhomogeneous list constraints (4) and adjacent-layer demands give additional finite information beyond these scalar bounds.

If \(G\) has \(\alpha(G)/n<1/4\), then (6) has right side strictly smaller than \(n\), so at least one vertex belongs to \(O_4\). This holds for every placement including translations. Since \(L_5\) is closed, \(O_4\) is open and exactly expresses a neighborhood with at most four hues a.e. To see the equality: if \(x\notin L_5\), at least two absent supports have a common open neighborhood missing both hues. Conversely any ball using at most four hues misses the other two supports at its center. A fixed finite graph of independence ratio below \(1/4\) therefore makes \(O_4\) relatively dense (and its finitely many translates by negatives of graph vertices cover the plane). No uniform radius of an open patch follows from this assertion.

## 4. Uniform large-window density

For each chosen finite graph, fix its placement \(V=\{v_1,\ldots,v_n\}\) and \(r\ge\max_j|v_j|\). Put \(F=1_{L_5}+1_{L_6}\), a bounded Borel function. Applying (6) to \(V+t\) for every \(t\in\mathbb R^2\) yields the pointwise, measurable inequality
\[
\sum_jF(t+v_j)\le 12\alpha(G)-2n.
\]
Integrate \(t\) over the disk \(B(z,R+r)\) for arbitrary \(z\) and \(R>0\). Each translate of this disk by \(v_j\) contains \(B(z,R)\), by the triangle inequality. Nonnegativity gives
\[
n\int_{B(z,R)}F
\le (12\alpha(G)-2n)\pi(R+r)^2,
\]
thus
\[
\frac{1}{\pi R^2}\int_{B(z,R)}F\le
\left(12\frac{\alpha(G)}n-2\right)(1+r/R)^2. \tag{7}
\]
This is uniform in \(z\) for the fixed graph. No interchange of arbitrary-center angular palette integrals is used.

Li–Su's theorem implies that for every \(\delta>0\), some finite unweighted unit graph has \(\alpha(G)/n\le0.2470+\delta\), using the Ambrus et al. bound on \(m_1\). Specifically \(f(n)\) is the minimum attainable independence number among \(n\)-point configurations; it is an integer minimum; choose a sufficiently large \(n\) for their limit. Apply (7) for that fixed graph and take \(\limsup_{R\to\infty}\sup_z\), then let \(\delta\downarrow0\). This gives \(12\cdot0.2470-2=0.9640\). Since identically \(F=1-1_{O_4}+1_{L_6}\), we have the stated lower density and the stronger joint relation. In particular for every \(\varepsilon>0\) all sufficiently large disks, uniformly in their centers, contain at least a fraction \(0.036-\varepsilon\) of \(O_4\). The necessary disk threshold need not be numerically practical; the imported finite graph may be enormous.

The same argument using weighted bipartite ratios gives bound \(6\alpha_{2,w}(G)/\sum w-2\) as an alternative to \(12\alpha(G)/n-2\) for any fixed finite weighted graph of positive total weight, since integration of each shifted disk uses nonnegative weights. No better concrete ratio is asserted here. Dúcz–Varga's earlier strict finite theorem alone yields a positive, possibly smaller, lower density by exactly this averaging, and relative denseness without taking a limit of graph sizes.

## 5. Exact-support domains and a conditional topology consequence

For a fixed \(I\subseteq\{1,\ldots,6\}\), write
\[
\Omega_I=\left(\bigcap_{i\in I}\operatorname{int}H_i\right)
\setminus \left(\bigcup_{j\notin I}H_j\right).
\]
This is open, uses only hues \(I\) a.e., and every point has exactly those spatial supports. Let \(s=|I|\ge2\). For each unit vector \(e\), put \(E_e=\Omega_I\cap(\Omega_I-e)\), also open. Every finite induced unit graph on \(E_e\) is \((s,2)\)-colorable. Indeed, for any finite vertex set \(V\subset E_e\), a shared positive-length arc \(J\) of directions near \(e\) has \(v+\overline J\subset\Omega_I\) for all \(v\), using openness and finiteness. On this arc all traces at each \(v\) use only \(I\), since typical samples sufficiently near these target points cannot have any of the locally absent hues. Countable trace generators imply \(P_v(f)\subset I\) a.e. \(f\in J\). All \(I\) hues are nonisolated transition vertices at \(v\) (Section 2), so none can be a singleton palette there. Consequently for one common typical \(f\in J\), disjoint palettes across all graph edges (3) provide the two-fold coloring after trimming to two hues.

In particular when \(s\le3\), \(E_e\) has no unit pair at all. When \(s=4\), its entire unit-distance graph has no odd cycle (each adjacent pair of two-subsets of a four-hue set must be complements, so every finite such graph is bipartite). This conclusion does not require a measurable coloring of \(E_e\) other than the original weak plane coloring.

A further geometric topological restriction for \(s=4\): let
\[
U_e=\{x\in E_e:\text{some unit neighbor of }x\text{ belongs to }E_e\}.
\]
It is open. On \(U_e\), the equivalence classes of reachability by even-length unit walks in \(E_e\) are open. To prove this at \(x\), choose two unit neighbors \(q_1,q_2\) in \(E_e\) with nonparallel directions (the neighbor directions form a nonempty open subset of the unit circle). For small parameters \(t,u\), use \(R_t\) to denote rotation by angle \(t\), and set
\[
x_1=q_1+R_t(x-q_1),\quad
q_2(t)=q_2+(x_1-x),\quad
x_2=q_2(t)+R_u(x-q_2).
\]
The walk \(x,q_1,x_1,q_2(t),x_2\) has four exact unit edges. All its vertices lie in \(E_e\) for sufficiently small parameters by openness, and \(x_2\in U_e\). At \((t,u)=(0,0)\) the map to \(x_2\) has two nonparallel derivative columns \(J(x-q_1),J(x-q_2)\) with \(J\) the \(90^\circ\) rotation. The inverse function theorem gives a full neighborhood of \(x\) reached by such walks. This proves openness of every even-reach class. Since the classes partition \(U_e\) into pairwise disjoint open sets, its connected components each lie within a single class. No such component contains a unit pair, since an even walk together with that edge would create an odd closed walk, contrary to bipartiteness. This is a topology restriction on each overlap \(E_e\), not a claim that \(\Omega_I\) itself has bounded components.

An explicit inradius consequence: no \(\Omega_I\) with \(|I|=4\) contains an open disk of radius exceeding one. In coordinates, take unit equilateral triangle
\[
p=(-1/2,0),\quad q=(1/2,0),\quad r=(0,\sqrt3/2)
\]
and translate it by \(e=(0,1)\). The six points lie in the closed unit disk about \(r\): \(p,q,r+e\) have distance exactly one, \(r\) is its center, and \(p+e,q+e\) have squared distance \(1/4+(1-\sqrt3/2)^2<1\). A translate of this configuration fits inside any open disk with radius \(>1\). If that disk lay in \(\Omega_I\), the original triangle vertices would belong to \(E_e\), contradicting its bipartiteness.

Now suppose, only as an additional branch assumption, there is no open patch using at most three hues. Equivalently \(s(x)\ge4\) everywhere, by essential support closedness. At any point of \(O_4\) exactly four supports are present. The two absent supports remain absent on some neighborhood, and the other four must be present throughout that neighborhood by the branch assumption. Therefore \(O_4\) is precisely the union of the fifteen pairwise disjoint open \(\Omega_I\)'s, \(|I|=4\). Each connected component of \(O_4\) has one fixed quartet, with boundary in \(L_5\). If a disk of radius \(>1\) missed \(L_5\), its connectedness would put it in one such \(\Omega_I\), violating the explicit configuration above. Thus under this branch, every such disk meets \(L_5\).

The conclusion gives a relatively dense high-support separator together with a relatively dense open low-support set of lower density at least \(0.036\), and exact overlap constraints in the quartet domains. It does not guarantee a uniform positive thickness of either set, bounded diameters of quartet components, or force the occurrence of complementary triangle witnesses. Establishing such a bridge or an actual contradiction for arbitrary weak six-coloring remains open.

*AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.*
