# The upper short-width endpoint has no three-column selector

This note strengthens the [short equal-width reduction](short-equal-column-exact-viable-window.md). Let \(s=\sqrt3/2\), \(a=s/4=\sqrt3/8\), and \(P=3a\). Tile the horizontal coordinate period by three consecutive open columns of width \(a\), with an arbitrary prescribed triple \(T_i\) of the same six labels on each recurring column type. **No ordinary proper selector exists even without any row masks.** A positive, non-explicit neighborhood of this width is therefore excluded by finite graph compactness. The result concerns this family of periodic column prescriptions, not arbitrary six-colorings.

We use the necessity of the [ordinary three-band phase criterion](exact-horizontal-three-band-criterion.md) for each single column type, with the coordinates rotated to use vertical \(t\) as the tangential coordinate. Each type's band graph is connected because the gap between occurrences is \(2a<1\). Its mean translation character is \(\xi(h)=ph\pmod3\), with \(p\in[1+3m,2+3m]\). The adjacent range has tangential projection closure \([R(4a),R(2a)]=[1/2,\sqrt{13}/4]\), where \(R(d)=\sqrt{1-d^2}\). Its width exceeds \(1/4\), so for \(p\ge4\) the interval of linked values \(2pR(d)\) is wider than any connected allowed lift interval (of width 2). Therefore \(m=0\), without using any row masks. The adjacent phase cannot be opposite because \(pR(2a)>1/2\); hence the lower projection endpoint requires \(pR(4a)\ge1\). Since \(4a=s\) and \(R(s)=1/2\), this forces \(p=2\). Orient the cyclic naming of the three hues of each type independently to make its \(p\) positive. Hues shared by two types may have different cyclic symbols in the two local namings.

Fix a common normalized translation-invariant mean \(M\) over vertical translations \(t\); the phase criterion above is applied using this same \(M\) for all types. For an exact directed unit edge in one type, define its cyclic lift increment \(\delta\in\{1,2\}\). Along the upward vertical direction of length 1, the expected increment is \(2\) because it belongs to \([1,2]\) and represents \(\xi(1)=2\pmod3\). Thus the upward unit edge advances by 2 in mean one. Equalities or events “in mean one” can be intersected finitely and shifted in \(t\) by invariance; no countable limit event is used.

## 1. Collapse a column to one mean profile

Take two transverse sites in the same or adjacent copies of a type at separation \(d\), with \(r=R(d)\in(1/2,1)\). From a root at the first site compare the two unit edges with tangential shifts \(+r,-r\) to the second transverse site. Write \(D_+,D_-\in[1,2]\) for their expected cyclic lift increments. The two target phases differ by \(\xi(2r)=4r\pmod3\), so
\[
D_+-D_-=4r-3 .
\]
Indeed the left hand side is in \([-1,1]\) and \(4r-3\in(-1,1)\) is the unique representative there. Consequently
\[
2-D_+\le4(1-r),\qquad D_+-1\le4(r-1/2).
\tag{1}
\]
Since the increments are 1 or 2, these are probabilities in the finitely additive mean of deviating from increment 2 and increment 1, respectively.

Write \(C_x(t)\) for the cyclic hue at transverse coordinate \(x\). For any sufficiently small \(h>0\), choose \(d>0\) with \(R(d)=1-h/2\) and select a second transverse site at distance \(d\) in the **same** column. This can be done uniformly in the \(x\) of that column whenever \(d<a/2\), choosing whichever side has more room. Compare two exact positive bent steps, returning to the same transverse site at tangential shift \(2r\), with two straight upward unit steps whose net shift is 2. The second path has total cyclic increment \(1\) mod 3 in mean one. By (1) and a finite union bound the bent path has the same increment except on a set of mean at most \(8(1-r)=4h\). Thus by translating the mean, the Hamming discrepancy between \(C_x(t+h)\) and \(C_x(t)\) is at most \(4h\), also at negative shifts by translation invariance.

For sufficiently close \(x,x'\) in the same column, a positive bent unit step from \((x,t)\) to \((x',t+r)\) advances by 2 except on a set of mean at most \(4(1-r)\); the straight step at \(x'\) advances by 2 in mean one. The tangent Hamming bound compares \(C_{x'}(t+r)\) with \(C_{x'}(t+1)\), so the discrepancy between \(C_x(t)\) and \(C_{x'}(t)\) is at most \(8(1-r)\le8|x-x'|^2\). Subdivide the transverse interval into \(n\) pieces, keeping it inside the column, and use the finite union bound to make this discrepancy at most \(8|x-x'|^2/n\). Therefore all transverse sites in the same column occurrence have equal hue at the same tangent coordinate in mean one.

## 2. Adjacent copies exchange their profiles by a half shift

Index the copies of a fixed type by \(n\in\mathbb Z\), and fix one transverse representative per copy, with profiles \(A_n(t)\). For adjacent occurrences, choose two interior transverse sites with separation tending to \(4a=s\) from below, by approaching the far endpoints of the two columns. Then \(r\downarrow1/2\). The second bound in (1) gives that their positive bent step advances by 1, with mean failure tending to zero. Inside each column its chosen site agrees with the fixed representative in mean one. The tangent Hamming bound, with shift \(r-1/2\to0\), then implies
\[
 A_{n+1}(t+1/2)=A_n(t)+1\quad\text{in mean one}.
\]
Together with \(A_n(t+1)=A_n(t)+2\) in mean one, this gives
\[
 A_{n+1}(t)=A_n(t-3/2),\qquad A_{n+2}(t)=A_n(t)
 \quad\text{in mean one}.
\tag{2}
\]
The second identity follows by applying the first twice and using three unit steps to get period 3 in mean one. All uses are for finitely many specified copies or shifts at once.

## 3. A shared hue forces an exact edge

Among three prescribed triples on six labels, some two types share a hue \(c\). Since there are three cyclic types, choose one representative of each so they are consecutive physical columns, and normalize them to \(A=(0,a)\) and \(B=(a,2a)\). Call these their copy 0. At common tangent origin \(t\), by the mean-one unit advances, \(c\) occurs for each type at exactly one of its three integer offsets \(j_A,j_B\in\{0,1,2\}\) on its representative copy 0.

If \(j_A=j_B\), keep the height unchanged and use copy \(-2\) of \(B\), whose hue is unchanged in mean one by (2). The signed horizontal differences between these two open columns include magnitudes \((4a,6a)\), which strictly contains 1. Hence an exact unit pair of hue \(c\) exists.

If \(j_A\ne j_B\), use copy \(+1\) of \(B\) and shift its tangent offset \(j_B\) by the signed amount \(3/2\) towards \(j_A\). By (2) and period 3 in mean one the \(B\) hue is still \(c\), and the vertical gap to \(t+j_A\) is \(1/2\). The required horizontal magnitude is \(s=4a\), strictly within the difference interval \((3a,5a)\) between \(A\) and this odd \(B\) copy. So there is again a unit pair.

To make this argument pointwise, predetermine a pair of exact transverse coordinates in the proper open copies for each of the finitely many possible integer offset pairs, and intersect the finitely many mean-one events for the within-copy identifications, unit shifts, and (2) at their relevant tangential offsets. Choose \(t\) in this intersection; then the actual pair corresponding to its \(j_A,j_B\) is monochromatic. The contradiction requires no density or measurable assumptions about the actual hues and no height mask.

## 4. Scope and stability

For each fixed triple-mask assignment there is consequently a finite list-coloring obstruction inside the union of the open columns (finite graph compactness). All its vertices lie in their listed open columns at this parameter, so the exact finite obstruction persists under a sufficiently small width/period perturbation. There are only finitely many assignments of three triples from six hues. Their minima yield some \(\epsilon>0\) excluding all equal widths with \(|a-\sqrt3/8|<\epsilon\), with no need to impose row masks. No quantitative \(\epsilon\) is estimated. The same argument permits small unequal-width perturbations of the specified three-column geometry as long as all the finite vertex memberships are preserved.

Combining with the short-width theorem, a remaining equal-width Cartesian selector would have to lie in \([1/5,\sqrt3/8-\epsilon]\) after shrinking \(\epsilon\) if necessary. Earlier work rules some palette assignments out at the resonant lower endpoint \(1/5\), but this proof says nothing about all short parameters or the unrestricted plane.

---

AI-assisted research note developed with GPT-6.2 Astra; independently cross-checked, not peer reviewed. This is an obstruction in the stated column family only.
