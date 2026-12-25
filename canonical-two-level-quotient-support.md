# Support-size obstruction for the canonical two-level split unit-product quotient

**Status.** AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. This exact finite graph theorem strengthens the spectral menu bound at the natural first quotient depth. It does not rule out deeper residue quotients, arbitrary measurable colorings of the actual two-level local graph, or arbitrary finite field-graph colorings. Keeping those distinctions is essential.

## 1. Statement

Let \(K\) be a nonarchimedean local field with valuation ring \(\mathcal O\), uniformizer \(\pi\), and residue field \(k=\mathbb F_q\). The characteristic and ramification are arbitrary. Fix two different integer valuation levels \(a<b\) and write \(w=b-a\ge1\). As in the previous spectral companion, normalize the two coordinates of the split local hyperbola graph by multiplying respectively by \(\pi^{-a}\) and \(\pi^b\). Its two selected families of increments are then
\[
 (u,\pi^w/u),\qquad (\pi^w/u,u),\qquad u\in\mathcal O^* .
\]
Consider the finite **canonical quotient** at depth \(w+1\),
\[
 G_{q,w}\quad\text{on }(\mathcal O/\pi^{w+1}\mathcal O)^2,
\]
with step set the images of these actual local increments. This definition uses the actual inverse relation, not a separately enlarged finite graph.

Let \(H_q\) be the finite split hyperbola graph on \(k^2\), with increments \((t,t^{-1})\) for \(t\in k^*\). Suppose its maximum independent set size is known to be at most an integer \(A\). Define
\[
 M(q,A)=\max\left\{\sum_{i=1}^q s_i^2:
   s_i\in\{0,\ldots,q\},\quad \sum_i s_i\le A,\quad
   s_i+s_j\le q\ \ (i\ne j)\right\}.
\]

**Theorem.** The independent ratio of \(G_{q,w}\) is at most
\[
 \frac{M(q,A)}{q^3}.                                             \tag{1}
\]
In particular it has chromatic number at least \(\lceil q^3/M(q,A)\rceil\). The bound depends on the residue order, not the gap \(w\), and holds in both mixed and equal characteristic local rings. Any larger valuation menu with these as its extreme levels has the same lower bound at its canonical first depth, since it contains the two-family graph.

The maximum in this integer relaxation is explicit. For \(0\le r\le \min(q,A)\), put
\[
 t=\min(r,q-r),\qquad s=\min(A-r,(q-1)t).
\]
If \(t>0\) its conditional maximum with \(r\) the largest entry is
\[
 r^2+\left\lfloor s/t\right\rfloor t^2+
 \left(s-t\lfloor s/t\rfloor\right)^2.
\]
If \(t=0\) use \(r^2\). Maximize this over \(r\). This optimizes only the displayed integer constraints, not actual independent sets of the graphs.

## 2. The canonical slice proof

Choose representatives of the \(q\) residue classes and write every element of \(\mathcal O/\pi^{w+1}\mathcal O\) with unique digits at levels \(0,1,\ldots,w\), using those representatives. Fix the digits at levels \(1,\ldots,w-1\) separately for both coordinates, leaving the residue digit (level 0) and top digit (level \(w\)) free; no digits are fixed if \(w=1\).

This slice has \(q^4\) points indexed as
\[
 (x_0,y_0;x_1,y_1)\qquad(x_0,y_0,x_1,y_1\in k).
\]
Here \(x_1,y_1\) denote the top digits, not literal level 1 if \(w>1\). Call \((x_0,y_0)\) the base cell and \((x_1,y_1)\) its top-digit fiber.

For the first type of edge, \((u,\pi^w/u)\), the low \(x\)-digit changes by some \(t\in k^*\), the low \(y\)-digit stays fixed, and the top \(y\)-digit changes by \(t^{-1}\); the top \(x\)-digit can change arbitrarily.

The converse is important: for any pair in the slice with these properties, its \(x\)-increment is a unit with residue \(t\). Its inverse in the ring at depth \(w+1\) is well-defined. Multiplying by \(\pi^w\) leaves exactly its leading inverse residue digit, no other surviving digit, so it is the specified \(y\)-increment. Choose a local unit lifting the \(x\)-increment; the actual split graph then has precisely this projected step. There is no carry issue in the passive coordinate: all its digits below level \(w\) coincide at the two points, so its difference is \(\pi^w(y'_1-y_1)\) using residues. Possible carries in the active coordinate don't change its nonzero leading residue. This proves the exact edge equivalence for the slice. The second type exchanges the roles of \(x,y\).

Let \(B\) be an independent set restricted to this slice. For each base cell \((i,j)\in k^2\), define
\[
 R_{ij}=\{x_1:\exists y_1\ (i,j;x_1,y_1)\in B\},\quad
 S_{ij}=\{y_1:\exists x_1\ (i,j;x_1,y_1)\in B\},
\]
with sizes \(r_{ij},s_{ij}\). Then the number in that fiber is at most \(r_{ij}s_{ij}\).

Fix a low \(y\)-digit \(j\). The image
\[
 \{(i,y_1): i\in k,\ y_1\in S_{ij}\}
\]
is independent in \(H_q\). Otherwise two of its points with a split-unit increment have witnesses in \(B\), and the exact first-type edge equivalence applies to those witnesses irrespective of their top \(x\)-digits. This gives \(\sum_i s_{ij}\le A\). For two distinct low \(x\)-digits \(i,i'\), the sets \(S_{ij}\) and \(S_{i'j}-(i'-i)^{-1}\) must be disjoint by the same edge argument. Hence \(s_{ij}+s_{i'j}\le q\). In particular each row of sizes satisfies exactly the constraints in \(M(q,A)\).

Using the second type analogously, for every low \(x\)-digit \(i\), the column of sizes \(r_{ij}\) satisfies \(\sum_j r_{ij}\le A\) and \(r_{ij}+r_{ij'}\le q\) for \(j\ne j'\).

Consequently,
\[
 |B|
 \le\sum_{i,j}r_{ij}s_{ij}
 \le\sqrt{\left(\sum_{i,j}r_{ij}^2\right)
                 \left(\sum_{i,j}s_{ij}^2\right)}
 \le q M(q,A).
\]
Divide by the slice's \(q^4\) size. All slices partition the quotient's vertices, and a whole independent set restricts to an independent set in every slice. Thus (1) follows, even though there may additionally be edges between slices.

Finally the formula for \(M\) follows by fixing an entry of maximum size \(r\). All remaining entries are at most \(t=\min(r,q-r)\), and \(t\le q/2\), so no further pairwise restrictions remain among them. Their total is at most \(s=\min(A-r,(q-1)t)\). Convexity of the square shows that their squared sum is maximized by filling entries to \(t\) in turn and then one remainder, with the others zero. More explicitly if two entries are strictly between 0 and \(t\), transferring one unit from the smaller to the larger increases their squared sum until a boundary is reached. Using the full allowed sum cannot decrease the maximum. This proves the exact packed formula for the relaxation.

## 3. Exact small residue conclusions

Use the **upper** bound \(C_q\) on the absolute magnitude of the relevant negative spectrum from *Exact spectral bottom of split local unit-product graphs with arbitrary finite valuation menus*. The single-level finite graph \(H_q\) has no nontrivial eigenvalue below \(-C_q\) by that result's \(m=1,N=1\) case, which does not assert equality. Normalize counting measure and the adjacency average. For an independent set of density \(\alpha\), the usual decomposition of its indicator into mean plus zero-mean part gives
\[
 0\ge\alpha^2-C_q\alpha(1-\alpha),\qquad
 \alpha\le C_q/(1+C_q).
\]
Therefore a usable integer \(A\) is \(\lfloor q^2 C_q/(1+C_q)\rfloor\), with the rigorous rational upper constants verified in the spectral companion. It is harmless that they need not be the exact negative eigenvalues.

The finite optimizer in the present companion verifies the packed-squares formula against a separate integer dynamic program, obtaining:

| \(q\) | Upper constant \(C_q\) | \(A\) | \(M(q,A)\) | Canonical quotient chromatic lower bound |
| ---: | :---: | ---: | ---: | ---: |
| 9 | \(1/2\) | 27 | 109 | 7 |
| 13 | \(402/1000\) | 48 | 290 | 8 |
| 17 | \(498/1000\) | 96 | 770 | 7 |
| 25 | \(322/1000\) | 152 | 1802 | 9 |
| 29 | \(340/1000\) | 213 | 2973 | 9 |

For instance \(q=9\) the optimized row-size vector is
\((5,4,4,4,4,4,2,0,0)\), with squared sum 109. The slice has 6,561 vertices, at most 981 of any one color, and six such color classes cannot cover it. The exact theorem excludes **any pair of different valuation levels with the natural quotient depth determined by their gap** for residue \(q=9\), not only adjacent levels. The \(q=13,17\) cases also close the canonical quotient two-level window left by the exact spectral estimate. At \(q=25,29\), the spectral companion already excludes two arbitrary levels at all depths; the present canonical bound is stronger but more restricted.

## 4. No unproved transfer to deeper quotients

At depth \(N>w+1\) the passive inverse increment \(\pi^w/u\) can depend on higher digits of the active increment \(u\). Distinct witnesses with the same projected low/top fiber data need not then be adjacent. In particular the unrestricted existential projection onto \((i,y_1)\) used in §2 is not automatically an independent set of the smaller graph. Even pointwise proper field-colorings may depend on fine residues or on nonlocal information. A graph homomorphism to a quotient that cannot be six-colored is not an obstruction to six-coloring the source.

One limited observation is that at depth \(N\), for the first edge type the active increment's digits at levels \(N-w,\ldots,N-1\) do not affect the passive increment; those active top digits can be existentially projected away without creating false first-type edges. Its remaining projection, in each fixed passive coset modulo \(\pi^w\), is independent in the one-level split graph at depth \(N-w\). The opposite statement holds for the second type. This is not enough for the same row-size argument: their projected blocks now include genuine independent sets at lower depths, rather than the complete row of residue differences in §2. No lift of (1) to arbitrary deeper levels is proved here.

Thus for this two-level problem the finite positive constructions and negative estimates leave a real unresolved window at sufficiently deep residue levels, particularly \(q=9,13,17\). The canonical obstructions do not address ordinary unrestricted two-level field colorings, and do not resolve the unrestricted real-plane question.

## Reproduction

The standalone script `verify-canonical-two-level-quotient-support.js` checks the integer values in the table. It independently optimizes the sorted support sizes by a finite dynamic program with the largest entry fixed, and checks that this agrees with the convex packed-squares formula and with the stated strict chromatic lower bounds. It uses exact integer arithmetic throughout. The inputs \(C_q\) are the separately proved and verified rational upper constants of the exact spectral companion; no numerical solver or existence assumption is used for the displayed table.
