# Triangle-mark barriers for the rainbow cofaces 241501 and 245724

*Research note, 12 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

They bound specific finite-veto approaches; no claim that either coface is plane-colorable, or that all finite hosts extend rainbow marks.

Use mate axes $\{1,6\},\{2,5\},\{3,4\}$. The old profile 241500 allows the twelve triples containing a full mate pair; 241501 adds $123$, while 245724 adds the complementary rainbow triples $145,236$. A rainbow uses each of the three axes once.

## 1. A single terminal edge is the wrong small marker

In both cofaces every pair has codegree at least two, so one unit edge never pins either apex by its palette rule alone. More strongly, **no four-colorable unit-distance host can veto any ordered distinct pair on a designated unit edge** under these cofaces. For any two desired literal labels choose two complete mate axes containing them (if both in one axis, add any other axis). Their four literals form a complete allowed four-subpalette: each triple contains an entire axis. Relabel a proper four-coloring to send the two given distinct endpoint colors to the desired ordered pair. Thus the dyadic four-color methods that certify the 55-site 131064 terminal geometry preclude that same kind of edge-veto for these cofaces, even if strengthened to a much larger four-colorable host.

A different useful conditional compiler would forbid an *exceptional rainbow triangle*. Attach such a triangle-veto to each triangle of a finite ordinary obstruction for the base profile 241500, using rigid copies and the necessary order/eigenpalette variants. Then every allowed coloring of the union would respect the base profile on the original host. Equivalently a finite veto for each allowed rainbow orientation would reduce ordinary whole-plane colorability of the coface to that of 241500. These endpoint statements do not assume that an actual exceptional-triangle veto exists.

The already constructed 55-site real geometry itself permits the new rainbow at its central triangle $(0,1,\lambda)$ in **both** cofaces. Exact ordinary literal certificates in the established coordinate order are
$
\begin{array}{c|l}
241501 & 1232323111125624334343234213446314251363325321234253234\\
245724 & 1452525111125326553445143216436522341443626521253254342 .
\end{array}
$
The standalone [exact verifier](verify_coface_rainbow_in_55_host.js) checks these assignments on all 151 actual unit edges and 69 actual unit triangles. Both masks permit arbitrary axis permutations preserving the indicated rainbow order type; 245724 also permits the simultaneous mate flip exchanging its complementary exceptions. No inference from two local positive witnesses to a full plane coloring is made.

Finally every nonmate pair has codegree at most three in both cofaces. Thus the earlier **finite four-availability** two-circle veto, including its exact seven-site $\sqrt3$ host, applies unchanged: four interchangeable literals at a root along with an incident unit triangle leave exactly two possible rim literals, which must be mates by the codegree bound. Two such four-available roots at separation $0<d\le2$ then have contradictory mate-palette requirements at their common neighbor (if different) or on the exact odd cycle on their two circles (if the same). Interchangeable means independently changing just that root in one fixed colored finite host. There is no assumption or proof there that these four-availability marks must actually occur in arbitrary coface colorings.

## 2. Exact entire two-stock extension for the complementary coface

**Theorem.** Let $L,L'$ be any two full unit triangular lattices in the Euclidean plane, independently translated and rotated. For profile 245724 there is an ordinary proper coloring of their union by the six literals in which **every** unit triangle in $L$ has the exceptional palette $145$. Likewise $236$ can be the exceptional palette on $L$. Consequently no finite host contained in two such unit triangular stocks can forbid a single marked exceptional rainbow triangle in that host.

Write $\Lambda=\mathbb Z[\lambda]$, $\lambda=e^{i\pi/3}$. Fix the positive ordered axes $P=(1,5,4)$ (its set is $145$), and complementary mates $Q=(6,2,3)$ (set $236$). In the coordinates $x=a+b\lambda$ of either stock, the standard three-color index is
$
 f(x)=a+2b\pmod3.
$
Every unit step changes $f$ by a nonzero residue. Also $f(x)^2\equiv |x|^2\bmod3$ for every lattice vector, because $(a-b)^2\equiv a^2+ab+b^2$. Give $L$ the $P$-indexed three-coloring. If the lattices are disjoint, give $L'$ the $Q$-indexed three-coloring and stop: cross edges use disjoint palettes, and each unit triangle lies in one stock. Indeed among its three vertices some two lie in one stock, whose unit edge has both of its equilateral apices in that stock (the unit direction is closed under multiplication by $\lambda,\bar\lambda$). This same triangle observation continues to hold for intersecting stocks.

If the lattices coincide, just use the first coloring. Otherwise, when they intersect, take one shared vertex as origin for both. Their other common points form an additive group $H$. Let $f,g:H\to\mathbb F_3$ be the two stock residue indices. For each $h\in H$ the norm-square congruence says $f(h)^2=g(h)^2$. In particular the kernels coincide. If the maps are nonzero, their common kernel gives $g=\pm f$, by the induced maps on the order-three quotient; if both vanish this is still true. Choose the ordering and cyclic shift of the negative labels on $L'$ so that their axis index at each $h\in H$ is $f(h)+1$, distinct from the positive index at that point. This preserves the original proper three-coloring of $L'$ by the three negative names.

There is no true unit edge between two common vertices: a common unit vector would be a unit of both lattices, hence their relative rotation is the ratio of two Eisenstein units, which would make the two lattices with shared origin coincide. Now recolor each shared vertex of $L'$ to its first-stock positive hue. Any triangle of $L'$ contains at most one recolored vertex. If it has such $h$, the other two negative labels occupy the two axes different from the former negative axis at $h$. Since the new positive axis index differs from that former negative one, one of the two unrecolored names is its mate. Thus all such triangles use a base palette. Triangles of $L'$ without a shared vertex use $Q$, also allowed, and triangles and edges of $L$ are unchanged. Edges of $L'$ remain proper because recolored shared points have only negative neighbors off $H$. All edges between exclusive portions of the stocks are proper (positive vs negative), regardless of their lengths. This supplies the claimed entire ordinary coloring. Interchanging all mates produces the other exceptional palette on $L$; an axis permutation matches any choice of its literal ordering on a designated triangle.

This is not restricted to the common-origin incommensurate situation: intersections of arbitrary finite index and affine shifts are all covered. An approach using a single exceptional mark on two triangular stocks cannot succeed even if all inter-stock true unit edges are included. Three or more stocks can have genuinely mixed triangles with one vertex from each, so the proof neither applies nor claims a barrier there.

## 3. A related single-coface extension for the canonical spindle direction

For 241501 take $L=\Lambda,L'=z\Lambda$ with $z=(5+i\sqrt{11})/6$. They meet only at 0 since $z\notin\mathbb Q(\sqrt{-3})$. Outside this common center the only true cross edges are the six matching pairs $(tu,z tu)$, $u$ an Eisenstein unit and $t=1+\lambda$. Indeed the exact unit menu in the additive module $\Lambda+z\Lambda$ is $U,zU,(1-z)tU$, proved by rational norm coefficient comparison in the earlier 131064 arithmetic note. For a cross difference $x-zy$, both $x,y\ne0$, only the mixed menu can occur, and independence of the two stock coordinates gives $x=y=tu$.

Give the first stock its three-positive $123$ standard residue coloring, with 1 at the common origin. Each $tu\in t\Lambda$ has residue zero, so all its matched endpoint colors on the first stock are 1. On the second, use its proper triangular three-coloring with the three labels $6,2,5$ except at 0, which is recolored 1. The four labels $\{1,6,2,5\}$ form a complete base subpalette, so every second-stock triangle remains legal. Each cross edge between exclusive sites avoids 1 on the second, while no unit triangle uses exclusive sites from both stocks by the same apex closure argument. This proves exact extendability of a designated exceptional rainbow in either stock of this centered canonical spindle family (swap their roles if required). Unlike §2, this proof uses the exact limited cross-contacts and does not extend to all arbitrary relative rotations in the single-rainbow case.

These alternatives explain why neither the earlier 55-site local edge stopper nor independent two-stock reinforcement is a reliable exceptional-triangle veto for these two live cofaces. They do not address a genuinely three-stock coupling with mixed triangles, non-stock additions, or unbounded profile theory.
