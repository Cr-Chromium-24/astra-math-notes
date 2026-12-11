# No six-label selector for three essential co-row hex stocks, even with arbitrary third-stock labels

*Research note, 11 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

Use fine coordinates $(a,b)$, physical point $(a+b e^{i\pi/3})/2$, and $Q(a,b)=a^2+ab+b^2$, so a unit displacement has $Q=4$. The closed native hexagon is $\max(|a|,|b|,|a+b|)\le1$.

**Theorem.** Let three co-oriented stocks of these hexagons have center sets
$
 A:(2i,2j),\qquad C:(\alpha+2i,2j),\qquad
 B:(1+\epsilon+2i,2j),
 \qquad 0<\epsilon<\alpha<1.
$
Each A and B stock has four distinct hues assigned by its two index parities; the primary palettes can overlap arbitrarily. The C tiles can be assigned completely arbitrary hues, with no periodicity, properness or separate bound on the number of C hues other than the common universe of six. Then there is no proper ordinary or weak measurable selector from the three stocks, even if every closed-tile offer is granted at seams. Moreover every configuration in this strict range has an open neighborhood in the four-dimensional space of the two relative translations with the same exclusion.

The strict range is the case in which all three stocks have open singleton caps. In ordinary coordinates its three cyclic stock spacings are positive and less than $1/2$. This extends the earlier [three-horizontal-stocks theorem](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/three-horizontal-kagome-selectors.md), which assumes that all three stocks individually have proper four-hue assignments. The result here removes that assumption on C, including on the entire thin region where one interstock pair lacks both odd-row gains in the underlying singleton test. The separate [at-most-three C result](detuned-hex-three-c-full-exclusion.md) applies to other C phase regimes and to some endpoint cases; we do not claim arbitrary C there.

## 1. Exact singleton caps and interstock contacts

A point is *P-only* if it lies strictly in its identified P tile and outside all closed tiles of the other two stocks. At $b=1-u$, the relative abscissa section of any open hex in the current row is $(-1,u)$; at $b=-1+v$ it is $(-v,1)$. The three consecutive singleton intervals just below $b=1$, in the cyclic order A,C,B, therefore are
$
 (\epsilon-1+u,\alpha-1),\qquad (u,\epsilon),\qquad
 (\alpha+u,1).
$
Their respective limiting widths are $w_A=\alpha-\epsilon,\ w_C=\epsilon,\ w_B=1-\alpha$, all positive, with sum one. If a cap's limiting left edge is $L$ and width $r$, its upper and lower strict caps in that actual tile are
$
 U=(L,1)+\{(x,-t):0<t<x<r\},\qquad
 D=(L+1,-1)+\{(x,t):0<t,\ 0<x<r-t\}.
$
These formulas translate by the native tile vectors $(2i,2j)$. In particular each is a nonempty convex open triangle of genuine singleton points. The closed cover away from the seams also follows directly: a common section has width $>1$ off the seams and all gaps between consecutive stock centers are $<1$; the closed A tiles already cover horizontal seams.

Write $e=(1,0)$, $f=(0,1)$ for *tile index* shifts, so physical fine-coordinate shifts are $2e,2f$. Consider one adjacent ordered pair in the cyclic order A→C→B→A, with cap widths $r,s$; the reference target is the actual **right-hand** next stock. In the last pair this is $A_{i+1,j}$ relative to $B_{i,j}$; in the first two both reference indices are $(i,j)$. The right cap's upper left edge is $d=1-s$ to the right of the left cap's upper left edge. Relative to this next-stock reference:

* **The gain $-e$ always gives a strict unit contact.** Compare a source upper cap point to a target lower cap point shifted by $(-2,0)$. At fixed small positive heights $t_r,t_s$ from their respective seams, put $h=t_r+t_s$. Their displacement has second coordinate $-2+h$; its first coordinate can approach $-h$ from below (source $x_r\downarrow t_r$, target $x_s\uparrow s-t_s$). The limiting $Q$ there is $4-2h+h^2<4$. On the same small height slices we can also have a fixed strictly negative first coordinate $-s+x_s-x_r$, whose limiting $Q$ as $h\to0$ is $>4$. A connected product of strict caps thus gives the contact.
* **Both gains $-f$ and $-e+f$ give strict contacts whenever**
$
                     F(r,s)=3\max(r,s)+r^2+rs+s^2>1. \tag{1}
$
For the upper/upper caps with gain $-f$, at both heights tending to the seam the first displacement coordinate can be held in $(1-r-s,1)$, while the second tends to $-2$, giving $Q<4$. The closure witness with source $(x_r,t_r)=(r,0)$ and target $(x_s,t_s)=(s,s)$ has displacement $(1-r,-2-s)$, giving $Q=3+3s+r^2+rs+s^2$. Thus the gain holds if $3s+r^2+rs+s^2>1$. The upper/upper comparison instead with gain $-e+f$ has a near witness with first coordinate in $(-2,-1)$ and second tending to 2; a far closure witness is $(x_r,t_r)=(r,r)$ and $(x_s,t_s)=(0,0)$, giving $(-1-r-s,2+r)$ and $Q=3+3r+r^2+rs+s^2$. Thus this gain holds if $3r+r^2+rs+s^2>1$. The $Q$-isometry $(a,b)\mapsto(a+b,-b)$ fixes the reference centers at row zero, maps upper to lower caps, and interchanges the gains $(0,-1)$ and $(-1,1)$. Therefore either strict far inequality gives both gains. The strict inequalities allow the closure witnesses to be approached inside the triangles before interpolating.

Call a pair **strong** when (1) holds. These are sufficient contact conditions, not an asserted complete gain graph. The pair with the largest width has (1) against each of the others: $3\max(r,s)\ge1$ and the remaining terms are positive. Thus at most one pair is not strong. Every C cap has strict nearest triangular-lattice edges to its own stock translates, just by translating the same strict point. If desired a direct C $K_4$ is available when $w_C>2/\sqrt3-1$: the additional gain $(-1,2)$ from an upper to a lower cap has near displacement $(-1,2)$ in the limit and far displacement $(-1-w_C,2+2w_C)$ at the two tips, with $Q=3$ and $3(1+w_C)^2>4$, respectively. The index parallelogram generated by $(0,-1),(1,-1)$ then has its four sides and both diagonals. The proof below need not assume this extra gain.

## 2. Cases where both pairs incident to C are strong

Write tile parities $v\in\mathbb F_2^2$, still denoting horizontal parity increment by $e$. Write $A_v,B_v$ for the primary hues and $C_v$ for the possible list in any actual C tile of parity $v$. A strong C-primary pair forbids equality at all three nonzero relative parities, since neither reference involves an index shift. The universal gain $-e$ on B→A has actual index change zero (its reference is $A_{i+1,j}$), so $A_v\ne B_v$ for every $v$. If both C-primary pairs are strong, a C tile at $v$ can use only:
1. a hue unused by either primary;
2. $A_v$, if it is exclusive to A;
3. $B_v$, if it is exclusive to B.

Indeed if a shared hue is $A_v$ and is also in B, its B parity differs from $v$, so the strong B contacts forbid it. The reverse is the same.

Let $k\in\{2,3,4\}$ be the number shared by A and B. For $k\ge3$ the full C list union has at most $(k-2)+2(4-k)=6-k\le3$ labels. This is already impossible: translate one strict C→primary edge at shifts $(0,0),(4,0),(8,0)$. The C nearest triangular-lattice unit edges force exactly three colors in any proper at-most-three assignment, in cyclic order along every horizontal lattice row. The three C sites of the translated edge exhaust those colors; the three primary sites all use one fixed primary hue, so that hue is not in C. Repeat after $(2,0),(0,2),(2,2)$ to exclude all four hues of this primary. Concretely a finite C patch of two consecutive tile rows and columns $0,\ldots,4$ suffices for the needed cyclic order by propagation through neighboring elementary triangles. This yields seven required colors. The C→primary strict edge exists from the universal gain in §1.

For $k=2$, there are no unused hues. The two sets of primary parities occupied by shared hues must be disjoint, because any common parity would give an empty C list. Hence they partition the four parities. Every C tile is forced to the unique exclusive hue at its parity, and the four values are distinct. In particular C is an intrinsically proper parity stock on its open hexes: equal hues occur only at centers at least two apart, and the open hexes lie strictly within their radius-half circumdisks. We may now invoke the [all-intrinsically-proper horizontal three-stock exclusion](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/three-horizontal-kagome-selectors.md). Its necessity proof uses strict sites; no boundary convention is needed here.

For the subregion where **all three pairs are strong**, the last implication has a simpler form. B→A now permits shared names only at parities differing by $e$ (its three forbidden parities, including the reference index offset, are $0,f,e+f$). Thus exactly one shared A parity lies in each of the two horizontal row parities, with its partner B parity still in that same row. Each entire even native row now sees one row's three labels only: the common hue, the exclusive A hue, and the exclusive B hue. The other triple is disjoint. The [finite four-chromatic graph in alternating open strips](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/finite-alternating-strip-four-chromatic.md) directly contradicts that restriction. Each strip has width $\sqrt3/2$ in physical coordinates. This subregion includes equal widths and is equivalently described by testing (1) only on the two smallest widths.

## 3. The case of a possibly deficient C-primary pair

By the reflection $(a,b)\mapsto(1+\epsilon-a-b,b)$, which exchanges A and B and sends $\alpha$ to $1+\epsilon-\alpha$, assume the possibly deficient pair is A–C. The other two pairs are strong. Their implications are:
* Every shared hue has its A and B parities differing by $e$ by B→A.
* A C tile at $v$ must avoid all B hues except possibly $B_v$ by C→B.
* It also avoids $A_{v+e}$ by the universally valid gain $-e$ on A→C.

Thus in fact it can take no shared hue: if $B_v$ is shared then it is $A_{v+e}$. For $k\ge3$ the preceding at-most-three argument again applies. Suppose $k=2$. Let $a_0,a_1$ be A's two exclusive hues and $E$ the two parities of B's exclusive hues. The A-exclusive parities are $E+e$. Therefore:
$
 C_v\ \subseteq\
 \begin{cases}
 \{a_0,a_1\}, &v\notin E,\\
 \bigl(\{a_0,a_1\}\setminus\{A_{v+e}\}\bigr)\cup\{B_v\},&v\in E.
 \end{cases}                                                   \tag{2}
$
In fact every actual C tile at $v\in E$ is forced to $B_v$. Around that actual tile, take two nearest neighboring C tiles of the two parities outside $E$ that are also nearest neighbors of one another. Such a pair exists for any prescribed two distinct parity differences: representative pairs of nearest steps are $(1,0),(0,1)$; $(1,0),(1,-1)$; and $(0,1),(-1,1)$. Translating the same C-only point to this triangle gives an actual unit triangle. Its last two sites use opposite $a_0,a_1$ labels, so the first site cannot use either.

We finish by splitting the two possible row distributions of $E$.

### 3a. One parity in $E$ in each horizontal row

Now $E+e$ is the complement of $E$. Thus for a binary C tile $C_{i,j}$ with parity $v\notin E$, the A tile $A_{i,j}$ also has one of the two exclusive hues $a_0,a_1$. In the open top-half gap between consecutive hexes $B_{i-1,j},B_{i,j}$, the only possible offers are from $A_{i,j}$ and $C_{i,j}$. To see this, use physical horizontal abscissa at a fixed height: all sections have the same symmetric half-width. A point of the gap is strictly farther than that half-width from its two bordering centers, and hence farther than that from every center beyond the bordering centers. The only other centers strictly between those are $A_{i,j}$ and $C_{i,j}$. This connected open wedge contains strict A-only and C-only caps of precisely those indices, by the intervals in §1.

The other binary C parity has difference $f$ or $e+f$. A suitable nearest-neighbor index shift with that difference maps this entire open wedge by a **unit translation** to another wedge whose offers are also contained in $\{a_0,a_1\}$. The first wedge must be monochromatic in any proper selector. Here is an exact argument requiring no regularity of the selector. For any source point, the target wedge is open and contains its unit translate, so choose two nonparallel, nearby unit directions to target points strictly inside it. Consider the four-edge out-and-back walk with those two targets, ending initially at the source. Keep the first and third directions and vary the two returning angles independently near their original directions. The derivative of the final displacement has two linearly independent columns. The inverse function theorem and openness of both wedges imply that all sufficiently close source points are linked by even finite unit walks inside the union of the wedges. With at most two hues, such a walk preserves the hue. This proves local constancy on the connected source wedge and thus constancy there.

The A-only and C-only caps in that wedge consequently have the same hue, so $C_{i,j}$ is forced to equal $A_{i,j}$. Along with the preceding $B_v$ assignment on $E$, this forces a distinct four-hue C parity row. The all-intrinsically-proper horizontal theorem again gives impossibility.

### 3b. Both parities of $E$ in one horizontal row parity

On native rows of parity $E$, A supplies both $a_0,a_1$ (the two B-exclusive hues are elsewhere in the six-hue palette); on the other native rows, C supplies $a_0,a_1$, alternating along its own centers since those cap points have nearest unit edges. The phase of that alternation **may differ from one C-supplying row to the next**. Call $a_0,a_1$ the guard names in this case only.

In an A-guarding row, the open horizontal gaps of A have their two non-guard offers from $C_{i,j},B_{i,j}$ between consecutive $A_{i,j},A_{i+1,j}$, and these offers have the same hue $B_v$ by §3. In a C-guarding row, the gaps of C have their two offers from $B_{i-1,j},A_{i,j}$ by the physical center order; these offers agree because the shared primary labels differ in parity by $e$. There are no other possible offers, by the same section-width observation as in §3a. In both cases the two gap hues alternate between consecutive gaps, each open gap wedge having a single forced hue.

This forces the guard itself throughout every compact subinterval of horizontal offsets $(-1/4,1/4)$ from its physical hex center, sufficiently near either seam from inside the row. For example, use a point at abscissa $x$ near the upper seam of a guard hex with abscissa $\xi$. Besides that guard hue, all possible names are the forced gap hues of the left and right neighboring guard gaps: the two neighboring intervals of center abscissae contain all potential other centers. At the lower seam, the limiting left gap endpoints are $\xi-3/4,\xi-1/4$. For $x\in(\xi-1/4,\xi+1/4)$, the respective horizontal distances are strictly above and below $1/2$. The top-to-bottom seam distance is $\sqrt3/2$, so there is a strict near/far unit straddle from $x$ to this lower open gap. The inequalities are uniform for $x$ in the chosen compact subinterval and heights close enough to the upper seam. Connectedness provides a unit point of the left gap's fixed hue, forbidding that hue at $x$. The right gap is identical by reflection, and interchanging top and bottom gives the other collar.

Now choose any single C-guarding row, and one of its $a_0$-labeled C centers. On the two neighboring A-guarding rows, the index parity carrying $a_0$ is the same, because A uses its fixed parity labels. In physical abscissae the two row shifts relative to C are $\pm1/2-\alpha/2$, modulo the horizontal same-hue period 2 and with the same integer parity choice. Thus the two nearest horizontal center separations are $1/2-\alpha/2$ and $1/2+\alpha/2$, in either order. In particular one is $d\in(1/2,1)$. Use that row, and take two points near the two facing row seams, with small positive vertical difference $\eta$. Move each point horizontally **away** from the other by $(\sqrt{1-\eta^2}-d)/2$ from its center abscissa. These offsets lie in a fixed compact subinterval of $(-1/4,1/4)$ for small enough $\eta$, since $1/2<d<1$. Both points are forced $a_0$ by the collars and their distance is exactly one. This is the contradiction. We compared one C row with two A rows, so no synchronization assumption on the phases of different C rows entered.

## 4. Ordinary seams, weak selectors and open perturbations

Every obstruction above either uses strict singleton/open chart witnesses, or invokes the earlier exact horizontal theorem whose proof uses only open strips, strict singleton cap contacts, and strict open guarded gaps and collars. In each elementary open host used by the proof, one may let every point choose from the lists of **closed** hex offers. The cap and open-host tests above exclude every disallowed offer even from closed hexes, so boundary points cause no enlargement relevant to the proof. For the alternating-strip branch the only condition is that all vertices stay within the indicated open bands, which keeps out every unintended native row.

Here is a precise finite-stability interpretation. Fix the primary hue rows; there are only finitely many patterns up to relabeling the six hues. Use ordinary compactness with variables for each point's selected hue and each C tile's hue. At open band points we require their choices come from the indicated row's tile-label lists via finitely many candidate tile IDs, and require all unit edges between tested points proper. At strict singleton or open gap/chart witnesses use only the actual geometric upper list of eligible tile IDs. The proofs above establish inconsistency even if charts admit any such upper list, including closed offers. In particular the all-intrinsic theorem can be used after the forced-C stage: as its published proof shows, the only used domains are strict cap pairs, bands and the open gap/collar hosts, so it does not rely on a seam assignment. Compactness gives finitely many point and C-index constraints witnessing inconsistency in each primary pattern. Each tested candidate upper list can be taken to include all closed native offers at the point. Every other actual tile stays excluded under a sufficiently small perturbation, since the three stocks are locally finite, the omitted tiles are closed, and the points and constraints are finite. This yields a common open neighborhood in both relative translation vectors of B and C. The exact unit edges of the witness do not move under phase perturbation.

For a weak selector, take a sufficiently small common rigid motion of the finite witnesses so that all of their geometric upper lists remain valid. Almost every such motion meets the required pointwise allowed-list constraints and unit-edge rules at all the finitely many tested sites and edges, by the nonsingular translations for sites and Haar reanchoring of each oriented edge. This produces the same finite contradiction. No assertion extends the arbitrary-C theorem to zero-width caps, large transverse movements or non-cooriented stocks.

Related context on the separation achieved by six-color hexagonal arrangements: [de Grey and Parts, *Tiling the plane with hexagons*](https://arxiv.org/abs/2206.12635). Their geometric separation problem is distinct from the pointwise selector model used here.
