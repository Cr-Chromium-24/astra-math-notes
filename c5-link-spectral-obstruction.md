# Pentagonal triangle links are impossible for a weak six-coloring

AI-assisted spectral proof, independently checked; not peer reviewed. This result treats the
C5 link hypothesis **on its own**. It does not imply that an arbitrary
weak six-coloring has these links or settle the full plane problem.

**Hypothesis to exclude.** There is a finite weak proper coloring of
the Euclidean plane by six labels such that, for each label \(a\),
some cyclic order of the other five has this property: for a.e.
translated and rotated exact unit equilateral triangle whose labels
are \(\{a,b,c\}\), labels \(b,c\) are adjacent in that cyclic order.
In particular the hypothesis holds if all six links of its collection
of positive-measure triangle palettes are five-cycles.

## 1. Exact consequences on a unit hexagon

Write \(\sigma\) for normalized circle measure and \(R\) for rotation
by \(\pi/3\). For a.e. pair \((x,u)\in\mathbb R^2\times S^1\),
the six triangles
\[
            (x,\ x+R^j u,\ x+R^{j+1}u),\qquad j\in\mathbb Z/6,
\]
are proper and satisfy the link requirement at the root label
\(a=c(x)\). Each indexed family is the full pose space of unit
triangles up to a fixed rotation of the direction coordinate, so
the six exceptional sets are jointly null. The six peripheral
labels form a closed six-step walk in the cycle graph \(C_5\),
with directed edge increments \(s_j\in\{+1,-1\}\) modulo five.
Its total signed increment is even, has absolute value at most six,
and is a multiple of five, hence is zero. There are exactly three
increments of each sign. In particular:
- Any three consecutive increments sum to one of \(\pm1,\pm3\),
  never zero modulo five. Opposite vertices of the hexagon have
  different labels.
- There are at least two sign reversals in the cyclic step word.
  Each reversal \(s_j=-s_{j+1}\) makes vertices \(j,j+2\) the
  same label; their distance is \(\sqrt3\).

The first fact makes the coloring weak proper also at distance
\(2\): the opposite pair for \(j=0\) is \((x+u,x-u)\);
\((x,u)\mapsto(p=x+u,v=-u)\) preserves \(dx\,d\sigma(u)\),
and the pair becomes \((p,p+2v)\). No exceptional fixed center
or direction is substituted.

For each original phase \(A_i\) set
\(f_{i,L}=1_{A_i\cap B_L}\), with \(B_L\) the disk of radius \(L>1\).
Define for \(r>0\)
\[
 p_L(r)=\frac1{|B_L|}\sum_i\int_{\mathbb R^2}\int_{S^1}
                f_{i,L}(p)f_{i,L}(p+r v)\,d\sigma(v)\,dp.
\]
It counts same-label pairs with both endpoints in \(B_L\);
\(p_L(1)=p_L(2)=0\) by weak properness at the two distances.
Integrate the six sign-reversal indicators over \(x\in B_{L-1}\)
and uniform \(u\). Their sum is at least two a.e., and the six
integrals agree by rotation invariance of \(\sigma\).
For \(j=0\) the change of variables
\[
             p=x+u,\qquad v=(R^2u-u)/\sqrt3
\]
is measure preserving: \(v\) is a fixed rotation of \(u\), and
the other coordinate is a translation. Both paired points
\(p,\ p+\sqrt3 v=x+R^2u\) lie in \(B_L\). Thus that integral is
bounded above by \(|B_L|p_L(\sqrt3)\), and
\[
           p_L(\sqrt3)\ \ge\ \frac{|B_{L-1}|}{3|B_L|}.
\tag{1}
\]
For \(L=100\) this is \(9801/30000>8/25=9600/30000\).

## 2. A rational radial multiplier bound

For the normalized Bessel function \(J_0\), we prove
\[
      J_0(\sqrt3 t)\le
               \frac8{25}+\frac3{25}J_0(t)+\frac{14}{25}J_0(2t)
                               \qquad(t\ge0).                         \tag{2}
\]
Let \(F(t)=8+3J_0(t)+14J_0(2t)-25J_0(\sqrt3 t)\).
The power series \(J_0(x)=\sum_{k\ge0}(-1)^k(x^2/4)^k/(k!)^2\)
gives, for \(0\le t\le1\),
\[
 \begin{aligned}
 J_0(t)&\ge1-t^2/4, \qquad J_0(2t)\ge1-t^2,\\
 J_0(\sqrt3 t)&\le1-3t^2/4+9t^4/64 .
 \end{aligned}
\]
These are alternating bounds, with the relevant tails decreasing
since \(x^2/4\le1\). Thus \(F(t)\ge4t^2-225t^4/64\ge31t^2/64\).

For the large-\(t\) tail use the Bessel equation
\(J_0''+J_0'/t+J_0=0\) (also verified directly by the convergent
power series). Thus \(w(t)=\sqrt t\,J_0(t)\) satisfies
\(w''+(1+1/(4t^2))w=0\). The energy
\[
                  w'(t)^2+(1+1/(4t^2))w(t)^2
\]
has derivative \(-w(t)^2/(2t^3)\le0\). At \(t=1\) the
Taylor bounds give \(3/4\le J_0(1)<77/100\) and
\[
       -1/2+1/16-1/384 \ \le J_0'(1)\le-1/2+1/16.
\]
The derivative series terms have successive magnitude ratio
\(1/[4k(k+1)]\) for \(k\ge1\), so these too are alternating bounds.
Hence \(|w'(1)|=|\frac12J_0(1)+J_0'(1)|<1/10\), and the energy
at 1 is less than
\[
                1/100+(5/4)(77/100)^2 < (87/100)^2.
\]
It follows that \(|J_0(t)|\le (87/100)/\sqrt t\) for \(t\ge1\).
For \(t\ge13\) this gives
\[
 F(t)\ge8-\frac{87/100}{\sqrt t}
                    \left(3+14/\sqrt2+25/3^{1/4}\right)>0 ,
\]
using \(14/\sqrt2<10\), \(25/3^{1/4}<20\), and
\((87\cdot33/100)^2<64\cdot13\).

For \(1\le t\le13\), use the 121 rational nodes \(t=m/10\),
\(m=10,\ldots,130\). The
[standalone verifier](verify_c5_link_bessel_inequality.py) checks
that the exact rational lower bound for \(F\) at every node
exceeds \(1/5\): use Taylor sums \(k=0,\ldots,49\) (odd last
term) for the two positive Bessel terms and \(k=0,\ldots,48\)
(even last term) for the negative term. The greatest possible
argument variable \(x^2/4\) in these sums is \(169\), and the
indicated alternating tails decrease since \(169<49^2\).
Thus these are genuine enclosing sums with no floating-point
test. The angular integral \(J_0(x)=\int \cos(xu_1)\,d\sigma(u)\)
gives \(|J_0''|\le1\). Thus \(|F''|\le3+14\cdot4+25\cdot3=134\).
On each adjacent-node interval the difference from linear
interpolation is at most \(134/(8\cdot10^2)<1/5\). This proves
(2) on the remaining interval. Replay:

    python3 -B verify_c5_link_bessel_inequality.py

No dependencies or solver are used.

## 3. Spectral application with no invariant-law assumption

Use angular-frequency convention for the unitary Fourier transform.
The convolution with the circle of radius \(r\) has multiplier
\(J_0(r|\xi|)\), by radial symmetry and the angular integral.
Plancherel with the bounded-support \(L^2\) functions \(f_{i,L}\)
therefore gives
\[
 p_L(r)=\int_{\mathbb R^2}J_0(r|\xi|)\,d\mu_L(\xi),\qquad
 d\mu_L=\frac1{|B_L|}\sum_i|\widehat f_{i,L}(\xi)|^2\,d\xi .
\]
The positive measure \(\mu_L\) has mass one by Plancherel and
the phase partition. No stationarity or asymptotic spatial density
is needed. Integrate (2) and use the two vanishing values:
\[
                   p_L(\sqrt3)\le 8/25+(3/25)p_L(1)
                                      +(14/25)p_L(2)=8/25.
\]
This contradicts (1) at \(L=100\). The proof uses data only in
\(B_{101}\) if a proper local coloring satisfying the same
palette hypothesis is given there (midpoints of endpoint pairs
in \(B_{100}\) are in \(B_{100}\), hence their whole test hexagons
are in \(B_{101}\)).

The stronger independent preprint-level result
[Sergi Galán's {1,2} density certificate](https://github.com/decalion89/chromatic-number-of-the-plane/blob/main/notes/forbidden_distances.md)
also rules out a 6-coloring avoiding both distances. This note
does not use that external certificate: it uses the additional
\(\sqrt3\) pair count specific to the C5 links, and gives a
short exact check of the needed bound.
