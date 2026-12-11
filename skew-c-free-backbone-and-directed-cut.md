# Exact A/B selectors on the C-free backbone of the skew hex cover

AI-assisted research note, independently checked; not peer reviewed.

This concerns the same fixed skew geometry as the earlier obstruction, but it allows **arbitrary relative matching of the two four-hue primary palettes**. We classify exactly when A/B can color the whole part of the plane outside every C hex, and give one common geometric selector for all admissible matchings. This is a positive partial construction, not a complete six-coloring. A related directed-cut formulation below specifies precisely what remains when three stocks use two disjoint palettes of sizes four and two.

## 1. Geometry, parity, and the forbidden relative match

Represent physical points by $(a+b e^{i\pi/3})/2$ and test unit separation by $Q(a,b)=a^2+ab+b^2=4$. The shape is the strict hexagon $\max(|a|,|b|,|a+b|)<1$, and the A/B/C centers are respectively $(2i,2j),(1+2i,2j),(1/2+2i,1+2j)$. Work at this exact C phase in this note. Write $D_0$ for the open complement of the union of the closed C hexes. Points on boundaries between A/B native tiles can be handled by closed A/B offers.

A standalone proper assignment of four hues to a native layer's entire open hexes necessarily uses a parity row. To see this, write $u,v$ for its Euclidean center-lattice generators of unit length and angle $60^\circ$. Whenever two centers are separated by length $1$ or $\sqrt3$, their open hexes have an actual unit pair: the center points work for length 1, and for $\sqrt3$ even their inscribed open radius-$\sqrt3/4$ disks give a strict near/far test. The four centers $0,u,v,u+v$ are therefore a clique. The three vertices $u,v,u+v$ also all contact $2u$, so $0$ and $2u$ have the same hue; similarly for $2v$. Apply this at every center. Conversely any injection of four hues into the four parities is a proper standalone stock: each strict hex has diameter distances below 1, and different same-hue centers have separation at least 2, with both endpoints strictly inside their radius-$1/2$ circumscribed disks.

Normalize A's parity row to $0123$ and allow any injective B row in six hues. Index parity is $p(i,j)=2(i\bmod2)+(j\bmod2)$. Necessarily no pair of equal hues can occur at A parity $p$ and B parity $p\mathbin{\mathrm{xor}}1$. In fact the geometric A-only region relative to its center is

$
U=\{-1/2<a<0,\quad 0<a+b<1/2\},
$

and the B-only region is $-U$ relative to each B center. To obtain a contradiction from that relative match, take the A tile centered at 0 and B at $(1,2)$. Between their unary regions the displacement is $(1,2)-2u$ when using relative points $u,-u$ with $u\in U$. Its closure values at $u=(0,1/2)$ and $u=0$ give $Q=3$ and $Q=7$. Approximate both from inside $U$ and interpolate. These are true strict unit neighbors in $D_0$, forced to the two tiles' respective hues. Translate the geometric certificate to every A parity. This veto applies to any proper selector, not only a standalone stock or chart rule.

## 2. A common selector on all of $D_0$

We give an exact finite arrangement certificate for sufficiency. In doubled fine coordinates $x=2a,y=2b$, the arrangement is cut by integer $x,y,x+y$ lines. Label the two open triangles of the unit square at integer corner $(i,j)$ by $k=0$ for closure offset vertices $(0,0),(1,0),(0,1)$ and $k=1$ for $(1,1),(0,1),(1,0)$. There are 32 no-C open triangles per stock-hue period $[0,8)^2$.

On every no-C triangle, choose the A offer if $(i\bmod4,j\bmod4,k)$ is among

$
(3,0,1),\quad(3,1,0),\quad(0,0,0),\quad(3,0,0),
$

and otherwise choose B. The role assignment has geometric period 4 in doubled coordinates (the selected hues can have period 8). This is a fixed function of the geometry, requiring no adaptation to the hue matching.

The replayer certifies every chosen role exists, and **every actual unit contact from any selected A triangle to any selected B triangle has relative parity xor 1**. Thus all contacts between those roles are automatically proper for every permitted matching. Within one role, standalone parity propriety suffices. For the exact finite contact test, two open convex triangles have a strict unit pair precisely when $\min Q<16<\max Q$ on the closed polygon of their differences in doubled coordinates: a true pair in the interior allows small radial variation, and strict comparison points conversely approximate from interiors and interpolate on the open difference. The polygon is the hull of the nine vertex differences. The maximum is at a vertex; the minimum is from the interior test and clipped quadratic projection on each edge. Fundamental period lifts $-1,0,1$ in each axis suffice; omitted lifts have an axial gap at least 8, and a unit displacement has either doubled axial coordinate at most $8/\sqrt3<5$. The resulting census is 32 strict no-C triangles, 452 directed contacts from available A to available B, of which 108 have the selected roles. All 108 have xor 1, by an exact integer sign check. Run `node verify_skew_c_free_backbone.js`.

The missing A/B mesh seams inside $D_0$ do not obstruct pointwise whole coverage. Every finite unit framework of points of $D_0$ can be translated simultaneously by an arbitrarily small generic vector into the strict chart domain within the same open $D_0$; closed A/B offer lists are preserved in the limit. Finite list compactness then gives an ordinary selector on $D_0$ including those seams. No claim is made for C-contact seams when removing C altogether.

Therefore the condition of §1 is an exact iff for a selector on the C-free backbone. It leaves $181$ of the $6\cdot5\cdot4\cdot3=360$ choices of injective B row after A normalization, by inclusion–exclusion on the four forbidden equations: $360-4\cdot60+6\cdot12-4\cdot3+1=181$. This counts named rows, not symmetry classes.

## 3. A concrete completion criterion for a four-plus-two palette split

Consider the case where A and B use the **same four** hues, while each C tile has just one of the two remaining hues. There is no restriction that C itself be proper if taken in full. On the strict all-stock chart domain $D$, propose a set $R$ of sites to color from C. Require $R$ to lie in the union of the open C tiles, and require its prescribed C hues to be proper on all unit edges within $R$. The remaining sites $W=D\setminus R$ must be colored from A/B.

There is an exact directed graph criterion for completing the latter. A directed edge $x\to y$ on $W$ means $|x-y|=1$, x has an A offer, y has a B offer, and those two particular offers have equal hue. Interpreting the choice of role A as Boolean true, it gives the implication $A_x\Rightarrow A_y$. Let $S$ be the A-only sites of $W$ (relative to A/B, ignoring C now), and $T$ its B-only sites. Then an A/B completion exists **iff no finite directed walk from $S$ to $T$ lies wholly in $W$**. Necessity is immediate. For sufficiency assign A exactly at the vertices reachable from $S$ by a finite walk, and B elsewhere. A/B already cover the strict domain; the closure avoids $T$, and all implications hold. Between chosen A and B roles these are exactly the possible hue conflicts. Same-role conflicts are already excluded. Even if a site's two roles offer the same hue, keeping them as two formal possibilities is legitimate (a hue assignment chooses one of its available roles).

As the palettes of the roles A/B and C are disjoint, this criterion and the independent C condition are together sufficient for ordinary six-colorability: the resulting strict cover transfers to the full plane by finite generic translations and compactness, whether or not one wants to preserve closed native offers. Thus the remaining geometric problem is to choose a per-tile two-hue C subset $R$ which hits **every** A-only to B-only directed unit walk. The universal backbone theorem shows that any such walks must touch the C-supported region in the first place. Simply choosing that entire region need not be allowable in two hues. No suitable continuum hitting subset for an unexcluded matching is yet obtained here.
