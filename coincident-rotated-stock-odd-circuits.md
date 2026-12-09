# Rotated arithmetic stocks with true mixed odd circuits

AI-assisted research note, independently checked; not peer reviewed. This note distinguishes actual unit edges from residue
restrictions. No finite non-six graph or explicit six-chromatic graph is obtained.

## 1. Geometry common to all examples

Let \(L\subset\mathbb R\) be a real number field, \(F=L(\sqrt{-3})\),
and \(\alpha=(1+\sqrt{-3})/2\). Consider rotated affine field stocks
\(\zeta F\) with the common pivot \(0\) and \(|\zeta|=1\).
Two such stocks are either identical or intersect only at 0. Every point
in their union has squared distance from the pivot in \(L\).

**No mixed unit triangle.** Normalize a unit equilateral triangle in the
union to \(0,1,\alpha\) by an isometry, and call the transformed pivot \(z\).
Its three squared distances to these vertices belong to \(L\).
Subtraction gives \(2\Re z\in L\) and
\(2\Re(z\bar\alpha)=\Re z+\sqrt3\Im z\in L\). Thus \(z\in F\), so all
three normalized vertices lie in \(z+F\). Returning to the original
coordinates gives one rotated \(F\)-stock through the pivot containing
the triangle. Each nonpivot vertex uniquely identifies this stock
among distinct rotated \(F\)-stocks. In particular true cross edges
between different stocks need not be rare, but they do not create a
mixed equilateral unit triangle.

A useful precise cross-edge formula is available in a second imaginary
quadratic direction. Write \(\tau=\sqrt{-D}\), \(D\in\mathbb Q_{>0}\),
and assume \(\sqrt{D/3}\notin L\). Use nonzero centering vectors
\(p_i\in\mathbb Q(\tau)\) of pairwise distinct real rays modulo sign;
suppose \(N(p_i)=N(s_i)\) for a nonzero \(s_i\in F\), so
\(p_i F=(p_i/s_i)F\) is a unit rotation; in particular this holds
if \(|p_i|\in L\).
These stocks are distinct: \(F\cap\mathbb Q(\tau)=\mathbb Q\), since
inclusion of \(\tau\) in \(F\) would put \(\sqrt{D/3}\) in its real part \(L\).
For two nonzero index points \(x,y\in F\) in distinct stocks,
a unit edge between \(p_i x\) and \(p_j y\) forces \(y/x\in L\).
Indeed in the squared distance, write
\(\bar p_i p_j=a+b\tau\) with \(a,b\in\mathbb Q\), \(b\ne0\), and
\(\bar x y=c+d\sqrt{-3}\) with \(c,d\in L\).
The two diagonal square norms are in \(L\) and the mixed real part is
\(ac-bd\sqrt{3D}\). Since \(\sqrt{3D}\notin L\), a unit edge forces \(d=0\).
Thus such cross edges are constrained to a common index ray, although
they can be dense in angular direction as the whole frame is rotated.

## 2. Two small exact controls

For compact coordinates write a vertex \((X,Y)/B\) for
\((X+Y\sqrt{-D})/B\). In each table the last pair \((s,t)\) certifies
\(X^2+DY^2=s^2+st+t^2\). Put
\(\zeta=(X+Y\sqrt{-D})/(s+t\alpha)\); then \(|\zeta|=1\) and the vertex
lies in the rotated stock \(\zeta\mathbb Z[\alpha,1/B,1/7]\).
The vertices listed in either cyclic order have distinct rays
(no pair has determinant zero), so their stocks over the corresponding
\(L=\mathbb Q\) are distinct.

| \(D=15,\ B=4\): \(X,Y\) | \(s,t\) |
|---|---|
| 10, −5 | 10, 15 |
| 11, −4 | 0, 19 |
| 12, −3 | 3, 15 |
| 13, −4 | 8, 15 |
| 14, −5 | 5, 21 |

This is a genuine induced \(C_5\) using only mixed edges between five
stocks. The first four steps have \(X\)-difference 1 and
\(Y\)-difference \(1,1,-1,-1\), and the last step is horizontal.
The distinct nonedge squared distances are \(1/4,3/2,4\).

| \(D=119,\ B=108\): \(X,Y\) | \(s,t\) |
|---|---|
| −20, −15 | 85, 105 |
| 25, −6 | 17, 60 |
| 70, −15 | 15, 170 |
| 115, −24 | 112, 213 |
| 160, −33 | 99, 335 |
| 205, −24 | 168, 215 |
| 250, −33 | 245, 261 |
| 295, −42 | 300, 329 |
| 340, −51 | 102, 595 |
| 385, −42 | 105, 539 |
| 430, −33 | 21, 550 |
| 475, −24 | 155, 448 |
| 520, −15 | 105, 485 |
| 412, −15 | 217, 293 |
| 304, −15 | 119, 270 |
| 196, −15 | 30, 239 |
| 88, −15 | 67, 143 |

This is an induced \(C_{17}\) through seventeen stocks, with twelve
successive slanted steps \((5\pm\sqrt{-119})/12\) and five horizontal
steps \(-1\). The full pair computations are in the companion
[integer verifier](verify_coincident_rotated_stock_circuits.py).

Any of these cycles can be multiplied by every power of
\(w=(1+4\sqrt{-3})/7\), a unit of the stock ring of infinite order
(its trace \(2/7\) is not an integer). This preserves every stock and
all actual unit distances. Its powers are dense on the circle, so each
mixed contact has dense rotated directions in the **same** collection of
stocks. These are not parallel shifted layers exhibiting one or two
fixed difference vectors.

## 3. A residue baseline still saturates both controls

More generally, suppose an ambient complex field \(M\) has a finite
residue field at a conjugation-stable place \(v\), and the residue graph
with permitted differences \(\operatorname{red}(u)\), \(u\bar u=1\),
has a proper coloring in at most five names. Here it is enough to
color the norm-one residue graph, which may have extra differences.
Every genuine unit step has valuation zero because its conjugate has the
same valuation. Color each additive valuation-ring coset independently
by this fixed residue table, using any representative. This produces
a proper baseline map \(b:M\to[5]\).

Consider any finite collection of shifted, arbitrarily rotated stocks
\(t_i+\zeta_i\Gamma_i\) in \(M\), where \(t_i,\zeta_i\in M\),
\(|\zeta_i|=1\), and each \(\Gamma_i\) is a dense additive ring integral
at \(v\), containing \(\alpha\) and the dense-direction stock units
needed for the stated templates. Local integrality excludes denominators
at the chosen residue characteristic \(p\). For density it suffices to
invert some other integer \(q>1\) prime to \(p\) in a ring containing
\(\mathbb Z[\alpha]\); inverting only \(p\) would not work here. For
each anchor class \(a+m\Gamma_i\) the subgroup \(p m\Gamma_i\) is dense
and integral and reduces to zero; the same holds after multiplying by
\(\zeta_i\), since that norm-one rotation is a valuation unit. Thus in
any individual stock each selected point, or simultaneous vertices of a
selected triangle under one common anchor shift, can be translated
densely throughout their allowed anchor class **without changing their
baseline labels**. All actual cross edges of the full union are already
proper in \(b\), even when stocks intersect.

To obtain saturation, use the connected finite graph of injections from
the five baseline names to six labels. Adjacent injections change one
image to the currently unused label, keeping the other images fixed.
Connectivity follows by placing desired images in order: move a wrong
occupied target image to the spare before assigning that target, without
disturbing a correct image. A cyclic spanning-tree walk visits all
injections. Put its periodic word on common, half-open horizontal slabs
of width 3, coloring each vertex by the injection of its slab applied
to \(b\). Adjacent slabs share a label only at the same baseline name,
so no actual edge acquires a same-color pair. Nonconsecutive slabs are
too far for unit edges. The union is properly six-colored.

Some universal large disk radius (for example \(3N+3\) for the walk
length \(N\)) ensures that every disk meets all \(N\) consecutive inner
slab plateaus with room for anchors more than a unit from both boundaries.
Each specified point class realizes every label there by the dense
baseline-preserving shifts, and each triangle template (even with one
prescribed sign) realizes all twenty palettes by choosing a suitable
injection and densely moving its anchor without changing its baseline
triangle palette. An original triangle has three different baseline
names, so injections can give it any three labels. The same disks work
for every stock and template. No approximation of true edges and no
translation of a whole mixed cycle is needed for this saturation claim.

For \(D=15\), \(M=\mathbb Q(\sqrt{-3},\sqrt5)\) has one place above 3:
\(\sqrt5\) is the unramified quadratic element over the ramified
\(\mathbb Q_3(\sqrt{-3})\). Complex conjugation fixes \(\sqrt5\) and
acts trivially on the residue field \(\mathbb F_9\). Thus norm-one
differences reduce to \(\pm1\); an \(\mathbb F_3\)-linear functional
sending 1 to 1 gives a proper three-color baseline. The lattice
denominators 2 and 7 are both prime to 3.

For \(D=119\), the real subfield is \(\mathbb Q(\sqrt{357})\).
It has a place with residue \(\mathbb F_{11}\) since
\(357\equiv5\bmod11\) has roots \(\pm4\bmod11\); adjoining
\(\sqrt{-3}\) makes an unramified quadratic extension there.
The [existing exact \(q=11\) table](verify_q11_port_palette.py)
gives a proper five-color baseline. The denominators 2, 3, and 7 are
prime to 11. Notice that \(-119\) is already a square in
\(\mathbb Q_p\) for \(p=2,3,5\), so this second control escapes those
small conjugation-stable places but still falls to \(q=11\).
Thus the true coupled \(C_5,C_{17}\) geometries are **not** counterexamples
to saturation by themselves.

## 4. A more resistant exact \(C_{41}\) with an enlarged real stock

Take \(D=1271=31\cdot41\) and \(\tau=\sqrt{-1271}\).
For \(n=0,\ldots,36\) put
\[
              p_n=\frac{1+5n+(31+(n\bmod 2))\tau}{36}.
\]
Close the path from \(p_{36}\) back to \(p_0\) by five unit horizontal
steps, with intermediate vertices
\[
               f_l=\frac{1+36l+31\tau}{36},\quad l=4,3,2,1.
\]
Each of the first 36 steps is \((5\pm\tau)/36\), of squared norm
\((25+1271)/36^2=1\). For two nonconsecutive ramp vertices at the same
height the horizontal numerator is a multiple of 5 and cannot be 36.
At different heights a unit distance forces horizontal numerator 5,
hence successive ramp vertices. Two flat vertices are unit neighbors
only when successive. An odd ramp vertex cannot be unit from any interior
flat vertex: \(|5n-36l|=5\) would require \(5\mid l\).
For an even ramp vertex, \(|5n-36l|=36\) only gives the two intended
endpoint/flat edges. Thus the cycle is induced.

Its 41 vertices have distinct real rays modulo sign. Ramp vertices
of equal height have distinct horizontal coordinates; between different
heights use the determinant modulo 5 since each horizontal numerator
is 1 modulo 5 and the height numerators 31 and 32 are different modulo 5.
The flat interior points are distinct from all even ramp vertices at the
same height because \(5\nmid l\). Collinearity with an odd ramp vertex
would require \(31\mid1+36l\), false for \(l=1,2,3,4\).

Write \(N_j=X_j^2+1271Y_j^2\) for each numerator norm.
Let \(L=\mathbb Q(\sqrt{N_j}:\text{all 41 vertices})\subset\mathbb R\).
Each \(N_j\) has even 31-adic valuation: the only \(X_j\equiv0\bmod31\)
is at \(n=6\), with \(X=Y=31\) and \(v_{31}(N_j)=2\).
All \(\sqrt{N_j}\) thus lie locally at 31 in the single unramified
quadratic extension of \(\mathbb Q_{31}\) (or in \(\mathbb Q_{31}\)
itself): after extracting the even power, the unit square root is either
already present or defines that unramified quadratic extension.
Consequently \(\sqrt{1271/3}\notin L\), because it would have valuation
\(1/2\) there, while the value group is integral. So with
\(F=L(\sqrt{-3})\) the 41 rotations
\[
             \zeta_j=(X_j+Y_j\tau)/\sqrt{N_j}
\]
give distinct common-pivot \(F\)-stocks, and the cycle points belong to the
more restrictive rotated rings
\(\zeta_j\Gamma,\quad
  \Gamma=\mathbb Z[\alpha,\sqrt{N_1},\ldots,\sqrt{N_{41}},1/252]\):
their stock coordinates are \(\sqrt{N_j}/36\). Powers of the same
\(w\) give dense angular contacts along the entire \(C_{41}\).
This enlarges the real coefficient stock; no claim is made that its
points all lie in rotated copies of the original smallest ring.

For \(p=2,3,5,11\), \(-1271\) is a square in \(\mathbb Q_p\):
it is \(1\) modulo 8 at 2, \(1\) modulo 3, \(4\equiv2^2\) modulo 5,
and \(5\equiv4^2\)
modulo 11, using Hensel at the odd primes. In
\(\mathbb Q(\sqrt{-1271})\) the two primes at each \(p\) are exchanged by
complex conjugation. Therefore no place over any of these \(p\) in the
larger ambient field \(L(\sqrt{-3},\sqrt{-1271})\) is stabilized by complex
conjugation (its restriction would have to be stable).
This excludes the particular fixed-place baseline mechanism at these four
residue characteristics, not general ordinary colorings or all local
baselines.

## 5. What arithmetic constraints can accompany the circuit?

The [stable-place obstruction for the third example](mixed-cycle-field-local-residue-veto.md) studies an additional limitation of residue approaches.

The [bounded arithmetic palette theorem](three-congruence-controlled-complementary-pairs.md#5-one-common-pose-with-a-uniform-euclidean-window-and-full-residue-palettes)
also applies to each of the rings in this note: the anchor subgroup
\(m\Gamma\) is dense; if \(m\) is coprime to the inverted denominators,
\(\Gamma/m\Gamma\) is finite, as \(\Gamma\) is the localization of a
finite-rank integral ring. The powers of a suitable power of \(w\)
give dense rotations congruent to 1 modulo \(m\Gamma\).
The rotations about arbitrary stock sites used by the proof preserve
the individual stock templates by the same ideal argument.

Moreover all **internal** template pair requests and all point-residue
requests for any finite list of rotated/translated stocks can be made in
**one** ambient congruent placement, even without a common dense
translation group. Indeed, assuming no good simultaneous placement gives
a closed ambient failure space by finite witnesses to success. Average
over the full algebraic ambient isometry group. At its reference placement
some one prescribed item fails with positive probability. For that item
alone use its own stock's distance marks and dense stabilizer subgroup,
with the ambient law still unconditioned for Haar orthogonality. Fix a
positive deficient atom in that marker factor and apply its single-stock
contradiction. There is no need to mark the other stocks in that conditional
law. The radius is the same fixed one from the one-stock argument, and
may be enlarged to contain any of the tabulated mixed circuits. This
in particular supplies a common ordinary palette witness frame on
genuinely coupled, nonparallel stocks, under a hypothetical global six.

A pair-of-templates request with one triangle from each of two different
rotated stocks is **not** proved by this argument. Their dense anchor
translation subgroups may have trivial intersection. In addition, the
witnesses inside a disk need not lie at any unit-neighbor sites of a
specified circuit vertex. This is the unresolved bridge from arithmetic
palette forcing and exact mixed geometry to an actual nonlinear ordinary
six-color exclusion.
