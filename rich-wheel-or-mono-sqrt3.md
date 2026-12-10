# Four wheel palettes or a monochromatic side-\(\sqrt3\) triangle

Let \(c\) be any finite measurable coloring of the plane, proper at product-almost every unit edge \((x,\theta)\mapsto(x,x+e^{i\theta})\). A wheel is its center and a radius-one regular hexagonal rim; its six face palettes are unordered color triples of the six center-rooted unit triangles.

**Theorem.** At least one of the following sets of rigid poses has positive area-angle measure:
* wheels with at least four distinct face palettes;
* monochromatic equilateral triangles of **side** \(\sqrt3\).

Neither alternative is asserted alone. This theorem does not currently transfer as an absence-disjunction for an arbitrary nonmeasurable coloring. In particular, it is not a finite unit-edge certificate and does not exclude a palette profile by itself.

## 1. One wheel: equality masks and fine names

Put \(a=1\), \(b=e^{2\pi i/3}\), \(c_0=-a-b\), and write \(v_1=a,v_2=b,v_3=c_0\). At a wheel center \(x\), let \(e_i=x+v_i\) and \(o_i=x-v_i\). The six rim edges are precisely \(e_i o_j\) for \(i\ne j\), and their unordered color pairs are in bijection with the face palettes since the center hue is never a rim hue.

Assume neither parity triple is monochromatic. Its equality mask is either empty, if its three colors are all distinct, or the singleton \(\{i\}\) if the other two positions have equal color. At most three rim pair types imply that the two masks coincide:

* If \(e\) is rainbow but \(o\) is doubled, the repeated hue on \(o\) is adjacent to all three distinct \(e\) hues. These give three pair types. The singleton \(o\) hue gives a further pair not involving the repeated hue. Interchange the two groups for the other case.
* If both are doubled at different indices, relabel slots so their color words are \((A,B,B)\) and \((C,D,C)\). Every one of the four cross pairs \(AC,AD,BC,BD\) is realized at a unit rim edge. Properness gives \(A,B\) different from both \(C,D\). Thus all four pairs differ.
* If both are doubled at the same index, write their words as \((A,B,B)\) and \((C,D,D)\). The three types are \(AD,BC,BD\). The only possible antipodal agreement is \(A=C\); no such agreement is asserted or needed.
* If both are rainbow, each of the three distinct \(e\) colors is incident to two different unordered rim pairs, an incidence count of six. With at most three pair types every pair thus has two endpoints among the three \(e\) colors. The \(o\) colors use that same triple; \(o_i\) must match \(e_i\) because it is adjacent to the other two colors. This is exact antipodal equality of fine hues, not merely palette equality.

## 2. An entire triangular lattice: a short fine-color period

Work first with an exact ordinary proper coloring of a lattice coset \(x_0+\Lambda\), \(\Lambda=\mathbb Z a+\mathbb Z b\). Assume each wheel centered in the coset satisfies the preceding hypotheses. Let \(E_i(x)\) be the even repeat indicator comparing the two sites \(x+v_j,x+v_k\) with \(j,k\ne i\). Its opposite repeat indicator is literally \(E_i(x+v_i)\), since \(v_i+v_j=-v_k\) and \(v_i+v_k=-v_j\). Therefore the mask equality gives
\[
 E_i(x)=E_i(x+v_i)\qquad(x\in x_0+\Lambda).
\]
No \(x\) can have two repeats because the even triple is not monochromatic. If two different indices had any repeats somewhere in this coset, their full lattice lines of repeats would intersect. Indeed each pair \(v_i,v_j\) is a unimodular basis of \(\Lambda\), so the two base points' difference is an integer combination of the two line steps. Hence at most one index ever repeats in a coset.

After cyclic renaming take that index's direction to be \(a\) (choose any when there is no repeat). Write \(\phi(m,n)=c(x_0+ma+nb)\) and let \(r_n=E_1(x_0+ma+nb)\), independent of \(m\). If \(r_n=1\), its meaning is
\[
 \phi(m,n+1)=\phi(m-1,n-1).
\]
If \(r_n=0\), all three indicators vanish there, so the first section's rainbow conclusion at every center in that row gives
\[
 \phi(m+1,n)=\phi(m-1,n),\quad
 \phi(m,n+1)=\phi(m,n-1),\quad
 \phi(m+1,n+1)=\phi(m-1,n-1).
\]
In particular rows \(n,n-1,n+1\) are each 2-periodic in \(m\): the first equality gives row \(n\), and substituting the second into the third gives that period in row \(n-1\) and then \(n+1\). At every index \(n\), the row \(n+1\) is a translate of row \(n-1\) by zero or one index depending on \(r_n\). If some \(r_n=0\), the two parity chains propagate the horizontal two-period to the entire coset. The resulting actual color period is \(2a\); in fact there are exactly four fine colors on the coset, since each row alternates two, the row palettes are fixed by parity, and two consecutive rows' horizontal phase choices have all four cross color inequalities from unit edges of steps \(b\) and \(-c_0\).

If no \(r_n=0\), then \(\phi(m+1,n+2)=\phi(m,n)\) everywhere, with an actual period \(a+2b\) of length \(\sqrt3\). In this case \(\phi(m,n)=F(2m-n)\) on the integer line quotient. The unit edges give \(F(k)\ne F(k+1),F(k+2)\), and the other two even-repeat indicators being zero give \(F(k)\ne F(k+3)\). This refinement is not used. In both cases a true coset period belongs to the six-vector list \(\{2v_i,\ v_i+2v_{i+1}:1\le i\le3\}\), indices cyclic, with respective lengths \(2,\sqrt3\). This conclusion is pointwise and does not use measurability.

## 3. Angular recurrence and the measure quantifiers

Suppose both events of the theorem have zero measure. A Borel representative of \(c\) can be taken, since changing a null set of spatial sites does not affect product-almost every pose for a fixed finite constellation. At product-almost every \((x,\theta)\), all the usual unit inequalities at the wheel and both exclusions hold at each wheel center in \(x+R_\theta\Lambda\): take the union over the countably many lattice offsets and use that \((x,\theta)\mapsto(x+R_\theta\lambda,\theta)\) preserves product measure. The two parity triples are side-\(\sqrt3\) equilateral triangles; the odd orientation is just the even one rotated by \(\pi\). Thus the whole coset satisfies the exact preceding calculation for almost every \((x,\theta)\).

For \(r\in\{2,\sqrt3\}\) and fixed \(x\) define the measurable angular set
\[
 S_r(x)=\{t:\ c(x+n r e^{it})=c(x)\text{ for every }n\in\mathbb Z\}.
\]
This is a countable intersection of Borel tests. For almost every \(x\), the union of the six fixed angular translates of \(S_2(x)\) and \(S_{\sqrt3}(x)\) specified by the six vectors covers almost all orientations. Hence at least one \(S_r(x)\) has positive length (indeed at least \(2\pi/6\)). The key is that the vector selects an entire integer period at the same \(x\), not just one equal pair.

For either \(r\) and each positive integer \(n\) set \(\delta_{r,n}=2\arcsin(1/(2nr))\). For almost every \(x\) and almost every \(t\), the pair
\[
    x+nr e^{it},\quad x+nr e^{i(t+\delta_{r,n})}
\]
has different colors. Its displacement is a unit vector with angle \(t+\pi/2+\delta_{r,n}/2\). The map from \((x,t)\) to first endpoint and this angle preserves area-angle measure, being an angular translation and a spatial translation at fixed \(t\). Fubini gives the conclusion simultaneously for both \(r\) and all \(n\) outside one null set of roots \(x\).

Now take one root meeting both conull conclusions. Its positive-length \(S_r(x)\) satisfies \(\big|S_r(x)\cap(S_r(x)-\delta_{r,n})\big|>0\) for all large enough \(n\), by \(L^1\) continuity of circle translations and \(\delta_{r,n}\to0\). For those positive-length many first angles the unit pair has the common hue \(c(x)\), a contradiction.

For arbitrary nonmeasurable hues, §2 still holds for each lattice coset with the stated exclusions, but §3 uses measurable angular recurrence. A discrete invariant mean on angles alone does not supply continuity along \(\delta_{r,n}\to0\). Also, the restricted law “every wheel uses at most three face palettes” and the restriction “no monochromatic side-\(\sqrt3\) triangle” cannot automatically be preserved by a transfer theorem stated only for the list of occurring **unit-triangle** palettes. If actual finite unit-edge/profile constraints independently imply both exclusions, they can be tested in a transferred weak sample; no such profile or gadget has been found here.

## 4. Prior results, profile limits, and exact stock counterexample

[De Grey, §§2–3](https://arxiv.org/pdf/1804.02385) studies this exact wheel with at most four hues and uses a finite 121-site scaffold to force the same side-\(\sqrt3\) monochromatic triangle in a 4-coloring. [Parts, §3](https://arxiv.org/pdf/2010.12661) also uses that half of de Grey's proof in the hand-verifiable no-four result. Their four-hue hypotheses automatically bound the number of face palettes by three, but their local four-hue analysis excludes the new *four-rim-hue path* case. For example, \(\phi(m,n)=2m-n\bmod5\) on a triangular lattice satisfies both wheel exclusions and all unit edges: at any center the six rim sites use the four residues at differences \(\pm1,\pm2\), with the two \(\pm1\) residues repeated in the respective parity triples. Its 2-away linking sites (offsets \(\pm2v_i\)) have differences \(\pm4,\pm2,\pm2\), none of the center hue. By contrast even de Grey's weakest linking case for his 31-site \(J\) has a pair of linking sites of the center hue. Thus his four-hue finite argument does not simply apply with the “at most three face palettes” condition substituting for “four hues.” Our period method picks the actual side-\(\sqrt3\) period in this extra case. [Exoo–Ismailescu's two-distance formulation](https://arxiv.org/abs/1805.06055) forbids same-hue pairs of a second prescribed length, not just monochromatic equilateral triples of that length.

The rank-four stock for the earlier 54-site wheel witness also permits both exclusions simultaneously. Put \(\omega=e^{2\pi i/3}\), \(\tau=(1+i\sqrt{11})/2\), \(z=(2+\tau)/3\), and \(A=\mathbb Z[\omega,\tau,1/3]\). The independent quadratic fields of \(\omega\) and \(\tau\) give the tensor presentation with relations \(\omega^2+\omega+1=0\) and \(\tau^2-\tau+3=0\): the four monomials \(1,\omega,\tau,\omega\tau\) are linearly independent over \(\mathbb Q\) and span over \(\mathbb Z[1/3]\). Both polynomials reduce to \(X^2+X+1\) in characteristic two. Thus there is a homomorphism \(\rho:A\to\mathbb F_4\) sending \(\omega\mapsto w,\tau\mapsto w^2,1/3\mapsto1\), where \(w\) is a primitive element. Complex conjugation induces Frobenius on the target, by checking the two generating relations \(\bar\omega=\omega^2\) and \(\bar\tau=1-\tau\). If \(|u|^2=1\) or \(3\) then \(\rho(u)\ne0\) from \(\rho(u\bar u)=1\). Coloring by the residue is therefore proper at both distances 1 and \(\sqrt3\). Four residue names give at most three face palettes in every wheel, and all side-\(\sqrt3\) triangles in this stock are rainbow. All coordinates of the 54-site proof lie in \(A\). This is a genuine stock coloring, not a coloring of the plane.

The surviving completed palette lists of size at least 15 contain an allowed four-hue tetrahedron, so this stock example can also be renamed to meet any one such palette list. At the other extreme, the 98047 link at guard 6 is the triangle 123 with leaf edges 24 and 15. Every six-step closed walk in this particular link uses at most three edges: on an acyclic support, every edge is traversed at least twice; otherwise the three triangle edges occur, and if one leaf is used the remaining closed walk on the triangle has length at most four. A closed walk on a triangle using all three edges has length three or at least six, since every edge traversal count has the same parity. Three triangle steps plus all leaf returns has odd total length, and six triangle steps leave no leaf. Thus the rich-wheel alternative cannot occur specifically at a 98047 guard-6 root, but that does not rule it out at other center hues or force the other branch at guard 6.

Our occurrence proof supplies no universal numeric density. The recurrence step finds a sufficiently large \(n\) after fixing the actual angular set \(S_r(x)\); bare \(L^1\) continuity has no uniform modulus over arbitrary measurable angular sets. This observation does not itself disprove a different uniform bound exploiting actual geometric laws.


## 5. Uniform pose-density upgrade by angular line averaging

The last paragraph of §4 describes only the limitation of the simpler recurrence proof. There **is** a uniform lower bound by exploiting the geometry of partial periods as follows. Let \(N=2^{40}\), \(K=6N+4\), \(M=4K+1\). In the coordinates \(ma+nb\) use the invariant hexagonal norm \(\|(m,n)\|_h=\max(|m|,|n|,|m-n|)\); cyclic permutation of \(a,b,c_0\) maps \((m,n)\) to \((-n,m-n)\) and preserves it. Let \(F=\{\lambda\in\Lambda:\|\lambda\|_h\le 2K\}\), so \(|F|\le(4K+1)^2\). Call a wheel *bad* if it is rich (four or more face palettes) or has a monochromatic parity triple. For a disk \(B_R(q)\), let \(\mu_R\) denote normalized product area-angle measure with centers in this disk. Uniformly for all centers \(q\), all finite weak proper colorings and \(R>M\),
\[
 \mu_R(\mathrm{bad})\ \ge\
 \frac{(1-M/R)^2-3/32}{|F|},
 \qquad
 \liminf_{R\to\infty}\inf_q\mu_R(\mathrm{bad})\ \ge\
 \frac{29}{32|F|}>0.
\]
A negative finite-\(R\) bound is simply vacuous. By reorientation the two parity triple events have the same pose measure, so the lower bounds also apply to the weighted sum of rich-wheel measure plus twice the side-\(\sqrt3\) monochromatic-triangle measure. These constants are deliberately not optimized.

**Finite lattice implication.** Assume all wheels centered at \(F\) for one lattice placement are proper and not bad. As in §2, \(E_i\) propagates along its unit line segments whenever the tested centers lie in \(F\). If \(E_i(p)=E_j(q)=1\) for distinct indices and \(p,q\) in the inner hexagon \(\|\cdot\|_h\le K\), the lines intersect in \(F\): after cyclic relabeling and exchanging \(i,j\) if needed they are the \(a,b\) lines; the intersection has each coordinate in \([-K,K]\), hence hexagonal norm at most \(2K\). The two line segments used stay in \(F\) by convexity. This would give two repeats at the intersection. Thus at most one repeat index appears in the inner hexagon. Choose it as \(a\), or choose any if none appears.

The rectangle \(|m|\le4N,\ 0\le n\le2N\) lies in the inner hexagon; \(E_1\) is constant across each of its rows by horizontal lines of tested centers, so let \(r_n\) be that value. If all odd indices \(n=1,3,\ldots,2N-1\) have \(r_n=1\), apply the row recurrence of §2 at \((j,2j-1)\) to obtain \(\phi(j,2j)=\phi(j-1,2j-2)\) for \(1\le j\le N\). Thus all first \(N\) positive multiples of \(a+2b\) are equal in hue to the center.

If some odd row \(s=2j+1\), \(0\le j<N\), has \(r_s=0\), its preceding even row \(2j\) is 2-periodic within the needed coordinate range by the rainbow equalities: compare \(\phi(m+2,s+1)=\phi(m,s-1)\) from the \(c_0\) equality at \((m+1,s)\) and \(\phi(m+2,s+1)=\phi(m+2,s-1)\) from the \(b\) equality at \((m+2,s)\). In particular all \(0\le m\le3N-2\) are allowed. In either flag case the recurrence across an odd row is \(\phi(m,2\ell)=\phi(m-r_{2\ell-1},2\ell-2)\). Hence, writing \(A_j=\sum_{\ell=1}^j r_{2\ell-1}\le j\), for \(u=0,2,\ldots,2N-2\),
\[
 \phi(u,0)=\phi(u+A_j,2j)=\phi(u+A_j+2,2j)=\phi(u+2,0).
\]
Indeed \(u+A_j\le3N-3\), and every point in these back-substitutions lies in the rectangle. This gives agreement at the first \(N\) positive multiples of \(2a\). Thus \(F\) always forces, in the six-vector list of §2, a vector whose first \(N\) positive multiples match the center hue.

**Uniform bound for the period alternatives.** Use the Fourier convention \(e^{-2\pi i x\cdot\xi}\). Put \(g_i=1_{B_R(q)}1_{\{c=i\}}\) and let \(P\) be normalized area on the radius-four disk. For each fixed unit vector \(w\), \(1_{\{c=i\}}(x)+1_{\{c=i\}}(x+w)\le1\) for almost every \(x\). To see the fixed-direction form under the weak hypothesis, the integrated same-hue product against a bounded open-disk cutoff is continuous in direction by local \(L^1\) translation continuity, so a.e. vanishing implies everywhere vanishing. Integrating gives \((P*g_i)(x)+(P*g_i)(x+w)\le1\). Each of the two values differs by at most \(2/ (4\pi)\): perpendicular slices of the two disks are equal-length intervals shifted by one and their one-sided differences have length at most one, across a width of eight. Thus \(0\le P*g_i(x)<3/4\) for all \(x\).

For \(r\in\{\sqrt3,2\}\) set \(D_{r,\theta}g(x)=N^{-1}\sum_{n=1}^N g(x+nr e^{i\theta})\). Let \(b_0=2\pi|\xi|\). Angular integration of the squared multiplier of \(D\) gives
\[
 T_N(r,b_0)=N^{-2}\sum_{n,m=1}^N J_0\big(r|n-m|b_0\big).
\]
We have \(0\le T_N\le1\) and for \(b_0>0\),
\[
 T_N(r,b_0)
 \le N^{-1}+16(Nrb_0)^{-1/2}.
\]
Indeed \(|J_0(t)|\le4/\sqrt t\): for \(t\le1\) this follows from its normalized circle integral, and for \(t\ge1\) split the equivalent \([0,\pi]\) integral at angles \(\epsilon=t^{-1/2},\pi-\epsilon\). The two tails total at most \(2\epsilon\), and integration by parts with derivative \(-\sin\theta\) on the middle bounds its modulus by \(4/(t\sin\epsilon)\); after division by \(\pi\) and using \(\sin\epsilon\ge2\epsilon/\pi\) this is even \(<3/\sqrt t\). Now sum the two off-diagonal shells via \(\sum_{k=1}^{N-1}k^{-1/2}\le2\sqrt N\).

The squared angular multiplier for \(D(g-P*g)\) is \(|1-\widehat P(\xi)|^2 T_N\). If \(b_0\le1/128\), use \(|1-\widehat P(\xi)|\le4b_0\) to bound it by \(1/1024\). Otherwise use \(|1-\widehat P|\le2\), \(r>1\), and the preceding estimate to bound it by \(4/N+64/\sqrt{N/128}=2^{-38}+2^{-10.5}<1/1024\). Plancherel, summing over all colors using \(\sum_i\|g_i\|_2^2=|B_R(q)|\), gives a normalized angular-spatial integral at most \(1/1024\) of \(\sum_i|D_{r,\theta}(g_i-P*g_i)|^2\), with spatial integral over the full plane divided by \(|B_R(q)|\). A fixed angular shift applied to \(\theta\) does not change this bound.

For \(x\in B_{R-M}(q)\), if a candidate's first \(N\) multiples all have the center hue \(i\), then its average \(Dg_i=1\): all points are within \(2N\) of \(x\) and still in \(B_R(q)\). Since \(D(P*g_i)<3/4\), its event indicator is bounded by \(16\sum_i|D(g_i-P*g_i)|^2\). Each candidate has integrated normalized measure at most \(16/1024\) on the inner disk; their union is at most \(96/1024=3/32\).

Finally the event of all good transferred lattice wheels at \(x+R_\theta\lambda\), \(\lambda\in F\), occupies at least \((1-M/R)^2-|F|\mu_R(\mathrm{bad})\) of the inner-disk pose measure normalized by \(|B_R(q)|\). To check this, each shift preserves area-angle measure and maps centers inside \(B_R(q)\) since \(|\lambda|\le4K\). The wheel unit-proper requirements hold conull under all finitely many shifts. The finite implication places this event inside the six-candidate union just bounded by \(3/32\). Rearranging proves the asserted uniform estimate. This argument avoids any angular modulus of continuity for the unknown coloring itself, but it still uses Lebesgue angular integration and does not claim a finite ordinary certificate.

*AI-assisted research; not peer-reviewed.*
