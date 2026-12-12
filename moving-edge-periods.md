# An integer period test for open tricolor regions and a binary formulation of plane six-colorability

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra and independently checked within the project; not peer reviewed.*

Let $U$ be an arbitrary open subset of the real plane. Its active part $X$ consists of points of $U$ with a unit neighbor in $U$; it is open by translating both endpoints. Write $E=\{(x,y)\in U^2:|x-y|=1\}$ for the space of directed unit edges. Its two endpoint maps have values in $X$. Besides traversing these edges, we will use ordinary continuous paths in $X$, not subject to any distance restriction.

## 1. The test

Consider the following integer data, with no color labels:

* On each component of $X$ choose an additive integer period of spatial loops, invariant under homotopies there, additive under concatenation and changing sign under reversal. Concretely, choose a homomorphism from the fundamental group at a basepoint of each component to $\mathbb Z$. Fix a reference path $\beta_x$ in the component from its basepoint to each $x$. For a path $\gamma:x\to x'$, write $a(\gamma)$ for the period on $\beta_x\gamma\beta_{x'}^{-1}$.
* Assign an **odd** integer $q(x,y)$ to each directed edge, antisymmetrically. Along any continuous movement in $E$ from $(x,y)$ to $(x',y')$, with endpoint paths $\gamma,\eta$, require
$$
               q(x',y')-q(x,y)=2\big(a(\gamma)-a(\eta)\big).            \tag{1}
$$
* On each finite closed walk of unit edges $e_1,\ldots,e_\ell$, require
$$
                         3\left|\sum_{j=1}^{\ell} q(e_j)\right|
                         \ \le\ \ell .                                \tag{2}
$$

The test is independent of the choice of reference paths: changing them shifts $a$ by an integer potential difference and $q$ by the corresponding even coboundary, canceling on closed walks. In particular there is only **one free edge integer per path component of $E$**, since (1) determines the rest. The period on spatial loops is essential; imposing constancy of $q$ throughout each component of $E$ would in general be too strong. The edge space is an open subset of $U\times S^1$ in point-direction coordinates, so it has countably many components. Periods also have countably many generators to check: every based loop in an open plane set is homotopic to a polygonal loop with rational intermediate vertices by uniform approximation, fixing the base.

**Theorem.** The full unit-distance graph on $U$ has an ordinary three-coloring if and only if (1)–(2) admit such data. For necessity it suffices that all the algebraic sites of $U$ are ordinarily three-colorable.

## 2. Extracting the periods

Apply [open-gate dense opening, §1](guard-graph-three-criterion.md) on the unit-edge domain with both endpoints in $U$. Thus the three colors on their dense genuine opens give a proper partial coloring on all tested edges. In $X$ every site has an open arc of unit directions to other sites in $X$, and the open gate admits small variations of both endpoints preserving length one. Hence the three-label chart and moving-edge transport of [the annulus argument, §2](three-color-annuli.md) apply component by component. None of those local chart arguments uses rotational symmetry; there a concentric annulus was used only to identify the period group and the number of oriented edge families.

For clarity, the transport used here is the following. At a site of $X$ join two of the local closed supports by an edge if every neighborhood has a nontrivial continuum in their intersection. This graph on the supported labels is connected by planar detours. An edge forces the missing hue at every unit neighbor in $X$ by the short-arc plus continuum interior argument and genuine approximation. A triple continuum is impossible by the same interior argument. Thus a triangle of robust edges is impossible, and the local graphs are trees. Adjacent trees have disjoint edges; if one is a singleton it is excluded at the other. These statements are precisely the local gated facts in the cited argument. They define an integer height of genuine sites transported along paths, congruent to the hue modulo three, with height change around spatial loops a multiple of three. For a continuous motion of a unit edge whose two endpoint lifts are followed along the motion, the floor of the endpoint height difference divided by three is invariant between genuine pairs. See the [chart construction and path comparison](guard-shadow-integer-lift.md) for the subdivision proof.

Choose a genuine basepoint and initial integer height in each component. Take the period of any spatial loop to be the height gain divided by three. For a genuine site $x$ write $k_x$ for its height reached along $\beta_x$. At a directed edge with genuine ends put
$$
              q(x,y)=2\left\lfloor(k_y-k_x)/3\right\rfloor+1 .
$$
This is odd and antisymmetric since the end hues differ. Under motion to genuine ends $x',y'$, the transported end heights there are $k_{x'}+3a(\gamma)$ and $k_{y'}+3a(\eta)$, respectively. The floor invariance gives (1).

For an edge with arbitrary ends extend the rule from a nearby genuine pair by transporting backwards using (1). A sufficiently short path exists by a small simultaneous translation and dense openness. Independence follows because two genuine choices are joined by the composed path through the original pair, for which (1) already holds. More generally (1) for arbitrary motions follows by prepending and appending paths to genuine pairs, using additivity of $a$. Reversal gives antisymmetry. On a walk with all sites genuine, $|2(k_y-k_x)-3q(x,y)|=1$ on each edge. Summation gives (2). Translate an arbitrary finite walk by one sufficiently small vector so every site is genuine and the entire translation stays in $U$. Its $q$-sum does not change by (1), since the endpoint paths at each shared vertex cancel. This proves necessity.

## 3. Reconstruction and an immediate obstruction

Assign the directed edge cost $b(x,y)=(3q(x,y)+1)/2$. By (2), all directed closed walks have nonnegative total cost. From a fixed vertex in each graph component take least integral walk costs $d(x)$, bounded below by the negative cost of any return walk. For each edge the two directed inequalities yield
$$
                (3q(x,y)-1)/2\le d(y)-d(x)\le(3q(x,y)+1)/2 .
$$
Neither integer endpoint is divisible by three. Thus $d\bmod3$ is proper, and isolated sites receive any hue. Condition (1) is the nontrivial additional structure furnished by openness, not needed in this reconstruction. The graph components in $X$ are open: four steps using two nonparallel edge directions and slightly rotated reversals reach a neighborhood of each start, as in [the two-backtrack argument](guard-component-holonomy.md).

For example an exchange of two neighbors by continuously moving a unit segment inside $U$ gives a spatial loop: follow the first endpoint from $x$ to $y$, then the second back to $x$. By (1) and antisymmetry the difference of the two endpoint path periods has absolute value $|q(x,y)|$, odd. Their sum, the loop period, is therefore odd as well. So this loop cannot be null-homologous even modulo two in the **active** region $X$. More generally the two endpoint tracks of any closed edge motion have equal integer periods. Thus if such exchanges and closed motions impose incompatible periods, the open region is not three-colorable. No regularity is required on the original labeling.

## 4. The plane problem with two open regions

The real unit-distance plane is six-colorable if and only if there exist two disjoint open sets $U_+,U_-$ of dense union each passing the test of §1. In one direction take a six-color sample with dense genuine opens and group its colors into two triples. The needed dense opening follows from the [closed-list theorem](closed-list-palette-dense-open.md) with all triangles allowed, or the simpler binary gate procedure of [§1 here](guard-graph-three-criterion.md), which works with six labels as well. In the other direction color each open set with three disjoint labels by §3. Any finite configuration can be translated by one arbitrarily small vector into their dense open union. Properness on these translated copies and compactness give a six-coloring of the whole plane.

This equivalence places a global compatibility condition on the *two unknown open regions*, not a test on a prescribed coloring of six sets. It does not show their existence or impossibility. In particular the period test must be respected by each whole layer, not just near its individual holes.
