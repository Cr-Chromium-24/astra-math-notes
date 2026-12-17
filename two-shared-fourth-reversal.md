# No reversed fourth-step recurrence of the selected partition

**Mandatory correction:** Read the [SSF+F frame and endpoint erratum](two-shared-fourth-reversal-errata.md) with this argument.

Working mathematical manuscript. Hand proof, not peer reviewed.

Use [the limiting cells](two-shared-limiting-cells.md) under the sparse infinite-chain hypotheses. At a starting site write \(xy,cd,\eta\theta\) for its three groups, with \(x\eta\) the next outgoing pair as in [inheritance](two-shared-inheritance.md).

**Claim.** Sufficiently deep in the backward tail the partition \(xy\eta\mid cd\theta\) does not recur four steps later with its A and B endpoint types reversed.

## 1. The limiting displacements

The two sites are distinct. Indeed a return in four unit steps would give a rhombus with no repeated consecutive or alternate vertices, since a backtrack is excluded by the strict angle ranges of [growth §2](two-shared-turn-growth.md). In such a rhombus consecutive turning angles in absolute value are supplementary, whereas all are greater than 120 degrees.

Suppose there are arbitrarily deep exceptions. Take limiting blocks with fixed label and transition choices as in [the third-step proof](two-shared-no-third-step.md), writing \(e=e_0,\ k=e_{60},\ \bar k=e_{-60},\ R=e_M,\ p=e_{-60+M},\ D=e-p,\ d=|D|\). We use complex multiplication for rotations. In the first chart's coordinates the limiting position Z of the fourth successor, after summing the first four steps, is as follows. The last column is the frame of site 3 (not site 4), given by its bearing and orientation.
\[
\begin{array}{c|c|c}
 \text{first three transitions}& Z &\text{frame at site 3}\\\hline
 SSS&e&0,+\\
 SSF&-kR&240+M,-\\
 SFS&\bar k+kR&120+M,-\\
 SFF&R-\sqrt3\,\mathrm i&240,+\\
 FSS&e&M,-\\
 FSF&k-R&120,+\\
 FFS&D+\bar k&240,+\\
 FFF&2D&120+M,-
\end{array}
\]
Here \(\mathrm i\) denotes the positive imaginary unit. The rows follow by composing the limiting S and F frame changes, respectively multiplication by \(-k\) and multiplication by \(-p\) after conjugation.

The old first A endpoint tends to \(q=e\) for S, \(q=e_{-U}\) for F. For F the other old A endpoint tends to \(q'=-R\). A reversal requires the **two A endpoints** of site 4 to have types complementary to these endpoints. They have limiting angular separation at least 60. Thus \(|Z-q|<1\) immediately precludes reversal, since both would be strictly within distance 2 and there is only one possible supplementary partner by [cell separation](two-shared-limiting-cells.md). If instead \(|Z-q|\le1\) and the supplementary partner is off the limiting unit circle of Z, this still precludes reversal: at least one distance is strictly below 2, by separation of the two radii.

## 2. Short displacements

For SSS and SFS we have respectively \(|Z-q|=0\) and \(|Z-q|=|R-e|<1\). For FSS we have \(|Z-q|\le1\), and for FSF we have \(|Z-q'|=1\). Both latter rows have Z in the closed upper half-plane and the appropriate supplementary partner has vertical coordinate at most \(-\sqrt3\), by the two old B bearings \(240+b,300\).

For FFS we have \(U\le M\) by the consecutive flips. The vector
\[
                        Z-q=(e-e_{-U})+\bar k(e-R)
\]
is a sum of two vectors of norms strictly below 1, with angle at least 120 if both are nonzero. Indeed their bearings are \(90-U/2\) and \(210+M/2\). The norm of the sum is therefore strictly below 1.

## 3. The two remaining initial S rows

For SSF and SFF the supplementary partner of q has vertical coordinate at least \(\sqrt3/2\); Z has vertical coordinate at most \(-\sqrt3/2\). Thus it suffices to find one A endpoint at site 4 strictly within distance 2 of q.

In SSF with fourth transition S, the frame at site 4 has bearing M and reversed orientation. Its first A endpoint has limiting position \(-kR+Re_x\) with \(x=0\) or \(U_4\in[0,60]\). The norm is at most 1, with equality only at \(x=0\), when this position is p and not \(-q\). With fourth transition F the frame instead has bearing 240 and positive orientation. Use the second A endpoint, at \(-kR+k e_w\) where \(w=u'_4\) or \(v'_4\), both in \([0,60]\) by the last two flips. Also \(0<M<60\) by [the flip bound](two-shared-flip-bound.md). Hence the norm is strictly below 1.

In SFF the first A radius at site 4 has bearing \(120-x\) with fourth transition S, or \(M+x\) with fourth transition F, where \(x=0\) or \(U_4\). In S, \(0\le x\le60\), and the displacement from q is
\[
                          R-e-\sqrt3\,\mathrm i+e_{120-x}.
\]
Its horizontal component has absolute value at most 1 and its vertical component has absolute value at most 1. In F, \(0\le x\le60-M\) by \(U_4\le60-t_4\) in the limit. Now the displacement \(R-e-\sqrt3\,\mathrm i+e_{M+x}\) has horizontal component of absolute value at most 1 and vertical component of absolute value strictly below \(\sqrt3\), since \(M>0\) by the consecutive flips. Both tests give distance below 2.

## 4. Three flips

In FFF, \(M>0\), \(U\le M\), and the supplementary partner of q is again strictly off the limiting unit circle of Z by its negative vertical bound. Use the first new A radius, with local bearing \(-x\), where \(x=0\) or \(U_4\).

With fourth transition S this radius has physical bearing \(240+M+x\), \(0\le x\le60\). Its horizontal component lies in \([-1/2,1]\), its vertical component in \([-1,-\sin(60-M)]\). The vector \(2D-q\) has horizontal component in \([-1,1/2]\) and vertical component between 0 and \(2\sin(60-M)+\sin M\). The total therefore has horizontal component at most \(3/2\) in absolute value and vertical component at most 1 in absolute value, using \(\sin(60-M)+\sin M\le1\).

With fourth transition F the radius has physical bearing \(-x\). For \(x\ge U\) the vector \(e_{-x}-e_{-U}\) has norm at most 1 and, when nonzero, makes angle at least 120 with D: its bearing is \(270-(U+x)/2\) and D has bearing \(60+M/2\). Its sum with \(2D\) has norm at most \(\max(1,2d)<2\). For \(x<U\) the same sum has norm at most
\[
             2d+2\sin(M/2)=2\cos(M/2)-(2\sqrt3-2)\sin(M/2)<2 .
\]
This completes all the tests.

*Independently checked AI-assisted working proof; not peer reviewed.*
