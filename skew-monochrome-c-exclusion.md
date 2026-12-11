# Monochrome third-stock repairs are impossible in the skew neighborhood

Research note, 11 December 2026. Developed with GPT-6.2 Astra Ultra and independently checked within the project; not peer reviewed.

Use the skew hexagon geometry with the same phase margin as before. Each of A and B now has any injective four-hue parity row in the six hues; their palette union may have size four, five, or six. Every C tile offers one common hue, which may or may not be used by A or B. Then no ordinary or weak measurable pointwise selector exists.

We prove a stronger local statement: **one shared A/B hue, by itself, forces a unit edge between two sites that must use C.** The two C tiles concerned must therefore have different hues, even if C is not monochrome. The proof uses neither a common hue palette for A/B nor any C assignment assumption for this local conclusion.

## 1. Geometry and forced unit pairs

As earlier, $(a,b)$ represents $(a+b e^{i\pi/3})/2$, $Q(a,b)=a^2+ab+b^2$, and $Q=4$ for a unit displacement. The strict shared hex is $\max(|a|,|b|,|a+b|)<1$. Centers are
$
 A=(2i,2j),\quad B=(1+2i,2j),\quad C=(c+2i,1+d+2j),\qquad
 \max(|c-1/2|,|d|,|c+d-1/2|)<1/4000 .
$
Parity is $\pi(i,j)=2(i\bmod2)+(j\bmod2)$, and row entries may use any four of the six hues. Standalone proper four-hue A/B stock maps necessarily have this parity form, by parity rigidity in the [C-free backbone theorem](skew-c-free-backbone-and-directed-cut.md).

For a hue shared by A and B, let its relative mode $\delta$ be its A parity XOR its B parity. Translate the actual B tile carrying the hue to $B_{0,0}$, just as a notation; other tiles are still assigned their actual hues. In particular all A tiles of relative parity $\delta$ carry this shared hue, and all B tiles of relative parity zero carry the same hue. No symmetry of the selector, and no relation between other A and B hues, is assumed.

Use the geometric A-only prototype $U=\{-1/2<a<0,\ 0<a+b<1/2\}$ relative to an A center and B-only prototype $-U$ relative to a B center, each inward-shrunk by factor $999/1000$ around its midpoint. The closed shrunk copies are strictly unary throughout the phase range. For A, the defining a and a+b coordinates have margins at least $1/4000$, and $b\in[1/2000,1-1/2000]$; C's upper-right candidate fails the sum test, upper-left fails abscissa, and other rows fail an axis. The B claim is the geometric half-turn of the A claim with inverted phase.

Mode $\delta=1$ is forbidden before considering C. From A center 0 to B center $(1,2)$, displacement between the two unary sites is $(1,2)-2u$ for $u$ in the shrunken A prototype. Values $u=(-1,2000)/4000,\ (-1,2)/4000$ give respectively $Q<4,Q>4$; interpolate to produce a strict unit edge with the shared hue. Translating to relative parity 1 handles any such match.

For each other mode, we use the exact unit parametrization
$
 D(t)=\left(2-\frac{2(t+2)}{1+t+t^2},-\frac{2t(t+2)}{1+t+t^2}\right).
$
The following probes have the indicated B-only-primary list at $p$, A-only-primary list at $q=p+D(t)$, and C offers at both. The named A and B geometric singleton polygons have actual unit points from $p,q$, respectively. All named indices are relative to $B_{0,0}$.

| mode $\delta$ | $p$ | $t$ | A-only source shading $p$ | B-only source shading $q$ | C tile at $p$, C tile at $q$ |
|---|---|---|---|---|---|
| 0 | $(1.880,-.920)$ | $77/20$ | $(0,0)$ | $(2,-2)$ | $(1,-1),(1,-2)$ |
| 2 | $(1.071,-.929)$ | $47/25$ | $(1,0)$ | $(0,-2)$ | $(0,-1),(1,-2)$ |
| 3 | $(.499,.898)$ | $-93/50$ | $(1,-1)$ | $(0,2)$ | $(0,0),(1,0)$ |

In all three rows, $p$'s only AB tile is $B_{0,0}$ and $q$'s only AB tile has A parity $\delta$. Thus **both** of the only A/B options must be removed, regardless of which other hues A or B uses. Since $Q(D(t))=4$, the two C labels must differ, as claimed. No variant of a two-color approximation or boundary witness is used.

Every assumption in this little table is checked by [`node verify-skew-monochrome-c.js`](verify-skew-monochrome-c.js): exact rational stock tests including C phase margins, actual tile indices and the given unit-vector equation, and a strict $Q=4$ straddle for the one specified shrunken unary source in each endpoint comparison. Near distances are tested by clipped projections onto polygon sides, far distances by polygon vertices. These are valid open-neighborhood witnesses; no seam values are used.

## 2. Consequences and precise limitations

Two four-hue palettes in six hues always share at least two hues. If any has mode 1, the direct unary contradiction applies; otherwise a single one of the shared matches gives the displayed two forced-C sites. Hence they cannot be colored if C offers a common hue everywhere, even if that hue also occurs in A or B. This includes the entire disjoint five-plus-one variant but is stronger, including full primary palette union six with a borrowed monochrome C hue. It says nothing yet about whether a C stock with two or more offered tile hues can complete those larger primary unions.

More generally the table adds necessary C-tile inequalities, translateable for **every** shared match using its actual B tiles, with gains $(0,-1),(1,-1),(1,0)$ for modes $0,2,3$, respectively. These constraints are valid for nonperiodic C labels, regardless of the other assigned tile hues.

There is no dependence on boundary assignments. Each contradiction uses finitely many exact unit edges in strict open native-list neighborhoods. Any weak measurable selector would, for these finitely many exact edge directions, have null monochromatic overlap by local $L^1$ translation continuity. A common sufficiently small translation preserves all listed native memberships and the unit-edge framework, contradicting weak properness as well.
