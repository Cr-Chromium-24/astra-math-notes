# Mean rigidity and mixed palettes at a maximal three-color strip

All assertions concern actual exact unit edges. No hue measurability is assumed.

Put \(s=\sqrt3/2\). Suppose an open full horizontal band of width \(s\) uses only a fixed palette \(T\) of three hues, under an ordinary proper coloring of this band or a larger domain. Fix one positive normalized horizontal-translation-invariant mean \(M\) on bounded functions on \(\mathbb R\) considered as a discrete group. Means of indicators are abbreviated probabilities; only finite additivity, positivity and translation invariance are used.

## 1. A maximal band has one vertical profile in any horizontal mean

Label this band’s hues by \(\mathbb Z/3\mathbb Z\), reversing the enumeration later if necessary. Lift the forward differences on unit edges to \(\delta\in\{1,2\}\). On four-edge closed walks the sum is 6. As in [the earlier horizontal-band proof, §1](height-only-palette-split-and-alternating-strips.md#1-horizontal-phase-from-an-arbitrary-three-coloring), common two-step translations along \((\sqrt{1-d^2},d),(\sqrt{1-d^2},-d)\), with sufficiently small \(d>0\), give prism invariance of the winding of any fixed closed walk under every horizontal translation. Indeed all intermediate vertices remain inside an open band; the attainable horizontal displacement set contains an interval of positive length, whose differences generate \(\mathbb R\). Thus the \(M\)-average of path increments gives a phase \(\Phi\) modulo 3, independent of the finite path from a fixed basepoint. Horizontal translates satisfy
\[
 \Phi(x+h,y)-\Phi(x,y)=\xi(h)
\]
for a common additive character \(\xi:\mathbb R\to\mathbb R/(3\mathbb Z)\), and unit edges have phase increment in \([1,2]\pmod3\).

Any \(r\in(1/2,1)\) is the positive horizontal component of an interior unit edge between two heights of the band. Comparing the two choices \(\pm r\) based at one height gives \(\xi(2r)\in[-1,1]\pmod3\) on the whole interval. This implies continuity: the intersection of the closures of \(\xi((-\eta,\eta))\) over \(\eta>0\) is a closed subgroup of the circle. If it were the whole circle, any nonempty open interval would have dense image, contrary to the arc constraint. Otherwise it is finite, of order \(n\), and compactness implies \(n\xi(h)\to0\) as \(h\to0\). Since \(\xi(h)=n\xi(h/n)\), the character is continuous. Thus \(\xi(h)=p h\pmod3\) for real \(p\). Reverse the hue enumeration if needed to take \(p>0\). The real interval \((p,2p)\) lies in one component of the allowed lift of \([-1,1]\pmod3\), of length 2. Hence \(p\le2\), and the horizontal unit edge gives \(p\in[1,2]\). Taking \(r\downarrow1/2\) forces \(p\in\{1,2\}\), and \(p=1\) would put \(2r\in(1,2)\), which is forbidden. Therefore \(p=2\).

Each horizontal forward unit increment has mean \(2\) exactly and is consequently 2 except on a set of mean zero. For any height \(y\), a two-edge rightward walk to a partner height at distance \(d\) and back to height \(y\), advancing \(2r\) where \(r=\sqrt{1-d^2}>1/2\), has mean increment in \([2,4]\) congruent to \(4r\) modulo 3. The interval has length 2 and contains \(4r\), so the mean sum is \(4r\) exactly. Thus the probability that one of those two increments is not 2 is at most \(4(1-r)\) by the union bound. Comparing the endpoint with two horizontal unit advances proves the uniform Hamming estimate
\[
 M[\,c(x+h,y)\ne c(x,y)\,]\le 2|h|\qquad (|h|\text{ sufficiently small}).
\tag{1}
\]
Indeed \(h=2(1-r)\) determines \(d>0\); for \(d<s/2\) one of the two partner heights \(y\pm d\) always lies in the band. Negative \(h\) follows by translating the comparison.

For two nearby heights \(y,z\), let \(d=|y-z|\) and \(r=\sqrt{1-d^2}\). The increment from \((x,y)\) to \((x+r,z)\) equals 2 except on mean at most \(4(1-r)\) (bound by the two-edge sum). Compare it to the forward horizontal unit step from \((x,y)\); align the horizontal coordinates on the row \(z\) using (1). This yields
\[
 M[\,c(x,y)\ne c(x,z)\,]\le 6(1-r)\le 6d^2.
\]
Subdivide the segment from \(y\) to \(z\) into \(N\) equal pieces inside the open band and apply the finite union bound. The mismatch is at most \(6d^2/N\) and hence zero. So all its lines have precisely the same mean profile.

Write \(C(x)\) for any representative profile. For \(1/2<r<1\), a two-edge rightward walk through another height has individual mean increments matching those of \(C(x)\to C(x+r)\), by mean vertical rigidity and translation invariance. Each of the two steps therefore has mean \(2r\), and is proper with mean probability 1. By (1), letting \(r\downarrow1/2\) preserves properness in mean and gives mean increment 1 at \(h=1/2\). In particular \(C(x+1/2)=C(x)+1\pmod3\) in mean. For each hue, its events at horizontal offsets \(0,1/2,1\) partition the line up to mean zero; their common mean is \(1/3\). The profile is \(3/2\)-periodic in mean.

There is also an exact one-color loss formula. For \(0\le h\le1/2\), the increment at \(1/2+h\) is proper with mean \(1+2h\). Since the last half-step adds 1 in mean, the increment at \(h\) belongs to \(\{0,1\}\pmod3\) in mean, and is 1 with probability \(2h\). The three starting hues contribute equally to those transitions by shifting \(x\) by \(1/2\). For a fixed hue's indicator event \(A\) in this profile,
\[
 M\big[A(x)\setminus A(x+h)\big]=\frac{2h}{3}\qquad(0\le h\le1/2).
\tag{2}
\]
The same formula holds for negative \(h\) in this range by translation and equality of the means of the two events.

## 2. A critical band forces label exchange near either interface

Suppose the maximal band is \((0,s)\) in height coordinates. Fix an exterior height \(s+e\) above it (\(e>0\)); the argument below the band is its vertical reflection. Let \(A\) be a profile hue event in the band and \(E\) the same hue event on the exterior line. If a horizontal displacement \(v\) is realized from that exterior line to a line in the band by a unit vector, then
\[
                       M[E(x)\cap A(x+v)]=0.
\tag{3}
\]
Use the actual unit edge for this chosen vertical separation and mean-profile equivalence. The statement also holds for limiting displacements, by (1), and for \(v\) shifted by a multiple of \(3/2\), by mean periodicity. The actual shifts are the two signs of \(\sqrt{1-d^2}\) for \(e<d<e+s\), \(d\le1\).

Set \(e_0=\sqrt{15}/4-s\). For \(e_0<e<\sqrt7/4\), the three shifts \(-3/4,-1/4,1/4\) are realized: their vertical magnitudes are \(\sqrt7/4,\sqrt{15}/4,\sqrt{15}/4\), all between \(e\) and \(e+s\). For \(1-s<e<s\) use shifts \(-1/2,0,1/2\) of magnitudes \(s,1,s\) vertically. The intervals overlap, and the endpoint cases \(e=e_0,s\) follow by the limiting shifts allowed in (3). Each three-shift family is a partition of the profile hue in mean. Therefore
\[
                     M[E]=0\quad(e_0\le e\le s).
\tag{4}
\]
This is a complementary-palette shadow on full horizontal lines, in the same horizontal mean, even if points of a suppressed hue occur on those lines.

For \(0<e<e_0\), put \(a=\sqrt{1-(s+e)^2}\), \(b=\sqrt{1-e^2}\). Here \(1/4<a<1/2\), and \(b>.99\). The two feasible intervals \((a,b)\) and \((-b,-a)\), modulo \(3/2\), therefore join to \((a,3/2-a)\): the reflected interval after adding \(3/2\) starts at \(3/2-b\ge1/2>a\), overlaps the first since \(b>3/4\), and extends beyond \(b\). The endpoints are again allowed in mean. The three hue translates at \(a,a+1/2,a+1\) partition, and the first two are forbidden to \(E\) by (3). Compare the third event to the forbidden translate at \(3/2-a\), differing in shift by \(2a-1/2\in(0,1/2)\). By (2),
\[
                     M[E]\le (4a-1)/3 .
\tag{5}
\]
Every hue on an exterior line has mean at most \(1/2\), because its event and its unit horizontal translate are disjoint and have equal mean. If that line is allowed only three hues and two are from \(T\), then (5) on those two and the \(1/2\) bound on the other contradict coverage as soon as \(a<7/16\), i.e. \(e>e_2=\sqrt{207}/16-s\), until (4) takes over. Thus any neighboring declared three-label band of width greater than \(e_2\approx0.03319\) must swap out at least two entries from \(T\). If its width exceeds \(e_0\approx0.10222\), it must use the complementary triple.

For the last claim, a shared hue would have mean zero at every height in a positive-width open subband overlapping the shadow (4), so that subband could use at most two of its declared hues except on sets of mean zero. Choose two heights in this subband with separation \(d=\sqrt{1-r^2}\) for \(r=a'/(2b')<1\) arbitrarily close to 1, \(a'\) odd and \(b'>0\). The walk with \(2b'\) alternating unit vectors \((r,d),(r,-d)\), closed by \(a'\) horizontal unit steps to the left, is odd. A common horizontal translate avoids all the indexed exceptional sites: each exceptional event has mean zero by translation invariance, and the finite union has mean zero. This would properly two-color an odd walk, a contradiction. No countable-additivity step is used.

In particular successive \(s\)-wide open bands in any complete stack must have disjoint palettes, even if one initially permits all twenty triples to appear in any order. They reduce to two alternating complementary triples; their same-palette union is 4-chromatic by [the earlier result](height-only-palette-split-and-alternating-strips.md). This veto is on whole horizontal-band triples; it does not require planar seams to have zero area once such strict bands are provided, and it does not cover arbitrary mixed palettes within a line.

*AI-assisted research; not peer-reviewed.*
