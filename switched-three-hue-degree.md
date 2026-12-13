# The switched angular lift has degree three modulo six

Assume no unit pair of robust cycle sites shares two labels. Use [the switched torus trace](switched-torus-trace.md) at any site \(p=0\) of \(Z\), with triples \(A=S(p)\), \(B=A^c\), \(\kappa=\pi/3\), horizontal sets \(L_i\), event sets \(W_{ij}\), tree fibers \(X(t)\), and the monotone lifted intervals \(H(t)\) of period increment \(3d\). All literal steps have length one on a perimeter of length three.

**Theorem.** For every such lifted selection,
\[
                              d\equiv3\pmod6 .
\]
For some fixed integer \(m\), whenever \(X(t)\) and \(X(t+\kappa)\) have disjoint vertex lists, every pair of integer values \(x\in H(t),\ y\in H(t+\kappa)\) satisfies
\[
                    3m+1\le y-x\le 3m+2 .                       \tag{1}
\]
The same bounds with \(d/2\pm 1/2\) follow. This is the degree of a monotone trace, not an assertion about a literal sum of charges at individual points.

## 1. Approaching a common label

Write \(r=u_t,\ s=u_{t+\kappa}\). If \(i\) occurs in both \(X(t),X(t+\kappa)\), both \(r,s\in F_i\) by the endpoint property of the trace. Use \(C_i(r),C_i(s)\) for the true connected components through them. Then:
\[
\begin{array}{c|c}
 \text{approach along }L_i &\text{necessary comparison}\\\hline
  t\ \text{from the left} & |r-z|\ge1\ \ (z\in C_i(s))\\
  t\ \text{from the right} & |r-z|\le1\ \ (z\in C_i(s))\\
  t+\kappa\ \text{from the left} & |s-z|\le1\ \ (z\in C_i(r))\\
  t+\kappa\ \text{from the right} & |s-z|\ge1\ \ (z\in C_i(r)).
\end{array}                                                     \tag{2}
\]
An approach means membership at a sequence of angles strictly on that side tending to the indicated one.

For the first line, if \(|r-z|<1\) for some \(z\in C_i(s)\), there are no actual closed \(i\)-support points on a sufficiently short left arc at \(r\): their distances from \(z,s\) would straddle one. Nor can the virtual intervals supply those approaching positions. Otherwise the left endpoints of the representing intervals, actual closed-support positions, stay a positive angular distance to the left. A limiting interval then ends at \(t\) by the common-label endpoint property. Its other endpoint is strictly farther than one from \(s\) (its separation from \(s\) is in \((\kappa,2\kappa]\)), but is in \(C_i(r)\). This contradicts the uniform sign of comparisons between the two components. For the right approach the other endpoint is strictly nearer to \(s\) (angular separation below \(\kappa\)), giving the second line. Exchanging the positions and reflecting proves the others.

## 2. A common edge at adjacent bearings

Suppose an event \(ij\) occurs in both fibers. They cannot both be sites of \(Z\) by the hypothesis. If \(s\notin Z\), the witness \(K_s\) of this edge through \(s\) is nondegenerate. It contains a point at strict comparison to \(r\). Indeed if it lay on the circle about \(r\), no point of the resulting arc could have just the two labels \(i,j\) since \(ij\) is robust at \(r\), by the two-label ball argument of [the complementary gap, §1](unrestricted-complementary-gap.md). Thus subarcs with a fixed third label occur arbitrarily near \(s\), giving \(s\in Z\) by closedness, impossible.

By (2), the two labels \(i,j\) are therefore both absent from \(X\) throughout one sufficiently short one-sided interval at \(t\). They are absent there from the **actual** closed supports on the circle as well, by the strict comparison to a point of \(K_s\) and the nonstraddling argument of §1. But \(\Gamma_p\) is covered by the actual \(B\) labels by [the six-switch proof, §1](six-complementary-switches.md). Thus the remaining \(B\) label is supported at \(r\) by closedness, giving \(r\notin Z\) since a site in \(Z\) here has only two \(B\) labels. This uses actual coverage, not an inference from an interior point of a virtual horizontal interval. Interchanging positions gives nondegenerate witnesses and strict comparisons at both. Those strict comparisons have the **same** sign by the component sign lemma, applied to either label since \(K_r,K_s\) are common contacts. Thus the simultaneous absences of \(i,j\) occur on **opposite** angular sides at the two positions.

We will use three consequences:

* At either sufficiently close common offset of nonzero sign, the two positions cannot both use labels from \(\{i,j\}\).
* At each individual position neither label can be approached along both angular sides.
* At most one edge can be common to the two fibers. Indeed two such edges share a vertex. For that label the comparison sign is fixed by its two components and a strict point. Thus both edges give the same forbidden side at \(t\), leaving no available label.

## 3. Propagation of a chamber of differences

Let \(E\) be the dense open set of angles with disjoint vertex lists at \(t,t+\kappa\). At any such angle the difference interval \(H(t+\kappa)-H(t)\) lies in one chamber \([3m+1,3m+2]\): projected integer vertex lists are disjoint, and the real intervals have integer endpoints and contain each intervening integer. We prove that this index cannot change.

At an arbitrary \(t_0\), use angles of \(E\) tending to it from each side. By upper semicontinuity and integrality, pass to subsequences with fixed integer choices on each side. Denote the two before values by \(x,y\) and the two after values by \(x+a,y+b\). The intervals over \(t_0,t_0+\kappa\) contain the respective paths of lengths \(|a|,|b|\le2\); in particular the edges of these paths are in the corresponding event sets. Reorient the literal perimeter if necessary, subtract multiples of three on the two levels, and rotate names so the before values are \(0,1\). The question is whether \(1+b-a\) can fall outside \([1,2]\). It cannot be divisible by three because the after values are disjoint. Here are all remaining bad cases:

* \((a,b)=(1,-1),(1,-2),(2,-1)\) use the common edge \(01\), with before labels \(0,1\), impossible by §2.
* \((-1,2),(-2,1)\) use a common edge containing both after labels, equally impossible.
* \((-2,2)\) uses two common edges.
* \((0,-2),(2,0)\) have one stationary label, approached on both sides, through which the other path travels. The stationary label is shared in the two fibers. Hence by the endpoint property it has an incident event edge at its stationary position. The other path uses **both** incident edges, so a common edge occurs, impossible by the second consequence of §2.

Thus every limiting chamber from the left agrees with every limiting chamber from the right. There are only finitely many possibilities locally by the boundedness of the lifts. Consequently the chamber on \(E\) extends locally constantly across every angle, and is constant on the line. This proves (1).

## 4. Both even resonances are impossible

On the dense open subset \(E_*\) where all six shifts are in \(E\), telescope six successive differences from (1), choosing the seventh height to be the first plus \(3d\). Thus
\[
                         6m+2\le d\le6m+4.
\]
At either extremity every step has the same prescribed length with sign, \(3m+1\) or \(3m+2\). The integer value at every such angle must be unique since intermediate heights can be chosen independently. Reverse the literal orientation if needed so the vertex label advances by one modulo three under every positive shift by \(\kappa\) on \(E_*\).

There is an angle \(t_0\) where integer values on \(E_*\) approaching from the left and right can be chosen different. Otherwise the locally bounded integer function would have one and the same constant limit on each side everywhere, extending locally constantly to the entire line, despite its nonzero period increment. Take subsequences from either side giving these values; their difference is \(a\in\{-2,-1,1,2\}\) by the fiber length. At each of the six positions \(t_j=t_0+j\kappa\) the same increment \(a\) occurs, since the shift rule on \(E_*\) is fixed. Write \(r_j=u_{t_j}\) and \(x_j\) for the before label in cyclic notation, so \(x_{j+1}=x_j+1\) modulo three and the after label is \(x_j+a\).

Take any of the event edges of the path from \(x_j\) to \(x_j+a\) in that fiber, and its compact common witness \(K_j\) through \(r_j\). We claim that **all points of \(K_j\)** have distances at most one to both \(r_{j-1},r_{j+1}\) when \(a>0\), and at least one to both when \(a<0\). This follows from (2), as follows.

* For \(a=1\), the preceding position approaches label \(x_j\) from the right, and the following position approaches \(x_j+1\) from the left. These are the two labels of the edge. For \(a=2\), both neighbors supply the intermediate label \(x_j+1\) on these respective sides, and both edges carry it.
* For \(a=-1\), the preceding position approaches \(x_j-1\) from the left, and the following approaches \(x_j\) from the right. For \(a=-2\) these two approaches supply the intermediate label \(x_j-1\).

Rotate \(r_j\) to \((1,0)\). In the near case a point \(z=(u,v)\) with the two indicated comparisons satisfies
\[
                        |z|^2\le u-\sqrt3|v|\le |z|,
\]
so it is inside the closed unit disk with equality only at \(r_j\). In the far case \(|z|^2\ge u+\sqrt3|v|\). For points of \(K_j\), the bound \(|z-r_j|\le1\) also gives \(u\ge|z|^2/2\), so \(u+\sqrt3|v|\ge |z|\). The origin is not in the annulus. Thus \(K_j\) is outside the open unit disk with equality only at \(r_j\). In either case the low/high endpoint property of [the trace, §2](switched-torus-trace.md) forces \(r_j\in Z\).

All six positions therefore have exactly two \(B\) labels. The steps of length two are impossible, and the steps of length one force successive pairs \(b_j,b_{j+1}\) for a cyclic order of \(B\), after a possible index shift. Each third label is from \(A\); adjacent third labels differ since adjacent positions are a unit apart and already share one \(B\) label. This is precisely the [forbidden six-switch pattern](six-complementary-switches.md). So neither extremity is possible, proving \(d=6m+3\).

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
