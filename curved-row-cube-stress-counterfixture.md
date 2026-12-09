# A curved whole-plane common-hull tiling passes the uncolored residual-stress test

Research note developed and independently checked with OpenAI GPT-6.2 Astra Ultra; not peer reviewed. This is **not a six-coloring** and it does not show that every geometry-only test must fail. It shows that the **uncolored** finite signed-contact cone, even with completely actual tile tags, exactly balanced near/far angles, trivalent three-slot eligibility and genuine unit-circle seams, need not give a contradiction. In fact, the displayed stress cannot come from a proper six-label assignment even just on its 24 tiles: its twelve required edge equalities contain a seven-class incompatibility clique.

## 1. Whole-plane geometry and scale

Use exact constants
\[
 22a^2+23496a-5918=0,\quad
 \frac{251813}{10^6}<a<\frac{251814}{10^6},\quad
 b=\frac{1+2a}{3},\quad
 (X_1,X_2,X_3)=\left(6+3a,\ -\frac{23}3+\frac{20}3a,\ -2+13a\right).
\]
The bracket identifies a unique real root and \(a\) is irrational, since the quadratic's positive discriminant is not a square. Put
\[
 H^2=(X_1^2-X_2^2)/44,\quad H>0,\quad d=H/4,\quad
 v_i=(X_i,H(k_i+1/2)),\qquad (k_1,k_2,k_3)=(3,7,14).
\]
One has \(H^2>0\). The lengths are equal: the first equality follows by the definition of \(H\), and the other is exactly
\[
 198(X_1^2-X_2^2)-44(X_1^2-X_3^2)=22a^2+23496a-5918.
\]
Call their common **raw** length \(R\) and scale all positions, tiles and anchors by \(1/R\).

In raw coordinates use the following width-one trivalent row construction, with the above \(H,d\). Its common relative hull \(P\) is the centrally symmetric octagon bounded by vertical sides at 0 and 1 and chains
\[
 U(x)=H-d+2d\,u(x),\qquad L(x)=H-U(1-x),
\]
where \(u\) is the concave piecewise-linear trapezoid on \([0,1]\) of value zero at 0 and 1 and value one on \([a,b]\). Set \(s_0=0\). The increment \(s_{j+1}-s_j\) is \(b\) when
\[
 j\bmod 26\in\{0,1,3,7,11,14,18,22,23,25\},
 \tag{1}
\]
and \(a\) otherwise, for all positive and negative \(j\). Row \(j\) has anchors \((m+s_j,jH)\), \(m\in\mathbb Z\). At an interface with shift \(\delta=a\) or \(b\), use a periodic graph interpolating the breakpoint values of \(U(x)\) and \(H+L((x-\delta)\bmod1)\). To see that this is possible: the lower chain is below the upper because \(u(x)+u((\delta-x)\bmod1)\ge 1\) by the two concavity chords through \(0,\delta,1\). The two sets of breakpoints coincide only at \(0,\delta,1\), where the values agree, since \(0<b-a<a\) and \(1+a-b>b\). Taking each required vertex value and interpolating yields graphs between the two chains. Vertically adjacent graphs are separated by at least \(H-2d>0\). Their strips subdivided by the indicated vertical sides are closed Jordan disks that cover the plane with disjoint interiors. Every tile contains all eight vertices of its translated hull and is contained in that hull. Thus each has exactly relative hull \(P\).

All genuine junctions have exactly three actual tiles. A junction owned by a row-\(j\) vertical seam has \(x=m+s_j\) and \(y=jH+H-d\) (type U) or \(y=jH+d\) (type D). The third incident slot at type U is the bottom vertex \((1-\delta,-d)\) of the upper tile, where \(\delta\) is the shift across that interface (row \(j\) to \(j+1\)); the two others are top side corners of row \(j\). At type D the three slots at shift \(\delta\) (row \(j-1\) to \(j\)) are their central opposites about \((1/2,H/2)\). In particular every junction is three-exposed. The difference vectors \((1,0),(a,H),(b,H)\) occur among anchors; \(b-a=(1-a)/3\) is irrational, so the whole anchor set is not contained in a translate of any discrete lattice.

**A genuine circular seam.** At a \(b\) interface, at phase \(x=a\) the envelope gap is strictly positive, because \(u(a)=1\) and \(u((b-a)\bmod1)>0\). By continuity choose a strict-slack interval avoiding the finitely many hull-vertex phases and side phases, and first move a shorter piece of the interface strictly into the open gap. Insert a short graph of a raw radius-\(R\) circle there, with connectors staying in the gap. Its radius after scaling is exactly one. Choose the local modification periodically if desired; no required hull vertex or trivalent junction is modified. Every proof below depends only on the original hull and junction positions, so it holds for the curved tiles. No claim that all open seams elsewhere are smooth is made.

## 2. Eight actual trivalent sites with exact signed comparisons

For a bit mask \(B\subset\{1,2,3\}\), take the raw site
\[
 x_B=(0,3H/4)+\sum_{i\in B}v_i,\qquad h=|B|.
\]
The row ownership index is \(j_B=\sum_{i\in B} k_i+\lceil h/2\rceil\), with type U at even \(h\) and type D at odd \(h\). To verify horizontal alignment, write the prefix count of \(b\)-increments before row \(j\ge0\) as \(c(j)\), so
\[
 s_j=c(j)/3+(j-c(j)/3)a.
\]
For single-bit masks the counts are \((c_1,c_2,c_3)=(3,4,6)\), and \(X_i=N_i+c_i/3+(k_i+1-c_i/3)a\) with \(N=(5,-9,-4)\). Table (1) gives
\(c(j_B)=\sum_{i\in B}c_i-3\lfloor h/2\rfloor\); consequently
\((x_B)_x-s_{j_B}=\sum_{i\in B}N_i+\lfloor h/2\rfloor\) is integral. The exact rows, counts and incident interface indices are shown here (bit masks 1,2,4 encode the three directions):
 
| Bit mask | \(j_B\) | Prefix count | Incident shift index |
|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 |
| 1 | 4 | 3 | 3 |
| 2 | 8 | 4 | 7 |
| 3 | 11 | 4 | 11 |
| 4 | 15 | 6 | 14 |
| 5 | 18 | 6 | 18 |
| 6 | 22 | 7 | 22 |
| 7 | 26 | 10 | 25 |

Every indicated shift is \(b\), so the three slots of type U are
\[
 p_1=(1,3H/4),\qquad p_2=(0,3H/4),\qquad p_3=(1-b,-H/4);
\]
the slots of type D are their central opposites. The eight rows are distinct and their pairwise gaps at least three, so the corresponding 24 actual tiles are distinct. Each cube edge \(B,B\cup\{i\}\), \(i\notin B\), joins the two sites' tiles tagged by their slot of index \(i\). Its scaled endpoint displacement is \(v_i/R\).

Let
\[
 q_1=(1,H/2),\quad q_2=(-1,H/2),\quad q_3=(2b-1,3H/2).
\]
These are vertices of \(P-P=2(P-(1/2,H/2))\). For an edge whose initial bit count is even, its raw anchor displacement is \(v_i+q_i\) for side slots \(i=1,2\), and \(v_i-q_i\) for the plateau slot \(i=3\). Initial odd parity reverses those choices. The \(v_i-q_i\) products are near: for every other vertex \(w\ne q_i\) of \(P-P\),
\[
 R^2-\lvert v_i+w-q_i\rvert^2>1
\]
in raw squared units. The adjacent exact verifier checks all 21 strict inequalities with rational interval arithmetic over the displayed bracket for \(a\). Convexity gives the full near product inequality on \(v_i-q_i+P-P\), with equality only at the prescribed contact. The same strict inequalities imply \(v_i\cdot(q_i-w)>0\) for \(w\ne q_i\). By central symmetry \(-q_i\) uniquely minimizes the projection, so the full far comparison \(v_i+q_i+P-P\) has projection at least \(R^2\) on \(v_i\) and norm at least \(R\), strictly larger except at the prescribed contact. In particular this checks both **whole actual tiles** for each tag, not merely distances among their corner points. Open interiors give the strict inequalities. All tagged endpoints are actual exposed vertices.

## 3. Balance everywhere, yet no six labels for this support

Orient the edges in the direction of adding a bit. Write \(\sigma=-1\) for near and \(+1\) for far, with force convention \(-\sigma v_i/R\) at the first endpoint and \(+\sigma v_i/R\) at the second. The forces at type U are \((-v_1,-v_2,v_3)/R\), whether a particular edge enters or leaves; forces at type D are their negatives. The verifier checks that \(v_3\) is strictly between \(v_1,v_2\) in their positive cone. Thus positive weights \((c_1',c_2',1)\) with \(v_3=c_1'v_1+c_2'v_2\) balance every site. In each projective direction two cube edges are near and two far, with the same weight, so angular mass also balances exactly.

For clarity, this gives an exact first-order obstruction to any simultaneous signed detuning of these tagged comparisons. If \(U\) is a displacement field on the sites and \(h\) is an even angular variation of the norm's unit radius, the first comparison derivative for a scaled unit vector \(\widehat v\) is
\[
 \sigma\,[\widehat v\cdot(U(y)-U(x))-h(\widehat v)] .
\]
The weighted sum of its first terms is zero by the vector equilibria at vertices; the weighted sum of the angular terms is zero by the per-direction balance just proved. Since all twelve weights are positive, these derivatives cannot all be strictly positive. This concerns the designated uncolored contact products only.

**Every radius-\(5/2\) disk contains the entire support of a translated copy.** The raw period vectors are \((1,0)\) and \((s_{26},26H)\); reduce the latter's horizontal coordinate to magnitude at most \(1/2\) by adding an integer multiple of the former. The exact bounds \(R>27/4\), \(H<473/1000\), \(\sqrt{1/4+(26H)^2}<1231/100\) show that after scaling half the sum of these period norms is less than one. Every point is therefore within one of a translate of the cube center, by the centered period parallelogram. Each scaled cube vertex is within \(3/2\) of its center by the triangle inequality. Inside each such disk, the actual tagged tiles meet the disk at their supported endpoints. One near and one far tag in the same direction give the resonance equation \(4p=t'-t\) for the centered opposite slots \(\pm p\) and these clipped anchor shifts. Hence each of the eight sites witnesses three eligible slots even with the [local clipped anchor convention](local-arithmetic-eligible-triple.md). This use does not postulate any labeling of the candidate contacts.

**Seven pairwise incompatible equality classes.** Turning the displayed candidates into actual same-label comparisons requires that the two actual incident tiles of each cube edge share a label. These are twelve disjoint pairs. For edge direction \(i=0,1,2\) in zero-based indexing, encode the pair by \(4i+b_j+2b_k\), where \(j<k\) are the other two bit indices. The classes
\[
 0,1,4,5,6,8,9
\]
are pairwise incompatible. The verifier carries two explicit pairs of exposed-vertex witnesses for each of these 21 incompatibilities: their squared raw distances lie below and above \(R^2\), both with margin greater than one. Those vertices are points of the actual closed tiles. Approximate them by points of the two actual interiors, preserving strict straddling. Connectedness of the product of the two open Jordan interiors gives a genuine unit comparison between their interiors after scaling. Therefore assigning those two edge classes the same label violates properness. The displayed twelve signed edge comparisons cannot all come from six labels, even on this partial family. This is not a claim that every other candidate stress in the same tiling has that obstruction, or that the tiling itself cannot admit a proper six-label assignment.

The limitation is specific: an uncolored candidate cone that keeps all actual signed tags and discards color consistency of its equality classes can admit nonzero equilibrium throughout the plane. Requiring the 24 stress tiles' equalities to be jointly realizable in six colors is a genuinely additional filter. The construction is compatible with a six-color nonexistence theorem for this geometry, but does not prove one.

### Exact replay

Run `python3 -B verify_curved_row_cube.py` with the adjacent [standalone verifier](verify_curved_row_cube.py). The file is standalone and uses rational interval arithmetic and a polynomial coefficient identity, no optimizer or floating point. It verifies the phase prefixes and slot incidences, exact length identities, all strict near margins and force cone signs, period/radius bounds, and the 21 color-incompatibility witnesses. The analytic construction of the actual tiles and the arc insertion are above.

