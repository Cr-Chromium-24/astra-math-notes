# Three distinct consecutive wheel palettes in ordinary plane colorings

Research note. In **any ordinary proper planar unit-distance coloring** with finitely many hues, there is a unit wheel whose first three consecutive unit triangles have three different unordered palettes. More precisely, the event has weight at least \(1/36\) under any nested translation–rotation invariant mean, defined below. The coloring need not be measurable. An explicit **54-site** unit graph, with fifteen named wheels, witnesses the existence statement; no mean or compactness is needed for that finite witness.

The unit wheel is the center and six vertices of the regular unit hexagon. Its monochromatic alternating triples are the side-\(\sqrt3\) triangles studied by [de Grey, §§2–4](https://arxiv.org/pdf/1804.02385), there in the context of four-color restrictions. Here the count does not bound the number of hues. The separate [Bessel certificate and parity-span note](sqrt3-needle-and-three-concurrent-wheel-palettes.md) gives a weak-measurable density refinement and rank constraints for arbitrary collections of triangles.

## 1. A three-center local inequality

Use complex coordinates and set \(a=1\), \(b=e^{2\pi i/3}\), \(c=-a-b\). A wheel centered at \(x\) has alternating rim triangles \(x+\{a,b,c\}\) and \(x+\{-a,-b,-c\}\). Let \(F(x),O(x)\) be the respective indicators of monochromaticity, and \(S(x)=F(x)\vee O(x)\). Keep the orientation fixed in these definitions; rotations of the whole argument are also allowed.

If the six rim hues are \(c_0,\dots,c_5\) in cyclic order, then three consecutive face palettes starting at \(j\) are not pairwise distinct exactly when \(c_j=c_{j+2}\) or \(c_{j+1}=c_{j+3}\). The respective neighbor-face equalities give these two equalities, and equality of the first and last face without either would require two adjacent rim hues to agree. Thus if all six starts fail, the zeros in the sequence \(1_{c_j=c_{j+2}}\) form an independent set of the 6-cycle. There can be at most three zeros. Each nonmonochromatic alternating triple would contribute at least two zeros, so \(S=1\). Conversely \(S=1\) makes every start fail. Thus \(1-S\) indicates that some start has three different palettes.

For an even-ray vector \(v_i\in\{a,b,c\}\), the even edge opposite \(v_i\) at hub \(x\) becomes an odd edge of the **same** wheel when translated by \(v_i\): its other ray vectors \(v_j,v_k\) satisfy \(v_i+v_j=-v_k\), \(v_i+v_k=-v_j\). Let \(H_i(x)\) indicate monochromaticity of that odd edge, a pair at distance \(\sqrt3\) (not a unit edge). Then \(O(x)\le H_i(x)\) and \(F(x+v_i)\le H_i(x)\). Take \(v_1=a,v_2=b,v_3=c\) at successive hubs \(x_1=x,\ x_2=x+a,\ x_3=x+a+b,\ x_4=x_1\). Write \(H_i=H_i(x_i)\). The preceding inclusions give \(O(x_i)\le H_i\) and \(F(x_i)\le H_{i-1}\), with indices cyclic, so \(S(x_i)\le H_{i-1}\vee H_i\). If exactly \(k\) of the three pair events \(H_i\) occur, their adjacent unions cover at most \(\min(2k,3)\le 1+k\) of the hubs. Thus
\[
             S(x_1)+S(x_2)+S(x_3)
                      \ \le\ 1+\sum_{i=1}^3 H_i(x_i). \tag{1}
\]
The three compared pair endpoints, as offsets from the initial \(x\), are
\[
\begin{array}{c|cc|c}
 i&\text{first endpoint}&\text{second endpoint}&\text{difference}\\\hline
 1&-b&a+b&a+2b\\
 2&0&2a+b&2a+b\\
 3&b&a&a-b .
\end{array} \tag{2}
\]
In particular, if all three hubs have \(S=1\), at least two of the listed pairs are monochromatic.

## 2. Ordinary invariant means and the weak density addendum

Take a translation-invariant mean \(M_x\) on bounded functions of \(x\in\mathbb R^2\) viewed as a discrete abelian group, and an invariant mean \(M_\theta\) on the discrete angular circle. These exist by abelian amenability. Apply the \(x\)-mean first and the \(\theta\)-mean second. This composite is invariant under every fixed angle shift and under \(x\mapsto x+R_\theta w\) for each fixed \(w\), even for nonmeasurable colors. Every fixed comparison pair of length \(\sqrt3\) therefore has the same coincidence mean \(m\). Two such rays from a common site, at angular separation \(\arccos(5/6)\), have their endpoints one unit apart. Both cannot be monochromatic pairs, so \(m\le 1/2\). Taking means in (1) gives \(3 M(S)\le1+3m\le5/2\), hence \(M(1-S)\ge1/6\). The six start-specific tests have equal mean by angle rotation through \(\pi/3\), and their union is \(1-S\). Thus a fixed test has mean at least \(1/36\).

For the weak-measurable version, the [strict \(\sqrt3\) needle bound](sqrt3-needle-and-three-concurrent-wheel-palettes.md#3-uniform-finite-window-consequence-and-the-three-distinct-consecutive-faces) gives \(m_{B_R}(\sqrt3)\le1/2-1/1800+2\sqrt3/R\), where the first pair endpoint is uniformly distributed in \(B_R\) and direction is uniform. Integrate (1) on the disk and angles. The two shifted terms on the left cost at most \(8/R\) in total relative area, since \(|a|=|a+b|=1\). On the right the first endpoints in (2) are shifted by \(-b,0,b\), at total cost at most \(8/R\). For \(R\) large enough, uniformly in its center, the relative mass of a fixed good three-face pose is therefore at least
\[
                \frac1{36}+\frac1{10800}
                         -\frac{2\sqrt3+16/3}{6R}. \tag{3}
\]
This sharpens the lower bound found by just using the two designated alternate-pair shadows.

## 3. A finite exact 54-site scaffold

Put \(z=(5+i\sqrt{11})/6\), \(|z|=1\), \(U(h)=(1-z)h\). Use the three-wheel cluster of §1 in orientation \(0\), with rays \(a,b,c\), at the two initial centers \(0,U(b)\). Use its rotated version (rays \(za,zb,zc\)) at the three initial centers \(0,U(b),U(a+b)\). Include every vertex of all fifteen named wheels and their spoke and rim edges.

The fifteen comparison events in (2) are linked by six additional exact incompatibilities. In the following table, an orientation-0 base is \(U(p)\), an orientation-1 base \(U(q)\); \(h=q-p\) is an endpoint offset in the indicated row \(i\) of (2).
\[
\begin{array}{c|c|c|c}
 p&q&h&i\\\hline
 0&0&0&2\\
 0&b&b&3\\
 0&a+b&a+b&1\\
 b&0&-b&1\\
 b&b&0&2\\
 b&a+b&a&3
\end{array}
\]
The \(h\)-endpoints coincide, because \(U(p)+h=U(q)+zh\); the other endpoints differ by \((1-z)\) times the corresponding pair vector, of length \(\sqrt3\,|1-z|=1\). Include those six actual unit edges. Each row therefore forbids both comparison events from being true. These are six disjoint pairs of tests: no test is counted twice in this incompatibility list. Thus at most \(15-6=9\) tests can be true. If every named wheel had \(S=1\), all five clusters would require at least \(2\) true tests, for a total of at least ten. This contradicts the count and forces some named wheel to have the desired branch.

There are 54 distinct sites, with 126 unit edges used by the proof and 161 in the exact induced unit graph. The [coordinate checker and generator](verify_fifty_four_site_ordinary_wheel_scaffold.py) uses integer vectors \((m,n,p,q)\) for \(ma+nb+pza+qzb\); these coordinates are injective since \(z\notin\mathbb Q(\sqrt{-3})\). In denominator 12 the numerator of the real coordinate is \(A+B\sqrt{33}\) and that of the imaginary coordinate is \(C\sqrt3+D\sqrt{11}\), where
\[
 A=12m-6n+10p-5q,\quad B=-q,\quad C=6n+5q,\quad D=2p-q.
\]
The squared-length test for a difference vector is therefore \(A^2+33B^2+3C^2+11D^2=144\) and \(AB+CD=0\). The induced graph itself has a proper four-coloring \((m+q\bmod2,\ n+p+q\bmod2)\), checked on every actual unit edge, and cannot be three-colorable (a wheel using only three hues necessarily has both alternating triples monochromatic). We do not claim minimality.

This scaffold is a finite source of a concurrent palette branch, not a proof against six-colorability. In particular its conclusion requires one of the named wheels to realize the branch, not any particular one; its geometric symmetry does not turn this disjunction into a fixed-wheel constraint.

*AI-assisted research; not peer-reviewed.*
