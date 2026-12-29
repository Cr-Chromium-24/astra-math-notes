# Sparse rational direction density forces a six-band character; stable loop palettes give relation rank thirteen

Research manuscript, 29 December 2026. Developed with GPT-6.2 Astra Ultra. Two independent proof reviews passed: [first](six-colors-relation-rank-thirteen-cold1.md), [second](six-colors-relation-rank-thirteen-cold2.md). Not peer-reviewed. This argument uses the previously double-reviewed six-direction three-band theorem/half-character lift, the matroid-flat flexible half-shift reduction, the robust 23-direction wave palette, and the just-double-reviewed unbounded two-rational-bases safe-loop theorem. It does not use the dense one-defect probability estimates or a new computational search.

**Precise prior inputs.** See [actual half-character lift](six-colors-relation-rank-six.md), [six-band base through rank six](six-colors-relation-rank-seven.md), [two-relation three-band theorem](five-unit-directions.md), [six-direction theorem without triangles](six-unit-directions-without-triangle.md) and [with triangles](six-unit-directions-containing-triangle.md), [actual matroid-flat/flexible half-shift reduction](six-colors-relation-rank-eleven.md), [23-direction palette](six-colors-23-unit-directions.md), [robust wave palette](robust-23-wave-torus-flexibility.md), [completed safe graph](wave-full-safe-two-sum-and-two-relation.md), and [rank-twelve two-loop extension](six-colors-relation-rank-twelve.md). The six-direction input inherits the explicit Wang–Xue [arXiv:2612.28987v1, Theorem 1.1](https://arxiv.org/html/2612.28987v1) three-dimensional symmetric-flatness result; this external proof is cited, not independently reproved here. The finite direction problem is discussed by [Eng et al., arXiv:2511.10813v1](https://arxiv.org/abs/2511.10813v1).

## 1. A hereditary density condition for a six-band character

For a finite menu S of distinct unoriented actual planar unit directions, orient each vector once. For any subset A define \(r_A=\dim_{\mathbb Q}\operatorname{span}_{\mathbb Q}(A)\), \(s_A=|A|-r_A\). The choice of orientations does not change these numbers or the property of having a six-band character. A six-band character is an additive map from the actual generated abelian group into the circle which maps every listed direction into the closed safe band [1/6,5/6] modulo one.

**Theorem 1 (hereditary density).** If EVERY subset A of S satisfies
\[
 |A|-2r_A=s_A-r_A\le2,
\]
then S admits a six-band character, with no bound on its number of directions or integer relation rank.

Proof by strong induction on the relation rank \(s=s_S\). For \(s\le6\), the already established actual six-direction three-band theorem and original half-character lift give a six-band character. More generally one can use the preceding rank-at-most-two three-band theorem on an appropriate column basis; no additional argument is needed for the base cases.

For \(s\ge7\), form the same two matroids as in the previous rank-eleven proof: the binary column matroid C of the primitive full actual relation lattice reduced mod2, of rank s, and the rational matroid of the actual directions. If they have a common independent set of size s-2, extend it to a binary column basis of s directions. Its actual relation rank is at most two, so it has a three-band character and the original half-character lift solves the full menu.

Otherwise the already established exact matroid-intersection reduction gives an actual rational flat F with
\[
 r_F+k\le s-3,
\]
where k is the binary column rank of the outside columns of the full relation matrix. The hereditary density hypothesis now gives immediately
\[
 s_F\le r_F+2\le s-1-k<s.
\]
Thus F has a six-band character by the strong induction hypothesis: it inherits the same density condition on every subset. This is true even when its own relation rank exceeds six. No ordinary six-colouring is substituted for the required six-band character.

Apply the flexible half-shift lemma of the previous proof. If a basis of the outside binary column span is rationally independent modulo \(\operatorname{span}_{\mathbb Q}F\), the full menu has a six-band character. Otherwise the exact same matroid-intersection argument enlarges the rational flat to F', with
\[
r_{F'}+k'\le r_F+k-1,
\]
and strictly smaller k'. The hereditary density bound applies again, so \(s_{F'}\le r_{F'}+2<s\), and the new core again has a six-band character by induction. Continue the flexible-half-shift stage with this enlarged core. Since k strictly decreases whenever the test fails and rank zero always passes, the process terminates in a full six-band character. One cannot reach F=S while this invariant holds: its own density would force \(s\le r_S+2\le s-1\). This completes the induction.

This is a new unbounded six-band sufficient condition expressed solely in actual rational direction dependence. It is strictly different from a universal relation-rank bound. Matroid independence and relation rank in the proof refer to the actual unit vectors and their primitive full relation lattice, not merely arbitrary abstract row coefficients.

## 2. Every six-band character admits a stable two-loop palette

The previous wave palette already has two independent safe loops and an arbitrary-target extension for projected relation matrices with two disjoint rational bases. To use this extension inductively one also needs to put the alternative six-band construction into a torus palette with the SAME useful loop property. The following simple explicit construction does this.

On the product torus \(\mathbb R^2/\mathbb Z^2\) define six colours, away from their null seams, by
\[
 c(x,y)=\lfloor6x\rfloor+3\lfloor2y\rfloor\pmod6.
\]
Here the lifting representatives may be any real numbers, since the colour is invariant modulo integer translations. The deleted seams are the six vertical lines at x multiples of 1/6 and the two horizontal lines at y multiples of 1/2, modulo one. We call a displacement safe if no two off-seam points at that displacement receive the same colour.

For any horizontal shift u, the difference of the two floor(6x) values is congruent to one of \(\lfloor6u\rfloor,\lceil6u\rceil\) modulo six (and just the single integer at exact integer scaled shifts). The vertical colour contribution always shifts by either 0 or 3 modulo six. If the vertical displacement is 0 modulo one it shifts exactly by 0; if it is 1/2 modulo one it shifts exactly by 3. Therefore:
* At vertical displacement 0, every horizontal u in [1/6,5/6] is safe, including endpoints, since its horizontal colour difference is never 0 modulo six.
* At vertical displacement 1/2, every u in [0,1/3] union [2/3,1] modulo one is safe, since its horizontal colour difference is never 3 modulo six. The exact values 1/3,2/3 scale to 2,4, so their endpoints are valid.
* At ANY vertical displacement, u in [1/6,1/3] union [2/3,5/6] is safe, since its horizontal difference can be neither 0 nor 3. No restrictive assumption on the vertical shift is made.

These are sufficient safe sets; no need to assert that they describe every safe displacement.

In particular the vertical loop \(u=1/4,\ y:0\to1\) is entirely safe, with lifted endpoint difference (0,1). A second loop has the following lifted polygonal path:
\[
 (1/4,0)\to(3/4,0)\to(3/4,1/2)\to(5/4,1/2)\to(5/4,0).
\]
The first horizontal segment lies in the y=0 safe interval [1/6,5/6]; the vertical segment at 3/4 is always safe; the second horizontal segment modulo one lies in the union of safe half-period intervals (from 3/4 through 1 to 1/4); the last vertical segment at 5/4 mod1 is always safe. Hence its entire projected path is safe, with lifted endpoint difference (1,0). The two loop vectors form an integer basis of the period lattice. They have continuous lifted paths and may be quasi-periodically extended by their respective endpoint differences, exactly as in the previous wave-loop proof.

Consequently the same unbounded two-rational-bases theorem holds for this palette. For clarity, if a projected integral matrix has two disjoint rational column bases, choose arbitrary safe values for other variables, set each basis along one of the two loops, and lift the loop maps as \(t e_j+\eta_j(t)\) with bounded periodic eta. The combined real map is \(L t+E(t)\) with invertible L (the two column basis matrices after the rowwise coordinate change), and bounded continuous E. Brouwer on a sufficiently large ball gives a real solution to every lifted target; project to the colour torus. This applies to arbitrary targets without a physical-origin hypothesis. It is the exact same general safe-loop mechanism, now for the concrete product palette.

If a direction menu has a six-band character \(\chi\), embed its generated group into this product torus by \(g\mapsto(\chi(g),0)\). Every listed direction then gives a safe horizontal displacement by the first bullet. Thus the six-band solution can be retained in a palette possessing both independent safe loops. To colour vertices, translate all the torus phases by a common generic torus translation so the countable generated-group image avoids the null seams. This translation does not change displacement classes. A finite graph's vertices decompose by cosets of the group generated by its listed edge directions; each coset receives the same type of colouring after choosing a representative. Equivalently graph compactness extends the finite-colouring conclusions.

## 3. A minimal direction-menu obstruction theorem for safe-loop palettes

Call a finite actual direction menu GOOD in this section if there exists a homomorphism from its generated group to a two-dimensional torus with a finite six-colour palette, all listed direction shifts safe off null seams, and two continuous safe closed loops with independent lifted endpoint differences in the period lattice. It suffices that the palette be one of the verified robust-wave palettes or the explicit product palette above; the argument works using just that restricted class. Every good menu is ordinarily six-colourable, by generic translation and the group-coset construction. Every menu of at most 23 directions is good: use the already verified physical robust wave definition, which has independent safe loops. Every menu satisfying Theorem 1 is good: use its six-band character and the product embedding.

The essential closure property of the good class is the following. Suppose F is a subset of a larger menu S, and F is good. Project the actual full integer relation lattice of S onto the outside columns, quotienting by the relations supported on F. If its full-row-rank integer matrix R has two disjoint rational column bases, the good palette of F extends to make the whole S good. Indeed the target equations are the negatives of the given core's torus phase contributions and may be arbitrary; apply the unbounded loop theorem to solve all outside shifts safely. The actual quotient relation basis and the already satisfied core-supported relations ensure the resulting assignment defines an additive homomorphism on the actual larger generated group. The same colour palette and its two independent safe loops are retained; nothing about the new assignments being physical is needed. For projected rank zero any safe assignment works. This closure property depends on the actual projected lattice, NOT on a saturated substitute or only rational equations.

Now suppose a menu is not good, and choose an inclusion-minimal non-good sub-menu S from it. It is nonempty. Every proper subset F of S is good. Let its total direction count be N, total relation rank s, and total rational rank r=N-s.

Start from ANY proper subset F, including the empty subset. Put \(d=s-s_F\), the projected rational relation rank on outside columns. If the outside column matrix has two disjoint rational bases, good closure would already contradict minimality; if d=0 the same contradiction holds. Otherwise apply the standard rational two-copy matroid union failure formula: there is a subset X of outside columns such that
\[
 |E\setminus X|<2(d-r_Q(X)).
\]
Absorb these actual directions into the chosen core before assigning any new phase values. At each failure the quantity |core|+2d strictly decreases by at least one, and d itself decreases, because projection of the actual relation lattice onto remaining columns has rational rank exactly r_Q(X). Iterate until two rational bases exist or d=0. This is a finite process. If the final core were still a proper subset, it would be good by minimality (regardless of the prior F colouring), and the closure property would make all S good. For the non-good menu under consideration the final core therefore must be S itself, so its final projected rank is zero. At least one strict failure took place when starting from any proper F. The total strict decrease implies
\[
 N-|F|\le2(s-s_F)-1 .
\]
Rearranging, using |F|=s_F+r_F and N=s+r, gives
\[
 s_F-r_F\le s-r-1\qquad\text{for every proper }F\subsetneq S.
\]
In particular taking F empty gives \(N\le2s-1\). This argument only uses actual subset absorption BEFORE choosing a palette; it never treats a physical assignment as interchangeable with a previous nonphysical target.

But if \(s-r\le2\), the displayed hereditary inequality on proper subsets together with the total inequality means EVERY subset of S satisfies Theorem 1. Hence S has a six-band character and is good, a contradiction. We conclude that every inclusion-minimal non-good menu satisfies
\[
 \boxed{s-r\ge3,\qquad N\le2s-3.}
\]
This box is a statement about inclusion-minimal non-good menus. One must not claim \(s-r\ge3\) for every arbitrary non-six-colourable menu itself, since adding rationally independent directions could reduce its density. Instead every non-good menu contains a minimal sub-menu satisfying this box. Also every such minimal non-good menu has N>=24, since the verified 23-direction construction yields good palettes with independent safe loops.

## 4. Universal relation-rank-thirteen theorem

**Theorem 2.** Every finite menu of distinct unoriented actual planar unit directions with integer relation rank \(s=N-\dim_{\mathbb Q}\operatorname{span}_{\mathbb Q}S\le13\) admits an ordinary six-colouring, with no direction-count bound. In fact it is good in the explicit palette sense above.

For if not good, choose a minimal non-good sub-menu A. Restricting direction indices does not increase integer relation rank: its actual relation lattice is exactly the part of the original relation lattice supported on A (extend by zeros), so \(s_A\le13\). The preceding theorem would then give
\[
 24\le |A|\le2s_A-3\le23,
\]
which is impossible. Thus every such menu is good. Consequently any finite planar unit-distance graph requiring seven colours must have at least 14 independent actual integer direction relations. The previously verified 23-direction result also gives at least 24 distinct unoriented directions.

This improves the universal total relation rank bound twelve to thirteen. It neither establishes ordinary six-colourability of the entire plane nor constructs a seven-chromatic graph. There is no need to solve every individual higher-d projected near-packing system to prove this theorem; those remaining branches are bypassed by the stable-palette minimality and hereditary density argument. No probabilistic approximation, numerical test, or unreviewed external theorem enters the new arguments. The only external standard topological/combinatorial ingredients were the already reviewed Brouwer safe-loop surjectivity and Edmonds matroid union/intersection tools.
