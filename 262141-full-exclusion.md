# Excluding the seventeen-palette profile 262141

Research note, 15 December 2026. Developed with GPT-6.3 Astra and independently checked within the project; not peer reviewed.

The proof uses a single split and an angular switch.

**Theorem.** A proper six-label unit-distance coloring of the real plane, or of its real-algebraic points, cannot omit all three unordered unit-equilateral palettes
$$
                         124,\qquad 356,\qquad 456.
$$
This is mask $262141$ when the allowed triples in lexicographic order are read from bit zero. We use one binary cut, $124\mid356$; the triple $123$ is **not** assumed absent. No finite search is needed in this argument.

## 1. Preparation and local rules

Use the [same-allowed-list dense opening](closed-list-palette-dense-open.md) and the [measurable binary regularization](arbitrary-measurable-binary-nae-genuine-opens.md) as in the [split-list setup](245758-local.md). Write $P=124$, $M=356$. The two genuine sign opens have conull union and neither admits a monochromatic unit triangle. The genuine fine opens have dense union, with each fine closure $F_i$ contained in the corresponding closed sign. We do not require the fine union to have full measure. For fine geometric arguments take $O_i=\operatorname{int}F_i$: these are disjoint, and a small common translation back to the original opens gives the genuine pair and triangle laws on them.

We have $O_4\ne\varnothing$. Otherwise every finite point configuration could be translated simultaneously into genuine opens on just five labels, respecting all its unit edges and triangles. Compactness of the product of the finite label sets would give an ordinary real-plane coloring with at most ten palettes, contrary even to the [thirteen-palette bound](at-least-thirteen-triangle-palettes.md).

A genuine point cannot be unit from a point of its own closed hue, by the open margin. Distances from a closed hue point to a connected subset of that hue cannot strictly straddle one, by genuine approximation. In particular each component of a closed hue has diameter at most one. Write $C_i(p)$ for its component through $p$ when present.

Use the [connected robust graph](robust-contact-cycles-closed-cover.md) $G_p$ on $S_p=\{i:p\in F_i\}$. An edge $ij$ requires a nondegenerate compact continuum of $F_i\cap F_j$ in every neighborhood, not necessarily through $p$. The edge loci are closed. The [contact tests, §§1,3](sixteen-palette-frontier.md) give the following here:

* $34$ is never robust: the link of 4 after deleting 3 is bipartite, with parts $12,56$.
* The only possible three-hue common continuum has labels $356$. In fact for a triple of common labels each missing palette is forbidden to contain exactly two of the complementary three labels, by the [common-star test](common-star-no-genuine-support-continuum.md). The two missing signs leave only the signs themselves as candidates; $456$ rules out $124$ as common labels. Four common labels are impossible.

Put $\Gamma_p=p+S^1$, $e_x=(\cos x,\sin x)$, using degrees and $\kappa=60^\circ$. Use simultaneous generic charts: at each of the six slots $p+e_{x+k\kappa}$ the exact support is locally constant in angle. Such charts form a dense open shift-invariant domain by avoiding finitely many relative boundaries. We recall the local rules and their inputs.

1. A singleton lies outside $S_p$. Adjacent slots are disjoint by transverse unit contact and nonstraddling. For each robust edge $ij$ at $p$ one can choose one label per slot so each consecutive pair completes **both** $i$ and $j$ to allowed triples. This uses [genuine wheels](common-star-no-genuine-support-continuum.md) on shrinking witnessing continua, translating the center separately into the two open hues. In particular a slot cannot be exactly a robust edge of $G_p$.
2. For consecutive slots $X,Y$, put $D(X,Y)=\{a:\exists b\in Y\ \forall c\in X,\ abc\text{ is allowed}\}$. In sufficiently short opposite open sectors about the two tangent directions of $X$ at the center, only labels of $S_p\cap D(X,Y)$ occur, by the [common-apex tangent proof, §1](98047-simultaneous-arc-centers.md). The two sectors use the same restriction. It holds for closed supports in their interiors by density.
3. Somewhere on the charts there must be a pure slot of each sign, by [no closed sign circle](binary-nae-no-closed-sign-circle.md). Adjacent mixed slots are impossible by the [binary rotation veto](binary-boundary-unit-pair-rotation-veto.md), since their arcs would be in the common macro boundary.

In fact there is no three-hue common continuum. If one existed with labels $356$, some point on it would have exactly those supports; otherwise Baire and boundary bumping give a four-hue subcontinuum. All three edges are robust there, again by boundary bumping. A pure $M$ slot cannot be a singleton or pair by rule 1, or the whole $M$ by rule 2 since then $S_p\cap D(M,Y)$ is empty. This contradicts rule 3. Thus every slot now has size at most two. Even with additional center supports, a triangle of robust edges within either sign is impossible by rules 1 and 3. Every site with a simple cycle is therefore mixed and has a robust mixed edge.

For each mixed edge its wheel choices alternate signs: two of the same sign would violate the missing sign triple against one of the roots. There is a pure slot in each chart by the ban on adjacent mixed slots, so all mixed edges have the **same** alternating assignment. Let $B_p(x)=1$ for an $M$ assignment, $0$ for a $P$ assignment. It flips under both $\kappa$ and $180^\circ$. A slot assigned a sign need not itself be pure.

## 2. Same-side cycle sites

In §§2–3 either sign may play the role of $M$, with the other called $P$. A site **marks** a hue if on a dense open shift-invariant domain there is a locally constant bit flipping under $\kappa$ whose ones place the corresponding rim points in that closed hue. The [one-hue gap](one-alternating-hue-unit-gap.md) separates distinct sites marking a fixed hue by at least one.

Fix a same-side pair $e\subset M$, and let $Z_e$ be the closed locus of a simple robust cycle through $e$. If both ends of $e$ have mixed incident edges, every $M$-assigned slot contains the third $M$ label: otherwise the two mixed roots would require the slot to be $e$ itself. Thus the center marks that third label.

In the remaining case write $M=\{u,t,v\}$, $e=ut$, with no mixed edge at $t$. The cycle needs $tv$; $uv$ is absent by the triangle ban. Each of $u,v$ has a mixed exit on the cycle. Every $M$-assigned slot must meet both $\{t,u\}$ and $\{t,v\}$ by those exits. Its only possibilities are
$$
                  uv,\qquad ta\quad(a\in P).
$$
All three $M$ labels are centrally supported and $ut,tv$ are central edges. A pure $uv$ slot occurs somewhere. If no $ta$ occurs, the center again marks $v$. Call a site of the remaining type defective.

At a $ta$ slot the neighbors are pure $P$. Rule 2 puts the opposite tangent sectors in $\{u,v\}$: $t$ is unavailable, and any $P$ center choice would give a forbidden triple or repetition with $a$ and the neighbor's $P$ choice. Since $uv$ is not robust, it is absent from all sufficiently nearby graphs. The connectedness of each such graph and of each sector puts the whole sector in one hue. The two hues must be different: a component through $p$ with opposite limiting rays contradicts its open $uv$ witness arc by nonstraddling. Hence both $C_u(p)$ and $C_v(p)$ contain sectors.

By [the one-component pair lemma, §1](one-component-literal-pair.md), now applied with both components nontrivial, on any interior radius of an exact $uv$ arc **all** limiting $F_u$ secants at $p$ project with a common strict sign and all $F_v$ secants with the opposite sign. Thus $p$ is isolated in $F_u\cap F_v$. Near it there still is no mixed edge at $t$, so every nearby $Z_e$ site would need both $u,v$. This isolates the defective site in $Z_e$.

## 3. Local finiteness, including possible accumulation at marked sites

On the projective circle (angles modulo $180^\circ$) exactly one lift of a generic axis is $M$-assigned. Let $I$ be the open set where that slot is $uv$, and $J$ where it is $ta$ for some $a$. Their union is dense. At a defective site, for each $m\in J$ the sectors of §2 give a limiting $C_u$ ray $\epsilon(m)R e_m$, where $R$ is the positive quarter-turn, and $\epsilon(m)=\pm1$ after choosing lifts. Thus for $m,m'\in J$ and $n\in I$,
$$
       \operatorname{sign}(\sin(n-m)\sin(n-m'))=\epsilon(m)\epsilon(m')
$$
by the strict equal signs of the two projections. Cutting the projective circle at any point of $I$, the interval hull of $J$ therefore contains no point of $I$ in its interior.

Suppose distinct $Z_e$ sites tend to $x$. The separated marks leave a sequence of defective sites $x_j$ with fixed $u,t,v$ and fixed mixed exits at $u,v$. These edges and $ut,tv$ persist at $x$. The $M$ slots there still have only the two forms above, and no $ta$ can occur: the sector and isolation argument would isolate $x$ in $F_u\cap F_v$, even if a new mixed edge at $t$ were present. Thus all $M$ slots at $x$ are $uv$.

Every generic axis at $x$ has a neighborhood carrying the exact $uv$ arc on its chosen lift for all large $j$. Indeed locally there can be no additional hue, and neither singleton is possible since $u,v$ are supported at $x_j$. Choose finitely many such axes forming an arbitrarily fine net. The interval hull property then confines the $J$ of $x_j$ to a projective interval of width tending to zero: no persistent $uv$ interval can be crossed. Here the persistent arcs meet the simultaneous charts densely.

We spell out why this one shrinking exceptional interval cannot permit the accumulation. Translate $x$ to 0 and put $\Delta=x_j-x\ne0$. Write $b,b'$ for $B_x,B_{x_j}$. A 1 of $b$ gives $F_u$; a 1 of $b'$ does too except possibly on the shrinking interval. Take a maximal open interval $(a,b_0)$ on which all generic values of $b$ are $\alpha$, of length $L>0$. Such an interval exists by local constancy and the flip.

Of the three projective bearings $b_0+k\kappa$, $k=0,1,2$, two avoid the shrinking interval with fixed positive margin for large $j$. On a fixed small neighborhood of $b_0$ of radius less than $L/3$, for either value $\beta$ of $b'(s)$ choose indices $i,i+2$ modulo six on these axes with the parity making both shifted source bits one. For the other value use the opposite indices $i+3,i+5$.

From $\Delta+e_{s+i\kappa}$ take a unit step to $e_{f(s)+(i-1)\kappa}$, and from $\Delta+e_{s+(i+2)\kappa}$ one to $e_{g(s)+(i+3)\kappa}$, choosing the solutions near $s$. The maps are increasing and converge in $C^1$ to the identity, since at zero displacement the squared-distance derivatives in the target angle are nonzero with opposite signs. At unchanged target parameter the target-minus-source vector is the same in both cases:
$$
                             e_{s+(i-2)\kappa}-\Delta .
$$
So the two shifts have opposite strict signs unless both vanish. Simultaneous vanishing at $b_0$ means $2e_{b_0+(i-2)\kappa}\cdot\Delta=|\Delta|^2$, possible for at most one parity, since the other reverses the left side.

On the common dense generic set, $b'(s)=\beta$ implies $b(f(s))=b(g(s))=\beta$ for those maps: both source points are on $F_u$ arcs, the two targets cannot be on such arcs by transverse unit contact, and the target indices have opposite parity to the sources. Finitely many generic restrictions are simultaneous by the local diffeomorphisms.

Throughout a fixed short left neighborhood of $b_0$ the generic value of $b'$ must therefore be $\alpha$ for large $j$: one image is $\le s$ and still in $(a,b_0)$. If one of the $\alpha$ maps at $b_0$ shifts strictly right, its image of this left neighborhood contains $b_0$ in its interior, extending $\alpha$ across the endpoint by density and local constancy. Otherwise both $\alpha$ maps fix $b_0$, and one opposite-parity map shifts strictly left at $b_0$. This excludes the opposite bit on a short right neighborhood too. An increasing $\alpha$ map fixing $b_0$ again extends $\alpha$ across the endpoint. Both conclusions contradict maximality.

Thus each same-side $Z_e$ is locally finite. By [pair-local bootstrap](pair-local-bootstrap.md), so are the centers of an **active** same-side pair slot, meaning a slot whose two labels are supported centrally. A remaining cycle alternates signs. Choose distinct $u,v$ of $M$ on it; both have mixed edges. Every $M$ slot contains the third hue or is exactly the active pair $uv$. Without such a slot the site marks the third hue. This proves local finiteness of **all** cycle sites.

## 4. A necessary detour and its seams

Return to $M=356$, $P=124$. Use the [signed loop and pairing rules, §1](two-circle-bypass.md) with §3. A charged pair has nonzero signed coefficient on a small positive loop, belongs to a simple robust cycle, and has an oppositely charged partner in a common continuum of the two closed hues. The coefficients at one site form a circulation on its graph. An active pair arc lies in a full common component which is a closed arc of that same circle, of length at most $60^\circ$ in angle. Both ends are charged for the pair, by [pair-local bootstrap](pair-local-bootstrap.md) and [the two-sided endpoint theorem](two-sided-literal-endpoints.md): the strict opposite projections hold, and exact pieces are dense since there is no triple continuum. Call such a full arc a seam.

Call a site charged for an edge within $M$ **good** for that edge if it marks the third $M$ label; otherwise call it **bad**. Two good sites for the same edge cannot lie in a common continuum of its two closed hues. Their distance would be exactly one by the one-hue gap and component diameter. Every allowed palette avoiding the two edge labels contains the third $M$ hue, as $P$ is forbidden. The [single-forced-hue crescent proof, §5](98303-bridge.md) therefore gives a sector of this third hue at each endpoint. Indeed the crescent inside one disk and outside the other avoids both edge hues by nonstraddling. In its open triangle family the forced hue must occupy a fixed vertex role; the far role would cover a $120^\circ$ arc, leaving one of the two sector roles. A sector at a marked site contradicts the [single-ray restriction, §1](reciprocal-switch-single-hue.md).

Choose a genuine 4 disk and a generic center there whose rim misses the locally finite cycle loci and permits genuine simultaneous refining subdivisions. The link at 4 has the proper projection $12\mid56\mid3$ to a triangle. The [projected guard winding, §§1–2](projected-guard-paired-transition.md) gives nonzero total signed count across $56\mid3$ on that rim. Thus one of $35,36$ has nonzero count. By signed cancellation some enclosed site is charged for it; equivalently cut around the finitely many enclosed cycle sites and add the small-loop counts. The opposite partner now forces at least one bad site.

At any bad site $p$ the defective description of §2 applies. Its **connector** is $t$, the vertex with no mixed edge on the detour $u,t,v$. Both $ut,tv$ are charged by circulation at $t$, and each of $u,v$ has a charged mixed exit by circulation and the absence of $uv$. Thus there are true nontrivial common continua through $p$ for these four edges, not just robust contacts. Take limiting rays $d_u,d_v$ at $p$ of the $ut,tv$ contacts respectively. On the projective circle let $I$ now denote the open interval where they have strictly opposite projection signs. Precisely those generic axes have $M$ slot $uv$: a $t$ witness there would straddle against $C_t(p)$, and conversely an exact $uv$ requires opposite signs. The remaining generic axes have mixed $M$ slot $ta$. Both types occur, so the angle $\theta$ between the rays satisfies $0<\theta<180^\circ$, and $I$ has width $\theta$.

The $uv$ seams on $\Gamma_p$ are finite in number by local finiteness of their charged ends. They project to closed intervals with disjoint interiors covering $\overline I$: exact pieces are dense, the generic $M$ lift on each axis is unique, and these finitely many intervals cover the generic axes of $I$. An endpoint projecting inside $I$ lacks $t$, by nonstraddling against $C_t(p)$, so it cannot be bad for $uv$ since a bad site supports all of $M$. Each seam needs a bad end by the crescent argument. Thus there are at most two seams. In the two-seam case their inner ends project to the same axis and are antipodal: if equal, the common components would merge. Both inner ends are good, and both exterior ends bad. Each seam then has width strictly below $60^\circ$, since equality gives a forced $t$ sector at its inner end. In all cases $\theta<120^\circ$.

Every chart now has a mixed $M$ slot: its three projective axes spaced by $60^\circ$ cannot all fit in $I$. At any good end $r$ the $t$ mark has absolute bit $1-B_p$. Indeed on such a mixed slot the two centers $p,r$ cannot both have a $t$ arc at the same absolute bearing. Translation gives a transverse unit contact except at the two parallel bearings; density and local constancy suffice. The bits both flip under $\kappa$, determining the entire chart.

Since a bad end of a $uv$ seam has connector $u$ or $v$, starting from a bad site with connector 3 gives one with connector 5 or 6. Henceforth we can and do take $t=5$ by symmetry, without fixing the order of $u,v$.

## 5. Reciprocity at a bad end

Suppose $q$ is a bad end at the extreme of $I$ where $d_u$ is tangent, and write $n=q-p$. The ray $d_v$ is nontangent. Near $q$, both $F_v,F_t$ are confined to the same closed radial side of $\Gamma_p$: compare with $p$ and a fixed short displacement of the $tv$ contact through $p$ by nonstraddling.

The opposite confinement holds for $F_u$. Indeed $C_u(p)$ cannot be contained in $\Gamma_q$. Its common continua with $t$ and with a $P$ label would give two circular arms from $p$; opposite arms contradict an open $u$ witness arc, while overlapping arms give a triple continuum. Thus some $z\in C_u(p)$ has $|z-q|\ne1$. Comparing with $p,z$ gives one uniform radial side near $q$. Its sign is opposite to the one for $v$: at an exact $uv$ radius sufficiently near $q$ the distance excess to $z$ has the same sign as that to a sufficiently short displacement of the $ut$ contact, by nonstraddling on $C_u(p)$. The latter sign is opposite to the excess for the $tv$ contact by the projections on $I$.

The connector at $q$ cannot be $u$: then a true $ut$ contact through $q$ is locally forced onto $\Gamma_p$ by these opposite confinements. A nondegenerate part through $q$ (by boundary bumping) gives a $ut$ arc, impossible as $ut$ is robust at $p$. Thus the connector at $q$ is $v$, and its active pair is $ut$.

At $q$ take as its $uv$ reference the incoming tangent to our seam. This is perpendicular to $p-q$. Its $tv$ reference is not perpendicular to that bearing, since the two reference axes are distinct. There is also a limiting $C_u(q)$ ray with nonzero projection there by the sector in §2. This projection is opposite to the $tv$ reference projection: take exact $ut$ radii at $q$ tending projectively to the given tangent axis, and use the strict opposite signs, which persist in the limit for these two nonzero projections.

Consequently near $p$ the sets $F_u,F_t$ lie on opposite radial sides of $\Gamma_q$, again by nonstraddling. The true $ut$ contact through $p$ is locally forced onto $\Gamma_q$, giving a seam there with an arm entering $p$ along $d_u$. In particular $p$ is an endpoint, since its axis is an extreme of the interval at $q$. This is the reciprocity we will need.

## 6. The opposite sign and the exit directions

At every mixed $ta$ slot about $p$, all limiting $P$ secants at $p$ have projection strictly opposite to the common sign of $d_u,d_v$. To see this, suppose a sequence of genuine $P$ displacements has the same strict limiting sign. Translate the rim point by such a displacement. The translated point cannot carry $t$: its distances to $p$ and to a fixed short $C_t(p)$ displacement would strictly straddle one. Thus it has only $P$ support, as does its translated neighbor, originally in a pure $P$ slot. A further tiny translation to make all three points genuine gives a forbidden $P$ triangle. Closed secants are approximable by genuine ones; a zero projection is impossible by varying the radius inside the slot arc.

As the mixed normals are dense off $\overline I$, all limiting $P$ secants lie in the closed cone between $-d_u,-d_v$, of width $\theta<120^\circ$. A mixed **$P$-assigned** slot would have pure $M$ neighbors, and the tangent test of rule 2 at that slot would confine both opposite sectors to $P$, impossible. Thus every $P$ slot is pure. On generic axes off $\overline I$ these slots cannot be active pairs, since all $P$ secants have the same strict sign there. In particular at most two $P$ labels are supported at $p$; otherwise even a singleton is impossible and every such slot would be active.

In fact no $P$ slot is active. If $ij$ were an active $P$ pair, $ij$ would not be robust at $p$. The cycle path from $u$ to $v$ avoiding $t$ must then go through a single common neighbor $k\in\{i,j\}$: there is no $uv$, no third supported $P$ label and no $ij$. Both $uk,vk$ give common limiting secants at $p$ by taking noncentral points of their witnessing continua. On any generic axis of $I$ these two $F_k$ secants have opposite signs by the strict $uv$ projections. This contradicts the strict single sign required on an active $ij$ radius in $I$. Off $\overline I$ the contradiction was already noted; an open slot cannot lie on the two boundary axes.

Consequently if two $P$ labels occur at $p$, every $P$ slot contains the missing label $w$. Each mixed $M$ slot $ta$ then has $a\ne w$ by disjointness from its neighbor, so is active. Finally every common limiting ray of a mixed exit at $u$ must be $-d_v$: it lies in the cone between $-d_u,-d_v$ but projects like $d_u$ throughout the generic axes of $I$. Only $-d_v$ does so, as seen by taking the normals to the extreme where $d_v$ has zero projection. Similarly at $v$ the ray is $-d_u$.

## 7. A switch in the required frame

Set $p=0$ and abbreviate $B=B_p$. We claim that after a rigid motion and naming $u,v$ suitably, there are $-60^\circ<l<h<60^\circ$ such that
$$
 I=(l,h)\pmod {180^\circ},\qquad d_u=e_{90+l},\qquad d_v=e_{90+h},
$$
and $B$ is one throughout a **left** neighborhood of zero on generic angles, while it has generic zeros arbitrarily close on the **right**. We need no full interval of zeros on the right.

First suppose there is a good end $r$. Put $r=e_0$ with the seam entering it on $(-a,0)$. If there is a second seam it is on $(180,180+b)$ by §4; otherwise set $b=0$. Thus $0<a\le60$, $0\le b<60$ and $I=(-a,b)$. The mark at $r$ has absolute bit $1-B$. Hence $r+e_{180+x}$ belongs to $F_t$ for all small negative $x$, an arm of $C_t(p)$ entering $p$ with limiting ray $e_{90}$. There must be generic zeros of $B$ arbitrarily close for positive $x$, or this arm would extend through $p$, contradicting the open $t$ witness arcs by nonstraddling. The two reference rays are either $e_{90-a},e_{90+b}$, or their simultaneous negatives, by their opposite signs on $I$. They agree in projection sign with the upward arm on a generic mixed radius just below $120^\circ$: its axis is outside $I$ and $B$ is one. This fixes the positive orientation, including when $a=60$.

Use the following consequence of §5. If $q=e_z$ is a bad left end of a $uv$ seam and $d_u=e_{90+z}$, then $B=1$ immediately **before** $z$ too. Indeed the reciprocal $ut$ seam about $q$ enters $p$ along this very ray, occupying directions $z+180^\circ-\epsilon$ about $q$ for sufficiently small $\epsilon>0$. On these absolute bearings the $M$ slot of $q$ is $ut$. The $M$ slot of $p$, if present, would have form $uv$ or $t\ell$, intersecting $ut$. This is impossible by transverse unit contact between same-bearing arcs at unit-separated centers, as in §4. Hence $B(z+180^\circ-\epsilon)=0$ and $B(z-\epsilon)=1$ on simultaneous charts, and on all generic charts of $p$ there by density and local constancy.

In the good-end situation $z=-a$ is bad. Thus $a=60$ would contradict $B(-\epsilon)=1$ and the flip. Take $l=-a$, $h=b$.

In the remaining case one seam has two bad ends. Put it on $(0,a)$. Its two rays can be taken to be $e_{90},e_{90+a}$: if the orientation is negative, reflect in the bisector of the endpoint radii and interchange the endpoint designations. The preceding observation at $z=0$ gives $B=1$ on a short left neighborhood of zero. So $B=0$ immediately before $60^\circ$ and necessarily $a<60$. Starting with $(0,a)$, let $c$ be the right endpoint of the maximal interval of generic ones extending to the right without a break. Then $a\le c<60$, and generic zeros approach $c$ from the right. Rotate the coordinates back by $c$. The required bounds hold with $l=-c$, $h=a-c$. This proves the claim.

## 8. Two equilateral apices

Use this frame and put
$$
 r=e_0,\quad s=e_{180},\quad X=e_{60},\quad Y=e_{120}.
$$
By the switch and the flips the slots just **below** $60^\circ,120^\circ,180^\circ$ have types $P,t\ell,P$ respectively. At angles just **above** $0^\circ,60^\circ,120^\circ$ along the zero sequence they have types $P,t\ell,P$. Here $P$ means a pure $P$ slot by §6. The mixed slots indicated are off $\overline I$ since $l>-60$ and $h<60$. At each of $X,Y$ some $t\ell$ is therefore robust, by closedness. If all such mixed slots are active, at each of $X,Y$ some $t\ell$ is even charged. Indeed only finitely many full active arcs occur on $\Gamma_p$ by local finiteness of their charged ends. A full arc approaching the point must terminate there, since generic $t$-free slots approach on the other side.

Neither $X$ nor $Y$ supports $u$ or $v$. At both radii the projections of $d_u,d_v$ are strictly positive. But $C_u(p)$ has rays $d_u,-d_v$ from its two charged contacts, and $C_v(p)$ has $d_v,-d_u$, by §6. Use nonstraddling. Also all limiting $P$ secants at $p$ lie in $[270+l,270+h]$, projecting strictly negatively at both radii. If $i\in P$ has a charged exit at $p$, then points sufficiently near $X$ or $Y$ strictly inside the unit circle about $p$ cannot support $i$: compare with $p$ and a fixed short displacement in $C_i(p)$.

Every limiting $u$ secant projects like $d_u$ on all exact $uv$ radii, and every limiting $v$ secant like $d_v$. Varying the axis throughout $I$ bounds the $u$ secants to $[270+h,450+l]$ modulo $360^\circ$ and $v$ secants to $[90+h,270+l]$. Together with the $P$ cone this shows that short approaches to $p$ along limiting directions $330^\circ$ or $30^\circ$ can supply only $u,t$, and along $150^\circ$ or $210^\circ$ only $v,t$. The exclusions are strict. No purity assertion concerning $t$ is needed.

On the circles about $X$ and $Y$, respectively, consider the consecutive slots
$$
\begin{array}{ll}
 Y_\delta=X+e_{180+\delta},& Z_\delta=X+e_{240+\delta},\\
 X_\delta=Y+e_{-\delta},& W_\delta=Y+e_{300-\delta}.
\end{array}
$$
For small $\delta>0$ the first column is strictly inside the unit circle at $p$, and the second approaches $p$ along $330^\circ,210^\circ$ respectively. For $\delta<0$ the first column is outside, the second approaches $p$ along $150^\circ,30^\circ$. In a wheel for a robust $t\ell$ at $X$ or $Y$, one $M$ and one $P$ are required in these two slots, avoiding $t$ and $\ell$. Thus for $\delta>0$ the second column must supply $u,v$ respectively, and for $\delta<0$ it must supply $v,u$. The first column must supply $P$ in either case and cannot supply $i$ when $\delta>0$. These conclusions hold on dense generic charts; forced closed membership extends by continuity.

One incompatibility will be used twice. If both $X_\delta$ and $Y_\delta$ carry a label $w$ for every sufficiently small $\delta>0$, the arm $e_{60-\epsilon}$ cannot carry $w$ for all small $\epsilon\ge0$. Otherwise that arm and the $X_\delta$ arm are connected through $X$. A fixed point of the former with $\epsilon>0$ is farther than one from $Y$, hence from $Y_\delta$ for small $\delta$, but
$$
                 |X_\delta-Y_\delta|=2\cos\delta-1<1,
$$
contradicting nonstraddling from $Y_\delta$.

## 9. Closing both cases

**Two supported $P$ labels.** Let these be $i,j$, with $i$ on a charged exit, and write $w$ for the missing member. By §6 all $P$ slots contain $w$ and all mixed slots are active. At each of $X,Y$ at least one $t\ell$ is therefore charged by §8. Circulation requires at least two such edges there since the only other supported labels are in $P$.

No entire short inward $X_\delta$ or $Y_\delta$ arm can carry $j$. Fix an interior point on the arm, closer than one to $p$. Take a nonzero $j$ point sufficiently near $p$. By the $P$ secant bound this point is farther than one from the endpoint $X$ or $Y$, and closer than one to the fixed interior point, a contradiction if the arm is in $F_j$. This does not assume a nontrivial $j$ component through $p$.

Thus $tw$ cannot be robust at either endpoint: it would force $j$ on the corresponding inward arm since $i$ is excluded. The two nonzero edges there must be $ti,tj$. Applying $tj$ forces $w$ on both inward arms. But the $P$ arm immediately below $60^\circ$ also carries $w$, contradicting §8.

**One supported $P$ label.** There is a charged exit at the label $3$ in $\{u,v\}$, and $34$ is forbidden as a robust pair. Hence the single supported $P$ label is 1 or 2; normalize it to 1. In particular $16$ is robust at $p$. At any mixed $M$ slot $5\ell$ its $16$ wheel must use 5, so either neighboring $P$ slot must offer 2: 1 is used by the root, and 4 would violate $456$. Consequently $\ell$ is 1 or 4 by disjointness. It follows from the switch pattern of §8 that both arms $e_{60-\epsilon},e_{180-\epsilon}$ carry 2 for all sufficiently small $\epsilon\ge0$. Also $r\in F_2$ from the $P$ subsequence immediately above $0^\circ$, neighboring the mixed subsequence immediately above $60^\circ$.

If $v=6$, use a robust $5\ell$ at $Y$. The companion $W_\delta$ forces 6 for $\delta>0$, so $X_\delta$ must carry 2: choosing 4 violates $456$ and 1 is excluded inward. Now $54$ cannot be robust at $X$: it would force 2 on the entire inward $Y_\delta$ arm too, contradicting the arm below $60^\circ$ by §8. Hence $51$ is robust at $X$. For $\delta<0$ the companion $Z_\delta$ supplies 6, so $Y_\delta$ must carry 2 by the $51$ edge and $456$ omission. This is an outward 2 arm with upward tangent at $Y$. It is farther than one from $s$ since $Y-s=e_{60}$ has positive upward projection. But for fixed small $\epsilon>0$, $e_{180-\epsilon}$ is closer than one to $Y$, and so to $Y_\delta$ for small negative $\delta$. The whole arm between that point and $s$ carries 2, impossible by nonstraddling.

If $u=6$, a robust $5\ell$ at $X$ similarly forces $Y_\delta$ into $F_2$ for $\delta>0$. A robust $54$ at $Y$ would force the other inward arm as well, again impossible by §8. Thus $51$ is robust at $Y$. Applying it for $\delta<0$ with $W_\delta$ supplying 6 gives the outward 2 arm $X_\delta$ at $X$, with upward tangent. This arm is farther than one from $r$ because $X-r=e_{120}$. But the arm $e_{60-\epsilon}$ enters $X$ with points closer than one to $r$. Both arms belong to the same 2 component through $X$, and $r\in F_2$, again impossible.

There is at least one supported $P$ label by the mixed exits and at most two by §6. These contradictions exhaust the cases and prove the theorem.

## Scope

The missing triples have 180 distinct relabelings. This excludes the profile and all its subfamilies. Together with the [exclusion of profile 261119](261119-full-exclusion.md), it rules out two of the seven exact-seventeen classes. The [lower bound of seventeen palettes](seventeen-palette-lower-bound.md) is unchanged, and the unrestricted six-versus-seven problem remains open.
