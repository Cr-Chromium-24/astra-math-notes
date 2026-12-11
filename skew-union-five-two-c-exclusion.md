# No skew two-tone repair when the A/B palette union uses five hues

Research note, 11 December 2026. Developed with GPT-6.2 Astra Ultra and independently checked within the project; not peer reviewed.

We fix the skew three-hex stock geometry and phase neighborhood
$
\begin{gathered}
 A_{ij}=(2i,2j),\quad B_{ij}=(1+2i,2j),\quad
 C_{ij}=(c+2i,1+d+2j),\\
 \max(|c-1/2|,|d|,|c+d-1/2|)<1/4000 .
\end{gathered}
$
The fine coordinates represent physical $(a+b e^{i\pi/3})/2$, $Q(a,b)=a^2+ab+b^2$, unit threshold $Q=4$, and each strict hex has $\max(|a|,|b|,|a+b|)<1$. A and B have arbitrary injective four-hue parity rows whose palettes have union of size five; C has **any palette of at most two hues**, allowed to overlap either A/B palette. C assigns one of its available hues independently to each actual tile, potentially nonperiodically; a selector is free to choose pointwise among the offered labels. There is no proper selector, ordinary or weak measurable.

The prior [monochrome-third-stock theorem](skew-monochrome-c-exclusion.md) supplies three strict forced-C unit pairs indexed by the relative parity of any shared A/B hue; its exact geometry is the only prior input used below besides [the plane's lower bound of six](https://github.com/openai/math/blob/adc7f1241b42e322a6451854ab7e4b4c146bf78a/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/paper.pdf). This is a continuation of the disjoint four-plus-two result, but the conclusion here is for a wider range of primary matchings and permits borrowed C hues.

## 1. The only C palette still requiring consideration

If C omits the single absent primary hue, at most five hues are available on a dense strict chart domain: except on the lines of odd integer ordinate, the nearest even row gives $|b|<1$, and the allowed horizontal intervals of A and B have length $2-|b|>1$ with centers at every integer. This is contradictory by generic translation of each finite unit graph and compactness. The same inference holds weakly by fixed-direction $L^1$-continuity and positive-area common translations of finite graphs.

Suppose C uses the absent hue plus a shared primary hue $h$. Use the prior forced-C unit pair for that very A/B match: its two strict sites each have one primary offer $h$, and their geometric singleton shadows exclude $h$ at both. Both sites must then be the absent hue, contradicting their exact unit edge. The monochrome case was already excluded. Hence only one case remains: C uses the absent hue and one of the two exclusive primary hues (a hue present in just one primary palette).

Apply the geometric half-turn $J(a,b)=(3,2)-(a,b)$ if needed so that the borrowed hue is exclusive to B. This swaps A/B, and sends the C phase to $(1-c,-d)$ in the same neighborhood. Normalize A to $0123$, B-exclusive to 4, and the absent hue to 5. The B palette is hue 4 and three of $0,1,2,3$; the C palette is $\{4,5\}$. By translating the center indices by an even axial vector and renaming the A hues, put B's hue 4 at parity $(1,1)$, index 3 under $p(i,j)=2(i\bmod2)+(j\bmod2)$. The geometry has not changed and no selector periodicity was imposed.

## 2. Two exact borrowed-hue cuts simplify the normalized matching

For a shared-hue B tile at parity $b$, its match mode is $\delta=b\mathbin{\mathrm{xor}}B[b]$; the relative parity of the B-exclusive hue is $\beta=b\mathbin{\mathrm{xor}}3$. The earlier theorem excludes mode 1 by a genuine unit conflict between geometric singleton polygons. For modes 0,2,3 it gives the exact forced-C pair $p_\delta,q_\delta$ relative to the shared B tile's index.

There are two additional uniformly strict simultaneous B-only shadows at those pairs:
  
| pair mode | relative parity of hue 4 | B-only source for $p_\delta$, for $q_\delta$ |
|---|---|---|
| $0$ | $1$ | $(0,-1), (0,-1)$ |
| $2$ | $3$ | $(-1,1), (1,-1)$ |

The signed near/far inequalities are replayed after the same $999/1000$ inward shrink, so are independent of the particular phase in the neighborhood. In either row this bars not only the shared primary hue but also hue 4 at both forced-C unit endpoints; both would then be 5. Accordingly mode 2 is impossible at B slot 0 (where $\beta=3$), and mode 0 at B slot 2 (where $\beta=1$).

For clarity the remaining finite classification is just of three index modes. Before these two cuts, write the normalized word $(a,\,b\oplus1,\,c\oplus2,\,4)$ with $a,b,c\in\{0,2,3\}$ (here $a,b,c$ denote the modes only, not spatial coordinates). Require distinct entries. There are eleven possibilities. Removing $a=2$ and $c=0$ leaves exactly
$
                  0214,\quad0314,\quad3104,\quad3204,\quad3214 .
$
This calculation and both borrowed-hue shadow comparisons are in [the matching and shadow replay](verify-skew-unionfive-extra-shadows.js).

## 3. Three incompatible forced-C tile adjacencies in every last row

A point or an entire segment below is *forced to C* because every actually present A/B offer has a genuine unit neighbor in a shrunken geometric singleton polygon of that hue. No assumption about either C hue is used to force these motifs.

For $3214$, all three shared matches have mode 3. The reusable mode-3 probe $p_3=(.499,.898)$ and its translates by $(2,0)$ and $(0,2)$ therefore lie at three forced-C points, in $C_{0,0},C_{1,0},C_{0,1}$. They form an exact pointwise unit equilateral triangle.

For the other four rows use the following actual forced-C edges. Each edge has a fixed source point and a target **full segment** in the stated C tile; all coordinates are in thousandths. The endpoints of the segment lie strictly nearer/farther (in either order) than unit from the source, hence it supplies a unit partner. Repeated C tile labels are forbidden across each such edge even when the three edges of the tile triangle use different actual sites.

| B | C source to target | source | target segment |
|---|---|---|---|
| 0214 | $(1,0)\to(0,0)$ | $(2101,902)$ | $(1,1002),(101,1002)$ |
| 0214 | $(0,0)\to(0,1)$ | $(1,1002)$ | $(101,2902),(201,2902)$ |
| 0214 | $(0,1)\to(1,0)$ | $(201,2802)$ | $(2201,902),(2301,902)$ |
| 0314 | $(0,0)\to(-1,0)$ | $(1,1102)$ | $(-1899,902),(-1799,902)$ |
| 0314 | $(1,0)\to(1,1)$ | $(2101,902)$ | $(1601,3002),(1701,3102)$ |
| 0314 | $(1,1)\to(2,0)$ | $(1701,2902)$ | $(4001,1502),(4001,1602)$ |
| 3104 | $(0,0)\to(-1,0)$ | $(-299,902)$ | $(-2399,1002),(-2299,1002)$ |
| 3104 | $(1,0)\to(1,1)$ | $(2101,1602)$ | $(3051,2952),(3101,2902)$ |
| 3104 | $(1,1)\to(2,0)$ | $(3001,3002)$ | $(4101,702),(4201,602)$ |
| 3204 | $(1,0)\to(0,0)$ | $(2001,1002)$ | $(1,802),(81,882)$ |
| 3204 | $(0,0)\to(0,1)$ | $(-99,902)$ | $(301,2702),(401,2602)$ |
| 3204 | $(0,1)\to(1,0)$ | $(101,2902)$ | $(2101,1002),(2201,1002)$ |

For $0314$ and $3104$, translate the latter two edge certificates by $(-4,0)$ in fine coordinates to obtain the single tile triangle $C_{0,0},C_{-1,0},C_{-1,1}$. This uses the actual common primary period, not a requirement that the C assignment or selector repeat. For $0214$ and $3204$, the triangle is already assembled as displayed. In every case three pairwise unequal C tile hues are required, although C has only two.

## 4. Exact whole-segment verification and weak scope

Run [`node verify-skew-unionfive-c-triangles.js`](verify-skew-unionfive-c-triangles.js). It verifies **all** raw lists on the displayed segments with the $1/4000$ tolerance on C's axial and sum shifts. A present tile passes its three strict inequalities at both endpoints; an absent tile fails one and the same signed inequality at both endpoints. Thus stock lists and actual C indices hold on entire segments. Each actually offered A/B hue is ruled out by a single shrunken unary polygon of that hue: both target endpoints have strictly near polygon points, and one fixed polygon vertex is uniformly far from the whole target segment (verified by exact clipped projection). The near bounds on the segment follow by convexity, and interpolation inside the unary region gives a unit neighbor from each target site. Thus the source and target sets are genuinely forced; no numerical partial-chart cover is counted.

For any one of the exclusions the numerical edges can be realized using finitely many points with strict open lists. Their exact directions and raw offers persist under common small translations. A weak measurable selector has no same-hue translated overlaps in every fixed unit direction, by local $L^1$ continuity, and its list exceptions are separately null. Just one such strict framework then contradicts weak properness as well. This proves the stated stock-cover theorem without restricting C periodicity or allocating any seams; it does not rule out a primary union of six with a genuine two-hue C palette.
