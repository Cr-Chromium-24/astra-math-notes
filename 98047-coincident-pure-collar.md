# A circular triple arc in 98047 has a pure guard side

Use the same finally minimized representative as in the [opposite-pin exclusion](98047-opposite-arc-exclusion.md). Write $F_i=\overline{O_i}$ for the closed supports, with disjoint genuine opens $O_i=\operatorname{int}F_i$ of dense union, and concatenate labels for intersections. At a site $z$ write $S$ for its supported hues and $g$ for its connected robust graph on $S$; $ij$ is robust when arbitrarily near the site there are nondegenerate continua of $F_{ij}$. Write $Z_h$ for the closed locus where $g$ contains a simple cycle through $h$.

**Theorem.** Let $u(t)=(\cos t,\sin t)$ on an open interval belong to $F_{456}$, with center translated to $q=0$. Then $q$ is not an accumulation point of $Z_4\cup Z_5$. At no interior parameter can genuine 6 and either genuine leaf approach the arc point from the same radial side. Consequently near every interior parameter having a neighborhood of the arc point with only $456$ supports, there is a full radial collar of genuine 6 on one side, and on the other side a collar using only $45$, with both genuine leaves approaching every intervening arc point. Such parameters form a dense open set.

## 1. A two-type screen at the center

Let $R$ rotate by $\pi/3$. By the opposite-pin exclusion the only joint pins at interior points are coincident at zero; in particular $Ru(t),R^{-1}u(t)\in F_{12}$ and $q\in F_{345}$. Choose a small open reference interval $I$ about an interior $t_0$, with closure strictly interior and such that $u(t)$ has only $456$ supports and both reflected slots $R^{\pm1}u(t)$ only $12$ throughout the closure. This is possible by the common-star theorem, since the only possible three-hue continuum is in $456$. Put $u_0=u(t_0)$. Throughout some punctured disk $D:0<|z|<\delta$,
$$
          z+u(t)\text{ uses only }456,\qquad
          z+R^{\pm1}u(t)\text{ use only }12\qquad(t\in I).
$$
There are no simultaneous supports 1 and 2 in $D$, by closedness if they are not both at zero, and otherwise by [double-arc center isolation](98047-double-arc-center-isolation.md) for the exact $12$ arc. Also $45$ is nowhere robust in $D$. Otherwise a nearby nondegenerate common continuum of $45$ with a true wheel using the first displayed slot would require genuine 6 there: neither root hue can occur at the genuine slot. This contradicts $F_{45}\cap(O_6+S^1)=\varnothing$ from double minimization. Here and below use the usual true-wheel density on nondegenerate common continua. By the [alternating-hue gap](one-alternating-hue-unit-gap.md), decrease $\delta$ to exclude all six alternating types of center in $D$.

For precision the following very small finite screen is given with a [standalone replay](verify-98047-coincident-pure-collar.js). Its input at $z\in (Z_4\cup Z_5)\cap D$ is $S,g$ as above, with robust edges among all pairs on $12345$ and $46,56$, omitting $45$, not supporting both 1 and 2, and having some simple cycle using a leaf. No maximality of $g$ is assumed. Angular charts on the unit circle at $z$ have constant exact lists on open intervals, simultaneously on the six successive slots; these charts are dense by closedness. The lists are singletons, allowed global robust pairs (including $45$), or $456$. Take **all** ordered adjacent rows $(X,Y)$ of disjoint such lists with no singleton from $S$ and satisfying, for each $ij$ in $g$,
$$
     \exists x\in X,\ y\in Y:\quad ixy,\ jxy \text{ both legal}.
$$
These are necessary by transverse nonstraddling for disjointness, genuine-to-closed unit noncontact for singletons, and true wheels near $z$ for each robust edge for the last test. A legal triple is rainbow, and if using 6 its other pair is in $12,13,23,24,15$.

* Require a focus row $(X,Y)$ with $X\subseteq456,\ Y\subseteq12$, from slots 0 and 1 of an angular chart with parameter in $I$.
* Require a focus row $(X,Y)$, another focus row $(X,Z)$, and a row $(W,Z)$ (slots $0,1;\ 0,5;\ 4,5$) with
$$
 T=S\cap D(Y,X)\cap D(W,Z),\qquad
 D(L,M)=\{i:\ \exists b\in M\quad\forall a\in L,\ iab\text{ legal}\},
$$
nonempty, and not a singleton in $X\cup Y\cup W\cup Z$, nor the singleton 3 if $6\in S$. This is the [common-apex tangent test, §1](98047-simultaneous-arc-centers.md) at opposite slots 1 and 4 using only the indicated adjacent slots: bilateral tangent sectors must use this list, so a sole hue cannot have any unit witness. In particular the [core gap](98047-core-gap-no-36.md) supplies a 3 witness for a supported 6.
* Require empty intersection of the unions $X\cup Y$ over **all** ordinary rows, since an unavoidable hue would alternate by disjointness. No rows are pruned before this test.

The successive numbers of graphs including their supported sets are $79,79,36,2$. The remaining two types and the pertinent ordinary rows are:
$$
\begin{array}{c|c|c|c|c}
 & S & g & X\text{ on focus rows} &\text{rows missing the remaining core, up to order}\\\hline
 A & 1345 & 14,15,34,35 &45,46,456 &13:45,\ 13:456\\
 B & 2345 & 24,25,34,35 &45,56,456 &23:45,\ 23:456
\end{array}
$$
In particular **every** A-site $z$ satisfies $z+u(t)\in F_4$ throughout $I$, by density and closedness. Every B-site similarly supplies an arc in $F_5$.

Also every such site has an actual adjacent pair of exact unit arcs $i3:45$ with $i=1$ for A, $i=2$ for B. Indeed some generic adjacent row misses the remaining core since the center is not alternating. The alternative $i3:456$ is impossible by the opposite-pin theorem **applied with center $z$**, which requires both adjacent slots of any $456$ unit arc to contain $12$. The two exact arcs here are thus at directions differing by $60^\circ$. Every site is isolated in $(Z_4\cup Z_5)\cap D$ by the $i3$ [double-arc center isolation](98047-double-arc-center-isolation.md) at that site and absence of the remaining core there.

Two distinct sites cannot share both their $F_4$ and $F_5$ components: choose a point on the exact $45$ arc at the first site not unit from the second, and move it slightly radially so that the distances to the two sites strictly straddle one. It can use only $45$ locally and neither hue can straddle against the corresponding shared connected component. For the same reason two sites of the same type cannot share both their $F_i$ and $F_3$ components.

## 2. All four seams have a second site in a confined leaf component

At a site $z$ write $v,w$ for corresponding interior bearings of the exact $i3$ and $45$ arcs. Near $z$, short open opposite rays perpendicular to $v$, omitting the center, use only $45$ by transverse nonstraddling against the $i3$ arc. Each ray is genuinely a single hue: a double contact there would require a robust $45$ by local robust-graph connectedness. The two rays have different hues since otherwise their common segment through $z$ strictly straddles from $z+w$. The rays perpendicular to $w$ are similarly genuine $i,3$ in some order: $i3$ is absent from $g$ at $z$, hence absent as a robust edge in a neighborhood, and $z+v$ supplies the straddle. These two pairs of rays alternate.

For each of the two pairs, say $4,5$, nearby supported points distinct from $z$ must lie on the strict side of the line perpendicular to $w$ containing their own ray. Indeed, the point of a fixed short genuine 4 ray has a nonzero signed projection on $w$, say positive; choose it close enough to be strictly within distance one from $z+w$. It and $z$ belong to the same $F_4$ component. Just outside the circle near $z+w$ the two points then give a strict bracket, so only 5 occurs there. The other ray gives only 4 just inside. For any nearby nonzero displacement $d$ with $z+d\in F_4$, the sign of $|d+w|^2-1$ equals the sign of $w\cdot d$: indeed $|w\cdot d|\ge c'|d|$ uniformly by nonstraddling against the open $45$ arc (a limiting perpendicular direction would give both strict inequalities). Thus $w\cdot d<0$ is impossible because $z+d+w$ would be genuine 4. The argument for 5 is reversed, as are the signs if the 4 ray has negative projection. The same reasoning applies to $i,3$ relative to $v$.

It follows that the four successive sectors between the rays each use only the adjacent two hues. In particular a small diamond with one vertex on each ray, in cyclic order and enclosing $z$, has on each side only the two corresponding hues with genuinely different endpoint colors. The oriented net transition around this diamond is $+1$ or $-1$ on **each** of the four edges of $g$.

Here is the precise consequence of this transition count. Suppose the component $C$ of $F_h$ through $z$, $h=4$ or $5$, is compactly contained in $D$. For **each** $k=i,3$ there is a second distinct site in $C$ on a robust cycle using $hk$, joined to $z$ by a continuum of $F_h\cap F_k$.

To see this, use diamonds as above tending to $z$, and triangulate the region from the diamond boundary out to a fixed square centered at $z$ of inradius greater than two. We recall the local mesh convention in detail. At any point $x$, some neighborhood has supports and robust edges contained in those at $x$, by closedness and finiteness. Use these as charts on the compact annulus with centers there, and radii tending uniformly to zero, also smaller than half the distance of the inner boundary from $z$. Subdivide finely enough that each closed triangle is in one chart. Label mesh vertices by any supported label. On each mesh edge use a single path in the hue graph connecting the endpoint labels, reversed for the opposite orientation, with all steps robust somewhere on that edge. Such a path exists: the union of the connected local robust graphs along the edge is connected, since different components of the union would partition the segment into disjoint closed subsets by the finite closed supports. Thus for any triangle the three oriented paths are a closed walk in its chart-center graph. On each of the four inner boundary sides these paths use only its two hues, giving the asserted net counts by telescoping.

Group the triangles having a path step $hk$ into connected groups by joining triangles sharing an edge with such a step (in either direction). The total signed $hk$ boundary count on the inner boundary is nonzero, so some group has nonzero inner contribution. Its closed union is connected and touches the shrinking diamond. Along a subsequence its Hausdorff limit is connected, contains $z$, and lies in $F_h\cap F_k$ since the charts shrink and each such triangle has $hk$ in the graph of its center. It lies in $C$ and cannot touch the outer boundary since $F_h$ components have diameter at most one. Thus for late members of the subsequence all relevant chart centers are in $D$ and the group misses the outer boundary.

Internal edge counts cancel; consequently some triangle in the group has nonzero signed $hk$ count on its closed walk. That requires a simple cycle using $hk$ at its chart center, since a bridge would have zero net traversal. These centers differ from $z$ by the choice of annular charts. By isolation of $z$ among the sites and closedness of the cycle condition, a subsequential limit is a **distinct** site in the limiting continuum. This proves the consequence. In particular the $k=i$ partner must have the same type. If $C$ has only two sites of that type and none of the other type, the $k=3$ partner must be the very same second site. This would share both the $F_i$ and the $F_3$ component with $z$, impossible by §1.

## 3. Two interlaced orders are impossible

As in [the circular analysis, §4](98047-circular-arc-shrinking-components.md), all $F_4\cup F_5$ points $z\in D$ satisfy
$$
                  |z\cdot u_0|\ge c |z|
$$
for some $c>0$ after shrinking $D$, by nonstraddling against the original arc. Moreover for **any two distinct sites** $z,r$ in $D$,
$$
               |(r-z)\cdot u_0|\ge \eta |r-z|
$$
for a fixed $\eta>0$. Indeed the full translated arc $z+u(t)$, $t\in I$, belongs to $F_4$ if $z$ is A and to $F_5$ if B; $r$ supports both. A sequence violating such a bound as the disk shrinks would give limiting perpendicular differences, hence strict brackets at two fixed angles of $I$. Thus for a small enough fixed $D$ the sign of $|z+u_0-r|^2-1$ is the sign of $(z-r)\cdot u_0$.

Order sites by increasing $\alpha z\cdot u_0$, taking either sign $\alpha=\pm1$. Two sites in a single $F_4$ component can have **no A-site** strictly between them, from any component, by comparison with that A-site's translated arc point. Similarly there is no intervening B-site for two sites in a single $F_5$ component. In particular each $F_4$ component contains at most two A-sites in $D$, necessarily extreme among its sites there; analogously $F_5$ components have at most two B-sites.

We record the confinement rule. If genuine $h$ approaches $u_0$ on the radial side $\alpha$, $h=4,5$, then for any sequence $y_j\in F_h\cap D$ tending to zero with $\alpha y_j\cdot u_0>0$, its $F_h$ components shrink to zero, omitting zero and lying entirely in that same signed part of $D$ for large $j$. Indeed use genuine $h$ test points $a,a'$ approaching $u_0$ on side $\alpha$ with
$$
       0<\bigl||a'|^2-1\bigr|\ll |y_j|\ll s=\bigl||a|^2-1\bigr|\to0
$$
after subselection if needed (failure of confinement would also persist on a subsequence). The two expressions $|a-z|^2-1=\alpha s-2a\cdot z+|z|^2$ and its counterpart for $a'$ have signs $\alpha,-\alpha$ at $y_j$ and cannot vanish on $F_h$. At zero the second sign reverses, and on the matching side of $F_h$ at radius $3s/c$ the first reverses. The portion of the component in this signed cone inside that radius is relatively open and closed, since it misses zero, the sphere on that side and the punctured angular boundary. This proves the rule without a path-connectedness assumption. An accumulating sequence of A-sites on this side supplies the premise for 4 by the points $z+u_0\in F_4$ approximated genuinely on their same side. A B-sequence supplies the premise for 5.

Suppose sites accumulate at zero. Pass to one sign $\alpha$ with positive ordered coordinates and one type, named A (the following argument is symmetric in $A,4$ and $B,5$). The confinement rule now applies to 4. Each sufficiently late A-site has a compactly confined $F_4$ component. By §2 it has a second A-site in that component, so these two are consecutive A-sites in the whole order in $D$; by the last conclusion of §2 the component must also contain a B-site, strictly between the two A's. These B-sites tend to zero on the same positive side. Hence the confinement rule applies to 5 as well.

We now have, for all sufficiently near sites on that side, the following two rules: an A-site has a mate in its $F_4$ component consecutive among A's, with at least one B of that component strictly between them, and symmetrically a B-site has a mate in its $F_5$ component consecutive among B's with at least one A of that component between. In fact the intermediate sites of the opposite type number **at least two in that component**, by applying §2 with their own $k=i$ in that same confined component.

Choose a sufficiently late consecutive A-pair $a,b$ in one $F_4$ component and an intervening B-site $r$ of this component. Let $s$ be the B-mate of $r$ in its $F_5$ component. Between $r,s$ are at least two A-sites of this $F_5$ component, so $s$ is outside the interval from $a$ to $b$, and one of $a,b$ lies strictly between $r,s$. There are **at most two A-sites altogether** strictly between $r,s$: each has its own A-mate, which must lie outside that interval because there is no intervening B there. Only the first A can have a mate to the left and only the last one to the right, by consecutiveness. All applications here are within the valid neighborhood: $r,s$ tend to zero by confinement, and any intermediate positive coordinate bounds the site's norm by the first inequality of this section. Thus the intervening member of $a,b$ must be one of the A-sites belonging to that $F_5$ component. It shares both leaf components with $r$, contrary to §1. This excludes accumulation at zero.

## 4. The collars

At any interior parameter of the original triple arc, same-side approach by genuine 6 and either genuine leaf $h$ would, by [the coincident shrinking-component argument, §6](98047-circular-arc-shrinking-components.md), give arbitrarily small components of $F_h$ not containing zero, each with two distinct sites of $Z_h$ tending to zero. That argument uses the uniqueness of the coincident pin, guard and joint-leaf minima and the actual guard shadow veto of $F_{45}$; it does not require the two exact reflected lists at this parameter. This contradicts §3. Therefore when there are no extra supports near the arc point, choose a side of genuine 6 approach. Neither leaf accumulates on this side, hence a full local half-collar is genuine 6 by closedness and density. Both leaves must approach from the other side, excluding any 6 accumulation from it and giving the claimed opposite collar after shrinking. The dense-open qualification is as in §1.

This leaves open the possibility of a circular arc with these two separated sides, as well as nonsmooth continua and configurations with no triple continuum.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
