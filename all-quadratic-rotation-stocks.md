# Any union of common-pivot triangular stocks rotated in imaginary quadratic fields is 3- or 4-chromatic

Research note, 11 December 2026. Developed with GPT-6.2 Astra Ultra and independently checked; not peer reviewed.

The squareclass and gluing argument uses the [one-field theorem](quadratic-rotation-stocks-one-field.md) and is independent of the [full-field congruence proof](quadratic-rotation-stocks-mod12.md).

Let $\Lambda=\mathbb Z[e^{i\pi/3}]$ and $K_0=\mathbb Q(\sqrt{-3})$. Let $T$ be any nonempty set of complex norm-one rotations, each lying in **some** imaginary quadratic field (possibly different fields and including $K_0$). Use all true unit edges of $X=\bigcup_{\eta\in T}\eta\Lambda$. The common base orientation here is fixed across all stocks. Repeated coincident stocks can be discarded.

**Theorem.** The ordinary chromatic number is exactly $4$ iff there is an actual unit edge whose endpoints both have one common squared radius $N\in3\mathbb Z_{>0}$ about the hub. Otherwise it is exactly $3$. For any allowed list $M$ of unordered triangular palettes and any specified set $S$ of at least two root hues, flexible-root feasibility on this whole union is equivalent to the existence of a pair $a,b\notin S$ such that $abj\in M$ for every $j\in S$. The assignments away from the root are unchanged for each of these root choices.

This concerns a union with a common hub, not the full additive span, not arbitrary translations of the component stocks, and not ordinary coloring of the full plane.

## 1. Interactions between different fields

Group the rotations by their generating quadratic field, assigning rational rotations to the base stock. Treat all $K_0$-rotated stocks as one aggregate.

**Two distinct nonbase fields have no mixed unit edges.** Let $K_D=\mathbb Q(\sqrt{-D})$ and $K_E=\mathbb Q(\sqrt{-E})$ be different with $D,E$ positive squarefree and both unequal to $3$, and let $\eta=a+i b\sqrt D,\xi=c+i d\sqrt E$ with $a,b,c,d$ rational and $bd\ne0$. For nonzero stock coordinates $x,y\in\Lambda$, write $\bar xy=A+iB\sqrt3$ with $A,B$ rational. The real inner product of $\eta x,\xi y$ is
$$
Aac+A bd\sqrt{DE} - B a d\sqrt{3E}+ B b c\sqrt{3D}.
$$
The three displayed irrational squareclasses are distinct and nontrivial: any equality reduces to $D=E$, $D=3$, or $E=3$; nontriviality follows by the same exclusions. Together with 1 their positive radicals are linearly independent over $\mathbb Q$. Thus a rational inner product forces $A=0$ from the $\sqrt{DE}$ term; then $B\ne0$ and both $a=c=0$. But two purely imaginary rotations of norm one belong to the same field $\mathbb Q(i)$. This is a contradiction. The stocks also have no coincident nonzero points: a coincidence would give $\bar\eta\xi\in K_0$, whereas its real part $ac+bd\sqrt{DE}$ is irrational.

**A K0-aggregate contact with another field takes place only at the base lattice on its K0 side.** Let $p$ be a nonzero point in a $K_0$-rotated stock, and let $\xi y$ with $y\in\Lambda\setminus\{0\}$ be in an outside stock generating $K_E\ne K_0$. The same squared-norm comparison as for the one-field theorem applies because $p\in K_0$ and $\bar p y$ again has imaginary coefficient in $i\sqrt3\,\mathbb Q$. Since $\xi$ is not real it forces $p/y\in\mathbb Q^\times$. Their squared lengths $n=|p|^2$ and $m=|y|^2$ are positive integers (the original stock before rotation is triangular). Hence $\sqrt{nm}$ is a rational square root of an integer, so is an integer. If $n\ne m$, then $(\sqrt n-\sqrt m)^2=n+m-2\sqrt{nm}$ is a positive integer; the strict reverse triangle inequality for $p,\xi y$ contradicts the unit edge. Therefore $p=\pm y\in\Lambda$, and this is literally a true base-stock contact. There is no equality of nonzero points across the two groups, since that would put $\xi$ in $K_0$.

Combining these facts with the one-field edge classification, any mixed triangle involving an outside stock would have two cross edges imposing the same radius $\sqrt N\ge1$ at all three tips, an impossibility for a unit equilateral triangle. In this statement the origin is handled separately: an interstock unit edge between two points of radius one would make the two rotations equivalent modulo a unit of $\Lambda$, so they give the same stock. Thus every actual triangle lies either in one outside stock or entirely in the $K_0$ aggregate.

## 2. Compatible pointwise coloring across all fields

Adjoin the base lattice temporarily, if necessary, when imposing the color conventions. In the $K_0$ aggregate use the usual residue modulo the unique prime over 3; every $K_0$ norm-one rotation is integral and a unit there, because the place is conjugation-stable. The residue field is $\mathbb F_3$ and actual unit differences reduce to nonzero (the same norm argument). Call its residue-zero color $g$ and its other two $a,b$. On the base lattice the residue of $a_0+b_0\lambda$ is $d(a_0+b_0\lambda)=a_0+2b_0\pmod3$.

For each outside field separately, choose any place over 3 and use the signed nonzero-residue assignment $a,b$ from the one-field theorem, choosing its sign transversal to assign $+1$ to the local residue $1$. Thus its formal base-stock labels agree with the $K_0$ coloring. Every unit edge between nonzero residues in its field or between an outside field and the $K_0$ aggregate is now proper. The latter assertion uses the proven base-stock contact property.

For every $N\in3\mathbb Z_{>0}$, color the path components of the full radius-$\sqrt N$ circle unit graph with the residue-zero colors $g,h$. Require every base-lattice vertex on this circle to be $g$. This requirement is consistent: the angular step has unit complex multiplier
$$
z_N=\frac{2N-1+i\sqrt{4N-1}}{2N},
$$
which is not a root of unity because $z_N+z_N^{-1}=2-1/N$ is nonintegral rational. Two different base vertices in the same path component would have ratio $z_N^k\in K_0$ for a nonzero integer $k$. The squarefree part of $4N-1$ is $11\bmod12$, since $N$ is a multiple of three and the removed square is prime to six. In particular $\mathbb Q(\sqrt{-(4N-1)})\ne K_0$. Thus $z_N^k$ would be in the rational intersection, so would be $1$ or $-1$, impossible. Every component contains at most one prescribed base vertex and can be colored as required. Every outside residue-zero site lies on one such circle. All mixed edges involving these sites are on those circles, and inside a single stock two residue-zero sites cannot be unit adjacent. Actual mixed contacts with $K_0$ are already compatible with its fixed $g$ by the base requirement.

This proves the upper bound four (one may choose the hub $g$). If the original union has no actual same-radius edge at $N$ divisible by three, use $g$ on all its residue-zero sites instead; this does not require using any of the possibly extra edges of the artificially adjoined base lattice. Three are necessary by any triangle. In the other case, each endpoint of such an edge must have residue zero in its own original triangular stock by its squared norm, and will therefore have the color of the shared hub in any putative three-coloring, by propagation through side-adjacent triangular faces. This proves exactness, again with a genuine finite witness when the answer is four.

Finally, under the flexible-root hypothesis choose distinct $g,h\in S$ and the stated $a,b\notin S$. Every triangle in an outside stock uses the two nonzero residues once and one zero residue, and every triangle in the $K_0$ aggregate uses its three residue colors. Hence the only palettes away from the hub are $abg,abh$, and assigning the hub any $j\in S$ makes all hub triangles $abj$ while preserving properness. The single central triangle proves necessity.

This obstruction applies to subsets of a union of **concentric rotated triangular lattices**, not to additive combinations of distinct lattices or copies with translated hubs. It is different in scope from finite plane constructions such as [de Grey’s five-chromatic unit-distance graph](https://arxiv.org/abs/1804.02385) and [Exoo–Ismailescu’s independent construction](https://arxiv.org/abs/1805.00157). For an actual shared support continuum, see the [flexible algebraic-root theorem](flexible-algebraic-root.md) for why a finite flexible-root obstruction would be useful beyond this particular stock family.
