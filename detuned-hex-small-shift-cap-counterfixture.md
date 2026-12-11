# A sharp barrier for the strict singleton-cap reduction at small transverse shifts

*Research note, 12 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

In the fine coordinates and notation of the [central transverse hex-stock model](detuned-hex-transverse-central-large-exclusion.md), put $\alpha=(1+\epsilon)/2$ and $0<\epsilon\le\sqrt5-2$. Color both primary stocks by the parity word $0123$ and label C tiles by $0145$. Then all points in the strict forced singleton regions $P,P_B,T_-,T_+$ and their common period translates admit a legal coloring with their supplied hues. They may additionally be filled by the common primary hue on every same-index open overlap $A_{ij}\cap B_{ij}$. Thus every strict singleton constraint of this central model is consistent in the whole interval, despite the [binary-chart obstruction](detuned-hex-transverse-same-four-all-shifts.md) to extending this particular primary palette assignment. This is a partial coloring, not a selector of the whole cover.

Here $P=\{\alpha-1<a<\epsilon,\ \epsilon<a+b<\alpha\}$ is exactly the strict A-only region in tile $A_{00}$, and $P_B=(1+\epsilon,0)-P$ is its B-only counterpart. The region $P$ is the intersection of the B and C gaps in its upper row as derived before. There is no A-only region in the lower half-row: for $-1<b<0$, the B gap can be written $(\epsilon,\epsilon-b)$ modulo 2 and the C gap as $(\alpha-b,\alpha+1)$ modulo 2. The C gap to its right starts at least at the end of the B gap ($\alpha>\epsilon$); its preceding copy ends at $\alpha-1<0$. Thus they do not overlap. Inversion gives the symmetric B statement. The only C-only open regions are $T_\pm$, the exact primary holes. All three stocks contain their same-hue points in open hexes with centers separated by at least two, so within-stock contacts are safe.

## 1. Equal primary labels have no cross-singleton contact

For an A singleton point and a B singleton point in the base caps, their displacement $(a,b)$ has $1-\epsilon<a<2$, $-2<b<0$, and $0<a+b<1-\epsilon$. Since $0<a+b<a<2$, $Q=a^2-a(a+b)+(a+b)^2<4$.

Same-parity translates add $(4k,4l)$. If $k\ge1$, the first coordinate exceeds 4; if $k\le-1,l\le0$, the coordinate sum is below $-3$. If $k\le-1,l\ge1$, the first coordinate is below $-2$ and the second above 2, so $Q>4$ by $Q(-x,y)=(x-y)^2+xy$. If $k=0,l\ge1$, both coordinates are positive and the second exceeds 2; if $k=0,l\le-1$, the second is below $-4$. These are all strictly far.

## 2. Borrowed C hues are compatible with the singleton caps

Only C hues 0 and 1 are borrowed, each in the very same parity as in both primary stocks. It suffices to show: both parity-zero and $f$ (vertical-odd, horizontal-even) A→C relative gains are absent from this singleton graph. Inversion exchanging the two primary stocks sends the latter A→C parity to B→C parity zero. Here and below a unit displacement has each of $|a|,|b|,|a+b|$ at most $4/\sqrt3$, by completing the square.

Consider differences $T_\pm-P+(2i,2j)$ with even $i$. If $i\ge2$, the first coordinate exceeds $4-\epsilon$. If $i\le-2$, the first coordinate is below $-2-(1-\epsilon)/2<-4/\sqrt3$, using $\epsilon<1/4$. Thus $i=0$ is the only possibility. For even $j$, only $j=0$ is possible (for $j\le-2$, the second coordinate is below $-3+\epsilon$, and $j\ge2$ is plainly far). Without a shift, $T_--P$ has both coordinate magnitudes below one. For $T_+-P$, both coordinates are positive and their sum is below 2. Thus both are strictly near, excluding parity zero.

For odd $j$, only $j=\pm1$ need checking. At $j=1$, $T_- -P+(0,2)$ has coordinate sum $>3-\alpha>4/\sqrt3$; $T_+ -P+(0,2)$ has positive first coordinate and second coordinate $>2$. Both are far. At $j=-1$, $T_+ -P+(0,-2)$ has positive first coordinate, negative second coordinate of magnitude less than 2, and negative coordinate sum. Thus $Q$ is strictly below 4. For $T_- -P+(0,-2)$ use convexity of $Q$ on the product of the two closed polygons; its maximum is attained at a vertex pair. In the vertex order of the central theorem, the signed $Q-4$ polynomials are:
$
\begin{pmatrix}
(3\epsilon^2+6\epsilon-9)/4 &(\epsilon^2+4\epsilon-9)/4 &(7\epsilon^2+14\epsilon-9)/4\\
(\epsilon^2+2\epsilon-3)/4 &(\epsilon^2-2\epsilon-3)/4 & 3(\epsilon^2+4\epsilon-1)/4\\
\epsilon^2+\epsilon-3 &-3&\epsilon^2+2\epsilon-3\\
(3\epsilon^2-7)/4&(\epsilon^2-6\epsilon-7)/4&(\epsilon^2+6\epsilon-7)/4
\end{pmatrix}.
$
All except the displayed critical factor in row 2, column 3 are strictly negative on $[0,1/4]$ (check both endpoints, then convexity). That critical factor is nonpositive through $\epsilon=\sqrt5-2$. An interior product point is a strictly positive convex combination of the vertex pairs, so $Q<4$ on the strict product even at equality. This excludes the other gain and proves singleton compatibility.

## 3. The common primary overlaps also fit

The same-index open overlap $R=\operatorname{int}(A_{00})\cap\operatorname{int}(B_{00})$ is exactly
$
                      \epsilon<a<1,\qquad \epsilon<a+b<1 .
$
Its hue is supplied by both primary stocks, so a same-hue point elsewhere assigned through either primary stock remains safe. For C only the borrowed hues matter, so compare $T_\pm-R+(2i,2j)$ with both indices even. Nonzero $i$ is far by $|a|>4/\sqrt3$. With $i=0$, $j\ge2$ is far by the second coordinate. For $j\le-2$, the $T_-$ coordinate sum is below $-3$; for $T_+$ the difference has positive first coordinate and coordinate sum below $-2$, so $Q>4$ in the variables $(a,a+b)$. For $j=0$, $T_- -R$ has $-1<a<0<a+b<1$, hence $Q<3$; $T_+-R$ has both coordinates positive with sum below 2, hence $Q<4$. The enlarged partial coloring is therefore proper.

This is a sharp transition for the particular cap witness at $j=-1$: above $\sqrt5-2$ the critical polynomial becomes positive, while a separate vertex gives a strict near witness, producing a genuine parity-$f$ contact in the same open polygons. The claim is not that all cap labelings cease to exist at the transition; other primary matchings can behave differently.
