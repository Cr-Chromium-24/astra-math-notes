# Exact exclusion of the three nonhorizontal Kagome phases $0,v,2v$

Research note developed with GPT-6.2 Astra Ultra; independently rechecked, not peer reviewed. This excludes the concrete genuinely nonhorizontal three-layer candidate, not six-colorings of the plane in general. The verification is exact integer geometry and elementary propagation, not a discretization of points or an assumption of periodic selection.

**Theorem.** Let $K=\mathbb Z[\omega]$, $\omega=e^{i\pi/3}$, and $v=(1+\omega)/3$. Start three copies of the maximal $3.6.3.6$ hexagon stock, with hex circumradius $1/2$, common orientation, and with center sets $K,v+K,2v+K$. Each stock is individually a proper four-color stock on its strict open hexagon interiors, with one name per tile. Their union is an open cover of the whole plane, but no selector can properly color the strict domain using their offered names from a total of at most six. The layer names may vary arbitrarily from tile to tile subject to their own proper four-color rule, and the selector is arbitrary pointwise. In particular literal seam ownership cannot rescue this overlay.

## 1. Exact chart geometry and hue variables

The fine lattice of all centers is $vK$, since $v(2-\omega)=1$, and each of the three layers is one coset of the coarse lattice. Use fine normalized coordinates $z=v(a+b\omega)$. Then physical unit distance is the form
$$
                       a^2+ab+b^2=3 .
$$
A strict stock hexagon centered at the origin has inequalities $|2a+b|,|a+2b|,|b-a|<3/2$: in the fine frame its inradius is $3/4$ and its side normals are the six fine nearest directions. Write $A=a+b/2$, $B=a/2+b$ for the two projections, with $B-A$ the third projection. The fine Voronoi cell $P$ is $|A|,|B|,|B-A|\le1/2$, and lies strictly inside its center's stock hexagon. This proves geometric coverage. In the strict Voronoi cell, no centers other than itself and its six nearest fine neighbors can give an offer (all more distant fine centers are at least $\sqrt3$ away, while $P$ has circumradius $1/\sqrt3$ and the stock hex has circumradius $\sqrt3/2$ in the fine frame).

A fine neighbor in direction 1 offers exactly if $A>1/4$ inside $P$. Necessity follows from the back side of that hexagon; conversely $A>1/4$ and the $P$-bounds imply $-1/4<B<1/2$ and $-1/2<B-A<1/4$, so all its other side inequalities are strict. Rotate for all six directions. Two available neighbors can only be angularly adjacent: opposite projections cannot both be positive, and two directions at $120^\circ$ sum to a unit direction whose projection cannot exceed $1/2$. Thus there are never more than three offers in a strict Voronoi interior.

The following open convex chart prototypes suffice. They cover the strict chart decomposition by fine lattice translates, up to seams. The checker uses their closure polygons with integer vertices scaled by 6 in the fine lattice coordinates.
* Singleton hex $S=\operatorname{int}(\frac12 P)$; its only offered name is from center 0.
* Six pair triangles, rotations of the closed-vertex triangle $\{(1/3,-1/6),(1/2,0),(1/6,1/6)\}$ with open interior. The first has parents $0,1$ (fine notation); in $(A,B)$ it is exactly $1/4<A<1/2,\ A-1/4<B<1/4$. These inequalities give just the axial neighbor besides the root. The other five follow by rotation.
* Two triple hexes $S\pm(1/3,1/3)$, with parents $\{0,(1,0),(0,1)\}$ and its negative, respectively. Indeed the first is the three-way intersection of the parents' strict stock hexes, equivalently $1/4<A,B<3/4,\ |B-A|<1/4$. Each parent is from a different intrinsic layer, so there is no additional offer. The other possible three-parent elementary triangles are translates of these two types.

Each intrinsic proper four-color hex stock has the parity labeling of its coarse lattice coordinates up to permutation. The reason is that the coarse center shifts of physical lengths 1 and $\sqrt3$ have strict unit pairs between the corresponding open hexes (compare their intervals of attainable distances with 1). An elementary center triangle and its opposite apex across any edge are therefore four mutually conflicting hexes. A seed triangle's three names force all neighboring triangles via their fourth name, and the triangular dual graph is connected. The usual four parity names do give a proper partial stock. When expressed in fine coordinates, each layer's four parity indices are simply the fine coordinate pair modulo 2, up to permutation, because multiplication by $2-\omega$ has odd determinant 3.

Index the 12 center types by
$$
        \operatorname{type}(i,j)=4((i-j)\bmod3)+2(i\bmod2)+(j\bmod2).
$$
The stripe $i-j\bmod3$ is exactly the layer coset since the ring reduction sends $\omega\mapsto-1$ and has kernel $(2-\omega)K$. Each of the three rows of four names must be injective. Each of the four columns (fixed fine parity) must also be injective across layers. Indeed the step $2e$ in any fine nearest direction preserves parity, and among these directions we can reach either other layer. The two corresponding forced singleton hexes have normalized center separation 2 and each has inradius $1/4$; their line of centers realizes an exact pair at normalized distance $\sqrt3$ by moving each point strictly less than $1/4$ toward the other. Equal names would conflict. These necessary constraints are all that the stock-hue enumeration uses.

## 2. Pointwise inference rules on exact polygons

All charts below mean open polygon interiors. Every assertion about a chart type is an assertion on **every translate of it by the stock period** $2K$, not an assumption that choices on the translates agree. Purity means whichever hue is chosen on a single chart is constant throughout it, potentially different from one translate to the next. A singleton permitted list fixes it more strongly.

Two exact geometric relations are used.

* **Touch:** some pair of interior points of charts $P,Q$ is at unit physical distance. The closed difference polygon $Q-P$ must have minimum and maximum normalized norm strictly straddling $\sqrt3$; strictness allows witnesses inside by approximation and then the intermediate value theorem. Conversely any interior point at positive prescribed distance has shorter and longer nearby points in the open difference set.
* **Cover from $Q$ to $P$:** every point of $P$ has some exact unit neighbor in $Q$. Use this sufficient integer certificate: every vertex of $P$ has distance $\le\sqrt3$ to the closed $Q$, and at least one has distance $<\sqrt3$; some vertex of $Q$ has distance $\ge\sqrt3$ to the closed $P$. By convexity of distance to a closed convex set, every interior point of $P$ is strictly closer than $\sqrt3$ to $Q$ (an interior point can be expressed with positive weight on the strictly closer vertex). Every interior point of $P$ also has distance strictly greater than $\sqrt3$ to the designated $Q$ vertex: at equality, moving within open $P$ toward that vertex would contradict the closed minimum bound. Approximate these witnesses by strict $Q$ points; connect them in $Q$ for the exact distance.

These facts provide sound universal propagation:

1. A chart with a singleton list is fixed. If a chart $P$ and another chart $Q$ have the identical remaining two-hue list, and $Q$ **covers** $P$, then $P$ is pure. To prove this without regularity, fix $x\in P$ and a unit neighbor $y\in Q$. Within the open $Q$ choose two nearby nonparallel unit steps $u_1,u_2$ from $x$. Take a four-step walk from $x$ with steps $u_1,-R_{\alpha}u_1,u_2,-R_{\beta}u_2$. For small $\alpha,\beta$, the intermediate returns stay in $P$, the two outward endpoints stay in $Q$, and the final position ranges over a neighborhood of $x$: its derivative has the two independent tangent columns. All walks have even parity in a binary palette, so all these endpoints have the same hue as $x$. Thus the selector is locally constant throughout the connected $P$, and hence constant. The argument applies whether or not $Q$ was previously known pure.
2. A hue fixed on $Q$ is eliminated throughout $P$ if $Q$ **covers** $P$. If $P$ is already pure, **touch** is sufficient to eliminate that hue from the whole chart. These deductions apply uniformly to all named chart occurrences because one may translate the geometry and use a universally fixed source on the relevant lift. No selector periodicity is used.
3. An empty remaining list is a contradiction.

All geometric tests use only the quadratic form $N(a,b)=a^2+ab+b^2$. For a convex closure polygon translated relative to the tested point, its maximum is at a vertex; for the minimum test whether the origin is in the polygon or use an edge projection. For an edge $x+te$, let $N(e)=m$ and $z=-\langle x,e\rangle_2$, with $\langle x,e\rangle_2=2x_0e_0+x_0e_1+x_1e_0+2x_1e_1$. If $0<z<2m$, the squared minimum is $N(x)-z^2/(4m)$; endpoints apply otherwise. This is integer cross-multiplication at denominator 6.

## 3. Completeness and outcome

Globally rename the first layer's four names $0,1,2,3$ in its parity order. Enumerating the remaining injective rows, with the forced column exclusions, and introducing any next new name in first-seen order, gives 7,112 maps (at most six names). Deduplicate by the genuine symmetries of the whole geometry: 12 fine translations modulo $2K$, and the 12 rotations/reflections of the fine hex frame. Each acts by a permutation of the 12 types; canonical relabeling is included after every action. Any proper selector would transfer under these symmetries, so testing the 70 canonical orbit representatives is exhaustive.

There are nine chart prototypes at each center type and hence 108 types for propagation. The verifier finds 2,466 undirected touch-type edges, and 756 ordered cover-type edges, with multiple lifts deduplicated. Applying the exact rules of §2 rejects 68 of the 70 canonical representatives (66 in one pass and two in two passes), with no branching, point sampling, or optimization. The two remaining maps have empty lists at a single triple-hex center each:
$$
\begin{array}{c|c|c|c}
\text{map}&p\text{ (scaled by 6)}&\text{three offering centers}&
 \text{singleton centers blocking their respective hues}\\\hline
012310452430&(-2,10)& (-1,2),(0,1),(0,2)&(-2,2),(1,0),(0,3)\\
012312453504&(2,8)&(0,1),(0,2),(1,1)&(-1,1),(0,3),(2,0)
\end{array}
$$
The centers in the last two columns are in unscaled fine lattice coordinates. The blocked and offering centers agree in hue term by term. Each blocker is an entire genuine $S$ chart and its strict unit shadow contains $p$, verified below. This closes all stock assignments.

Only translations of exact open configurations enter the argument. Weak measurable selectors on these strict charts are also impossible by generic common translations of finite unit graphs into their original strict charts and then compactness; fixed-direction exceptional sets are null by local $L^1$ continuity from product-a.e. propriety. More generally, for any fixed map there is a finite strict-domain forbidden list graph by compactness. Since there are finitely many stock-hue maps, sufficiently small changes of the relative stock translations or orientations still preserve those finite witness lists on their strict vertices. This last observation gives only a qualitative neighborhood and does not extend the exact classifier to arbitrary nonhorizontal phases.

## 4. Standalone exact replay (Python 3 standard library)

The loops over root displacement $-4,\ldots,4$ produce only geometric chart contacts, not point-location samples; all deductions would remain sound if some geometric contacts were omitted.

Run `python3 verify_three_nonhorizontal_kagome.py` with the [standalone checker](verify_three_nonhorizontal_kagome.py). It uses the Python standard library, exact integer arithmetic and no external inputs.

This closes the specified three nonhorizontal phases with their full arbitrary-selector freedom. It is not a statement about editing the individual four-color hex stocks, or unrestricted $\chi(\mathbb R^2)$.
