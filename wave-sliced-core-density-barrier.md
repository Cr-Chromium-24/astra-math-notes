# Two source-wave cores already force horizontal splitting

AI-assisted research note, independently checked; not peer reviewed. The two prescribed horizontal intervals may change labels arbitrarily with height; no other part of the plane is prescribed, and the coloring need not be periodic or share a common hull. This does not exclude six-colorings free to split these intervals.

Let \(I_0,I_1\) be disjoint open horizontal intervals of common length \(w\in(0,1)\), with centers separated by \(s\ge w\), \(s+w>1\) and \(s-w<1\). Set
\[
 a=\sqrt{1-w^2},\qquad b=\sqrt{1-(s-w)^2}.
\]
Assume \(2a<1\) and \(a<b\). Call a slot \((i,y)\) *filled* if \(I_i\times\{y\}\) is monochromatic (pointwise in an ordinary map, or modulo one-dimensional null sets for a weak measurable map). For each fixed label, its **combined** upper vertical occupation density in the two filled slots is at most \(a/(a+b)\). Thus if \(2a<b\), a proper six-coloring cannot fill both intervals at all heights; for weak measurable six-colorings the asymptotic lower mean number of split slots per height is at least \(2-6a/(a+b)>0\).

## 1. Exact unit constraints on the two intervals

For heights separated by \(r\in[0,1)\), a horizontal component of a unit chord has magnitude \(d=\sqrt{1-r^2}\). Two filled slots of the same label in the **same** interval at \(a<r<1\) have a strict unit overlap, since \(d<w\). Filled slots of the same label in **opposite** intervals at \(0\le r<b\) also have a strict overlap: use the horizontal sign toward the other interval. Here \(d>s-w\) and \(d\le1<s+w\), so \(|d-s|<w\) gives positive overlap length. No condition at the discarded endpoint distances \(a,b,1\) is needed.

For ordinary proper colorings the two strict tests hold pointwise on all filled heights. Their **closures** satisfy the same open distance constraints by approximation. Those filled-height sets do not have to be measurable.

For weak measurable colorings the filled heights for a label form a measurable set, using its slice integral on the specified interval. Take its closed essential support. Any pair of support points violating one of the strict tests gives two small neighborhoods with positive actual filled-height measure and a uniform positive horizontal overlap margin. This also works for coincident support points in opposite strips: generic pairs from the product neighborhoods have nonzero vertical displacement, with the same strict horizontal margin. On the considered direction branch the change from unit angle to vertical displacement is nonsingular for \(|r|<1\). Fubini on the two height coordinates and the positive horizontal overlap would give positive product-area unit defect. Thus the same forbidden distances hold for the essential supports, without assuming that any single exceptional direction is proper.

## 2. One-dimensional packing

For a single label let \(S_i\) be its closed height sets from §1. Within either \(S_i\) the relation \(|y-y'|\le a\) is an equivalence: if two consecutive gaps are at most \(a\), their outer gap is \(\le2a<1\) and cannot be in \((a,1)\). Each class is compact of diameter at most \(a\), and distinct classes of the same strip are separated by at least one. Classes from opposite strips have all cross distances at least \(b\).

The interval hulls of these classes are disjoint and spaced by at least \(b\). For an overlap across strips at least one endpoint of one hull would lie in the other, at distance at most \(a/2<b\) from some endpoint of the other hull, contradicting the support separation. Within a strip the class gap is already at least one. All hull endpoints belong to their classes. Each hull length is at most \(a\), and the family is locally finite even with zero-length singleton classes. In \([-T,T]\), if \(N>0\) of the hulls meet the window and total occupied length is \(P\), then \(P\le Na\) and \(P+(N-1)b\le2T\), hence \(P\le a(2T+b)/(a+b)\).

This bounds the sum of the two filled-height measures for the fixed label, or the sum of their outer measures in the nonmeasurable case, by the covering hulls. Summing over six and dividing by \(2T\) gives the claim. In particular if both slots were filled at every height in an ordinary exact coloring, subadditivity of outer measure would require summed occupancy at least \(4T\), which is impossible for all large \(T\) if \(2a<b\).

## 3. Actual protected wave cores and necessary repair

Use the exact half-width \(q=923677693607/10^{12}\) and profile enclosure \([.876497,.970859]\) from [O’Neill–Kirkby–Astra–Fable, Theorem 3 and §4](https://charlesponeill.com/maths-releases/hadwiger-nelson/hadwiger-nelson.pdf). Set \(\delta=.047182\). In one source-wave column take
\[
                 I_0=(0,q-\delta),\qquad I_1=(q+\delta,2q).
\]
Indeed \(q-\delta=.876495693607<.876497\) and \(q+\delta=.970859693607>.970859\). Thus these are strict cores on either side of the source seam at every height, but we do not preserve its labels or row assignments. Their width and center separation are \(w=q-\delta,\ s=q+\delta\). In particular \(s+w=2q>1\), \(s-w=2\delta<.096<1\), and by rational squaring
\[
                     .480<a<.483,\qquad b>.99 .
\]
So \(2a<b\). Corresponding cores across a fixed column wall are closer (\(s=w\)) and obey an even stronger bound.

Any weak proper six-coloring, period or not, has
\[
 \liminf_{T\to\infty}\frac{1}{2T}\int_{-T}^T
           \#\{\text{split core intervals at }y\}\,dy
 \ \ge\ 2-\frac{6a}{a+b}\ >\ \frac{16}{491}.
\]
For the strict last inequality use \(6a/(a+b)<2898/1473\). At most two slots are split at a height, so the lower density of heights with some split exceeds \(8/491\). Arbitrary height-dependent relabeling with both horizontal cores always monochromatic cannot repair this wave. The earlier [fixed-rectangle test](six-color-complete-wave-limits.md) did not allow unrelated labels on each individual height of each core.

For just the two strips this lower bound of seven labels is sharp. Divide each strip into half-open vertical bands of height \(a\). Cycle seven labels on the left; translate the entire band coloring vertically by \(7a/2\) on the right. In one band the two displacements are \(<w\) and \(<a\), so their squared sum is less than one. Distinct same-color bands within one strip have vertical separation \(>6a>1\); a same-color pair of bands across the two strips have vertical separation \(>5a/2>1\). This covers exactly the two open strips, including the vertical band boundaries assigned by half-open convention. No full-plane extension is asserted.

The [standalone stdlib verifier](verify_wave_sliced_core_margins.py) checks the numerical source margins by rational arithmetic only. The strip and closure arguments do not depend on search.


## 4. Arbitrarily wandering strip centers

The same proof allows the two cores to follow unrelated Lipschitz center functions \(c_0,c_1:\mathbb R\to\mathbb R\). At height \(y\) use the open intervals of width \(w\) centered at \(c_i(y)\), and suppose
\[
              w\le c_1(y)-c_0(y)\le s,\qquad
              \operatorname{Lip}(c_i)\le 3/20 .
\]
Keep the actual wave numerical \(w,s,a\) from §3. There is no bound on the total horizontal drift, nor any periodicity or requirement that the strip center curves be translates.

For two slots in the same strip at gap \(r\in(a,1)\), choose the horizontal unit sign matching the center motion. Then the difference of the projected interval centers is
\(\big|\sqrt{1-r^2}-|c_i(y')-c_i(y)|\big|<w\): both arguments individually are below \(w\), by \(r>a\) and the Lipschitz bound. Thus the same-strip forbidden gap window is unchanged. For opposite strips at gap \(0\le r<.97\), their center difference (right minus left) lies in \([w-.15r,s+.15r]\). The positive unit displacement is \(d=\sqrt{1-r^2}>\sqrt{1-.97^2}>.243\). Therefore
\[
 s+.15r-d < w+.096+.15\cdot .97-.243 < w,\qquad
 d-(w-.15r)\le 1-w+.15\cdot .97<w .
\]
So there is strictly positive overlapped width under the chosen unit translation. The essential-support argument is unchanged because the centers are continuous in height; ordinary arbitrary exact colorings can again use closures. Apply the packing proof with \(b=.97\); since \(2a<.966<b\), both complete-fill impossibility and the split density conclusion hold, now with split-slot lower bound \(2-6a/(a+.97)>8/1453\).

For drift bound \(1/10\) there is still an exact sharp seven-coloring of just the two moving strips. Use height-\(2/5\) half-open bands in each strip; cycle seven labels and shift the right family's bands vertically by \(7/5\) (three and a half bands). Single-band comparisons satisfy \(|dy|<.4\) and \(|dx|\le w+.1|dy|<w+.04\), whose squares sum to less than one by exact squaring. Same-color repeats in one strip have vertical gap \(>6(.4)>1\); across strips their nearest starts are \(1.4\) apart and their vertical gap is strictly greater than \(1.4-.4=1\) because one band's upper endpoint is excluded. This construction does not color the outside of the moving strips.

