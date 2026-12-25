# Circle richness, interior-support pressure, and a dense-open formulation of plane coloring
This strengthens the exact-support overlap restrictions in [spatial support pressure](spatial-support-fractional-pressure.md) and gives a global reduction. It does not prove six-colorability or its impossibility.

## 1. Main conclusions

For any finite weak measurable proper \(k\)-coloring of the Euclidean plane, write \(A_i\) for the measurable color classes, \(H_i\) for their closed spatial essential supports, and \(U_i=\operatorname{int}H_i\). Choose Borel representatives of Lebesgue-measurable classes modulo null sets; translation Fubini preserves the pair-energy condition. A weak proper coloring has a conull typical set on which unit-distance pairs have unequal colors. Equivalently, the measurable circle-pair monochromatic energy is zero.

We establish a local multisample circle-richness lemma and derive these conclusions:

* **Interior-support availability:** for every point \(p\), some label \(i\) belongs to its spatial support set \(I(p)=\{j:p\in H_j\}\) and has
\[
S(p,1)\cap U_i=\varnothing. \tag{A}
\]
This holds at arbitrary points, including support boundaries.
* For any hue set \(I\), the exact open support stratum
\[
\Omega_I=\left(\bigcap_{i\in I}U_i\right)\setminus\bigcup_{j\notin I}H_j
\]
is unit-independent, without any bound on \(|I|\). More generally if \(p\in\Omega_I,q\in\Omega_J\) are at unit distance, then \(I,J\) must be incomparable by inclusion.
* There exist \(k\) open, pairwise disjoint, unit-independent sets whose union is dense in the plane. Conversely, the existence of \(k\) open unit-independent sets with dense union implies ordinary proper \(k\)-colorability by finite translation and de Bruijn–Erdős compactness. Thus, using OpenAI's ordinary-to-weak measurable transfer, the ordinary planar unit-distance chromatic number equals the least \(k\) for which such a **dense-open partial coloring** exists. The dense-open union need not be the entire plane or conull in area.
* **High interior-support cap:** for every set \(I\) of at least \(k-2\) labels,
\[
\bigcap_{i\in I}U_i=\varnothing. \tag{B}
\]
In particular in a hypothetical weak proper six-coloring, the spatial high-support locus \(L_4=\{p:|I(p)|\ge4\}\) is closed nowhere dense, and the open set \(O_3=\mathbb R^2\setminus L_4\) of points with a neighborhood using at most three hues a.e. is dense. No bound on the area of this dense open set follows just from nowhere denseness. Because the independently checked \(L_5,L_6\) area-density bound is a different assertion, it remains relevant.
* Two complementary simultaneous interior-support triples in a hypothetical six-coloring must have centers separated by strictly more than two (every cross pair). This does not require common exclusion continua or regular interfaces.

We give the proofs directly. No transition graph, maximal palette, or regularity of boundaries is needed.

### Prior work and scope

OpenAI, *The Euclidean plane is not five-colorable* (September 23, 2026), theorems on weak measurable transfer and density-point properness:
https://github.com/openai/math/tree/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026
The ordinary-to-weak transfer is imported only for the ordinary equivalence; the local lemma and its consequences assume a weak proper coloring. The reverse direction also uses standard finite-graph compactness.

The classical open-set and closed-set chromatic-number variants (Woodall, Brown–Dunfield–Perry, discussed in Soifer's *The Mathematical Coloring Book*, section 8.4) involve coloring/covering the plane with open or closed monochromatic sets. A dense open *partial* coloring permits a closed nowhere-dense omitted set; we do not identify this with a full open cover. Brown, Dunfield and Perry's 1992 REU report draws odd-cycle obstructions in crescent/annular geometry (pp. 12–15); this is a precedent for the annular odd-cycle argument used below, not the dense-open equivalence. Primary report:
https://sites.science.oregonstate.edu/math_reu/proceedings/REU_Proceedings/Proceedings1992/1992BrownDunfieldPerry.pdf
A targeted search for dense-open transfer in planar unit-distance coloring found the open-set chromatic literature and the cited OpenAI transfer, not this exact reduction. This is not a comprehensive priority claim.

The earlier December support-pressure and exact-low-support manuscripts use angular palettes with at most four support labels in the local independence proof. The present theorem replaces that exact-stratum argument by a direct local sampling induction and applies to all support sizes. It does not replace the earlier weighted independence / positive-area high-support estimate, as nowhere dense sets may have positive measure. Earlier dense-open *sufficiency* follows immediately by finite translations; the nontrivial direction here is necessity from weak proper measurable coloring.

## 2. Local multisample circle richness

Throughout use planar Lebesgue measure and angular arclength measure (normalizing or not changes only constants). Write \(e(t)=(\cos t,\sin t)\).

**Lemma.** Let \(B\) be a nonempty bounded open root ball, and let \(J_1,\ldots,J_m\) be nonempty bounded open angular intervals of length less than \(2\pi\), with compact closures and pairwise nonparallel direction arcs: no direction in the closure of one is equal or antipodal to a direction in the closure of another. Let \(E_1,\ldots,E_m\subseteq\mathbb R^2\) be measurable sets having positive measure in every nonempty open subset of respective open neighborhoods \(V_i\), with
\[
\overline B+\{e(t):t\in\overline J_i\}\subset V_i.
\]
For a smooth nonnegative compactly supported function \(\varphi\) inside \(B\), not identically zero, the integral
\[
\int_{\mathbb R^2}\int_{J_1\times\cdots\times J_m}
\varphi(z)\prod_{i=1}^m1_{E_i}(z+e(t_i))\,dt_1\cdots dt_m\,dz
\tag{1}
\]
is positive. In particular a positive-measure set of roots \(z\in B\) have positive angular \(E_i\)-mass on every respective \(J_i\).

The same statement applies when \(V_i=U_i\), since by the definition of essential support every nonempty open subset of \(U_i\) has positive measure of \(A_i\): take a ball about a point in that open subset.

**Proof.** Write \(a_i=1_{E_i}\). For \(m=1\) choose a nonempty ball on which \(\varphi\) is bounded below by a positive constant. For every fixed \(t_1\in J_1\), its translate by \(e(t_1)\) is an open subset of \(V_1\) containing positive \(E_1\)-measure. Therefore \(\int\varphi(z)a_1(z+e(t_1))\,dz>0\), and its angular integral is positive by Fubini.

Suppose the claim proved for the first \(m-1\) intervals and sets with the same cutoff. In (1) make the root substitution \(y=z+e(t_m)\) and define the nonnegative function
\[
g(y)=\int_{J_1\times\cdots\times J_m}
\varphi(y-e(t_m))
\prod_{i<m} a_i(y-e(t_m)+e(t_i))\,dt_1\cdots dt_m .
\tag{2}
\]
Then the desired integral is \(\int a_m(y)g(y)\,dy\). Changing variables back shows
\[
\int g(y)\,dy = |J_m|
\int \int_{J_1\times\cdots\times J_{m-1}}
\varphi(z)\prod_{i<m}a_i(z+e(t_i))\,dt_1\cdots dt_{m-1}\,dz>0.
\]
It remains to show that \(g\) is continuous, and positive only in the target open \(V_m\).

The cutoff factor is uniformly continuous as a function of \(y\), uniformly in the angular variables, since \(\varphi\in C_c^\infty\). Each angular indicator factor in (2) varies continuously in \(L^1\) of the full angular product as \(y\) varies. For a fixed \(i<m\), consider the map
\[
(t_m,t_i)\longmapsto -e(t_m)+e(t_i).
\]
Its Jacobian magnitude is \(|\sin(t_i-t_m)|\), bounded away from zero by the compact pairwise nonparallel assumption. Its multiplicity is at most two on the indicated arcs: solving for a given nonzero vector amounts to intersection of two distinct unit circles; a zero vector requires equal, excluded directions. The intervals themselves have length less than one full period. Change of variables on finitely many local inverse patches (or the area formula) bounds the \(L^1(J_m\times J_i)\) norm of the translated difference by a constant times
\[
\int_K |a_i(y+h+v)-a_i(y+v)|\,dv
\]
on a fixed bounded image window \(K\). On a bounded neighborhood of \(y\), use a fixed compact cutoff of \(a_i\) which agrees with it on all these translates; the right side tends to zero by \(L^1\) translation continuity. The same bound for the full angular product follows by multiplying by the lengths of the other intervals. A telescoping product difference estimate, using \(0\le a_i\le1\) and bounded \(\varphi\), now proves continuity of \(g\) at each \(y\). This argument does not assume continuity or joint density properties of the original sets.

If \(g(y)>0\), some integrand in (2) is positive, so \(y-e(t_m)\in\operatorname{supp}\varphi\subset B\) for an indicated direction. Thus \(y\in V_m\) by the target inclusion, and by continuity there is a nonempty open neighborhood inside \(V_m\) on which \(g\) is bounded below positively. Since \(\int g>0\), at least one such neighborhood exists. The essential-support hypothesis for \(E_m\) then gives \(\int a_m g>0\). This completes the induction.

For the final statement, use Fubini in (1); for a fixed root the angular integrals factor as a product of the nonnegative masses on each \(J_i\). Its positive integral means a positive-measure set of roots have all masses positive.

Remark: Sampling many colors on one circle here is not assumed from one-point density or independence of the samples. The two-angle transverse change of variables gives the continuous conditional density needed at each induction step. Pairwise nonparallel arcs can be chosen in an arbitrarily small common visible arc as long as there are finitely many.

## 3. Availability at every point, independent of support regularity

The closed sets \(H_i=\{x:|A_i\cap B(x,r)|>0\text{ for every }r>0\}\) cover the plane. Indeed at each point if every hue were absent on a neighborhood, their finite intersection would be an open ball in which the a.e. partition has no hue. At any fixed \(p\), all labels outside \(I(p)\) are absent on a single small ball about \(p\), by finiteness. Thus that ball is colored only by \(I(p)\) a.e., even at boundary points of the supports.

Suppose contrary to (A) that for every \(i\in I(p)\) there is \(q_i\in U_i\) at unit distance from \(p\). Each such direction has an open arc of nearby directions with targets inside \(U_i\), by openness. Select pairwise nonparallel directions from these arcs (exclude finitely many directions at each choice), and then sufficiently small pairwise nonparallel arc intervals \(J_i\) with compact closures around the selections. Take a small root ball \(B\) around \(p\), with \(\overline B+e(\overline J_i)\subset U_i\) for each \(i\), and only hues \(I(p)\) a.e. in \(B\).

Apply the preceding lemma to \(E_i=A_i\), \(V_i=U_i\) and a nonzero nonnegative smooth root cutoff. A positive-measure set of roots \(z\in B\) have every hue \(i\in I(p)\) on positive angular measure of their unit circle. But for a.e. such \(z\), the root is a typical point of some hue \(j\in I(p)\) and a.e. directions on its circle land in the conull typical set by Fubini over root translations. Unit-distance properness of the typical set then forbids hue \(j\) on the circle a.e. This contradicts the positive angular masses. The same argument can use the zero monochromatic-energy property directly. Therefore (A) holds for every \(p\).

The exact-stratum conclusions follow immediately. For \(p\in\Omega_I\), \(q\in\Omega_J\) with \(I\subseteq J\) and \(|p-q|=1\), the unit neighbor \(q\) belongs to every \(U_i\) for \(i\in I=I(p)\), contrary to (A). Interchange \(p,q\) for the opposite inclusion. Thus any unit pair between open exact strata has incomparable support sets; in particular each stratum is independent, for any size.

A further direct rule useful below is that for any hue subset \(A\), any point \(p\) having a unit neighbor in \(U_A=\bigcap_{i\in A}U_i\) must have at least one support label outside \(A\): its available label in (A) cannot belong to \(A\). More generally all the interior-support hue lists at unit neighbors of \(p\) cannot together contain \(I(p)\); in particular cannot contain all \(k\) hues.

## 4. Dense-open regularization equivalence

Let \(S^1\) denote the geometric unit circle about zero. Each Minkowski sum \(U_i+S^1\) is open because it is a union of translates of the open set \(U_i\). Define the closed safe sets
\[
T_i=\mathbb R^2\setminus(U_i+S^1),\qquad K_i=H_i\cap T_i .
\]
By (A) the finitely many closed \(K_i\) cover the whole plane (we need not restrict first to exact open strata). Their interiors are
\[
D_i=\operatorname{int}K_i=U_i\cap\operatorname{int}T_i.
\]
Each \(D_i\) is open and unit-independent: if \(x,y\in D_i\) and \(|x-y|=1\), then \(y\in U_i\) and \(x\in U_i+S^1\), contrary to \(x\in T_i\). The \(K_i\) themselves are not asserted independent, because unit pairs on their boundaries may remain.

The union of the \(D_i\)'s is dense: a point outside the finitely many boundaries \(\partial K_i\) belongs to some \(K_i\) by coverage, hence to its interior. Each boundary of a closed set is closed nowhere dense; a finite union is nowhere dense. Thus \(\bigcup_iD_i\) is dense open (it may omit a positive-area nowhere-dense set).

If disjoint open color classes are desired, define
\[
D_i'=D_i\setminus\bigcup_{j<i}\overline{D_j}.
\]
They are open, pairwise disjoint and individually unit-independent. A point of \(\bigcup_iD_i\) outside the finitely many boundaries \(\partial D_j\) belongs to the earliest \(D_i\) which contains it and cannot lie in \(\overline{D_j}\) for an earlier \(j\), so lies in \(D_i'\). Boundaries of open sets are closed nowhere dense as well. Therefore \(\bigcup_iD_i'\) is still dense open.

Conversely, suppose there are \(k\) open unit-independent sets with dense union \(D\). For each finite unit-distance graph placement \(v_1,\ldots,v_n\), each \(D-v_j\) is dense open, so their intersection is dense and nonempty. Choose a common translation in that intersection. The finite graph is then properly \(k\)-colored by selecting one covering set for each vertex. Since every finite unit-distance graph is thus \(k\)-colorable, the ordinary unit-distance graph of the plane is \(k\)-colorable by finite-constraint compactness. In the other direction, use the OpenAI ordinary-to-weak measurable transfer and the construction just proved.

This gives an equivalence of ordinary proper coloring with dense-open partial coloring, including a version with disjoint open color sets, but not with a full open-set cover or a regular map coloring. No a.e. coverage of the new open sets is asserted; one cannot simply apply weak-coloring transition lemmas to the omitted set.

## 5. High interior support cap via annuli

Suppose an open simultaneous support region
\[
U_A=\bigcap_{i\in A}U_i
\]
is nonempty with \(|A|\ge k-2\). Use \(k\ge3\) (the argument works in the nonvacuous cases). Its unit neighborhood \(W=U_A+S^1\) is open. For every \(p\in W\) and \(i\in A\), some unit neighbor is in \(U_A\subset U_i\); therefore \(p\notin T_i\), and \(p\notin D_i\). It follows that on \(W\) the dense-open partial coloring from Section 4 uses only the at most two labels outside \(A\).

Choose a ball \(B(x,\rho)\subset U_A\), with \(0<\rho<1\). The open annulus
\[
\{y:1-\rho<|y-x|<1+\rho\}
\]
lies inside \(W\): take \(b=x+(|y-x|-1)(y-x)/|y-x|\) inside the ball, at distance one from \(y\).

Every such annulus contains an odd unit-distance cycle. An explicit sequence is \(q_n=6n+1\) odd, \(p_n=n\), with \(\gcd(p_n,q_n)=1\). Put
\[
r_n=\frac1{2\sin(\pi p_n/q_n)}.
\]
Since \(p_n/q_n\to1/6\) from below, \(r_n\to1\) from above. For sufficiently large \(n\), \(r_n\) is in the annular radius interval. The \(q_n\) points
\[
x+r_n e(2\pi j p_n/q_n),\qquad j=0,\ldots,q_n-1,
\]
are distinct by coprimality, and successive chords, including last to first, have length one by construction. Thus they form an odd cycle (extra edges do not matter).

This finite cycle, lying in the open annulus, stays inside \(W\) under every sufficiently small common translation. The sets of translations placing each vertex within the dense open union \(\bigcup_iD_i\) are dense open; their finite intersection meets that small translation ball. The translated cycle is consequently covered only by the at most two independent hue sets outside \(A\). That would give a proper two-coloring of an odd cycle, impossible. This proves (B).

Finally, for \(k\ge3\) and \(L_{k-2}=\{p:|I(p)|\ge k-2\}\),
\[
L_{k-2}=\bigcup_{|A|=k-2}\bigcap_{i\in A}H_i.
\]
Each intersection is closed and has interior \(\bigcap_{i\in A}U_i\) by finiteness, which is empty by (B). Hence it is nowhere dense. A finite union is nowhere dense. For \(k=6\), the complement \(O_3\) of this closed \(L_4\) is open, dense, and exactly the set of points locally using at most three hues a.e. This strengthens the previous positive-area statement on \(O_4\), but in a different, topological sense; the complement of a nowhere-dense set need not have any prescribed area fraction.

## 6. Complementary interior supports and remaining bridge

For any two label sets \(A,B\) with \(A\cup B=[k]\), the unit neighborhoods \(U_A+S^1\) and \(U_B+S^1\) are disjoint. Indeed a point in both would have, among its unit neighbors, an interior-support point of each hue in \(A\cup B\), contrary to (A). This also follows from exclusion of every regularized \(D_i\) on a nonempty open intersection. In particular any \(x\in U_A,y\in U_B\) must satisfy \(|x-y|>2\): if the distance is at most two, their unit circles intersect (including coincident centers or tangency), making such a forbidden common unit-neighbor point. For six colors and \(|A|=|B|=3\), this is a general complementary interior-support triangle-label separation. These are *interior spatial support* points, not the earlier transition/common-exclusion continuum witnesses at potentially boundary points.

As it now stands, the theorem reduces arbitrary six-colorability to six open independent sets with dense union, and constrains the original weak coloring's dense open part to use at most three hues locally. For example if there were no open patch using at most two hues, then \(O_3\) would be a disjoint union of the twenty exact triple strata, each independent by Section 3, hence with connected components of diameter at most one. Complementary triple strata would also satisfy the separation above. But existence of a small-support patch does not itself contradict six-colorability, and there is no established local finiteness or polygonal approximation of the open color boundaries. The nowhere-dense omitted set for a regularized dense-open coloring can have positive measure and complicated topology. Consequently the known polygonal/regular map-type seven-color theorems and the earlier weak-measurable three-hue complementary-curve theorem cannot simply be applied to it. Establishing that missing bridge, or constructing a dense-open proper six-coloring, remains unresolved.

*AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.*
