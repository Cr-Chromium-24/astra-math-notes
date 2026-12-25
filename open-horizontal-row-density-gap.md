# Uniform row-density gap for open horizontal three-color domains

**Status and scope.** AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. This exact quantitative companion uses the ordinary row-phase characterization in *An ordinary three-color phase characterization of open horizontal-line domains, and exclusion of every open horizontal 3+3 palette split*. It gives one uniform positive density gap, not an optimized constant. In particular, even a sequence of horizontal macro-band 3+3 partial colorings of higher and higher row coverage cannot converge to full coverage. It does not bound arbitrary nonhorizontal six-color partial maps, arbitrary non-open row sets, or ordinary six-colorability of the plane.

Let \(Y\subseteq\mathbb R\) be open, and suppose the Euclidean unit-distance graph on \(\mathbb R\times Y\) has an ordinary proper three-coloring. Write \(\mu\) for one-dimensional Lebesgue measure. Define
\[
 t_0=\frac{\sqrt3}{2},\qquad
 \eta=\frac{1-t_0}{42}>0.
\]

**Theorem.** For every bounded interval \(I\subset\mathbb R\) of length \(L\),
\[
 \boxed{\ \mu(Y\cap I)\le(\tfrac12-\eta)(L+1).\ }             \tag{1}
\]
The bound need not be sharp for short intervals. In particular the upper asymptotic row density is at most \(1/2-\eta\).

If two open row domains \(Y_0,Y_1\) each admit an ordinary three-coloring of their full horizontal-line graphs, their union satisfies
\[
 \mu((Y_0\cup Y_1)\cap I)\le (1-2\eta)(L+1).                 \tag{2}
\]
Hence their asymptotic horizontal-row coverage is at most
\[
 1-2\eta=1-\frac{1-\sqrt3/2}{21}\approx0.9936202573,
\]
a uniform uncovered proportion of at least approximately \(0.6379743\%\). The finite-interval version (2) is uniform over varying row sets. Since such a row domain occupies all horizontal coordinates at its selected heights, its area fraction in a rectangle equals its row-measure fraction whenever the rectangle has positive horizontal width. This is a restriction of horizontal 3+3 domains only.

## 1. A forbidden interval on every row-connected component

Use the necessary part of the prior row-phase theorem: each row-connected component \(C\) (rows adjacent if their separation is at most 1) has a real slope \(\alpha\) with
\[
 \alpha\bmod1\in[1/3,2/3],\qquad
 \big\|2\alpha\sqrt{1-(z-y)^2}\big\|_{\mathbb T}\le1/3
 \quad (y,z\in C,\ |y-z|\le1).                              \tag{3}
\]
This is a conclusion for an arbitrary ordinary three-coloring of the open horizontal domain, not a hypothesis that the coloring was constructed by phases.

Since the band is symmetric under sign reversal, write
\[
 A=2|\alpha|=2m+\frac23+r,\qquad m\in\mathbb Z_{\ge0},
 \quad 0\le r\le\frac23.
\]
Put \(B=2m+2/3\), so \(A=B+r\). Consider the open interval of horizontal unit-edge components
\[
 s\in\left(\frac{B-1/3}{A},\,\frac B A\right).
\]
Its interior lies in \((0,1)\): the lower endpoint is positive and the upper endpoint is at most one. On this interval \(As\in(2m+1/3,2m+2/3)\), hence \(\|2\alpha s\|_{\mathbb T}>1/3\). Translating via \(d=\sqrt{1-s^2}\) gives the forbidden vertical difference interval
\[
 J=(a,b),\qquad
 a=\sqrt{1-(B/A)^2},\qquad b=\sqrt{1-((B-1/3)/A)^2}.
\]
We have \(0\le a<b<1\), and no two rows of \(C\) can differ in absolute value by any member of \(J\), by (3).

Two uniform facts about this interval suffice:
\[
 a\le t_0,\qquad b>\frac{10}{9}a.                           \tag{4}
\]
For the first, \(B/A\ge B/(B+2/3)\ge1/2\), since \(B\ge2/3\); hence \(a^2\le3/4\). If \(r=0\), then \(a=0,b>0\) and the second assertion is automatic. If \(r>0\), calculate
\[
 \frac{b^2}{a^2}
 =1+\frac{2B/3-1/9}{r(2B+r)}
 =1+\frac{4m+1}{3r(4m+4/3+r)}.
\]
The denominator is increasing in \(r>0\), and \(r\le2/3\), so the added term is at least
\[
 \frac{4m+1}{8m+4}\ge\frac14.
\]
Thus \(b/a\ge\sqrt5/2>10/9\); the strict last comparison follows from \(5/4>100/81\). This proves (4) independently of the slope magnitude and handles all endpoint phases admitted in (3).

## 2. A 19-cycle of forbidden vertical distances within span less than 2

For any \(J=(a,b)\) just obtained, (4) implies that there is \(u\) with
\[
 a<u<9b/10 .
\]
Set \(v=10u/9\). Both \(u\) and \(v\) belong to \(J\), and \(9v=10u\). Starting at 0 on the real line, take nine consecutive pairs of steps \(+u,-v\), and then a final step \(+u\). This is a closed walk of odd length 19. Its vertices before returning to 0 are exactly
\[
 0,\quad u,8u/9,\ldots,u/9,\quad -u/9,-2u/9,\ldots,-u.
\]
Here the order is alternating between the positive vertex and the next negative vertex, as given by the path above. They are 19 distinct vertices. Every specified adjacent absolute difference is \(u\) or \(v\), hence lies in \(J\). In particular this is a cycle in the one-dimensional graph forbidding distances in \(J\), which may have additional edges. It has independence number at most 9 from its cycle edges. Its total span is \(2u<2\), since \(u<b<1\).

If \(E\) is any measurable bounded subset of \(C\) within a closed interval of length \(L\), then \(E\) avoids all differences in \(J\). Write the 19 cycle vertices as \(q_1,\ldots,q_{19}\). For every real \(x\), at most nine of the \(x+q_i\) can belong to \(E\), since otherwise adjacent vertices on the odd cycle would both lie in \(E\). Thus
\[
 \sum_{i=1}^{19}1_E(x+q_i)\le9.
\]
The union of the supports of these translated indicators is contained in an interval of length \(L+2u<L+2\) (start with the interval containing \(E\), translate by each \(-q_i\), and use the cycle span). Integrating and using translation invariance of Lebesgue measure gives
\[
 \mu(E)\le \frac{9}{19}(L+2).                              \tag{5}
\]
This integration concerns only measurable row subsets, not the originally given three-coloring.

There is a second elementary bound. For any \(d\in J\), the two sets \(E\) and \(E+d\) are disjoint, and their union is inside an interval of length \(L+d\), so \(2\mu(E)\le L+d\). Taking the infimum as \(d\downarrow a\) and using (4) proves
\[
 \mu(E)\le\frac{L+a}{2}\le\frac{L+t_0}{2}.                 \tag{6}
\]
No assertion of independence at the endpoint \(a\) is needed for this limiting inequality.

## 3. A uniform bound per component span, then summation

Combining (5) and (6), for every measurable subset \(E\) of any one row-connected component, contained in an interval of length \(L\ge0\), we have
\[
 \mu(E)\le (\tfrac12-\eta)(L+1).                            \tag{7}
\]
Indeed for \(0\le L\le20\), (6) is \(\mu(E)\le (L+1)/2-(1-t_0)/2\), and \(\eta(L+1)\le21\eta=(1-t_0)/2\). For \(L\ge20\), the deficit from \((L+1)/2\) in (5) is
\[
 \frac{L+1}{2}-\frac9{19}(L+2)=\frac{L-17}{38}.
\]
Dividing by \(L+1\), its minimum for \(L\ge20\) is \(3/(38\cdot21)=1/266\), which exceeds \(\eta\). For an exact simple comparison \(t_0>6/7\) (square both positive quantities) gives \(\eta<1/294<1/266\).

It remains to sum (7) with no assumption of locally finite original strip boundaries or bounded components.

Distinct row-connected components of \(Y\) have no pairs at separation at most 1; thus every point of one and every point of the other differ by more than 1. They are also ordered without interleaving: if \(x<z<y\) with \(x,y\) in one component and \(z\in Y\), take a finite row path from \(x\) to \(y\) with all steps of absolute size at most 1. At some consecutive pair this path crosses \(z\), so \(z\) is within 1 of a path vertex and belongs to the same component. Thus any other component lies entirely to one side of it. Each component is open as a subset of the line, since sufficiently nearby rows in the open set \(Y\) are adjacent and hence in the same component.

Fix the bounded test interval \(I\) of length \(L\). The nonempty truncated pieces \(E_j=C_j\cap I\) are measurable, and each has a finite interval hull of length \(L_j\). For distinct pieces their interval hulls are ordered and separated by a gap of at least 1 (pass to infima and suprema of the strict pairwise distance bound). Consequently the number \(n\) of these pieces is finite and
\[
 \sum_{j=1}^n L_j+(n-1)\le L,\qquad
 \sum_{j=1}^n(L_j+1)\le L+1.
\]
If there are no pieces, the bound is immediate. This argument includes unbounded original components because only the truncation by \(I\) is used. Degenerate truncated pieces, such as a single row at an endpoint, can be included with \(L_j=0\) and make no problem.

Apply (7) to each \(E_j\) in its own hull interval and sum:
\[
 \mu(Y\cap I)=\sum_j\mu(E_j)
 \le(\tfrac12-\eta)\sum_j(L_j+1)
 \le(\tfrac12-\eta)(L+1).
\]
This is (1), from which (2) follows by subadditivity of measure. Dividing by \(L\) along arbitrarily long test intervals gives the claimed uniform positive asymptotic deficit. In particular a sequence of these horizontal 3+3 sets, even with domains, slopes, and row phases varying between examples, cannot have row coverage tending to one on test intervals whose lengths tend to infinity.

The argument concerns open horizontal row domains with proper ordinary three-colorings; it supplies no bound for a six-color partial coloring that changes its palette grouping along a row. The first-step phase characterization is the prior companion theorem, independently cross-checked there. All new estimates and finite cycle arguments here are elementary exact inequalities.


[Independent exact 19-cycle replay](independent-open-horizontal-row-density-gap-replay.js) verifies the integer model cycle, its independence number and the constants.
