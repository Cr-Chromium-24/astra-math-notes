# Exact short equal-width window for Cartesian triple masks

This is a reduction of the search space, not an existence result. Use orthogonal Euclidean coordinates, three equal open columns of positive width \(a\) per period \(P=3a\), an arbitrary prescribed triple per column type, and any measurable row-triple masks. Ordinary selectors may be nonmeasurable; weak measurable selectors with a.e. adherence are also covered. As in [the canonical proof](canonical-three-column-shared-singleton-shadow.md), seams and null exceptions may be discarded by small common translations of finite graphs; density-one hue sets of a weak selector are exactly unit-free by continuity in each fixed direction.

**Theorem.** If \(0<a<1/4\) and a proper Cartesian selector exists, then
\[
                         \frac15\ \le a\ \le \frac{\sqrt3}{8}.
\]
This interval is exact for the two necessary one-column tests used below: at each of its widths, every individual prescribed column type is ordinarily three-colorable, and an independently proper positive-height singleton product on that type is possible. The theorem does not assert a selector for any width in the interval, and no conclusion about unequal widths is made.

## 1. Axial singleton test

The horizontal difference set of any one column type is
\[
P\mathbb Z+(-a,a).
\]
If \(1\) belongs to it, no hue may be forced on an entire copy family at any good row: the fixed horizontal unit pair would be monochromatic. If \(1\) lies at an endpoint of this set, the important distinction is whether 1 is the **upper** endpoint of a difference interval. In that case horizontal projections just below 1 are in its interior; any positive-measure set of heights forcing the same singleton hue in the same column then gives a unit pair at sufficiently small positive vertical separation. For weak coloring use the density-one sites of the forced product; for ordinary coloring choose two actual good heights.

Write \(\tau=1/a-3\lfloor 1/(3a)\rfloor\in[0,3)\). The preceding test eliminates all positive-measure singleton modes if \(\tau\notin(1,2]\). In such cases all nonempty row-column intersections have size at least two a.e., contradicting the [Cartesian product-mean theorem](cartesian-triple-masks-need-singletons.md) (choose coordinate means annihilating the null exceptions). Thus write
\[
1/a=3N+\tau,\qquad N\ge1,\qquad 1<\tau\le2 .
\]
Here \(a<1/4\) gives \(N\ge1\).

## 2. One-column phase criterion bounds the frequency

Look at a single column type, without imposing the row masks. It is 3-colorable, ordinarily even in the weak case: every finite graph strictly within its open columns can be commonly translated into the conull density-one set and still stay in the appropriate columns. Under a quarter-turn this is the periodic band family in the [exact ordinary three-band criterion](exact-horizontal-three-band-criterion.md). Its band graph is connected, as consecutive bands have gap \(2a<1\). Thus there is one tangential frequency \(p>0\) with
\[
p\in[1+3m,2+3m],\qquad m\in\mathbb Z_{\ge0}.
\]
For any pair, the range of attainable tangential magnitudes \(r\) is sent by \(r\mapsto2pr\) into the allowed lifts \(\bigcup_{k\in\mathbb Z}[3k-1,3k+1]\). Adjacent bands always have the same one relative phase from \(\{0,3/2\}\), determined by the lift for that range; only the values for \(m=0\) will be needed later.

The last linked band is at index separation \(N\), with transverse range closure
\[
[d_-,d_+]=[(3N-1)a,(3N+1)a]=[1-(\tau+1)a,1-(\tau-1)a].
\]
The next pair has gap \((3N+2)a\ge1\) and no actual unit edge. Write \(R(d)=\sqrt{1-d^2}\) for \(0\le d\le1\). Let \(A=R(d_-)-R(d_+)\). The entire connected \(2p\)-scaled projection range must lie in one allowed interval of length 2; consequently \(pA\le1\). Since the length \(2a\) transverse interval starts at \(d_-\ge1-3a\) and \(|R'|\) is increasing on \((0,1)\),
\[
A\ge R(1-3a)-R(1-a)
=\sqrt a\,\big(\sqrt{6-9a}-\sqrt{2-a}\big).
\tag{1}
\]

Suppose \(m\ge1\), so \(p\ge4\). If \(N=1\), then \(a\in[1/5,1/4)\) and \(A=R(2a)-R(4a)\) increases with \(a\), since its derivative is \(16a/R(4a)-4a/R(2a)>0\). Therefore \(A\ge\sqrt{21}/5-3/5>1/4\), contradiction.

If \(N\ge2\), then \(a<1/7\). Formula (1) gives \(A>(7/10)\sqrt a\): for example \(\sqrt{6-9a}>217/100\) and \(\sqrt{2-a}<142/100\). Thus
\[
p\le1/A<\frac{10}{7\sqrt a}.
\tag{2}
\]
To obtain a lower bound on \(a\), write \(p=1+3m+\eta\), \(0\le\eta\le1\). The last forbidden \(r\)-interval immediately below the one containing \(r=1\) is
\[
(r_-,r_+)=\left(1-\frac{\eta+1/2}{p},\ 1-\frac{\eta}{p}\right).
\]
It has width \(1/(2p)\), and its transverse image under \(R\) must avoid every attainable transverse interior. All gaps of the attainable transverse interiors in \([0,1]\) have length at most \(a\): they arise between \([0,a]\) and \([(3j-1)a,(3j+1)a]\), or in the final tail \((d_+,1]\) of length \((\tau-1)a\). The transverse image has length at least its value at \(\eta=1\), since \(r/R(r)\) is increasing and this shifts the fixed-width \(r\)-interval as far left as possible. Hence
\[
a\ \ge\ R(r_-)-R(r_+)\ \ge\
p^{-1/2}\left(\sqrt{3-\tfrac9{4p}}-\sqrt{2-\tfrac1p}\right)
\ >\ \frac{23}{100\sqrt p}.
\tag{3}
\]
For the last bound, the coefficient in parentheses is increasing for \(p\ge4\): the derivative is positive since \(9/(8\sqrt{3-9/(4p)})>1/(2\sqrt{2-1/p})\). At \(p=4\) it equals \(\sqrt{39}/4-\sqrt7/2>23/100\).

Combining (2)–(3) gives \(a^{3/4}>(23/100)\sqrt{7/10}\), hence \(a>1/10\). But \(4\le p\) and (2) give \(a<25/196<13/100\). Back in (1), on this range \(\sqrt a>31/100\), \(\sqrt{6-9a}>219/100\), and \(\sqrt{2-a}<138/100\); thus
\[
A>(31/100)(81/100)=2511/10000>1/4 ,
\]
again contradicting \(pA\le1\) with \(p\ge4\). This proves \(m=0\).

## 3. Finishing the window and exact one-column witnesses

Now \(1\le p\le2\). The opposite phase \(3/2\) across adjacent bands would require \(pR(2a)\le1/2\), since the only opposite-phase allowed \(pr\)-interval within \([0,2]\) is \([0,1/2]\). But \(R(2a)>1/2\). Thus adjacent phases agree and all band phases are identical. The last linked range must then have \(pR(d_+)\ge1\), hence \(d_+\le\sqrt3/2\). For \(N\ge2\) this is impossible, as
\[
d_+=(3N+1)a\ge\frac{3N+1}{3N+2}\ge\frac78>\frac{\sqrt3}{2}.
\]
So \(N=1\), and the condition is \(4a\le\sqrt3/2\), proving the upper endpoint of the theorem.

Conversely let \(a\in[1/5,\sqrt3/8]\). A single prescribed column family has the ordinary exact coloring \(\lfloor p y\rfloor\bmod3\) on all occurrences of this type, with \(p=1/R(4a)\in[1,2]\). The unit tangential magnitudes within one band are at least \(R(a)\), and for its adjacent occurrences at least \(R(4a)\). Thus if a unit pair exists there, the absolute difference of the continuous phases lies in \([1,2]\), ensuring different floor hues modulo 3. Nonadjacent columns have gap at least \(5a\ge1\). Independently, for sufficiently small positive height \(b\), the full repeated rectangle stock of that type over a height interval of width \(b\) is unit-free: adjacent column copies have maximum horizontal separation \(4a<1\) and thus maximal norm \(<1\) with \(b\) small, a single copy has smaller diameter, and nonadjacent columns have minimum horizontal separation \(\ge1\) (strict in their open interiors). These constructions verify both individual tests but leave cross-column palette selection open. The resonance at \(a=1/5\) has a separate triangular-overlap exclusion; no claim about the rest of the interval follows from these individual tests.

---

AI-assisted research note developed with GPT-6.2 Astra; independently cross-checked, not peer reviewed. This is an obstruction in the stated column family only.
