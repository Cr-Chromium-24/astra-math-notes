# Four colors for Eisenstein equal-radius pairs and aligned independent multistocks

Write \(\omega=e^{i\pi/3}\), \(\Lambda=\mathbb Z[\omega]\), \(K_0=\mathbb Q(\omega)\), \(Q(a,b)=a^2+ab+b^2\), and for a positive represented \(N\) set
\[
 q_N=\frac{2N-1+i\sqrt{4N-1}}{2N}.
\]
These are ordinary pointwise colorings of the entire planar set specified, including every true unit edge, not colorings of a finite residue quotient with artificial edges.

1. Suppose two copies \(\Lambda\) and \(q'\Lambda\) share a fixed stock pivot (taken as the origin) and have a unit contact between two stock points of the same nonzero squared distance \(N\) to that pivot. Then the full additive planar set \(\Lambda+q'\Lambda\) is four-colorable.
2. Let \(N_1,\dots,N_s\) be represented positive integers, with classes of \(3,D_1,\dots,D_s\) independent in \(\mathbb Q^\times/\mathbb Q^{\times2}\), where \(D_i=4N_i-1\). Then \(\Lambda+\sum_i q_{N_i}\Lambda\) is four-colorable. The \(N_i\) need not have common primes, parity or valuation at any prime. The same holds for independent choices of the sign of the imaginary part of each \(q_{N_i}\).

In particular \(\Lambda+q_3\Lambda+q_4\Lambda\) is exactly four-chromatic. This is the principal mixed group that Math Lab Attempt 001, Lead 1, left unclassified at four colors.

Statement 1 allows the exact non-alignment factors arising from a general equal-radius contact. Statement 2 is for aligned rotations. It does not assert a result for an arbitrary family of pairwise equal-radius contacts or for dependent radicals.

## 1. The four-color digit

Write \(\ell(a+b\omega)=a+2b\). Let \(N=r^2N_0\), \(r=2^{v_2(N)/2}\), \(N_0\) odd. These integers exist since \(Q(a,b)\) is even only when both coordinates are even; repeated division by 2 removes the even part in square factors. Every norm-\(N\) vector is \(r\) times a norm-\(N_0\) vector. Define \(f_N(z)\) for \(z=a+b\omega\) in \(\mathbb Z/4\):
\[
\begin{array}{c|cc}
 &N_0\equiv1\pmod4 & N_0\equiv3\pmod4\\ \hline
 r=1 & 2a+b & a+3b\\
 r\ge2 & \ell(z)+\lfloor\ell(z)/r\rfloor & \ell(z)+\lfloor b/r\rfloor .
\end{array}
\]
Two properties drive the proof.

**Pure steps.** The maps \(\ell\) and \(f_N\) are proper on the triangular lattice. In the first row both coefficients and their difference are nonzero modulo 4. In the second, orient the three directions as \(e_1,e_2,e_2-e_1\), with \(\ell\)-increases \(1,2,1\); the floor increases by 0 or 1. Thus the total increment is 1, 2 or 3.

**Mixed steps.** On shifting by a norm-\(N\) vector \(w=r u\), \(g_N=f_N-\ell\) has a nonzero modulo-4 increment, independent of start. For \(u=a+b\omega\), the increments in the four cases are \(a-b,b,\ell(u),b\), respectively, since the floor shift is exact. If \(a-b\equiv0\pmod4\) or \(\ell(u)\equiv0\pmod4\) at odd norm, then \(Q(a,b)\equiv3\pmod4\): in the former case \(a\equiv b\) both odd; in the latter \(a\equiv2b\) with \(b\) odd. If \(b\equiv0\pmod4\) at odd norm, the norm is \(1\pmod4\). These checks prove the claim. All floors are literal, including at negative coordinates and on walls.

## 2. One arbitrary equal-radius contact

Let \(|x_*|^2=|y_*|^2=N\), \(|x_*-q'y_*|=1\). Then \(q'=e q_N\) or \(e\bar q_N\), where \(e=x_*/y_*\in K_0\), \(|e|=1\). If \(q'\in K_0\), color all of \(K_0\) in three colors: within each additive coset of its \(\pi\)-valuation ring, subtract a fixed representative and reduce modulo \(\pi\). Conjugation preserves this valuation (\(\bar\pi=\omega^{-1}\pi\)), so unit steps have valuation 0 and change residue. Otherwise the \((x,y)\mapsto x+q'y\) coordinates are unique. Consider a mixed unit step \(x+q' y\) with \(x,y\ne0\). Comparing the irrational part of the norm equation forces \(\Im(\bar x e y)=0\), since this imaginary part is a rational multiple of \(\sqrt3\) and \(\sqrt{3(4N-1)}\) is irrational in the non-base-field case. The same-sign collinear case gives norm squared at least 3. In the opposite-sign case let \(n=|x|^2,m=|y|^2\). The rational number \(-\Re(\bar x e y)=\sqrt{nm}\) is an integer, and the norm squared is
\[
 n+m-2\sqrt{nm}+\sqrt{nm}/N.
\]
If \(n\ne m\), its first three terms form a positive integer, so the sum exceeds 1. Thus \(n=m=N\) and \(x=-e y\). Conversely this relation at norm \(N\) gives a genuine unit step. This classifies all edges: the remaining pure steps are the usual unit steps in one coordinate.

At the inert prime 2, conjugation preserves the valuation on \(K_0\); norm-one \(e\) consequently has valuation zero and reduces to a unit of norm \(1\bmod4\) in \(\Lambda/4\Lambda\). This group has 12 units (the residues with an odd coordinate). Their norm map onto \((\mathbb Z/4)^\times\) is surjective since \(1+\omega\) has norm 3. Thus its kernel consists precisely of the six distinct residues of the Eisenstein units. Choose such an actual unit \(\eta\equiv e\bmod4\), and write \(y'=\eta y\); it still ranges over \(\Lambda\) with unchanged pure unit directions. The color is
\[
 \ell(x)+f_N(y')\pmod4.
\]
Pure steps are proper by §1. A mixed step has \(x=-e y\), so \(x+y'\equiv0\bmod4\) in the local ring. Both \(x,y'\) are integral Eisenstein vectors, hence their sum has zero usual residue in \(\Lambda/4\Lambda\). The additive \(\ell\)-terms cancel and \(g_N\) changes nontrivially. This covers the whole two-stock sum even if \(e\Lambda\ne\Lambda\).

## 3. An arbitrary number of aligned independent rotations

Let the sign of each rotation be incorporated in a signed \(b_i^{\rm rot}=\pm\sqrt{D_i}/(2N_i)\), and write \(A_i=1-1/(2N_i)\). A candidate unit step is
\[
 z=T+i\sum_i b_i^{\rm rot}x_i,\qquad T=x_0+\sum_i A_i x_i,\qquad x_j\in\Lambda.
\]
The representation is injective: independent sign flips of \(\sqrt{D_i}\) fixing \(i,\sqrt3\) in the multiquadratic field isolate each \(x_i\). Such flips exist by the hypothesis and the additional independence of the class of \(-1\) from positive classes.

Expanding \(|z|^2\), the characters \(\sqrt{3D_i}\) from \(\Im(\bar T x_i)\) and \(\sqrt{D_iD_j}\) from \(\Re(\bar x_i x_j)\) are all distinct nontrivial squareclasses. The rational squared norm 1 forces all their coefficients to vanish. Thus nonzero \(x_i\) are pairwise perpendicular and \(T\) is parallel to every nonzero \(x_i\). There can be at most two nonzero indices among \(i\ge1\). If there are two, then \(T=0\). Write each \(x_i=t_i u_i\), \(t_i\) a nonzero integer and \(u_i\) an integral primitive vector. The relation \(x_0=-\sum_j A_j x_j\) and perpendicularity give
\[
 2\Re(\bar u_i x_0)=-(2-1/N_i)t_i\,|u_i|^2\in\mathbb Z.
\]
Thus \(N_i\mid t_i|u_i|^2\), so \(|x_i|^2\ge N_i\). Each of the two terms \((b_i^{\rm rot})^2|x_i|^2\) is at least \(1-1/(4N_i)\ge3/4\). Their sum is \(|z|^2\) by \(T=0\) and perpendicularity, contradiction. Hence if at least one rotated coordinate is nonzero, exactly one can occur. The preceding pair census with \(e=1\) applies to it. All true steps are pure triangular steps or \((x_0,x_i)=(w,-w)\) with \(|w|^2=N_i\).

The color
\[
 \ell(x_0)+\sum_{i=1}^s f_{N_i}(x_i)\pmod4
\]
is proper by the independent pure and mixed checks of §1. No common scale is required across stocks.

## 4. The mixed Moser group and the 900 example

For \(N_1=3,N_2=4\), the classes \(3,11,15\) are independent (use the prime factors 11, 5 and 3). The upper bound is
\[
 \ell(x_0)+(a_1+3b_1)+\ell(x_2)+\lfloor\ell(x_2)/2\rfloor\pmod4.
\]
For the lower bound let \(s=1+\omega\). On the seven distinct points \(0,1,\omega,s,q_3,q_3\omega,q_3s\), the two unit diamonds \((0,1,\omega,s)\) and its \(q_3\)-rotation share only their root \(0\), since \(q_3\notin K_0\). Each diamond's base edge uses two labels in a proper three-coloring, so both tips take the third. This forces \(s,q_3s\) to get the same color, impossible because \(|(1-q_3)s|=1\). Thus the mixed group is exactly four-chromatic.

At \(N=900\), four colors suffice although no homomorphism to an abelian group of order at most six is a coloring. Every norm-900 vector is 30 times a unit: the primes 2 and 5 are inert, and the two norm factors 3 force division by \((1+\omega)^2=3\omega\), leaving norm 1. Thus mixed shifts are \(30(u,-u)\), \(|u|=1\). Groups of order dividing 30, and the Klein group, kill every such shift. A homomorphism to the cyclic group of order 4 restricted to \((u,-u)\) and reduced modulo 2 kills one of the three nonzero unit residues, so the original map kills that \(30(u,-u)\). A particularly simple alternative four-color formula is \(t+\lfloor t/60\rfloor\bmod4\), \(t=\ell(x_0-x_1)\): orient pure increments to be 1 or 2 before adding the floor, while mixed increments in \(t\) are \(60\) or \(120\) up to sign.

## Replay and references

The optional standard-library [verify_equal_radius_multistock.py](verify_equal_radius_multistock.py) checks the formulas on signed sample coordinates, unit shifts in a small box for the \((3,4)\)-pair with independent exact radical arithmetic, a genuinely twisted \(N=13\) pair, and the seven spindle points. The proof does not depend on the replay.

Math Lab's [Attempt 001, §§12–13 and Lead 1](https://github.com/Joe975/math-lab/blob/main/problems/hadwiger-nelson/attempts/001-lattice-rotation-census.md) gives the earlier mod-2 cap for the full Moser ring and explicitly leaves \(\Lambda+q_3\Lambda+q_4\Lambda\) unclassified. The mixed group has 30 oriented unit vectors (opposite vectors counted separately), matching the count reported there. Our theorem is for the stated additive sums, not the full product ring generated by both rotations. The four-color valuation and odd-radius spindling framework appears in [A 2-adic obstruction to 5-chromatic unit-distance graphs](https://github.com/MildlyMeticulous/hn-2adic-obstruction/blob/main/RESULTS.md), Theorems A and C/C1. Madore's [residue reduction](https://arxiv.org/abs/1509.07023) is related. The present nonlinear formula is a direct pointwise coloring that also works on the specified even-radius and mixed groups. No novelty claim is made for the standard valuation-ring coloring, Moser spindle, or previously capped rings.

*AI-assisted research note; not peer reviewed.*
