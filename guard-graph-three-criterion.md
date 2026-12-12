# An exact three-color criterion for unit links with a marked apex

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra and independently checked within the project; not peer reviewed.*

Let $V\subset\mathbb R^2$ be nonempty, connected and open, of diameter **at most** one. Its shadow $W=V+S^1$ is the union of the unit circles about its points. Define $G(V)$ on $W$ by keeping a unit edge precisely when one of its equilateral apices belongs to $V$. This apex is unique since the two possibilities are $\sqrt3$ apart. This is generally **not** the full unit-distance graph on $W$.

For each directed closed walk in this graph use the short rim arcs about its marked apices. Write $\ell$ for its length in steps, $S$ for the number with apex on the left minus the number with apex on the right, and $w$ for the winding of these arcs about any fixed point of $V$. The following are equivalent:

1. The induced restriction of $G(V)$ to the real-algebraic plane has an ordinary proper three-coloring.
2. The full $G(V)$ has an ordinary proper three-coloring.
3. Every finite closed walk obeys
$$
                           3|6w-S|\le\ell .
$$
4. The full $G(V)$ has a Borel proper three-coloring.

Thus a violating walk is a finite geometric obstruction to the entire shadow graph. It does **not** assert the walk itself is non-three-colorable. Conversely a pure guard projection alone detects no further obstruction on this one shadow if the walk test passes. The criterion does not address extra unit edges, the full six-color problem or the compatibility of several guard components.

## 1. Localized edge laws admit dense-open representatives

Here is the regularization needed for necessity. Consider any symmetric unit-edge rule: the pair $x,x+u$ must have different colors on an **open** set of $(x,u)\in\mathbb R^2\times S^1$, unchanged on reversing the pair. Take three colors and allow dummy labels among these three outside the tested region. If the rule is ordinarily three-colorable on the algebraic plane, [absolute open-anchor transfer](local-ordinary-weak-anchored-transfer.md) gives a measurable coloring satisfying it for almost every tested pose. Indeed use just the two algebraic sites $0,1$, with the absolute open pose gate, and select any supported label in the conditional pair-product factor: the two lists on an allowed-gate pose are disjoint almost everywhere. This step depends on the spectral transfer theorem cited in that reference. The gate for $G(V)$ is open because the two possible apices vary continuously.

For completeness here is a direct dense-opening argument for these local **binary** laws. In a current weak coloring let $A_i$ be the measurable classes, and $H_i$ their closed essential supports. Outside the finitely many boundaries $\partial H_i$, find in any requested open ball a smaller ball $B$ of diameter below one on which the support list is constant. If the request already contains a pure open patch, there is nothing to do. Otherwise choose one hue $a$ on that list, present in positive area in every subball of $B$.

Call $i$ a legal trial at $y$ if for almost every direction tested from $y$, its old neighbor does not have hue $i$. These conditions are measurable, and the current hue is legal almost everywhere. For almost every tested edge from $x\in B$ to $y$, there is a legal trial at $y$ **different from $a$**. In addition, whenever $y$ lies in a genuine pure open patch, this trial can be taken to be its patch hue.

To prove this, fix any $x\in B$ and take $x_n\to x$ in $A_a$, typical for their incident edge laws. Put $y_n=x_n+u$, $y=x+u$. Pass to a subsequence on which the three angular functions $1_{A_i}(x_n+u)$ have weak-star limits $p_i(u)$ in $L^\infty(S^1)$. They form a probability vector almost everywhere and $p_a=0$ on the tested directions at $x$, almost everywhere, by openness and the law at $x_n$. On a pure open patch the trace is the patch label almost everywhere, provided the $x_n$ were also taken typical for these angular traces. This is possible by Fubini using the three maximal pure opens.

For a second direction $v$ set $z_n=x_n+u+v,\ z=x+u+v$. The functions $1_{A_i}(z_n)$ converge strongly in $L^1(du\,dv)$ to $1_{A_i}(z)$: the sum map has nonzero Jacobian off parallel pairs, so its pushforward has an integrable density on a bounded set. Truncate that density and use local translation continuity in $L^1$. For almost every pair $(u,v)$ with $y_n,z_n$ tested, their two old hue-$i$ indicators have product zero. We choose the $x_n$ typical also for this assertion, by Fubini in $x_n,u,v$. On the test domain at $y,z$ the shifted test eventually applies pointwise, so bounded convergence, the strong convergence just proved and weak-star convergence in $u$ give
$$
                      p_i(u)\,1_{A_i}(z)=0
$$
almost everywhere on that domain. Thus each positive trace supplies a legal trial at $y$. This proves the claim by Fubini on the measurable failure set, without choosing sequences measurably in $x$.

In particular almost every old $a$-site having **some** tested neighbor in $B$ admits a different trial, because the directions reaching $B$ in the open gate form a nonempty open set there. This also follows by reanchoring Fubini at $y$; no such sites lie in old pure opens except a null set. Switch all these $a$-sites to their first available different trials. This preserves the laws, since almost every tested edge has at most one old $a$-endpoint, and a null set of trial failures remains null under reanchoring. No switch takes place in $B$. Now fill $B$ with $a$: no exterior $a$ conflict is left at almost every tested pose, and no internal unit edge exists. Previously pure patches are preserved modulo null sets.

Repeat for a countable open basis, making the changes summable in area: a radius-$b$ ball needs changes only in itself and its unit shadow of area $4\pi b$ when $b<1$. The a.e. eventually constant limit preserves every weak edge law by Fubini and all pure patches already obtained. Pure opens are now dense. On these opens all tested edges obey actual propriety by the open pose gate. The argument does not assert such a sweep for general ternary constraints.

## 2. Necessity

Apply §1 to the gate of $G(V)$. Use the [component holonomy proof](guard-component-holonomy.md) with the three pure-open labels directly in its rim charts. No sixth label is needed in this argument: the marked guard set is $V$ by definition and all projected linked edges are proper. To spell out the relevant hypotheses, mutual distances in $V$ are strictly below one, even when its diameter is one, by openness. The shadow is disjoint from $V$ and retracts onto the unit circle about a fixed $h_0\in V$, as proved there. In the chart arguments an open arc of directions at a point of $W$ gives linked neighbors with a guard margin. A common continuum of two labels forces the third at a linked neighbor by genuine approximation and small translations preserving that margin. The three-label chart-tree and disjoint-edge proofs of [the disk chart lemma, §1](guard-disk-02627.md) thus apply without change; the extra literal common-neighbor conclusion is not used. The transported height, wheel argument and two-backtrack submersion then give (3). This proves (1) implies (3).

## 3. Sufficiency by integer differences

The graph is connected by finite walks. Indeed near each $x\in W$ the two-backtrack submersion of the component proof reaches a neighborhood of $x$. Graph components are open in the connected $W$. Choose a principal lift of each point to the angular cover about $h_0$, using bearings in $[0,2\pi)$. For the directed edge $xy$ let $c(x,y)\in\mathbb Z$ count the turns by which the lift along its marked rim arc from the chosen lift of $x$ differs from the chosen lift of $y$. It is antisymmetric and sums to $w$ on any closed walk. Put $\epsilon(x,y)=+1$ for left apices, $-1$ for right ones. Assign integer cost
$$
                 b(x,y)=\frac{3\epsilon(x,y)+1}{2}-9c(x,y).
$$
On a closed walk the total is $(3S+\ell)/2-9w$, nonnegative by (3). Starting at a fixed site, define $d(x)$ to be the least cost of a finite walk to $x$. Such a walk exists by connectivity; one fixed return walk bounds the costs below and integrality attains the minimum. Then $d(y)-d(x)\le b(x,y)$ and the reverse inequality from the reversed edge gives
$$
    \frac{3\epsilon-1}{2}\ \le\ d(y)-d(x)+9c(x,y)\
                              \le\ \frac{3\epsilon+1}{2}.
$$
The residue of $d$ modulo three is therefore a proper coloring.

This construction is Borel. In coordinates given by positive radius and bearing in $[0,2\pi)$, the directed edge relation with fixed side is an intersection of open and closed conditions in a sigma-compact locally compact metric space. In these coordinates $c$ is continuous on the relation: lift the continuously varying rim arc, using the displayed starting bearing and comparing to the displayed ending bearing. The subrelation at each specified integer cost is sigma-compact. The same is true for walks of fixed length and prescribed edge costs from the fixed start, by finite products and the closed conditions matching endpoints. Their sets of final sites are sigma-compact by projection. Countable unions thus give Borel sublevel sets of $d$. This proves (3) implies (4); (4) implies (2) implies (1) is immediate.

## 4. Finite implications

If (3) fails, the algebraic graph contains some finite non-three-colorable subgraph by finite-color compactness. All its edges have apices at algebraic sites of $V$. Thus the finite link test needs no additional colors or hypotheses at other sites to forbid a tricolor projection in any ordinary coloring prescribing **those finitely many guard sites** to have hue 6. Neither a bound on the finite witness size nor its explicit vertices follow from the argument. This is a strengthened marked obstruction, not a non-six-colorable unit-distance graph.
