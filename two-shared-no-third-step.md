# No third-step recurrence in a sparse tail

Working mathematical manuscript. Hand proof, not peer reviewed.

Use [the cell and limiting-chart notation](two-shared-limiting-cells.md), with its sparse hypotheses throughout a backwards infinite chain of transmitters in a single prepared sample satisfying (T).

**Theorem.** Sufficiently far backwards, every four consecutive sites consume eight distinct complementary partitions between them.

## 1. Which partition could repeat?

Write the initial outgoing, other, and exterior pairs as \(xy,cd,\eta\theta\). The next site's three pairs, in the same order, are
\[
                              x\eta,\ y\theta,\ cd
\]
after choosing x,y and with \(\eta=g\) for an S step, \(\eta=h\) for an F step. This is the split translate rule. Each consumed partition groups one pair with one exterior, the other pair with the other exterior.

No partition can repeat at one step: the old A pair \(xy\) is split between the new sides. Nor can it repeat at two steps: the old B pair \(cd\) is then split. At three steps \(y\theta\) is split, so only
\[
                        xy\eta\mid cd\theta
\]
can repeat. The two centers of such a repeat are distinct: a three-step return would mean the first and third sites are unit apart, but their lists share three labels.

Assume arbitrarily deep three-step recurrences and pass to a limiting four-site block numbered 0 through 3, with fixed step types, label choices and choice of recurrence. Use the first site's coordinates. Write \(e=e_0,\ p=e_{-60+M},\ D=e-p,\ d=|D|=2\sin((60-M)/2)\). The limiting positions Z of site 3 for the first two transition types are
\[
\begin{array}{c|rrrr}
 & SS & SF & FS & FF\\\hline
 Z&0&e_{-60}+e_M&e-e_M&e+D .
\end{array}
\]
This just sums the first three unit steps using the frame changes of [limiting charts §2](two-shared-limiting-cells.md).

Choose the first A endpoint q of the repeated partition at site 0. Its limit is e for S and \(e_{-U}\) for F. At site 3 consider the two endpoints of the complementary type to q. Each must have distance at least 2 from q in the limit, except that at most one, necessarily an A endpoint, could be the supplementary partner of q. When invoking that exception in a limiting argument, take a subsequence with the exceptional choice fixed. All A endpoint pairs have limiting angular separation at least 60 by the ranges of [growth §1](two-shared-turn-growth.md).

## 2. The first three cases

Put \(L=|Z-q|\) for the limiting quantities. If \(L<1\) both distances are strictly below 2, impossible. For SS we have \(L=1\); for SF, \(L=d\le1\) with equality only at \(M=0\); for FS,
\[
          L^2=1-8\sin(M/2)\sin(U/2)\cos((M+U)/2)\le1 ,
\]
with equality only at \(M=0\) or \(U=0\).

At equality in these cases the supplementary partner cannot lie on the limiting unit circle of Z. For SS its horizontal coordinate is at least 1 and vertical coordinate at least \(\sqrt3/2\), by the two B bearings \(r,60+a\). For SF at \(M=0\) the same vertical bound holds and Z has vertical coordinate \(-\sqrt3/2\). For FS at equality we have \(U=0\) even if \(M=0\), by [limiting charts §2](two-shared-limiting-cells.md). Then \(a=b=60\); the supplementary partner is \(e+2e_{-60}\) while the horizontal coordinate of Z is at most \(1/2\).

Consequently both complementary endpoints at site 3 must have the **same** limiting radius \(Z-q\) relative to Z, by equality in the triangle inequality. They must be B endpoints. In SS this is impossible by testing the second old A endpoint as well: it is distinct from q, has distance 1 to Z, and admits no exception against a B endpoint. In FS, q is e and the other old A endpoint is \(-e_M\) since \(v'=M\). Their displacements to Z are the distinct unit vectors \(-e_M,e\).

In SF the required direction is \(-60\). The third transition gives site 3 a reflected frame at 120 for S, or a preserving frame at \(-120\) for F, since \(M=0\). A local B interval about 300 has an endpoint tending to that local bearing; in either frame its physical direction tends to 180. A local B interval about 60, if collapsing, must collapse at that local bearing, whose physical value for the reflected frame is 60. Finally in the preserving frame the third transition was F. Thus the first B interval at site 2 has limiting length 60, by [limiting charts §2](two-shared-limiting-cells.md). Its translate lies in the first B interval at site 3 by [growth §2, changed handedness](two-shared-turn-growth.md), so that interval cannot collapse.

## 3. Two flips

In FF we have \(U\le M\) by [limiting charts §2](two-shared-limiting-cells.md). Thus
\[
 L\le d+2\sin(M/2)\le4\sin15<1.04 .
\]
The vector \(Z-q=D+(e-e_{-U})\) has bearing in \([60,90]\). The supplementary partner has vertical coordinate at most \(-\sqrt3\), while Z lies in the upper half-plane, so neither complementary endpoint is exceptional. If they are A endpoints one of the two radii has angle at least 30 from \(Z-q\), giving squared distance to q at most \(1+1.04^2+2(1.04)\cos30<4\).

They must therefore be B endpoints. For the third transition S the frame at site 3 preserves orientation at \(-120\); for F it reverses orientation at \(120+M\). The second B interval's last endpoint has physical angle 180 or \(180+M\), respectively. Neither can give distance at least 2, since its radius has nonpositive projection on \(Z-q\). For the first B interval with third transition S, its first radius has angle in \([-120,-60]\), again impossible.

This leaves only the first B interval with third transition F. Its paired A endpoints at site 3 belong to the local \(A+g\) cell. Compare the second of these to the old second B endpoint, at limiting position \(e_{-60}\). Their types are complementary and no exception is possible. The displacement is
\[
                 Z-e_{-60}+e_{300+M-u'_3}
                  = D+e_{60}+e_{300+M-u'_3}.
\]
Here \(0\le u'_3\le M\) by the last two F transitions. The norm is therefore at most
\[
             d+2\cos(60-M/2)=2\cos(M/2)<2
\]
for \(M>0\). At \(M=0\) the actual limiting vector is \(e_{60}+e\), also shorter than 2. This excludes the last case.

*Independently checked AI-assisted working proof; not peer reviewed.*
