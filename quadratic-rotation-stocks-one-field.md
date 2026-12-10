# Exact three-or-four dichotomy for triangular stocks rotated in one imaginary quadratic field

Research note, 11 December 2026. Developed with GPT-6.2 Astra Ultra and independently checked; not peer reviewed.

Fix $\lambda=e^{i\pi/3}$, $\Lambda=\mathbb Z[\lambda]$, and $K_0=\mathbb Q(\sqrt{-3})$. Let $K=\mathbb Q(\sqrt{-D})\ne K_0$ be any imaginary quadratic field, with $D>0$ squarefree. Choose a nonempty set $T$ of complex norm-one elements of $K$, with at most one representative modulo sign, and take the **union** of triangular stocks with one common hub,
$$
X=\bigcup_{\eta\in T}\eta\Lambda.
$$
Use every true Euclidean unit edge of $X$. No assertion is made about the additive span of all stocks or stocks with different pivots.

**Theorem.** Every noncentral point has a unique stock. Each interstock unit edge has endpoints at the same squared radius $N\in\mathbb Z_{>0}$. The ordinary chromatic number of $X$ is exactly $4$ if any interstock unit edge has $3\mid N$, and exactly $3$ otherwise. In particular if $3$ does not split in $K$, then the answer is always $3$.

There is also a full palette-sensitive version: for an allowed family $M$ of unordered triples and any specified set $S$ of at least two admissible root hues, one ordinary assignment on $X\setminus\{0\}$ is simultaneously extendible at the origin by all members of $S$, preserving all true unit edges and all allowed triangular palettes, **if and only if** two hues $a,b\notin S$ have $abj\in M$ for every $j\in S$. This equivalence says that a single central triangle already decides flexible-root feasibility in every such stock family, even when the family contains a finite non-three-colorable unit graph.

## 1. Complete geometry of the mixed edge

For $\eta,\xi\in T$ distinct, a relation $\eta x=\xi y$ with both $x,y\in\Lambda\setminus\{0\}$ would put $\xi/\eta$ in $K\cap K_0=\mathbb Q$. Its norm is one, so this would force $\xi/\eta=-1$ or $1$. The second is excluded by distinctness; the first gives exactly the **same stock**. Accordingly interpret $T$ as a set of stock representatives modulo sign, deleting any duplicate $\eta,-\eta$ before speaking of stock uniqueness. The other units of $\Lambda$ do not lie in $K$.

Write $\rho=\xi/\eta=r+i s\sqrt D$ with rational $r,s$. For different stocks $\rho$ is nonreal. For nonzero $x,y\in\Lambda$, $\bar x y$ has a real rational part and imaginary part in $i\sqrt3\,\mathbb Q$. In
$$
|x-\rho y|^2=|x|^2+|y|^2-2\operatorname{Re}(\rho\bar x y)
$$
the coefficient of the irrational $\sqrt{3D}$ must vanish if the squared distance is one. Since $s\ne0$, this forces collinearity. Write $x=a_0u,y=b_0u$ for a common primitive lattice vector $u$ and nonzero integers $a_0,b_0$. If $|a_0|\ne|b_0|$, the unit-distance square is strictly greater than $(|a_0|-|b_0|)^2|u|^2\ge1$, by strictness of the reverse triangle inequality for the noncollinear vectors $x,\rho y$. Thus $y=\epsilon x$ with $\epsilon=\pm1$, and the exact condition becomes
$$
\frac1N=2-\epsilon(\rho+\rho^{-1}),\qquad N=|x|^2=|y|^2\in\mathbb Z_{>0}.
$$
This condition is sufficient as well. In particular the same-radius graph accounts for all mixed edges. There are no genuine mixed triangles. Indeed two or three interstock edges in one triangle not containing the origin would force all three vertices onto the same centered circle of radius $\sqrt N\ge1$, impossible for a unit equilateral triangle (circumradius $1/\sqrt3$). If the origin is a tip of the triangle, the other two sites have radius one and a relative angle $\pm60^\circ$, so their rotations differ by a lattice unit and they are in the same stock.

## 2. The valuation cut and the binary coloring of each exceptional radius

Fix any place of $K$ over the rational prime 3, with corresponding discrete additive valuation $v$ and local uniformizer $\pi$. Write $w(\eta)=v(\eta)$. For an interstock unit edge use the notation $\rho=\xi/\eta$ above. If $w(\eta)\ne w(\xi)$, then $v(\rho)\ne0$ and the two trace terms have different valuations:
$$
v(\rho+\rho^{-1})=-|v(\rho)|<0.
$$
This forces $v(1/N)<0$, equivalently $3\mid N$. If $w(\eta)=w(\xi)$, the trace is integral at the chosen place, so $v(1/N)\ge0$, hence $3\nmid N$. This statement concerns actual differences that have unit distance, not a sufficient test for the existence of any particular contact.

Put $d(a+b\lambda)=a+2b\pmod3$. The lattice norm satisfies $a^2+ab+b^2\equiv d(a+b\lambda)^2\pmod3$, and $d$ properly three-colors each entire stock. For each $\eta$ define its normalized local residue $s_\eta=\operatorname{red}(\pi^{-w(\eta)}\eta)$ in the nonzero residue-field elements. Choose any sign function $\sigma$ with values $\pm1$ on that finite set, subject to $\sigma(-s)=-\sigma(s)$; this just selects one member of each opposite pair. In stock $\eta$, send its nonzero residues to two fixed colors according to the sign $\sigma(s_\eta)d(x)\in\{1,-1\}$.

This gives opposite signed residues at any actual mixed edge with $3\nmid N$. In that case $N\equiv1\pmod3$, and $w(\eta)=w(\xi)$, so $\operatorname{red}(\rho)=s_\xi/s_\eta$. Reducing the exact edge equation and putting $t=\epsilon s_\xi/s_\eta$ gives $t+t^{-1}=1$. In characteristic three $t^2-t+1=(t+1)^2$, so $t=-1$. It follows that
$\sigma(s_\xi)d(y)=-\sigma(s_\eta)d(x)$, as desired. Inside any one stock the sign convention is fixed, so every unit edge between two nonzero residues is also proper.

For every positive squared radius $N$ divisible by three, take the full unit-distance graph of the circle of radius $\sqrt N$. Its unit angular step has cosine $1-1/(2N)$, so the step divided by $\pi$ is irrational: otherwise $2-1/N$ would be an algebraic integer. Each circle graph component is a two-sided infinite path, and its restriction to the stock union is bipartite. Use two further colors on those sites, choosing their bipartitions separately at each radius. These are exactly the noncentral stock sites with residue zero. Within a stock no two residue-zero points are unit adjacent; interstock edges between residue-zero points all stay at one such radius. Every remaining unit edge joins the two disjoint palettes. Give the origin any one of the residue-zero colors; all its unit neighbors use the nonzero palette. This proves the pointwise four-color upper bound. If no mixed edge has $3\mid N$, just one residue-zero color suffices. If 3 does not split, there is a unique place above it stable under complex conjugation, so $2v(\eta)=v(\eta\bar\eta)=0$ and no mixed edge has $3\mid N$.

For the lower bound, each triangular lattice is uniquely three-colorable up to its color permutation: the unit triangular faces have a connected adjacency graph along full sides, and any proper 3-coloring of one face propagates to the third site of every side-adjacent face. Thus the residue-zero sites of every stock must bear the hub color in any three-coloring. A mixed edge between two such sites gives a contradiction. The lower-bound obstruction can be taken finite: keep a central face and a chain of side-adjacent triangular faces leading to the designated endpoint in each of the two stocks, and add their cross edge. The triangular stock already gives the lower bound three otherwise.

## 3. Palette-sensitive corollary and specializations

Necessity of the flexible-root condition is simply any central triangle. For sufficiency, take distinct $g,h\in S$. Call the two nonzero-residue colors $a,b$, after the per-stock sign correction from §2, and the circular residue-zero colors $g,h$. Every actual triangle away from the origin lies entirely in one stock and has one site of each residue, so has palette $abg$ or $abh$. The only palettes at the origin are $abj$ when its label is set to $j\in S$. All other sites and all their unit edges are unchanged. This is exact and uses four or fewer colors away from the origin.

For the complete rotation union, an equivalent arithmetic form of the four-chromatic case is the existence of a represented triangular norm $N\equiv0\pmod3$ for which $4N-1$ has squarefree part $D$. The sufficient direction uses the actual relative rotation
$z_N=(2N-1+i\sqrt{4N-1})/(2N)$ and equal stock vectors of norm $N$. Conversely an actual same-radius contact has $\epsilon\rho+\epsilon\rho^{-1}=2-1/N$, and its nonreal discriminant has squareclass $-(4N-1)$, forcing that same imaginary quadratic field. For example $N=3,D=11$ is the Moser case. This arithmetic equivalence does not presume that every split $K$ has such a represented $N$. It also shows that there are no mixed edges at all if $D\not\equiv3\pmod4$.

For $K=K_0$ the different-stock geometry proof is intentionally not used. Its entire field has the familiar 3-adic three-coloring: at the unique conjugation-stable prime over 3, norm-one differences are valuation-zero; on each additive coset of the valuation ring color by the residue in $\mathbb F_3$. The same flexible-root equivalence follows using any such overall 3-coloring and renaming the hub and two other colors, but the mixed-edge classification above is only for $K\ne K_0$.

The [cross-field gluing theorem](all-quadratic-rotation-stocks.md) uses this classification as a building block. The [full-field congruence criterion](quadratic-rotation-stocks-mod12.md) determines when the four-color case occurs for all rotations in a fixed field. Neither statement concerns the additive compositum or resolves any full-plane palette profile.
