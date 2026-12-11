# Three C hues do not repair common-four primary palettes in the skew cover

Research note, 11 December 2026. Developed with GPT-6.2 Astra Ultra and independently checked within the project; not peer reviewed.

Keep the strict skew hexagon geometry: in fine coordinates $(a,b)$ representing $(a+b e^{i\pi/3})/2$, a unit displacement has $Q(a,b)=a^2+ab+b^2=4$. The stock shape is $\max(|a|,|b|,|a+b|)<1$; A and B centers are $(2i,2j)$ and $(1+2i,2j)$, and C centers are $(c+2i,1+d+2j)$. Throughout
$
              \max(|c-1/2|,|d|,|c+d-1/2|)<1/4000,
$
fix the total palette to the six hues $\{0,1,2,3,4,5\}$, and suppose A and B each have an injective four-hue parity row and use the **same four** of those hues. Each C tile may select any one hue independently, without periodicity, subject only to using at most **three different hues globally** across C. The final selector may vary arbitrarily at each point. There is no ordinary or weak measurable proper selector. This extends the prior shared-four plus two-tone C result to genuine three-tone repairs, including one or more borrowed primary hues.

## 1. An exact pointwise rule for prohibiting a C tile hue

Normalize A's parity row to $0123$, with parity order $(0,0),(0,1),(1,0),(1,1)$. The geometric mode-1 unary conflict from the earlier theorem excludes any B row matching an A hue at relative parity XOR 1. The nine remaining B words form the four geometric symmetry classes with representatives $0123,0213,0321,3210$, as established in the [four-plus-two forced-tile graph](skew-four-two-forced-c-graph.md); its symmetry maps preserve the entire phase neighborhood and permute the primary hues without restricting C assignments.

A **strict C probe** has a C offer and at least one primary (A/B) offer, all of whose individual hues have true unit partners in geometric singleton regions of the matching hue. Therefore it must use its C offer. If a primary hue $h$ has a true unit partner in a geometric singleton region of hue $h$, this also prohibits $h$ from being the label of the C tile containing the probe. Different probes can rule out different hues of the same C tile; no connection or periodicity of the C choices is required.

All unary shadow witnesses here use the earlier geometric A-only $U=\{-1/2<a<0,\ 0<a+b<1/2\}$ relative to its A center and B-only $-U$ relative to its B center, after inward homothety of ratio $999/1000$ about each prototype midpoint. These closed copies stay strictly unary throughout the stated phase neighborhood. For each queried hue the exact replay finds a strict nearer and farther comparison to such a polygon, using a clipped quadratic near test and its farthest vertex. Interpolating gives a genuine unit neighbor. All probes and required strict native lists are checked with margins for the given entire phase neighborhood.

## 2. All four primary hues barred on three of the four classes

The companion [`verify-skew-common-four-three-c.js`](verify-skew-common-four-three-c.js) checks three fixed rational probe prototypes and their few geometric translates or half-turns. Write $q=(15,-13)/14$, and
$
 D(t)=\left(2-\frac{2(t+2)}{1+t+t^2},\,-\frac{2t(t+2)}{1+t+t^2}\right).
$
The prototypes are
$
\begin{aligned}
 P_1&=q+D(161/500)+D(-227/1000),\\
 P_3&=q+D(-11/6)+D(-4/13),\\
 P_6&=q+D(41/1000)+D(-53/100).
\end{aligned}
$
The unit paths from which these points originally arose are **not** needed here; each final probe uses only its own actual geometric unary shadows. The reflected probe is $J(a,b)=(3,2)-(a,b)$ applied to the prototype, then optionally translated by $(2x,2y)$. This is only a compact way to state coordinates: the code checks the actual A/B row at each resulting point and does not assume any given B row is itself reflection-invariant.

For each of $0123,0213,0321$, the resulting strict probes prohibit **all** of $0,1,2,3$ in each of the four C tile parities. To convert these parity tabulations into restrictions on the actual C labels, independently translate a given witness by an integer multiple of $(4,0)$ and of $(0,4)$. A/B labels then repeat, and the unary probe argument transfers to that actual C tile regardless of how any C tile was labelled. Thus every C tile uses either 4 or 5 only. The existing [complete four-plus-two exclusion](skew-four-two-full-exclusion.md) applies, with no periodicity requirement on the C assignment.

## 3. The 3210 class needs four C hues

For B row $3210$, the strictly checked $P_3$ type prohibits hues $1,3$ on even-ordinate C tiles and hues $0,2$ on odd-ordinate C tiles. The replay obtains these at all four C parities, and translations by whole periods give the literal statements for each actual tile. Hues 4 and 5 have not been ruled out by the probes.

Independently the C tile labels must properly color the entire nearest-neighbor triangular C center lattice. Indeed $P_3$ itself is forced to C in $C_{0,0}$. For this B row the label condition is $B[p]=p\oplus3$, so translating by any $(2i,2j)$ induces the same primary hue permutation on both A and B. The forced C point therefore transports to one point in every actual C tile. Collect those points: their exact unit relations include all oriented lattice steps $(2,0),(0,2),(2,-2)$ and their opposites. Thus C tile labels obey the usual triangular-lattice inequalities, whether or not those tile labels are periodic.

In a proper triangular-lattice coloring using at most three hues, every full horizontal row uses all three. A horizontal row using at most two would alternate them, forcing the unique third hue at every next-row vertex sharing a triangle with two successive row vertices, contrary to the next row's horizontal unit edges. But any borrowed primary hue is prohibited on one parity of C rows, so if a global palette of three were possible it could contain none of $0,1,2,3$, leaving at most two hues. This contradiction excludes $3210$.

## 4. Strict and weak scope

The strict unary probes are verified with exact integer inequalities (see the companion). Each per-tile prohibition is a finite exact obstruction if violated. Every lattice inequality in §3 uses two forced points and their finite unary witnesses. A finite subgraph already proves the three-hue contradiction: take two neighboring sites in the row that has only two hues available, two in its next row immediately above them, and the third successive site in the first row. Their two adjacent triangles force equal colors on the two neighboring second-row sites. Thus nothing rests on simultaneous sampling of infinitely many weak poses.

Translate any finite forced framework slightly by a common vector to preserve the strict raw lists. For an assumed weak selector local $L^1$ shift continuity makes the same-hue overlap null in every fixed unit direction; a finite union of exceptions then cannot cover this translation disk. This also handles the earlier four-plus-two result's weak scope. Seams cannot rescue the construction. The theorem makes no claim for unequal A/B palettes combined with three C hues, a primary geometric phase change, or C tile labels ranging over four or more hues.
