# Transition-direction cone lemma and invisible-source checkpoint

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

Contains one exact transition lemma, one broader sufficient hypothesis for the annular mixed-anchor results, and a concrete negative example delimiting the invisible-kernel route. No global result or continuous-loop existence from isolated cyclic centers is asserted.

## 1. Setup

Use the closure-respecting regularization of a hypothetical proper six-coloring: disjoint open unit-independent \(V_i\) with dense union and \(H_i=\overline{V_i}\), realized as exact essential supports of a weak measurable extension with color indicators \(a_i\). Open-to-closure exclusion states that no \(x\in V_i,y\in H_i\) are unit apart.

The global transition graph \(\Gamma_p\) has edge \(ij\) iff for every sufficiently small ball \(B\) about \(p\),
\[
\limsup_{h\to0,\ h\ne0}D_{ij}(B,h)/|h|>0,
\quad
D_{ij}(B,h)=|\{x\in B:\{c(x),c(x+h)\}=\{i,j\}\}|.
\]
This is the prior OpenAI weak measurable transition definition. Null modifications are immaterial for a fixed shift. We use that the measurable hue-\(i\) class lies in \(H_i\) almost everywhere, and \(H_i=\overline{V_i}\).

## 2. Transition edges force every projective direction of actual open-hue differences

**Lemma.** If \(ij\in\Gamma_p\), then in every neighborhood of \(p\) and for every nonempty open double cone of directions, there exist \(x\in V_i,y\in V_j\) in that neighborhood such that the nonzero difference \(x-y\) has a direction in the cone. Equivalently the projective directions realized by cross differences in any sufficiently small neighborhood have dense union in the projective circle. This does NOT assert that any prescribed exact direction, length, or simultaneous triple of differences is realized.

Proof by contradiction. Rotate coordinates so an asserted missing open double cone contains the positive and negative vertical directions, and take a smaller closed ball around \(p\) inside the neighborhood. The cone exclusion for actual open hues implies a uniform bound
\[
|x_2-y_2|\le M|x_1-y_1|
\tag{1}
\]
for all cross-hue points \(x\in H_i,y\in H_j\) in that smaller closed ball. This follows by approximating each support point by open-hue points in the original neighborhood and passing to the limit; the complement of a double cone about vertical is contained in a bound of this form, shrinking the cone if needed. Equal points also satisfy (1).

Let \(B_0\) be a still smaller ball about \(p\) and \(K\) a fixed closed ball within the region of (1) containing both \(B_0\) and its sufficiently small shifts. Define the compact planar support restrictions \(P^*_{i}=H_i\cap K\) and \(P^*_{j}=H_j\cap K\). Let \(P_j\) denote the compact horizontal projection of \(P^*_j\), and let \(E_i\) be the Lebesgue measurable set of horizontal coordinates \(s\) where the hue-\(i\) indicator restricted to \(K\) has a vertical fiber of positive one-dimensional Lebesgue measure. Fubini permits the fiber definition up to null sets, with the actual class contained in \(H_i\) on almost every fiber up to one-dimensional null sets. If \(s\in P_j\), choose a point of \(P^*_j\) with horizontal coordinate \(s\). By (1), every point of \(P^*_i\) in the same vertical fiber has the identical vertical coordinate, so the \(i\)-fiber has measure zero. Thus \(E_i\cap P_j\) is null.

For \(h=(h_1,h_2)\) sufficiently small, consider the one-way transition \(c(x)=i,c(x+h)=j\), \(x\in B_0\). Except on a null set obtained from the support containment and its translate, such pairs satisfy \(x\in P^*_i,x+h\in P^*_j\). Their horizontal coordinate \(s\) lies in \(E_i\cap(P_j-h_1)\) on the positive-measure fibers. For any such \(s\), fix any point of \(P^*_j\) projecting to \(s+h_1\). By (1), the entire vertical fiber of \(P^*_i\) at \(s\) lies in an interval of length at most \(2M|h_1|\) about that point's vertical coordinate. Hence the one-way transition area is at most
\[
2M|h_1|\,|E_i\cap(P_j-h_1)|.
\]
Since \(P_j\) is compact of finite one-dimensional measure, L¹-translation continuity of its indicator gives
\[
|E_i\cap(P_j-h_1)|\le |E_i\cap P_j|+\|1_{P_j}(\cdot+h_1)-1_{P_j}\|_1=o(1)
\]
as \(h_1\to0\). If \(h_1=0\), the vertical fiber bound is zero directly. Thus this area is \(o(|h|)\), uniformly over all shift directions as \(h\to0\); the bound uses only \(|h_1|\le|h|\) and the uniform small-translation L¹ modulus. Interchange \(i,j\) for the reverse transition. The total \(D_{ij}(B_0,h)=o(|h|)\) contradicts \(ij\in\Gamma_p\). This proves the lemma.

This is a directional strengthening of the local cone obstruction used in the earlier nonstraddling proof. It does not infer a nondegenerate interface continuum from the order-\(|h|\) transition volume.

**Geometric consequence.** Let \(p\) have transition edge \(ij\), and \(q\) be any point of the unit circle about \(p\). In every sufficiently small neighborhood of \(q\) there exists a point outside \(H_i\cup H_j\) with an open neighborhood outside both. Indeed use the lemma at \(p\) with a narrow double cone around the direction perpendicular to \(q-p\), choosing distinct actual open-hue points \(x\in V_i,y\in V_j\) arbitrarily close to \(p\). Their true unit-circle intersections are at midpoint \((x+y)/2\) plus or minus \(\sqrt{1-|x-y|^2/4}J(x-y)/|x-y|\). The indicated cone and small centers guarantee one intersection near \(q\). As it is unit distance from actual open-hue points, it is outside both closed supports, an open condition. In particular \(H_i\cap H_j\) cannot give an exact pair support neighborhood at any unit partner of a center with this transition edge.

For an exact-three transition triangle center \(p\), let \(A\) be its three source hues and \(B\) the complement. At any \(q\) on the unit circle about \(p\) where the exact CLOSED support list contains at most two of the source hues, every sufficiently small neighborhood of \(q\) contains an open B-only patch. By closedness all the absent source supports are absent in a fixed neighborhood. If there are two remaining source hues, use their transition edge at \(p\) and the preceding true intersection construction to exclude both within that neighborhood. If one remains, use a unit circle of an actual open source-hue point approaching \(p\): its nearby points on that circle escape the corresponding support, and all other source supports already absent locally. If none remains the neighborhood itself is B-only. In each case the conclusion is an open patch disjoint from the entire three source supports. This is an actual local geometric patch, not merely an angular trace statement.

However it gives density of such B-only patches near the indicated circle points, NOT connectivity between patches or a continuous B-only substitute loop. The two centers realizing a given transition-direction cone may lie in tiny unrelated open-hue components; their forbidden circle strips may not connect with those chosen for neighboring angular patches. For gluing along a whole interval having one possible source hue, a connected source-support component joining the chosen centers would suffice by straddling. The transition-direction lemma does not supply that component. Simultaneous three-center directional choices are also not implied by pairwise cone realization (local alternating vertical stripes of three colors are an elementary obstruction to three distinct colors at three vertices with a prescribed same-horizontal-coordinate side, even though each adjacent transition pair can realize projective cones approximately).

## 3. Broader sufficient source for annular anchor arguments

For a source triple \(A\), define its maximal A-only open region
\[
D_A=\mathbb R^2\setminus\bigcup_{i\notin A}H_i,\qquad
K_A=\{p\in D_A:S(p)\cap D_A=\varnothing\}.
\]
Here \(S(p)\) is the unit circumference centered at \(p\). The set \(K_A\) is relatively closed in \(D_A\) since the visible region is open. Every exact-three transition triangle center of palette \(A\) lies in \(K_A\), by the previous local three-hue forest theorem: otherwise it would lie in the visible part of \(D_A\) with a cyclic transition graph.

The one-sided annular mixed-anchor source need not be an actual common source-triple support continuum. Let \(C\subset K_A\) be any nondegenerate compact connected set not contained in a unit circle. For each \(p\in C\), all distances from \(p\) to \(C\) are strictly below one: the continuous distance image contains zero and cannot contain one, since \(p\) invisible within \(D_A\) and \(C\subset D_A\). In particular \(\operatorname{diam} C<1\) by compactness and pairwise strictness.

For its open straddling set \(W(C)=\{z:\exists x,y\in C,\ |z-x|<1<|z-y|\}\), connectedness gives a unit partner \(c\in C\) for each \(z\in W(C)\). Such \(z\notin D_A\) because \(c\) is invisible there. Since every \(V_i\), \(i\in A\), is contained in \(D_A\) (an open class is disjoint from the closures of all disjoint open classes), the open set \(W(C)\) misses all these \(V_i\) and thus all \(H_i\), \(i\in A\). Therefore it is a B-only open region.

For every direction \(u\) from \(p\), choose \(c\in C\) with \(|p+u-c|\ne1\), possible since \(C\) is not contained in any unit circle. The strict sign and the point \(p\) give the required opposite one-sided radial straddling strip on an angular patch. Both signs glue at radius one by strict opposite witnesses. For any \(c\ne p\in C\), the directions \(\cos t>|c-p|/2\) toward it give an outward interval of width \(2\arccos(|c-p|/2)>2\pi/3\). Thus the exact smooth radial outward-bump construction from the independently checked annular anchoring proof applies, giving arbitrarily close B-only loops with mean forward successor smaller than \(\pi/3\) in angular units (six-step displacement strictly less than a turn). Since \(p\in D_A\), all B supports absent with positive margin, so the small invisible-core guard applies. The mixed, separated-alternative and edge-specific cyclic-anchor results apply exactly as before, though the source set \(C\) need not carry actual three common supports or itself be a cycle locus.

In particular if \(K_A\) contains an open ball then there is a whole B-only open round annulus about a point of the ball: every point of the thin annulus has a unit partner in the invisible ball, so is outside \(D_A\), and the annulus is open and excludes the source open hues. This is a sufficient condition, not a necessity.

## 4. Isolated invisible cyclic centers are possible locally — failed-route counterexample

The implication "exact-three transition cycle \(\Rightarrow\) nondegenerate connected subset of invisible kernel" does NOT follow from local three-colorability of an open domain, even with a perfectly regular triple star.

Let \(D\) be the union of a sufficiently small open central disk of radius \(\epsilon<1/10\) and three narrow outward open radial wedges
\[
\{r w:1<r<1+\delta,\ \angle(w,w_j)<\beta\},
\]
where \(\delta>2\epsilon\) is small (say \(\delta=0.15,\epsilon=0.05,\beta=0.1\)), and the directions \(w_j\) are spaced by \(120^\circ\). Color the central disk by three angular sectors of width \(120^\circ\), giving each wedge the same hue as the central sector whose midpoint direction is opposite \(w_j\). Assign the sector boundary rays arbitrarily to one of their neighboring hues (and the center arbitrarily); the diameter of the whole central disk is \(<1\).

For any central point \(x\ne0\) of the same hue as an outer wedge, its angle from that wedge's direction \(w\) is greater than \(90^\circ\), since the source sector half-width is \(60^\circ\) and \(\beta<30^\circ\). Hence \(x\cdot w<0\); for \(r>1\), \(|r w-x|^2=r^2+|x|^2-2r x\cdot w>1\). The same inequality is strict also for \(x=0\). Each single outer wedge has diameter less than one for these numerical parameters (radial spread \(\delta\) and angular chord contribution at most \(2(1+\delta)\sin\beta\), whose sum is \(<1\)). Different wedges carry different hues. Thus this is a proper ordinary three-coloring of the open domain \(D\).

The point \(p=0\) is invisible: the central disk lies inside radius one and all outer wedges strictly outside, so \(S(0)\cap D=\varnothing\). Each nonzero \(x\) in the central disk has a unit partner in \(D\). Among \(w_1,w_2,w_3\) some satisfies \(w_j\cdot x\ge|x|/2\). With \(s=w_j\cdot x\), the positive root
\[
r=s+\sqrt{1-|x|^2+s^2}
\]
satisfies \(|rw_j-x|=1\). Since \(s\ge|x|/2>|x|^2/2\) and \(s<1\), squaring \(1-s\) shows \(r>1\); also \(r\le1+|x|<1+\delta\). Thus \(r w_j\) belongs to its open outer wedge. The central point is therefore an ISOLATED invisible point. Its local transition graph is the full triangle: each pair of sector hues has a common straight boundary ray through the center, yielding transition area bounded below by a positive constant times \(|h|\) for transverse shifts in every small ball. All three open hue supports meet the center.

This is a local three-colorable domain, not a global six-coloring or a counterexample to any annular mixed-anchor theorem. It proves that the hoped-for invisible-kernel continuum is not a formal consequence of the exact-three transition triangle and local three-colorability alone; a genuinely global geometric argument is required.

## 5. Remaining obstruction

The transition direction lemma supplies real open B-only patches even from transition edges without known connective interfaces. But it does not align the patches along a common enclosing curve. The broader invisible-continuum branch yields the strong edge-specific cyclic-anchor theorems when available, while the example rules out one naive way of forcing that branch. No full six-color contradiction or proof that every exact-three cyclic or charged anchor is a genuine three-edge star is asserted. The unresolved alternatives include isolated invisible cyclic points, high-support cyclic anchors, and recurrence of mixed-palette types without the required genuine forbidden-distance witnesses.

**Dependency clarification for the invisible-continuum branch.** The complementary continuum gap used in the separated mixed-anchor alternative also holds for this broader source. Let \(C\subset K_A\) be nondegenerate connected and not contained in a unit circle, and \(F\subset\bigcap_{i\notin A}H_i\) any nondegenerate connected continuum of the complementary triple. We proved \(W(C)\) excludes all source supports, while \(W(F)\) excludes all complementary supports; hence these open sets are disjoint. If \(p\in C,q\in F\) had \(0<|p-q|<2\), their two unit circles have two distinct transverse intersections. At each intersection \(z\), the fact \(C\not\subset S(z)\) supplies a strict witness and a one-sided open polar straddling strip for \(W(C)\) along \(S(p)\). The nondegenerate \(F\) can be wholly contained in at most one unit circle, so at at least one of the two intersections \(F\not\subset S(z)\) as well, giving a corresponding strip along \(S(q)\). By transversality the two signed radial distance functions have independent gradients there, and both required strict signs occur simultaneously arbitrarily near the intersection. This contradicts \(W(C)\cap W(F)=\varnothing\). A common point (\(p=q\)) would give the same contradiction by choosing another sufficiently near point of nondegenerate connected \(C\). Thus every cross distance is at least two. For a near-unit radial disk \(Q\) about \(p\in C\) of maximum radius \(<2\), it follows that no nondegenerate complementary common triple continuum can be contained in \(Q\). Hence if a complementary pair component there contains a nondegenerate common third-support continuum it must be genuinely mixed (third hue from \(A\)), just as in the earlier separated-anchor alternative. This proof uses exclusion from \(W(C)\), not membership of \(C\) in three common source supports.
