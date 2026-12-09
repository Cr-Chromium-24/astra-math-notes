# Multivalent contacts and a mixed-place rail circuit in one quadratic extension

AI-assisted research note by the Astra Math Notes project, 9 December 2026. Independently cross-checked; not peer reviewed.

This note concerns genuine planar unit distances. Arbitrary finite contact depth across three individually five-colourable stocks is possible, even with three different meeting points and two different local branches at every point. A separate exact four-stock fixture closes the shortest possible alternating circuit using both branches. Neither is a non-six-colourability claim.

## 1. One stock field with a split quadratic extension

Put \(F_0=\mathbb Q(\sqrt5,\sqrt{33})\) and take the 11-adic place where \(\sqrt5\) reduces to 4. Its completion \(E=\mathbb Q_{11}(\sqrt{33})\) is totally ramified quadratic, with residue \(\mathbb F_{11}\). These facts follow from Hensel on \(X^2-5\) and Eisenstein on \(X^2-33\). Fix an embedding \(\iota:\overline{\mathbb Q}\hookrightarrow\overline{\mathbb Q}_{11}\) extending that place, and put
\[
 F=\{x\in\overline{\mathbb Q}\cap\mathbb R:\iota(x)\in E\},\qquad
 K=F(\sqrt{-3}),\qquad \tau=\sqrt{-19},\qquad M=K(\tau).
\]
The real algebraic numbers are taken in the chosen complex realization. The selected embedding sends \(\tau\) to one of the two roots in \(\mathbb Q_{11}\) of \(X^2+19\); we take the one reducing to 5. This choice is compatible with the fixed place of \(F_0\): \([-19]\) is independent of the two squareclasses \([5],[33]\) and both local roots are available before extending the embedding. Complex conjugation on \(K\) fixes \(F\) and negates \(\sqrt{-3}\). Since \(-3\equiv8\) is nonsquare modulo 11, \(E(\iota(\sqrt{-3}))/E\) is unramified quadratic with residue \(\mathbb F_{121}\); its involution fixes the valuation and acts as residue Frobenius. Denote the pulled-back valuation on \(K\) by \(v\), normalized by \(v(11)=1\).

In the physical complex plane, \(\tau\notin K\): otherwise \(\tau/\sqrt{-3}=\sqrt{19/3}\), up to sign, would be in \(F\), whereas its image is the quotient of a nonzero element of \(E\) by \(\iota(\sqrt{-3})\notin E\). Thus \(M/K\) is genuinely quadratic, with two embeddings at the chosen local place given by \(\tau\mapsto\pm\iota(\tau)\), fixing \(K\). Write \(v_+,v_-\) for the resulting valuations on \(M\). Physical conjugation interchanges the two local embeddings up to the involution of \(E(\iota(\sqrt{-3}))/E\), so \(v_+(\bar z)=v_-(z)\). In particular every true unit step in \(M\) satisfies \(v_+(u)+v_-(u)=0\).

The field plane on \(K\) is properly five-colourable. An actual unit step \(u\in K\) has \(v(u)=0\), and its residue has norm one. In each additive valuation-ring coset separately take a representative and colour the residue relative to it by the verified [finite five-palette](verify_q11_port_palette.py); this checks all 726 residue edges at norm one and transfers only in the upper-bound direction. Each rotated/translated stock \(p+\lambda K\) has the same ordinary five upper bound, as the coordinate map preserves Euclidean distances for \(|\lambda|=1\). Also \(K\) contains the known five-chromatic Heule stock field \(\mathbb Q(\sqrt{-3},\sqrt5,\sqrt{-11})\), because \(\sqrt{-11}=\pm\sqrt{33}\sqrt{-3}/3\). The 5-chromatic example is not an assumption on every prescribed seed.

The field \(F\) is closed under any particular square root that is possible both in \(\mathbb R\) and in \(E\): if \(d\in F\) is positive and \(\iota(d)\) is a square in \(E\), both real algebraic roots of \(X^2-d\) are mapped to the two roots in \(E\). In particular arbitrary finite simultaneous applications do not enlarge the residue field or require mutually incompatible choices of a place.

## 2. Exact two-branch saturation at a prescribed negative valuation

Let two nonparallel stocks \(L_i=p_i+\lambda_i K\), \(L_j=p_j+\lambda_j K\) in \(M\) have a (unique) meeting \(w\). Measure indices from \(w\), so candidate points are \(w+\lambda_i a,w+\lambda_j b\). Suppose the phases are units in \(\mathbb Q(\tau)\) and locally have unit embeddings, with \(\nu=\bar\lambda_i\lambda_j=r+\tau h\), \(r,h\in\mathbb Q\), and \(h\) an 11-adic unit. Then the two local images \(\nu_+,\nu_-\) are distinct modulo 11, are inverse units, and \(r^2-1=\tau^2h^2\) is a nonzero local unit square in \(E\). For \(a,b\ne 0\), direct expansion of the norm in \(1,\tau\) shows that a unit edge implies \(a\bar b\in F\). Thus \(b=ta\) with \(t\in F\), and the exact equation, sufficient as well, is
\[
 N(a)(t^2-2rt+1)=1,\qquad N(a)=a\bar a.
\]
For \(v(a)<0\) and \(|a|\,|\operatorname{Im}\nu|<1\), the two distinct real coefficients are
\[
 t=r\pm\frac{\sqrt{\Delta}}{N(a)},\qquad
 \Delta=N(a)\bigl(1+(r^2-1)N(a)\bigr)>0 .
\]
Moreover
\[
 \Delta=(r^2-1)N(a)^2\left(1+\frac1{(r^2-1)N(a)}\right)
\]
is a local square in \(E\). The first factor is a square and the last one is \(1\) plus an element of positive valuation, hence a square by Hensel (\(2\) is a unit). The two roots therefore belong to the fixed \(F\). Both \(t\)'s have valuation zero, reducing to \(\nu_+\) and \(\nu_-\) in some order; consequently \(v(b)=v(a)\) in each branch. This construction supplies both actual physical neighbours, not just a residue constraint.

The two edges have opposite split signs. Indeed \(t-\nu_+\) and \(t-\nu_-\) have product \(1/N(a)\); one valuation is zero, and the other is \(-2v(a)\). For the physical difference \(u=\lambda_j a(t-\bar\nu)\), this gives
\[
 (v_+(u),v_-(u))=(v(a),-v(a))\quad\text{or}\quad(-v(a),v(a)),
\]
one of each. The strict real bound ensures genuine distinct roots even if a local residue pair alone would not determine real contacts. The two-neighbour circle lemma, or the preceding exact discriminant calculation, shows that there are exactly two neighbours in the other stock: no third branch is missed.

## 3. Arbitrary finite contact depth with three different meeting points

For an integer \(N\equiv1\pmod{11}\), use
\[
 t_0=0,\qquad t_1=3/N,\qquad t_2=10/N,\qquad
 \lambda_j=\frac{1+\tau t_j}{1-\tau t_j}=r_j+\tau h_j .
\]
Take \(p_0=0,\ p_1=1,\ p_2=\eta=(1+\sqrt{-3})/2\), with \(L_j=p_j+\lambda_jK\). The \(+\) reductions of the phases are \(1,2,3\) and their \(-\) reductions are the respective inverses. Every pairwise relative phase has distinct local slopes (no ratio of these three residues equals \(1\) or \(-1\)); in particular its \(\tau\)-coefficient is a unit. The phases are pairwise nonparallel over \(K\), since a nonzero \(\tau\)-coefficient excludes membership in \(K\).

The meetings with \(L_0\) are \(1,\eta\). For the other pair, comparison of the two coefficients in \(1,\tau\) shows that the index measured from \(p_1\) is
\[
 a_{12}=\frac{h_2(p_2-p_1)}{r_1 h_2-r_2 h_1},
\]
and the index from \(p_2\) is obtained with \(h_1\) in place of \(h_2\). These are integral at \(v\): the denominator is the unit \(\tau\)-coefficient of the relative phase. The meeting has a nonzero \(\tau\) component because \(h_1 a_{12}\ne0\), so it differs from both meetings on \(L_0=K\). These statements also show all meeting indices are integral when measured from the corresponding original pivots. The real bound is uniform in \(N\): \(|p_2-p_1|=1\) and
\[
 \frac{h_2}{r_1 h_2-r_2 h_1}
 =\frac{t_2(1+19t_1^2)}{(t_2-t_1)(1+19t_1t_2)}<\frac{10}{7},
\]
so every meeting lies in the real radius-3 disk about 0.

Let \(S_0,S_1,S_2\subset K\) be arbitrary finite seeds and let \(D\ge1\). Choose an integer \(m\ge1\) so large that \(v(11^{-m})\) is strictly less than the valuations of all nonzero seed indices, and set \(\rho=11^{-m}\). Place the three initial stocks at \(p_j+\lambda_j(S_j+\rho)\); every seed index has valuation \(-m\), unique stock membership, and bounded real magnitude. Take \(R\) large enough to bound all these initial magnitudes, independent of \(N\) (e.g. \(2+\max |S_j|\) if the union is nonempty). Choose \(N>88(R+D+4)\) among the specified residue class. From the explicit rational parametrization,
\[
 |\operatorname{Im}(\bar\lambda_i\lambda_j)|
 \le |\lambda_j-\lambda_i|\le2\sqrt{19}\,|t_j-t_i|<88/N .
\]
Now adjoin both neighbours in each of the two other stocks at each generation \(d<D\). At generation \(d\) every physical site has magnitude at most \(R+d\), since each adjoined edge has length one; its distance to its next meeting is at most \(R+d+3\). The strict real discriminant bound in §2 follows. All relative indices and all original-pivot indices retain valuation \(-m\), using the integral meeting indices. Therefore branches never hit a meeting, and no point acquires ambiguous layer membership. This proves inductively that the whole finite depth-\(D\) construction exists in the one fixed field \(M\), with two genuine cross neighbours per other stock at every site through depth \(D-1\); duplicate hits between separate traversals are allowed and do not affect these statements.

One can put a full known 5-chromatic seed in each of the three layers. In particular the true cross-incident vertex set in each layer can contain a 5-chromatic subgraph, and all these seed vertices can have four genuine interlayer edges. More generally the number of cross edges facing any layer is unbounded by taking arbitrarily many distinct seed points. This differs from the independently rotated quadratic case, where the entire interface has only a bounded number of edges. For this construction every cross edge even joins distinct additive cosets of the stock index valuation ring: the slopes of §2 are not \(1\) in the residue, so the difference of the two indices relative to the meeting has valuation \(-m\), unchanged by the integral original-pivot shifts. This invalidates the older same-coset gluing rule, but is not an ordinary six-colour contradiction.

## 4. Why two stocks do not close an irrational cross rail

For two stocks at a single meeting, discard the meeting and keep only cross edges between vertices unique to their respective stocks. Both coordinates along a cross edge lie on the same real ray-line of indices, by §2; each connected component therefore uses a fixed ray-line. Express the relative indices as signed real multiples \(x,y\) of the same unit ray. Then \(x^2+y^2-2rxy=1\); the two possible successors of a vertex are roots of the same quadratic. Along a nonbacktracking alternating rail this gives
\[
 x_{n+2}=2r x_{n+1}-x_n .
\]
A finite cross cycle would return a nonzero ordered pair \((x_n,x_{n+1})\) to itself after an even positive period. The recurrence matrix has eigenvalues \(\nu,\bar\nu\); if neither is a root of unity this is impossible. This excludes cross cycles entirely in each pair of the stocks of §3, since the only roots of unity in \(\mathbb Q(\sqrt{-19})\) are \(\pm1\) (the other rational cyclotomic degrees at most two give \(i\) or \(\sqrt{-3}\)). Each pair's cross graph, away from the meeting, is therefore a union of paths, despite its unbounded number of edges.

## 5. A shortest two-place alternating circuit, with a terminal-pair seed

There is a general necessary condition for a genuine closed walk in \(M\). If some step has negative \(v_+\), at least two steps do: the smallest valuation in a sum of zero cannot occur only once. The same holds for \(v_-\). Since a unit step cannot have both valuations negative, **a closed walk using both split signs needs at least four asymmetric unit steps**. When intralayer steps have valuations zero at both places and the walk alternates internal and cross steps, its length is at least eight. This statement is about unequal local signs of actual Euclidean edge vectors, not a residue graph cycle. Every internal edge of a stock with phase a unit at both places is indeed locally integral at both.

Here is an exact induced 8-cycle attaining that bound. In the same \(M\), put
\[
 A=(-9+\tau)/10,\qquad B=(-15+4\tau)/23,\qquad
 U=(3+5\tau)/22,\qquad V=(3-5\tau)/22 .
\]
All four are true units. Phases \(A,B\) have valuation zero at both places. With the \(+\) choice \(\tau\equiv5\), \(U=(5+\tau)/(5-\tau)\) has valuations \((-1,1)\) (the numerator is a unit and \((5+\tau)(5-\tau)=44\)), and \(V=\bar U\) has \((1,-1)\). From \(X_0=0\), take the consecutive steps
\[
 A,\ U,\ B,\ V,\ -A,\ -U,\ -B,\ -V .
\]
The four alternating stock edges belong respectively to
\[
 X_0+AK,\quad X_2+BK,\quad X_4+AK,\quad X_6+BK .
\]
The parallel pairs are disjoint; the other pairs have four distinct meetings, and no cycle vertex is a meeting. For these assertions the calculation can be made in the rational plane \(\mathbb Q(\tau)\), since \(\mathbb Q(\tau)\cap K=\mathbb Q\). Use \(\tau\)-coordinates \((x,y)\) with norm \(x^2+19y^2\), so stock membership there is the vanishing of a two-coordinate determinant. The standalone exact verifier checks the complete 28-pair result (one common unit length only on the cyclic eight), four distinct intersection points and the split signs.

In addition the two disjoint prescribed terminal pairs
\[
 \{X_1,X_1+2A\},\qquad \{X_2,X_2+2B\}
\]
both have length 2, and \(X_1X_2\) is a true unit cross edge. The only extra unit edge on adding these two shifted points is \(X_3(X_2+2B)\). Thus the unaugmented ten-vertex terminal fixture is itself easy to colour; it merely pins a genuine sign-switching circuit at an appropriate distance-2 interface. Each of the four alternating stock edges can independently be included in a genuine isometric copy of any known five-chromatic stock carrier from \(K\), by sending an internal unit edge of that carrier to the specified edge. This produces an exact finite candidate with both local-sign constraints and full five-chromatic carriers in four layers, but its ordinary constrained six-colourability is not decided here. The next useful test is a specific choice of four stock-edge placements whose off-circle blocker sets are shared across the circuit; simply attaching arbitrary copies without verified shared blockers could leave the circuit inert. The exact edge census of any such augmentation, including incidental edges, must precede a colouring test.

The two results above deliberately address different constraints: §3 establishes arbitrary multivalent contact depth in three nonparallel stocks; §5 closes a sign-switching circuit in a four-stock layout with two pairs of parallel directions. The proof does not assert that the §5 cycle occurs in the particular three-stock arrangement of §3, or that split-place signs themselves constrain all ordinary colourings.

