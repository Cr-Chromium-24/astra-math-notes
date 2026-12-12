# Charged centers, polar exclusion and uniform three-active charts in 245695

Use the coordinate order, preparation and notation of [strict seams](245695-strict.md). Keep carrying hue 1, with the usual exchange for 2. At a site $p$, say a neighbor $a$ is charged here if there is a nondegenerate connected compact set $K_a\subset F_1\cap F_a$ through $p$. We need only two distinct such neighbors; this convention retains the needed geometric content and does not assert uniqueness of a circulation.

## 1. Charge availability

The [active start](245695-active-start.md) can be chosen with charge through 12 in the fan sense. In the paired-transition proof choose the rim clear not just of $Z_{12}$ but of all of $Z_*$, possible by local finiteness. Make small disjoint stars at its finitely many sites in the bounding disk, all clear of the rim; use the same chart centered there for each triangle in a star and off-$Z_*$ charts elsewhere. Subdivide the remaining surface keeping the rim synchronized exactly as in the paired-transition proof, refining star boundaries and coning to their centers. In a group of triangles carrying a 12 step, the carrying triangles in each star are all in the same group by their shared central vertex. Thus nonzero net counts on either side of a selected group require nonzero **total** 12 counts at some stars on the respective sides. Fix these two stars by subsequence. They lie on the common limiting $F_{12}$ continuum, as before. The mark argument picks one of these two centers with an active slot in 1 or 2. The [fan-charge argument, §3](98047-literal-endpoint-charge.md), on the whole disk with these same stars, supplies a continuum through the chosen center for every nonzero incident charge of the carrying hue; the outer boundary can be taken farther than two from all sites meeting the limiting group. A circulation with nonzero 12 coefficient requires at least two such neighbors. After exchange call the carrying hue 1.

Every endpoint of an outgoing active seam likewise has charge through the incoming pair by [the literal endpoint charge proof](98047-literal-endpoint-charge.md): its only inputs here are core local finiteness and the polar rectangle of the literal endpoint lemma, both already available. Therefore the following statements apply at the start and every successor, even those without any active slot. We do not assert this for an arbitrary point of an abstract robust cycle.

## 2. Polar exclusion including projected triple arcs

Fix distinct charged neighbors $a,b$. On any generic angular slot carrying their projected pair $ab$, let $u$ be an interior direction and translate $p=0$. Pick limiting unit secants $d_a,d_b$ from $K_a,K_b$ respectively. The projections $u\cdot d_a,u\cdot d_b$ are nonzero by strict bracketing against the slot arc (vary the angle to either side if a projection were zero).

**These signs are opposite.** If both are positive, choose small fixed points of the two continua strictly closer than one to $u$. A point just radially outside then straddles distance one on each continuum against zero, so misses both $F_a,F_b$. If both signs are negative take the inside instead. For an exact $ab$ slot this is already impossible. The only extra case is $ab=45$ with an actual $456$ slot. In that case the displaced point must be genuine 6. But a genuine 6 point cannot strictly straddle distance one on $K_5$: this would give a unit member of $K_5$, hence a robust 15 point in the open guard shadow, whereas $N_6(1)\cap N_6(5)=\varnothing$. Here every point of $K_5$ is robust, since each neighborhood contains a nondegenerate subcontinuum by boundary bumping in a sufficiently small closed disk. This proves the assertion also in the projected case.

In particular the opposite slot **cannot contain 1**. Indeed $-u\in F_1$ would strictly straddle one on the connected $K_a\cup K_b$ using small points in the two opposite secant signs. This proof does not require opposite pure half-collars in the triple case. If 1 alternates about $p$, even a single such $ab$ slot is impossible: the secants of the common $F_1$ component through $p$ all lie on one ray by [reciprocal switches, §1](reciprocal-switch-single-hue.md).

## 3. A mixed triple is impossible before any saturation hypothesis

Suppose a chart at such a center has three active slots. They lie on one parity. If two distinct companions $j,k$ occur, there are exactly two remaining non-6 labels $a,b$ outside $1jk$, and these must be the charged neighbors. Indeed a charged neighbor gives a robust edge through $p$, but each active pair is nonrobust there by double-arc isolation; 16 is unavailable. Thus all five non-6 labels are supported at $p$.

Choose two different active slots $1j,1k$ separated by one slot $Y$. Its projected list is contained in $ab6$. If one of $j,k$ is 5, then 6 is prohibited facing $15$, and the projected list must be $ab$ since neither non-6 singleton is possible. Otherwise the following table gives the elementary row checks. $B_{1h}$ denotes the pairs completing both center labels $1,h$; for each such edge some pair must split between the two adjacent slots.
$$
\begin{array}{c|c|c|l}
 jk&ab&Y\subset&\text{forcing conditions}\\\hline
 23&45&456&B_{14}\text{ against }13\text{ forces }5,\ B_{15}\text{ against }12\text{ forces }4\\
 24&35&356&B_{13}\text{ against }14\text{ forces }5,\ B_{15}\text{ against }14\text{ forces }3\\
 34&25&256&B_{12}\text{ against }14\text{ forces }5,\ B_{15}\text{ against }13\text{ forces }2
\end{array}
$$
For reference $B_{12}=34,35,45,36$, $B_{13}=24,25,45,26$, $B_{14}=23,25,35,26,56$, $B_{15}=23,24,34$. Thus $Y$ is in all cases the projected pair $ab$, with the third active slot opposite it. This contradicts §2.

Consequently every three-active angular chart at a charged center uses **one and the same companion within that chart**. It need not be fixed between charts. More generally the middle-slot argument forces the same projected pair whenever two different active slots are two steps apart, regardless of the opposite label; §2 only forbids 1 there.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
