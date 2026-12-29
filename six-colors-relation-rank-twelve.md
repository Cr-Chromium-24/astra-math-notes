# Two independent safe loops give an unbounded two-basis extension and relation rank twelve

Research manuscript, 29 December 2026. Two independent proof reviews passed: [first](six-colors-relation-rank-twelve-cold1.md), [second](six-colors-relation-rank-twelve-cold2.md). The supplementary §5 is independent of the main theorem and checked in the [flex review](opposite-flex-sum-and-dense-one-defect-cold2.md) and second review. This is a simpler and more general mechanism than the earlier two-row safe-set extension: the latter is a special case of the new unbounded theorem, with no need for its planar lattice-zonotope classification. Combining the new mechanism with the already independently reviewed rank-eight Haar quotient extension gives an unconditional universal ordinary six-colour bound for actual finite integer relation rank at most twelve, not just eleven.

## 1. Concrete continuous safe loops

Use the actual robust 23-direction wave palette, its verified safe rectangle Q, and its exact completed safe graph from `wave-full-safe-two-sum-and-two-relation.md` §1. Work in normalized coordinates p=x/W, z=y/(3/2), with period lattice
\[
 \Lambda=\mathbb Z(1,1/2)+\mathbb Z(0,1),
\]
and normalized horizontal parameter \(a=1-G(1/4)/W>17/36\). Its Q rectangle has representatives [-a,a] times [1/3,2/3]. The completed curve in physical coordinates (x,s), s in [1/4,1/2], horizontal coordinate in [r_min(s),r_max(s)], was proved safe pointwise including the jump and both endpoints. In normalized coordinates its two endpoints are
\[
 (1-a,1/6)\quad\hbox{at }s=1/4,\qquad (a,1/3)\quad\hbox{at }s=1/2.
\]
The curve is connected and admits a continuous parameterized polygonal path between these endpoints. Indeed each continuous part of the piecewise-linear profile supplies its graph; its sole possible jump is completed by the safe horizontal segment. No jump discontinuity remains in the path.

Define a continuous lifted path \(\gamma_-(t)\), \(0\le t\le1\), as follows:
1. Start at the Q corner \((-a,2/3)\).
2. Move within the closed rectangle Q to the corner \((a,1/3)\) by any continuous path, for example the straight diagonal.
3. Follow the completed curve in the reverse direction to \((1-a,1/6)\).

Every projected point on this path is SAFE for every colour of the actual wave palette. This includes both endpoints and the actual wave jump, because the earlier strict within-tile/adjacent-column proof already verified the completed graph. The lifted endpoint difference is
\[
 \gamma_-(1)-\gamma_-(0)=(1,-1/2)=e_-\in\Lambda.
\]
Thus it projects to a closed loop on the colour torus. Vertically reflecting this entire lifted path defines a second safe loop \(\gamma_+\), whose endpoint difference is
\[
 e_+=(1,1/2)\in\Lambda.
\]
The vertical reflection preserves the period lattice and the actual safe set S. The two vectors \(e_-,e_+\) are linearly independent over the reals, and indeed form an integer basis of the skew period lattice: their difference is (0,1). In the product coordinates (p,z-p/2) they are respectively (1,-1),(1,0).

For use on the entire real parameter line, extend each path by
\[
 \gamma_\pm(t+n)=\gamma_\pm(t)+n e_\pm,\quad
 0\le t\le1,\quad n\in\mathbb Z.
\]
The endpoint equality makes these extensions well-defined and continuous, with projected values still on the same safe loops. Equivalently
\[
 \gamma_\pm(t)=t e_\pm+\eta_\pm(t)
\]
where \(\eta_\pm\) is a continuous bounded one-periodic real two-vector function. This bounded-lift formulation permits a direct Brouwer fixed-point proof below; it is also exactly the two independent torus homology classes.

## 2. Arbitrarily many projected relations with two disjoint rational bases

**Theorem 1.** Let R be any integral d-by-n matrix of full rational row rank d, of any finite d. Assume its rational column matroid has two disjoint bases B-,B+ (each d columns). For any target \(b\in T^d\), with T the actual robust wave colour torus, there are safe shifts \(v_i\in S\) for every column satisfying \(Rv=b\) in \(T^d\). The target need not be physical, and no binary rank assumption is made.

Proof: assign every nonbasis variable, if any, an arbitrary safe value (e.g. a Q point), and subtract its contribution from the target. It suffices to solve with the two disjoint rational bases. Choose any real lift \(y\in(\mathbb R^2)^d\) of this target. Parameterize each variable in B- by the loop \(\gamma_-\) and each variable in B+ by \(\gamma_+\). Form the continuous lifted map
\[
 F:\mathbb R^{2d}\to(\mathbb R^2)^d,\qquad
 F(t)=\sum_{i\in B_-} R_i\,\gamma_-(t_i)
       +\sum_{j\in B_+} R_j\,\gamma_+(t_j),
\]
where each integral column R_i multiplies a two-vector rowwise. Its projection is exactly the matrix equation with safe torus variables. By the bounded-lift representation above,
\[
 F(t)=L t+E(t)
\]
with a bounded continuous vector function E, and linear map L formed by the R_i columns tensored with e- or e+ in their respective basis sets.

This real square matrix L is invertible. Apply on every output row the same two-dimensional real change of coordinates sending e- and e+ to the two standard basis vectors. In these coordinates the reordered matrix L is the block diagonal pair \(R_{B_-},R_{B_+}\), both full rank d by their rational-basis property. No determinant-one condition is needed.

Now consider the continuous map
\[
 t\longmapsto L^{-1}(y-E(t)).
\]
It maps a sufficiently large closed ball centred at \(L^{-1}y\) into itself, since E is bounded. By the Brouwer fixed-point theorem, it has a fixed point t. At that t, \(F(t)=y\) as a REAL lifted equality, stronger than necessary. Projecting into the torus gives exactly the desired target with every selected variable on its safe loop. The initial arbitrary nonbasis assignments are included unchanged. For d=0 merely choose arbitrary safe values. This proves the theorem.

This argument is genuinely unbounded in relation rank; in particular the prior two-relation theorem with two disjoint rational bases is a strict special case. No flatness estimate, finite zonotope classification, probability, p-adic analysis, or numerical sampling is needed for Theorem 1. The only standard external topological ingredient is Brouwer's fixed-point theorem (equivalently the nonzero-degree surjectivity of a torus map homotopic to its invertible integer linear part).

## 3. Pure rational two-basis absorption budget

Return to an actual finite unoriented unit direction menu S0, its generated torsion-free abelian group G, and its full actual integer relation lattice. Let F be any actual subset (not necessarily a rational flat) and let E=S0\F. Let s_F be the integer relation rank of F, s the total rank, and d=s-s_F the projected rank. The projected integer relation lattice is the actual quotient of full relations by those supported on F, not a primitively saturated approximation. Choose an integer basis giving a full-row-rank matrix R on E. Absorbing any actual subset of outside directions into F projects this lattice to the remaining columns; the new rational rank is exactly the rank of the restricted column matrix, as proved previously.

**Corollary 1.** If
\[
 |F|+2d\le23,
\]
then the entire actual menu has an ordinary six-colouring, with no bound on d.

Indeed try to pack two disjoint full rational bases of R. If possible, stop. Otherwise by the classical matroid union formula for two copies of the rational column matroid, there exists X⊆E with
\[
 |E\setminus X|+2r_Q(X)<2d.
\]
Absorb all actual directions of E\X into the physical core. Their cost in core size is strictly smaller than twice the rational rank drop \(d-r_Q(X)\). Thus the quantity \(|F|+2d\) strictly decreases by at least one, remains <=23, and d decreases. Repeat until two bases exist or d=0. This terminates after finitely many rank decreases. Importantly no phase palette or variable assignment has yet been chosen; all absorptions are actual physical directions before solving, so there is no late-absorption issue.

Choose now the verified actual 23-direction robust wave palette of the final core. Its directions are all coloured by the ordinary physical coordinate map to the wave torus. The outside variables need to satisfy the projected actual integer equations with the targets given by the negatives of the fixed core contributions. If d>0 solve these arbitrary torus targets by Theorem 1; if d=0 assign arbitrary safe shifts. The actual core-supported relations already hold physically, and the chosen quotient basis generates all other actual relations, so the assignment defines an additive homomorphism G→T. A single common generic torus translation avoids the null seams for the countable image of G. The wave colouring of the torus then gives a proper six-colouring for all these directions in each G-coset, and hence for every finite graph with the given menu. (For arbitrary infinite cosets choose a colouring separately, or use graph compactness.) All safe classes are safe off the seams by the earlier exact geometry.

Even if the core contains dependent directions or was chosen by a nonphysical matroid criterion, the palette is constructed from its actual physical directions. Nothing is assumed about general extension of unrelated ordinary six-colourings.

## 4. Universal relation-rank-twelve theorem

**Theorem 2.** Every finite menu of distinct unoriented actual planar unit directions with integer relation rank
\[
 s=N-\dim_{\mathbb Q}\operatorname{span}_{\mathbb Q} S0\le12
\]
is ordinarily six-colourable. There is no direction-count bound N. Consequently any finite planar unit-distance graph requiring seven colours must have at least 13 independent actual integer direction relations, and (by the separate earlier 23-direction theorem) at least 24 distinct unoriented directions.

We use the already reviewed six-direction three-band theorem and half-character lift for s<=6, and the exact matroid-flat reduction from `six-colors-relation-rank-eleven.md` §§1–3. Recall that for s>=7 the reduction either already gives a six-band character, or reaches a rational flat F satisfying
\[
 s_F=|F|-r_F\ge7,\qquad r_F+k\le s-3,
\]
where r_F is its actual rational span dimension, k is the binary column rank of the projected full relation lattice on its outside set, and d=s-s_F is that lattice's rational rank. In particular \(0\le k\le d\le s-7\le5\). These ranks are exact, from the actual primitive full relation lattice and its projection, not abstract replacement relations. We do not repeat the earlier flexible half-character and matroid-intersection proof here.

There are now TWO available physical absorption budgets:
* Pure rational Corollary 1 above: \(|F|+2d\le23\), no rank restriction on d.
* The independently reviewed robust Haar refinement, `physical-doubling-horizontal-haar-extension.md` §2 and its Corollary 2: \(|F|+d+2k\le23\) and \(d\le8\). The latter rank condition certainly holds here.

Compute their smaller value exactly:
\[
\begin{aligned}
 |F|+\min(2d,d+2k)
 &=s+r_F+\min(d,2k)\\
 &\le 2s-3-k+\min(d,2k)\\
 &=2s-3+\min(k,d-k)\\
 &\le 2s-3+\lfloor d/2\rfloor\\
 &\le 2s-3+\lfloor (s-7)/2\rfloor.
\end{aligned}
\]
For all integers 7<=s<=12 the last expression is at most \(24-3+\lfloor5/2\rfloor=23\). In particular the formerly difficult s=12 projected ranks k=4,5 are now automatically covered by the pure rational budget, independent of any binary packing shortage or two-row defect. Choose whichever budget is smaller; it satisfies its exact hypotheses. Both constructions finish the menu, proving the theorem.

This is an unconditional new universal direction-relation bound, with no unresolved near-packing cases, but it is not a proof of ordinary six-colourability of the entire plane. It improves the previous universal bound eleven to twelve. It does not automatically give s=13, because the same estimate for s=13 is 26, beyond the 23-direction actual core palette guarantee. It likewise does not assert a six-band character for s>6: the new torus construction is an ordinary six-colouring.

## 5. A supplementary loop observation for future work

The newly derived flexible doubled sets F± from `opposite-flex-sum-and-dense-one-defect.md` also contain safe-root-flexible loops with the same independent homology directions. The V+ rectangle has endpoints (-1+h/2,2/3) at lower left and (-h/2,5/6) at upper right. Follow a diagonal from the former to the latter, then the K+ graph from p=-h/2,z=-1/6 (lifted by vertical +1) to p=h/2,z=+1/6 (same lift). Its lifted endpoint is (h/2,7/6), whose difference from the start is (1,1/2). The V- loop follows from the upper-left (-1+h/2,4/3) to lower-right (-h/2,7/6), then the K- graph lifted by vertical +1 from z=+1/6 to z=-1/6; endpoint (h/2,5/6), difference (1,-1/2). Every point on each is verified to have two safe roots differing by its corresponding t±, from the earlier F proof. Therefore two disjoint full-rank rational bases can be assigned directly to F- and F+ loops and solve arbitrary doubled row targets by the same Brouwer argument. This supplementary observation is not needed at all for Theorems 1–2, whose proof uses the simpler S loops in the undoubled system. It does not by itself reduce the budget further when the rational ranks of the two preset binary bases are less than d.
