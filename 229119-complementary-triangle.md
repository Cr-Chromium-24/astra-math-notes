# Excluding the complementary triangle by paired radial contacts

In the renaming of [the projected start](229119-projected-start.md) there is no signed \(12\) site \(q\) with \(S(q)=123,\ G_q=\{12,13,23\}\) and every generic angular slot containing precisely one of \(4,5\).

In fact we use only the dense-open laws, the fact that the sole allowed palette through \(56\) is \(356\), the indicated opposite marks, a unit witness of 3 about \(q\), and, for every pair \(ij\subset123\), a nondegenerate compact continuum
\[
                   q\in K_{ij}\subset F_i\cap F_j .
\]
These continua follow from the nonzero \(12\) and the two hub balances, since the only other edges at the two hubs are \(13,23\). The witness is given by [the projected start, §1](229119-projected-start.md).

## 1. Radial signs

Put \(q=0\), write \(e_t\) for the unit vector of angle \(t\) in degrees, and \(R\) for rotation by \(60^\circ\). The circle is covered by \(F_4,F_5\). The two open angular sets where the other hue is absent have dense union; call them the 4 and 5 intervals, respectively. Rotation by \(60^\circ\) in either direction interchanges them: an interior arc of one hue bars that hue at its two shifts by transverse unit contact. In particular both kinds occur.

For \(i\in123\) let \(C_i\) be the closed component of \(F_i\) through 0. At a unit vector \(a\) define
\[
 N(a)=\{i\in123:C_i\subset\overline D(a,1)\},\qquad
 P(a)=\{i\in123:C_i\cap D(a,1)=\varnothing\},
\]
where \(D\) is open. A point sufficiently close to \(a\) of radius strictly below one cannot bear any central hue outside \(N(a)\). Indeed a fixed point of the corresponding \(C_i\) has distance strictly above one, whereas 0 has distance strictly below, contrary to nonstraddling. Likewise at radius strictly above one only \(P(a)\) is possible among the three.

At antipodes at most one \(N\) is nonempty. Otherwise two corresponding components have a nontrivial common continuum by the \(K_{ij}\) assumption (also if the same label is chosen), whereas the two disks intersect only at 0. At a **split** direction, meaning that \(N(a),P(a)\) are both nonempty, at least one \(K_{ij}\) lies on the unit circle about \(a\): choose labels from the two sets, or if the two choices coincide use either incident pair. Thus there are at most three split directions, since each of the three fixed continua determines at most one such center.

## 2. The two contacts

Take any right endpoint of a 4 interval as angular origin, so \(u\) may vary freely just below 0 in that interval and there are angles \(v\) in 5 intervals tending to 0 from above. The latter assertion follows from density and the shift rule: if the right neighborhood contained only 4 intervals on the dense set, the whole neighborhood including the endpoint would bear 4, barring 4 on both shifts, hence barring 5 at the endpoint.

Let \(a_j=R^j e_0,\ N_j=N(a_j),\ P_j=P(a_j)\), indices modulo six. Define
\[
 x^-_j(u,v)=R^{j+1}e_v+R^{j-1}e_u,\qquad
 x^+_j(u,v)=R^{j+1}e_u+R^{j-1}e_v .
\]
Their radii are \(2\cos(60^\circ\pm(v-u)/2)\), respectively below and above one. Each is unit from its two summands, which lie in open arcs of opposite hues \(4,5\); these contacts are transverse. Thus neither 4 nor 5 is possible. For all sufficiently small such parameters:
\[
 N_j=\varnothing\ \Longrightarrow\ x^-_j\in O_6,\qquad
 P_j=\varnothing\ \Longrightarrow\ x^+_j\in O_6 ,
\]
where the genuine opens are interiors of the closures. Indeed no other closed hue is available.

**Adjacent empty sets of unlike kind are impossible:** if \(N_j=\varnothing\) then both \(P_{j+1},P_{j-1}\) are nonempty. For the details rotate \(j\) to zero in the vector formulas. First compare \(x^-_0(u,v)\) and \(x^+_1(u,w)\). Their difference is
\[
                  2R^{-1}e_u+Re_v-e_w .
\]
For \(u=0\) its squared norm is \(1-\sqrt3(v-w)+O(v^2+w^2)\) with the small increments taken in radians. Choose \(v\to0\) in the positive set and \(0<w<v/2\) there as well. The norm is below one at \(u=0\), but at any small fixed negative \(u\) it tends to \(|2e_u-e_0|>1\). Varying \(u\) forces a unit contact with \(u<0\).

Next compare \(x^-_0(u,v)\) and \(x^+_{-1}(s,v)\). The difference is
\[
                   2R e_v+R^{-1}e_u-e_s .
\]
At \(v=s=0\) its squared norm is \(1+\sqrt3u+O(u^2)\), strictly below one for fixed small negative \(u\); at \(s=u,v=0\) its norm is \(|2e_0-e_u|>1\). Choose \(v\) sufficiently small in the positive set and vary \(s\) from \(u\) toward 0. Again there is a strict-interior unit contact. In each case if the indicated \(P\) were empty, both points would be genuine 6, impossible. Only the negative interval needed to be continuous.

## 3. An inner 6 forces a central ray

Put \(\Delta=e_v-e_u\). Whenever \(N_j=\varnothing\), complete the unit edge from \(x^-_j\) to its 5-bearing summand on the side with third vertex near 0. That third vertex must be in \(F_3\): realize 5 by a small common translation keeping 6 genuine, then realize a genuine third color by a further small translation, and take limits. For \(j=0\) the 5 summand is \(R^{-1}e_u\), so the near vertex is \(R^{-1}e_u+R^2 e_v=-R^{-1}\Delta\). For \(j=1\) the 5 summand is \(R^2 e_v\) and the near vertex is \(R^2\Delta\), the **same** point. Rotating in steps of \(120^\circ\) gives
\[
\begin{array}{c|ccc}
 j & 0,1 & 2,3 & 4,5\\ \hline
 \text{near vertex}&R^2\Delta&R^4\Delta&\Delta\\
 \text{limiting direction}&210^\circ&330^\circ&90^\circ .
\end{array}
\]

For fixed negative \(u\) let \(v\to0\) from the available set. By closedness and then varying \(u\) to 0, we get an arc through 0 in \(C_3\) with the indicated limiting direction. The three directions cannot all occur, since \(C_3\) must lie on one weak side of the unit circle centered at any 3 witness on the rim, and its limiting directions therefore lie in a closed semicircle. Thus some column must have **both** of its \(N\)'s nonempty. Rotate by a multiple of \(120^\circ\) to make these \(N_0,N_1\).

Now \(N_3,N_4\) are empty by antipodality. At least one of \(N_2,N_5\) is empty. In particular there is a split direction: a nonempty \(N\) adjacent to an empty one also has nonempty \(P\) by §2.

This proves that **every** right endpoint of a 4 interval lies in the finite union of the sixfold rotation orbits of the split directions of §1. Hence there are finitely many 4 intervals, and also finitely many 5 intervals by rotation. At the endpoint under consideration the positive parameter \(v\) now has an entire 5 interval immediately to its right, by density and the endpoint observation in §2.

## 4. Two incompatible circles

Take \(v=-u>0\) small. The entries of the table for \(j=3,4\) are now exact straight rays through 0: \(C_3\) contains initial positive segments in directions \(330^\circ,90^\circ\). In particular 3 is in **none** of the six \(N_j\). For membership in \(N_j\), the direction \(a_j\) must have strictly positive projection on both rays, even at a perpendicular the distance is strictly above one. The open interval of such directions is \((0^\circ,60^\circ)\). For membership in \(P_j\) both projections must be nonpositive, leaving only \(j=3,4\) among the six spokes.

There are at least two distinct split directions. If both \(N_2,N_5\) are empty they force splits at 1 and 0 respectively by §2. If only \(N_2\) is empty, it forces a split at 1 and the empty \(N_4\) forces one at 5. If only \(N_5\) is empty the corresponding splits are 0 and 2.

But neither split can have 3 in either set: \(N_3,N_4\) are empty. Thus at both split directions the choices from \(N_j,P_j\) belong to \(12\), and the **same** nondegenerate \(K_{12}\) must lie on both unit circles about those distinct directions. This is impossible and proves the claim.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
