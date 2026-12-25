# Direction-invariant binary/trinary factorization of unit-distance colorings: an elementary finite obstruction and sharp nine-palette threshold

**Status and exact scope.** AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. This is a self-contained finite geometric obstruction, except for the classical finite van der Waerden theorem (the numerical six-palette witness below uses the published value W(4,3)=76). No measure rigidity, number-field transfer, or regularity hypothesis on colorings is used. It excludes direction-uniform products of two- and three-color factors, not general products and not ordinary six-colorings. In particular the finite graph below is NOT asserted to require seven colors.

## 1. Definition and main result

An axis is an unordered pair \(\{a,-a\}\) of Euclidean unit vectors. A direction-factorization of a unit-distance graph consists of finitely many vertex maps to finite palettes, with this additional uniformity requirement: for every axis used by its edges, some one designated factor separates the endpoints of **every** edge of that axis. The designated factor may vary with the axis but not with the edge position. Equivalently, partition the edge axes into factor classes, and ask for a proper coloring of the corresponding edge subgraph using the factor's palette. Allowing an axis to qualify for several factors is equivalent because one can choose a qualifying factor. Two- and three-color factors are called binary and trinary here, respectively. No regularity of their vertex maps is assumed.

**Theorem.** For every finite \(r\ge0\), there is a finite Euclidean unit-distance graph admitting no direction-factorization into \(r\) binary factors and at most one trinary factor. Consequently the entire plane has no such direction-factorization. On the other hand, it has a direction-factorization into TWO trinary factors. Among products all of whose factors have palette size 2 or 3 (and all of whose assignments satisfy the stated axis uniformity), the minimum possible total product palette size for the plane is therefore exactly 9. In particular binary + trinary (six) and three binary factors (eight) are both impossible. This theorem does not concern products that contain a factor of size 4 or larger, nor assignment depending on the position of an edge.

For the six-palette case \(r=1\), one explicit finite menu of 228 distinct unoriented unit axes suffices. A finite graph is described symbolically in §5; it is very large, not a practical search witness, but all its vertices and edges are determined by explicit formulas and finite constructions.

## 2. An arithmetic family of true unit directions

Identify the plane with the complex numbers. Define
\[
 z=\frac{1+i\sqrt{143}}{12},\qquad
 \zeta=\tfrac12+i\tfrac{\sqrt3}{2}.
\]
Then \(|z|=|\zeta|=1\), \(z+z^{-1}=1/6\), and \(\zeta-1=\zeta^2\). For a positive integer \(N\), take the three axes represented by
\[
 a_{k,j}=\zeta^j z^k,\qquad 1\le k\le N,\quad j=0,1,2.           \tag{1}
\]
Their coordinates are in the real field \(\mathbb Q(\sqrt3,\sqrt{143})\). They give exactly \(3N\) distinct unoriented axes. Indeed if \(z^k\zeta^j=\pm z^\ell\zeta^h\) with \(k\ne\ell\), then a nonzero integer power of \(z\) is a root of unity and hence so is \(z\). But then \(z+z^{-1}=1/6\) would be a rational algebraic integer, impossible. For \(k=\ell\), the three indices \(j=0,1,2\) are distinct modulo an axis's sign reversal.

For every integer \(d\ge1\), put
\[
 Q_d=6^d,\quad P_0=2,\quad P_1=1,\quad P_{d+1}=P_d-36P_{d-1}\quad(d\ge1).
\]
The standard two-term power identity gives
\[
 z^d+z^{-d}=P_d/Q_d.                                      \tag{2}
\]
For detail, the values at exponents zero and one are 2 and 1/6. If \(T_d=z^d+z^{-d}\), multiplication shows \(T_{d+1}=(1/6)T_d-T_{d-1}\); multiply by \(6^{d+1}\) to obtain the displayed integer recurrence. For every \(d\ge1\),
\[
 P_d\equiv1\pmod6,\qquad P_d\ne0,\qquad |P_d|\le 2Q_d.           \tag{3}
\]
The congruence follows inductively since the subtracted term is a multiple of 36; the bound follows from (2) and the unit modulus of \(z\).

If \(k-d,k,k+d\) all lie in \([1,N]\), then for each \(j\) multiplying (2) by \(Q_d\zeta^j z^k\) gives the exact vector identity
\[
 Q_d(a_{k-d,j}+a_{k+d,j})=P_d a_{k,j}.                       \tag{4}
\]
Thus the coefficient on the middle axis is coprime to 6, while the equal coefficients on the outer axes are divisible by 6. We use the signs of these integer coefficients exactly, including when \(P_d<0\).

## 3. Two elementary finite gadgets

A unit-distance graph here is permitted to use only selected unit edges from its vertex set. Additional incidental unit edges cause no difficulty, because any coloring/factorization satisfying more edges also satisfies our selected edges. If constructions have coincident vertices, identify those vertices; no specified edge is a loop, since each specified displacement has unit modulus.

### 3.1. Binary contradiction on three arithmetic-progression axes

For (4) and a fixed \(j\), form the closed walk starting at 0 with \(Q_d\) steps in direction \(a_{k-d,j}\), then \(Q_d\) steps in direction \(a_{k+d,j}\), then \(|P_d|\) steps in direction \(-\operatorname{sgn}(P_d)a_{k,j}\). The endpoint is 0 by (4). The length is \(2Q_d+|P_d|\), odd by (3). Every edge belongs to one of these three axes. If all three axes are assigned to the same binary factor, that factor would alternate at each step and return to its starting vertex after an odd number of changes, impossible. Repeated vertices or edges in the walk do not invalidate this parity argument.

### 3.2. A trinary arithmetic-progression gadget using equilateral ladders

Let \(a\) be a unit vector, \(b=\zeta a\), and let \(x\) be any starting point. For an integer \(n\ge1\), use the row vertices
\[
 L_i=x+ia,\quad R_i=x+ia+b\quad(0\le i\le n).
\]
For each \(0\le i<n\), insert the two triangles
\[
 (L_i,L_{i+1},R_i),\qquad (L_{i+1},R_i,R_{i+1}).            \tag{5}
\]
All their sides have unit length: the only displacement axes are represented by \(a,b,b-a=\zeta^2a\). The triangles are genuine nondegenerate equilateral triangles since \(a,b\) make angle 60 degrees. The two triangles at each index share the edge \(L_{i+1}R_i\).

In any proper three-coloring of these edges every triangle receives all three labels, so the shared-edge triangles force
\[
 c(L_i)=c(R_{i+1})\quad(0\le i<n).
\]
For \(0\le i<n-1\), the next triangle \((L_{i+1},L_{i+2},R_{i+1})\) shows that \(c(L_i),c(L_{i+1}),c(L_{i+2})\) are three distinct labels. Thus the colors of the successive \(L_i\) form a period-three sequence, with a distinct triple at each length-three window. In particular the endpoint labels of this ladder are equal if \(3\mid n\), and unequal otherwise. This statement includes \(n=1\) (there is a direct first edge), \(n=2\) by the displayed triple, and the trivial zero-length case by equality. It stays true with \(a\) replaced by \(-a\), which does not change its three axes.

Suppose all three axes (1) at each of \(k-d,k,k+d\) are assigned to one trinary factor. Write \(s_-=z^{k-d},s_0=z^k,s_+=z^{k+d}\). Insert the following three ladders:
* length \(Q_d\) with initial point 0 and direction \(s_-\);
* length \(Q_d\) with initial point \(Q_d s_-\) and direction \(s_+\);
* length \(|P_d|\) with initial point 0 and direction \(\operatorname{sgn}(P_d)s_0\).

The first two ladders, whose lengths are multiples of 3, force the trinary label at \(Q_d(s_-+s_+)\) to equal the label at 0. The third ladder, whose length is not divisible by 3, forces the label at \(P_d s_0\) to differ from the label at 0. Identity (4) with \(j=0\) makes these two endpoints the same point, contradiction. This proof requires only the edges of the ladders; it never assumes the trinary map has an additive character representation.

## 4. The van der Waerden selection

Fix \(r\) binary palettes and at most one trinary palette. Let \(N=W(3r+1,3)\), or any positive integer with the following property: every coloring of \([1,N]\) by at most \(3r+1\) labels has a monochromatic three-term arithmetic progression with positive common difference. Such a finite \(N\) exists by van der Waerden's theorem. For \(r=0\), the one-color assertion is simply \(N=3\).

Given a direction-factorization of the graph to be constructed, designate a qualifying factor for each of the axes (1). For each index \(k\):
* If one of its three axes is assigned to a binary factor, select one such axis (e.g. the least index \(j\)) and record the pair (binary-factor index, \(j\)).
* Otherwise all three axes at that index are assigned to the unique trinary factor. Record one additional label \(T\). If there is no trinary factor, this second case does not arise.

There are at most \(3r+1\) index labels, no matter how the axes were assigned. Choose the monochromatic arithmetic progression \(k-d,k,k+d\) supplied by the defining property of \(N\).
* If its common label is a pair, the same axis index \(j\) at all three indices is assigned to the same binary factor. The odd closed walk in §3.1 contradicts this.
* If its common label is \(T\), the three axes at all of these indices are assigned to the same trinary factor. The ladders of §3.2 contradict this.

For no trinary factor, only the first case can occur. For zero binary factors, only the second. Thus the same argument covers all the stated factor numbers.

## 5. An explicit finite graph, including the six-palette instance

For the finite \(N\) above, take the union of the following finite geometric graphs, identifying any coincident vertices:
1. For every positive-difference three-term arithmetic progression in \([1,N]\) and each \(j=0,1,2\), include the complete walk of §3.1.
2. For each such progression, include the three complete ladders of §3.2.

There are finitely many progressions, and all walk lengths and ladder lengths are finite positive integers determined by (2)–(3). All specified edges are actual Euclidean unit edges. Every specified direction is among the unoriented axes (1), including when the third walk or ladder reverses sign. All vertices are algebraic and can be represented exactly in the indicated biquadratic real field. The argument of §4 proves that this finite graph admits no such direction-factorization. If desired one can add all incidental unit edges between these vertices, keeping the contradiction valid (and not asserting any bound for the resulting ordinary chromatic number). Alternatively the graph on the full plane with allowed axes exactly (1) contains the witness. This is an explicit finite construction, not merely an inference by graph compactness.

For \(r=1\) use \(N=76\). The primary source for the numerical bound is Michael D. Beeler and Patrick E. O'Neil, *Some new Van der Waerden numbers*, Discrete Mathematics 28(2) (1979), 135–146, [publisher abstract](https://www.sciencedirect.com/science/article/pii/0012365X79900906); their notation \(W(4;2,2,2,2)=76\) means four colors with forbidden progression length three. The abstract explicitly reports the computed exact value. We need only the upper-bound direction, not the extremal 75-coloring. The existence-only conclusion alternatively follows from the classical theorem without this numerical input; we do not claim a new proof of the exact van der Waerden number.

The 76-index instance has 228 distinct axes and
\[
 \sum_{d=1}^{37}(76-2d)=1406
\]
arithmetic progressions. The finite graph is deliberately large. For each progression of gap \(d\), let \(L=2Q_d+|P_d|\). The three closed walks use at most \(3L\) vertices counted with multiplicity across graphs; the three ladders use at most \(2L+6\) vertices (two rows, \(n+1\) entries per row for each ladder). The total size after identifying vertices is therefore at most
\[
 \sum_{d=1}^{37}(76-2d)(5(2Q_d+|P_d|)+6)
 =2305943967880912809184092797486.
\]
This is merely a symbolic upper bound, not a materialized graph size or a practical ordinary chromatic witness. The exact arithmetic replay is supplied separately.

## 6. Nine suffices with two trinary factors

For \(p=(x,y)\), define the two three-color maps
\[
 c_x(p)=\left\lfloor3\{x/2\}\right\rfloor,\qquad
 c_y(p)=\left\lfloor3\{y/2\}\right\rfloor,
\]
where \(\{t\}\) is the fractional part in \([0,1)\). The palette intervals are half open intervals of length \(1/3\). If a unit axis has a representative \((u,v)\) with \(|u|\ge1/\sqrt2\), assign it to the first factor. The displacement in the first circle has circular distance \(|u|/2\in[1/(2\sqrt2),1/2]\), strictly greater than \(1/3\), so the first map separates every edge with that axis, independent of the starting point. Otherwise \(|v|>1/\sqrt2\) and assign it to the second factor, by the same argument. Every unit axis is covered since \(u^2+v^2=1\). Thus the two trinary maps form a nine-color direction-factorization of the full plane.

A finite product of palette sizes drawn from \(\{2,3\}\) with fewer than 9 colors contains at most one trinary factor. Section 4 rules it out even when the number of binary factors is arbitrary. The construction here proves the asserted minimum 9 in this specific class.

## 7. Interpretation

This theorem rejects a broad natural construction shortcut: splitting all unit directions into a binary-separable family and a trinary-separable family and taking their product. It also rules out all finite collections of binary direction factors, even though arbitrary position-dependent edge assignments to a finite number of binary color maps are possible from a conventional coloring. The latter assignments are not direction-uniform: the factor that separates a given unit edge may depend on its position. We expressly leave them, all non-product six-color schemes, and the ordinary plane problem open.

The proof can alternatively be phrased with additive band characters for abelian Cayley graphs, using the known characterization of three-colorable abelian Cayley graphs, but the finite equilateral ladder argument avoids that machinery and all character-extension assumptions. The only external mathematical facts used are the classical finite van der Waerden theorem and, for the stated 228-axis count, its standard 76-value computation with the primary citation above. The nine-palette upper bound is a direct ordinary geometric construction.


[Exact symbolic arithmetic replay](verify-direction-factorization.js) and [independent biquadratic-coordinate replay](independent-direction-factorization-replay.js) verify the finite axis and gadget counts; the enormous symbolic graph is not materialized.
