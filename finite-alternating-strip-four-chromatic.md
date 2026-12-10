# An explicit finite 4-chromatic graph in alternating open strips

Let \(s=\sqrt3/2\), and let \(U=\mathbb R\times\bigcup_{j\in\mathbb Z}(2js,(2j+1)s)\). The finite templates below give an explicit **6,751-vertex** unit-distance graph of chromatic number four, contained strictly in \(U\). All of its vertices lie in a simple coordinate enclosure with at most 15,302 sites. The proof uses only finitely many unit prisms and exact partitions of a 240-step path. It does not use an invariant mean or a limiting coloring. This is an explicit graph, not a claim about the minimum number of vertices.

## 1. Coordinates

Put
\[
 h=\frac1{12},\qquad y=2s+\frac3{40},\qquad
 \lambda_k=\sqrt{1-(k/24)^2},\qquad \eta=\frac{\sqrt{719}}{360}.
\]
For \(k\in\{1,2,4,8\}\) take \(z_k=y-\lambda_k\); for \(k\in\{15,16\}\) take \(z_k=y+\lambda_k\). Use the seven base rows \(Z=\{y,z_1,z_2,z_4,z_8,z_{15},z_{16}\}\), with parity \(p(y)=0\) and \(p(z_k)=k\bmod 2\).

For each \(z\in Z\) include all sites in these three lists:
\[
\begin{array}{c|c|c}
\text{height}&\text{horizontal coordinate}&\text{integer restriction}\\ \hline
z&m/360&-900\le m\le1380,\quad m\equiv p(z)\pmod2\\
z-\eta&m/360&-541\le m\le1021,\quad m\equiv 1-p(z)\pmod2\\
z&n/24&-12\le n\le512,\quad n\equiv p(z)\pmod2 .
\end{array}
\]
One can take the graph to have these vertices and every exact unit pair as an edge. The three lists have sizes at most \(1141,782,263\) for each \(z\), giving the enclosure bound before subtracting coincidences. For the smaller graph, keep only vertices and edges used by the master path and prism templates in §2. The [exact template generator](verify_finite_alternating_strip.py) emits 6,751 such sites and 17,246 edges, checking every edge by integer square identities. No all-pairs distance scan is needed.

All sites lie strictly in \(U\). Indeed \(866/1000<s<867/1000\), \(\lambda_8>942/1000\), and \(\lambda_{15}<781/1000\), by squaring. Thus \(s+3/40<\lambda_k\) for \(k=1,2,4,8\), and \(3/40+\lambda_k<s\) for \(k=15,16\). The lower rows \(z_k=y-\lambda_k\) have distance greater than \(3/40\) from height zero by \(2s>1\). All rows in the upper band have lower margin at least \(3/40\). Since \(\eta<3/40\) by \(719<729\), the downward copies also fit.

## 2. The loops and their prism transports

Suppose the finite graph has a proper coloring by \(\mathbb Z/3\mathbb Z\). On any directed unit edge take its increment \(\delta\in\{1,2\}\) representing the color difference, so reversal replaces \(\delta\) by \(3-\delta\). A closed four-edge walk has sum exactly 6: this is the only multiple of three between 4 and 8. If a closed unit walk and its translate by one unit vector both occur with their unit corresponding rungs, summing the four-edge identity over the intervening prism faces shows that both walks have the same increment sum. The rungs cancel in oppositely oriented pairs, including for walks with repeated indexed vertices.

The master path starts at \((0,y)\) and consists of 240 consecutive arches
\[
 (nh,y),\quad ((n+\tfrac12)h,z_1),\quad ((n+1)h,y),
 \qquad n=0,\ldots,239.
\]
Both edges of each arch are unit. For each \(k\in\{2,4,8,15,16\}\), a test path \(R_k\) takes the two unit edges from \((0,y)\) via \((kh/2,z_k)\) to \((kh,y)\). For \(k=12\), \(R_{12}\) is instead the single horizontal unit edge with those endpoints. Let \(Q_k\) be the first \(k\) master arches followed by \(R_k\) in reverse. All its horizontal coordinates are in \([0,4/3]\), the \(360\)-scaled coordinate in each base row \(z\) has parity \(p(z)\), and the \(24\)-scaled coordinate is integral with that same parity.

We show that the increment sum of \(Q_k\) equals that of its translate by \((t,0)\) whenever \(t= jkh\) and \(0\le j<240/k\). For a fractional horizontal shift use
\[
 a=359/360,\qquad \Delta=1/180,\qquad
 (1,0),(1,0),(-a,-\eta),(-a,\eta).
\]
These four unit translations have total \((\Delta,0)\) and partial offsets
\[
 (0,0),(1,0),(2,0),(361/360,-\eta),(\Delta,0).
\]
Reflecting them horizontally gives a shift by \(-\Delta\) with the same downward excursion. Write \(t=m+r\) with \(m=\lfloor t+1/2\rfloor\) and \(r\in[-1/2,1/2)\). Since \(t\in h\mathbb Z\), also \(r\in h\mathbb Z\subset\Delta\mathbb Z\). Travel from 0 to \(r\) by these four-step translations, always using the sign of \(r\). All vertices needed for these common translates are in the first two coordinate lists. For an unshifted-height vertex, the horizontal offset is a multiple of \(1/180\) of magnitude at most \(1/2+2\), which gives the first list's range and parity. A downward-height vertex has horizontal offset with \(360\)-scaled magnitude at most \(180+361=541\), of odd parity, which gives the second list's range and parity after adding the original coordinates in \([0,480/360]\). Each pair of consecutive translates has unit rungs. Starting at \(r\), take \(m\) horizontal unit translations to \(t\). The translated \(Q_k\) vertices lie within the third list: their coordinates range between \(-1/2\) and \(20+4/3=512/24\), and each horizontal integer shift preserves the \(24\)-scaled parity. Thus every required prism stays in the graph. Its winding identity proves the asserted equality.

## 3. Contradiction by a common finite average

Let \(A_{n,k}\) be the integer increment sum along the \(k\) master arches starting at \((nh,y)\), and let \(B_{n,k}\) be the increment sum on \(R_k\) translated to that start. The winding identity for \(Q_k\) shows that \(A_{n,k}-B_{n,k}\) is one fixed integer multiple of 3 for \(n=j k\): the reverse test path contributes \(3\,|E(R_k)|-B_{n,k}\). In particular all these \(A_{n,k}\) lie in one translate of \([2,4]\) by a multiple of 3, or of \([1,2]\) if \(k=12\).

Set \(B=A_{0,240}/240\in[2,4]\) and \(b=B-3\in[-1,1]\). Each \(k\) divides 240, so partitioning the same master path into its \(240/k\) blocks of length \(k\) shows that the mean of their \(A_{jk,k}\) is exactly \(k B\). Consequently
\[
 kb\in[-1,1]\pmod{3}\quad(k=2,4,8,15,16),\qquad
 12b\in[1,2]\pmod{3}.
\]
Let \(c\in[-1,1]\) represent \(2b\bmod3\). The condition on \(6c\) gives
\(|c|\in[1/6,1/3]\cup[2/3,5/6]\). The condition \(2c\in[-1,1]\bmod3\) eliminates the second part. Next \(4c\in[-1,1]\bmod3\) gives \(|c|\le1/4\), and \(8c\in[-1,1]\bmod3\) forces \(|c|=1/4\), since \(8|c|\in[4/3,2]\). With \(b\in[-1,1]\) this gives \(|b|=1/8\). But \(15|b|=15/8\) lies in the forbidden open interval \((1,2)\). Thus the finite graph is not three-colorable.

The familiar strip four-coloring gives the matching upper bound. In each band color half-open columns of width \(1/2\) with four cyclic hues, shifting horizontally by one unit (two column widths) between neighboring bands. Within one band, the same column has strict diameter less than one, and distinct same-hue columns are horizontally separated by at least \(3/2\). Across adjacent bands the vertical separation is greater than \(s\) and same-hue horizontal separation is at least \(1/2\); nonadjacent bands are separated vertically by more than one. The graph is triangle-free: within one band an equilateral unit triangle would need vertical span at least \(s\); across bands it would have some consecutive height gap strictly greater than \(s\), impossible for such a triangle. In the latter assertion the lowest or highest vertex across that gap is an apex with two outgoing unit vectors \(60^\circ\) apart, whose simultaneous vertical projections on one side are at most \(s\).

This is an explicit finite counterpart to the [independent infinite-domain proof for the canonical alternating strip union](height-only-palette-split-and-alternating-strips.md). It constrains that domain and the measurable-height palette ansatz, not arbitrary plane six-colorings.
