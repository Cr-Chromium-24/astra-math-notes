# Ordinary three-color obstruction for split local valuation menus and exact small-menu chromatic numbers at q=2

**Status.** AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. The result is about the **ordinary** chromatic number of the actual local restricted split graph, not just a measurable version or a finite residue quotient. It yields exact ordinary four-color results for several positive valuation-menu constructions over \(\mathbb Q_2(i)\). It does not rule out ordinary colorings of the countable embedded number-field subgraph, or settle the real plane.

## 1. Statement

Let \(K\) be a characteristic-zero nonarchimedean local field, \(\mathcal O\) its valuation ring, \(\pi\) a uniformizer with \(v(\pi)=1\), and \(J\subset\mathbb Z\) a finite nonempty valuation menu. Consider the ordinary graph on \(K^2\) with allowable increments
\[
 (u,u^{-1}),\qquad u\in K^*,\quad v(u)\in J .
\]
There is no regularity requirement on color classes.

**Theorem.** If \(J\) contains at least three distinct levels, this ordinary local graph is not three-colorable. The same is true of its normalized compact local subgroup graph. It is also true, for more elementary reasons in the character-continuity step, of nonarchimedean local fields of characteristic 2 or \(p\ge5\); the characteristic-3 case is not asserted here.

As immediate consequences, for \(K=\mathbb Q_2(i)\):

* Every one- or two-level menu has **ordinary chromatic number exactly 2**, by the pair-digit construction and the existence of an edge.
* Every three- or four-level menu has **ordinary chromatic number exactly 4**, by the product of the two pair-digit colors and the present lower bound, with arbitrary gaps.
* Every five-level menu whose middle three levels are consecutive has **ordinary chromatic number exactly 4** by the explicit middle-triple/outer-pair four-coloring and the present lower bound. In particular this holds for five consecutive levels.

These exact values are local. In particular the five-level positive local formula applies to all field graphs with that valuation menu, but the local lower bound can fail on the field subgraph.

## 2. Three colors on an abelian Cayley graph give a band character

We use the following known-in-public-project character criterion, cited at the end; an elementary proof is included so the local theorem does not rely on an independently unreplayed formalization.

Let \(G\) be any abelian group with a symmetric increment set \(S\subseteq G\setminus\{0\}\), and suppose its Cayley graph has a proper three-coloring \(c:G\to\mathbb Z/3\mathbb Z\). On the subgroup \(G_0=\langle S\rangle\), there is an additive character
\[
 \theta:G_0\longrightarrow\mathbb R/\mathbb Z,\qquad
 \theta(S)\subseteq [1/3,2/3]\pmod1 .                            \tag{1}
\]
This is not assumed continuous.

Proof: let \(L=\mathbb Z^{(S)}\) be the free abelian group with one generator \(e_s\) for each \(s\in S\), and \(\phi:L\to G_0\) the natural surjection. Lift \(c\) along \(\phi\). On an oriented edge \(x\to x+e_s\) assign the signed integer \(h_s(x)\in\{-1,1\}\) representing the difference of the lifted colors modulo 3. On the reverse edge assign the negative sign. The integer curl on any commuting square is zero: its sum is even, belongs to \([-4,4]\), and is divisible by 3 by telescoping the colors modulo 3. Thus it must be 0.

Adjacent moves along different generator axes can be interchanged without altering the signed sum, using the corresponding commuting square (also with negatively oriented axes), and adjacent inverse moves cancel. These interchanges and cancellations reduce every finite closed lattice walk to the empty walk. Hence the signed sum along a path from 0 to \(x\) is path-independent; call the resulting integer height \(H(x)\), with \(H(0)=0\). Along every generating edge its increment is \(\pm1\), and \(H(x)\bmod3=c(\phi x)-c(0)\).

Put \(R=\ker\phi\). Every generating-edge sign is invariant under translation by \(r\in R\). Thus \(H(x+r)-H(x)\) is constant in \(x\): its change along any generating edge is zero. Call this constant \(\lambda(r)\). Then \(\lambda:R\to 3\mathbb Z\) is an additive homomorphism. It satisfies
\[
 |\lambda(r)|\le \|r\|_1,\qquad
 \lambda(r)\equiv\sum_{s\in S} r_s\pmod2                         \tag{2}
\]
since any coordinate path has \(\pm1\) increments, and its length has parity \(\sum_s r_s\).

Extend \(\lambda\) rational-linearly to the rational span of \(R\) in the space of finitely supported rational vectors. This is well-defined by clearing denominators, and the first inequality in (2) persists by the same clearing operation. Extend this norm-bounded rational linear functional continuously to the closure of that rational subspace in the real Banach space \(\ell^1(S)\); it is then real-linear by density of rational scalars. The real Hahn–Banach theorem extends it to a linear functional \(L_0\) on \(\ell^1(S)\) of norm at most one. In particular \(L_0(e_s)\in[-1,1]\).

On the integer free group define
\[
 \theta_L(x)=\frac12\sum_s x_s+\frac16 L_0(x)\pmod1 .
\]
For \(r\in R\), \(L_0(r)=\lambda(r)\in3\mathbb Z\), and by (2) its quotient by 3 has the same parity as \(\sum_s r_s\). Hence \(\theta_L(r)\) is an integer modulo 1, i.e. zero, so the character descends to \(G_0\). For every generator its value is \(1/2+L_0(e_s)/6\in[1/3,2/3]\). This proves (1). For a finite abelian group one can avoid Hahn–Banach by using its group exponent \(N\) and setting \(L_0(x)=\lambda(Nx)/N\) on the free group, which gives the same linear extension and bound.

Conversely such a band character gives a proper three-coloring by the three consecutive half-open intervals of length \(1/3\) in the circle: equal interval labels have difference outside the stated band. Only the forward implication is needed below.

The square argument relies on the integer signs for a three-coloring, not a corresponding assumption for arbitrary higher-color maps.

## 3. From an abstract band character to a continuous local character

Normalize the selected menu as in the exact spectral theorem: \(A=\min J\), \(B=\max J\), \(w=B-A\). Scaling the \(U,V\) coordinates by \(\pi^{-A},\pi^B\) gives the compact local step set
\[
 S=\bigcup_{j\in J-A} S_j,\qquad
 S_j=\{(u,\pi^w/u):v(u)=j\}\subseteq\mathcal O^2.
\]
A proper three-coloring of the full graph restricts to one on the compact group \(\mathcal O^2\); its restriction gives the character (1) on the subgroup \(G_0\) generated by \(S\).

Fix a single nonempty level \(S_j\). The difference set \(S_j-S_j\) contains an open subset of the local two-dimensional space. To see this, choose \(u_*,v_*\) of the prescribed valuation with \(u_*\ne\pm v_*\). Such a choice is possible in every local field here because its unit group is infinite. The analytic map
\[
 (u,v)\longmapsto(u-v,\ \pi^w(u^{-1}-v^{-1}))
\]
has Jacobian determinant \(\pi^w(v^{-2}-u^{-2})\), which is nonzero at the chosen pair. The nonarchimedean inverse function theorem gives the desired open subset, after restricting \(u,v\) to the open sets of that valuation. Equivalently, the elementary local implicit-function argument solves from a nearby difference \((D,W)\) the product \(P=-\pi^w D/W\) and the quadratic \(v^2+Dv-P=0\) with the root near \(v_*\); its derivative at the original root is \(u_*+v_*\ne0\). This is a simple-root Hensel argument and also works in residue characteristic two (and in characteristic two with \(u_*\ne v_*\)).

That open subset lies in \(\mathcal O^2\) since its points are differences of integral steps. It contains an additive coset \(t+H\), where \(H=\pi^n\mathcal O^2\) is a compact open subgroup for some \(n\ge0\). In particular \(H\subseteq G_0\), since this entire coset, including \(t\), lies in \(S_j-S_j\subseteq G_0\). The band condition (1) implies that \(\theta(S_j-S_j)\) is contained in the closed circle arc \([-1/3,1/3]\pmod1\). Thus the subgroup \(\theta(H)\) is contained in a translate of a proper arc. Any infinite subgroup of the circle is dense: either arbitrarily small nonzero angular displacements permit approximation of every angle by integer multiples, or the least positive displacement is bounded below, yielding a finite cyclic subgroup. It follows that \(\theta(H)\) is finite.

In characteristic zero, let \(M\) be the order of this finite image. Then \(M H\subseteq\ker\theta\); multiplication by the nonzero integer \(M\) maps \(H\) to a compact open subgroup (in the usual local field topology). So \(\theta\) is locally constant on \(G_0\). More concretely \(G_0\subseteq\mathcal O^2\) contains \(MH\) and is an open, thus also closed, subgroup of that compact additive group. Its index is finite. The locally constant character extends to a character on \(\mathcal O^2\) factoring through a finite residue quotient: take a deeper open subgroup \(\pi^N\mathcal O^2\subseteq MH\) and extend the induced character from the subgroup \(G_0/\pi^N\mathcal O^2\) of the finite abelian group \((\mathcal O/\pi^N)^2\). Such finite-group character extension is elementary, adjoining generators one at a time and choosing a compatible root on the circle. The extension still satisfies (1) on \(S\), and is continuous. This argument does not take an unverified continuity assumption about the original coloring.

For the optional equal-characteristic cases: if the characteristic is \(p\ge5\), \(\theta(H)\) is either trivial or the entire group of \(p\)-th roots, since the additive group has exponent \(p\). The latter \(p\) equally spaced circle points cannot be contained in any closed arc of length \(2/3\), its minimal containing arc length being \((p-1)/p>2/3\). Thus the character is trivial on \(H\), and the same extension through a finite residue quotient applies. If the characteristic is 2, every character value is \(0\) or \(1/2\); the step band forces exactly \(1/2\) on each step, hence zero on each step difference. In this case it is again trivial on \(H\). Characteristic 3 has neither implication from the length-\(2/3\) arc, so is deliberately not included.

## 4. Contradiction from the conductor calculation

The extended continuous additive character on \(\mathcal O^2\) is a product \(\chi(x)\psi(y)\) of finite-conductor characters. At level \(j\) its mean over the actual local unit inverses is the real number
\[
 I_j=\int_{\mathcal O^*}\chi(\pi^j a)\psi(\pi^{w-j}a^{-1})\,da.
\]
By (1), the real part of its value on every allowable step is at most \(-1/2\). Thus \(I_j\le-1/2<0\) for **every** chosen level.

But the elementary character-conductor calculation in *Exact spectral bottom of split local unit-product graphs* proves more specifically that for one character, at most **two different levels** can have \(I_j<0\), even if levels are nonconsecutive. Briefly let \(c,d\) be the least conductor exponents of the two characters, \(r=c-j,s=d-(w-j)\). Their sum \(c+d-w\) is constant. If it is at least 3, only one possible deep balanced case \(r=s\) can be nonzero; all unequal deep terms cancel. If it equals 2, only one shallow balanced case \(r=s=1\) can be nonzero. If it is at most 1 all deep terms cancel, remaining terms are 1 except at most two distinct boundary levels with one offset 1, each contributing \(-1/(q-1)\). These statements use exact additive translation of units and do not rely on estimates for the negative magnitudes. This proves the two-level limit.

When \(|J|\ge3\), it contradicts the band character's strictly negative mean at every level. Thus there cannot be an ordinary three-coloring of the actual local restricted graph in the asserted characteristics. The result for genuine finite quotient colorings at any depth \(N\ge w+1\), where \(w=\max J-\min J\), also follows from the same argument without needing the continuity step, since their characters are already continuous. At shallower depth, retain any zero increment as a loop; the assertion does not cover deleting loops and coloring the resulting graph.

## 5. Scope and attribution

The general band-character criterion for abelian Cayley graphs is reported in the public project [kooshi/hadwiger-nelson, RESULTS.md §10](https://github.com/kooshi/hadwiger-nelson/blob/main/RESULTS.md). In particular the broader formal statement \(\texttt{CayleyThree.colorable\_three\_iff\_bandSet\_nonempty}\) is listed for every abelian group and a zero-free increment set, with the forward part \(\texttt{ThreeColourCharacter.bandSet\_three\_nonempty\_of\_proper}\). Their height-lift approach credits Chandgotia; that project reports a kernel check with only the standard axioms. We included the elementary height/free-group proof above and make no priority claim for the character criterion itself. The local analytic continuity step and the use of the precise negative-level conductor bound are the additional ingredients here.

The unrestricted ordinary split hyperbola graph in characteristic zero is already known to have infinite ordinary chromatic number by the Graham right-triangle argument on its rational subgroup (see the previous valuation-menu manuscript). The present result concerns a **fixed finite number of valuation levels** and gives exact ordinary chromatic numbers for the stated residue-two menus; it does not claim novelty for unrestricted infinitude.

Finally, if \(F\subset\mathbb R\) is one of our quadratic fields and \(F_v=K\), an arbitrary coloring of its countable embedded plane only produces a character on the countable additive subgroup generated by its actual field-valued unit directions. The proof that local step differences contain an open subset uses roots in the completion \(K\), not necessarily in \(F\). It cannot be imported into that countable subgroup just because the subgroup is dense. Thus the ordinary local lower bound does not assert that a finite field graph restricted to three or more levels must need four colors, nor does it solve the unrestricted real plane. Its positive complements (the explicit pair and four-color local formulas) do restrict to any embedded field graph as already proved.
