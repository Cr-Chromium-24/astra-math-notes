# Three periodic column masks with one shared guard cannot color the plane

Use orthogonal unit coordinates. Partition each horizontal period \(P>0\) into three consecutive open intervals of respective positive widths \(a_0,a_1,a_2\), omitting their endpoints. On each corresponding family of full vertical columns prescribe a fixed triple of hues. Suppose all three triples share a guard hue \(g\), and a measurable height mask offers \(g\) and two private hues at each height. At a point the selector must use a hue present in both masks.

**Theorem.** There is no ordinary proper six-color selector respecting these masks, even with unrestricted assignments on coordinate seams and on a null set of exceptional heights. Nor is there a weak measurable proper selector with a.e. adherence. No full-stock assumption, width bound, or period assumption on the height masks is needed.

If the three column masks do not together offer all six hues, the known ordinary lower bound six already excludes them: translate each finite test graph off the column seams and any exceptional rows, then apply compactness. If they do offer all six, the six private positions contain one repeated private hue and four singletons. Thus up to permutation/reversal of the three cyclic types and renaming of the privates, their private pairs are
\[
A_0=12,\qquad A_1=34,\qquad A_2=15.
\]
All subsequent arguments are insensitive to cyclic reversal. Parentheses such as \(12\) denote a two-element set, not a number.

## 1. Each prescribed column type has duty cycle below one half

We use the necessary part of the [ordinary phase criterion for unions of three-colored bands](exact-horizontal-three-band-criterion.md). For each connected component of the band graph, there is one frequency \(p\ge1\); linked heights at transverse distance \(d\in[0,1)\) satisfy
\[
2p\sqrt{1-d^2}\ \in\ [-1,1]+3\mathbb Z.
\]
The same necessary comparison holds for two heights in a single band. Here the positive \(p\) is the linear horizontal phase character: the common horizontal invariant mean of lifted increments exists by translating finite four-step prisms; the shift character is continuous because the two orientations of the unit chord force its image on a nonempty interval into a proper closed arc. The horizontal unit itself gives \(p\bmod 3\in[1,2]\) and \(p\ge1\). The criterion also bounds the width of every open band by \(s=\sqrt3/2<1\). This input is ordinary and needs no measurability.

Fix just one of our column types. Its complete vertical columns, rotated to horizontal bands, all use its one prescribed triple, irrespective of height-mask changes. For a weak selector, the density-one sets of its hues are ordinary proper on a conull subset (see §2). Any finite graph within the full open columns can be generically translated into that subset while staying in its original respective columns. Compactness gives an ordinary three-coloring of this **column union alone**. This transfer makes no claim about retaining height masks.

If this type has width \(a\ge P/2\), the gap between consecutive copies satisfies \(P-a\le a\le s<1\), so its band graph is connected. All transverse displacements \(d\in[0,1]\) are attainable or limiting between heights of its copies, since the union of the open difference intervals \(nP+(-a,a)\) is dense on the real line. The necessary comparison with the same \(p\) therefore holds for every \(r=\sqrt{1-d^2}\in[0,1]\), by closedness. Yet the connected interval \(2p[0,1]\) contains values strictly between 1 and 2 because \(p\ge1\). Contradiction. Applying this to each type gives \(a_i<P/2\), even for types never forced to guard.

## 2. Distinct guard types are vertically separated

For two different types, the corresponding intervals are adjacent in one cyclic direction. Their signed horizontal difference sets modulo \(P\) include both \((0,a_i+a_j)\) and its negative. Since \(a_i+a_j=P-a_k>P/2\), every displacement not a multiple of \(P\) is realized in one orientation. In using a given point at each of two heights we may choose either sign of the horizontal displacement; the signed union is thus enough for a unit pair.

If a positive-measure height set forces \(g\) on all columns of a particular type, at every density-one height of that set the interior points of those columns are density-one guard points for a weak selector. Such points avoid exact unit distances: localized overlap at unit vector \(v\) is continuous in \(v\) by \(L^1\)-translation continuity, so weak properness makes it zero at every \(v\in S^1\); two density-one points at displacement \(v\) would contradict this by common small translations. For the ordinary case one can use actual forcing heights off the null exceptions, since removing these exceptions does not change the closed essential supports.

Thus the essential closed height supports of two different forced column types must be at least distance 1 apart. If closer, choose forcing heights of the two types with separation \(d\in(0,1)\) so that \(\sqrt{1-d^2}\notin P\mathbb Z\). This is possible inside the positive-measure neighborhoods witnessing their support, since the exceptional separations are discrete in \((0,1)\) (indeed finite for fixed \(P\)). The signed horizontal differences now give an exact forbidden guard edge. In particular, the height mask \(34\), which forces \(g\) in both types \(A_0,A_2\), cannot occur on a positive-measure set of heights.

If at least two distinct types are forced on positive-measure height sets, their supporting closed sets enclose a gap of height \(\ge1\) with a.e. no forcing. More explicitly, choose \(y_0<y_1\) in different supports, take the first point of a support different from the first in that compact interval, and then the last point of the first one before it. Different supports are disjoint and at least 1 apart; their intervening open interval avoids all supports. On this gap the only possible height private pairs, a.e., are \(13,14\), since these are exactly the two pairs meeting all \(A_0,A_1,A_2\). The points in columns \(A_0,A_2\) in the gap then have just the two available hues \(g,1\).

## 3. A nearly vertical unit triangle crosses the neutral gap

For any period \(P\), in the complement of a single periodic closed interval of width \(a_1<P/2\), every open height interval of length \(\ge1\) admits a unit equilateral triangle, with all positions strict. First place one unit side vertical. The three horizontal residues modulo \(P\) include the same residue twice, so the largest empty arc has length at least \(P/2>a_1\) (coincident third residue only improves the gap). Tilt the side through a sufficiently small nonzero angle. The empty arc still has a subarc longer than \(a_1\), by taking a compact interior subarc of the original gap and continuity of the three residues. The apex height is still strictly between the endpoint heights, so the total vertical span is \(|\cos\theta|<1\). Translate horizontally to put the omitted interval strictly inside the empty arc, and vertically to fit the open gap. A further small common translation can avoid all null row exceptions, all seams between \(A_0,A_2\), and any exceptional points from weak-to-density transfer, without losing the strict chart memberships. The triangle is then an exact obstruction to the two-list gap of §2. Unlike the former neutral-gap test, this proof needs no independent product stock for \(A_1\).

## 4. At most one active forcing type

If no forcing has positive measure, only the neutral pairs \(13,14\) occur a.e. If the only active type is \(A_0\), the nonneutral pairs are \(35,45\); if \(A_2\), they are \(23,24\). In all these cases a private hue is absent a.e. Easily transfer to an ordinary at-most-five-coloring by translating each finite graph off row and column exceptions and using compactness (and first taking the density-one sets in the weak case).

In the only remaining case, \(A_1\) is the sole active type and its forcing heights \(Y\) consist of those with masks \(12,15,25\) a.e. All other heights are neutral. Use a product invariant mean. there is a finite unit-distance graph with independence ratio \(\mu<1/4\) by [Dúcz and Varga, Theorem 1](https://arxiv.org/abs/2606.28157). Thus every proper hue set has plane mean at most \(\mu\), by averaging the graph over translates; for a weak selector apply this to the density-one hue sets. The iterated coordinate means are translation-invariant, assign products the product of their means, and annihilate Lebesgue-null sets. Set \(q=a_1/P<1/2\) and \(w=M_y(Y)\). The horizontal column stock forces \(g\) for every \(y\in Y\) at one fixed interior column coordinate; hence \(Y\) cannot intersect its unit translate except on a null set and \(w\le1/2\). Then
\[
M(3)+M(4)\le q(1-w),\qquad
M(2)+M(5)\le(1-q)w.
\]
The sum is at most \(1/2\), since the last right hand sides sum to \(q+(1-2q)w\). Adding the at most \(2\mu<1/2\) for \(g,1\) contradicts coverage.

The theorem closes arbitrary widths and measurable height masks for **three** periodic column types sharing a guard. It does not assume or prove that a general six-coloring generates such masks. In particular, four or more column types or no common guard are outside the statement.

---

AI-assisted research note developed with GPT-6.2 Astra. The arguments were cross-checked independently but have not been peer reviewed. No conclusion about six-colorability of the entire plane is claimed.
