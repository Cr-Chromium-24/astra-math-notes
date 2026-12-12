# Complementary three-way contacts force a common unit cycle site

Use a proper dense-open six-hue sample, the closed supports $F_i$ and the [connected robust graphs](robust-contact-cycles-closed-cover.md). Let $Z$ be the locus of graphs with a simple cycle. **No local finiteness assumption is made.**

For a triple of hues $A$, call $p$ a **through-contact of $A$** if for every two distinct $i,j\in A$ there is a nondegenerate compact connected subset $K_{ij}\subset F_i\cap F_j$ containing $p$. Choose one such set for each pair. We do not require $S(p)=A$, nor does an abstract triangle in the robust graph suffice. An isolated cycle site with three supported hues and nonzero small-loop circulation is a through-contact, by the carrying-group argument recalled at the end.

Let $A,B$ be complementary triples. Write $\Gamma_p$ for the unit circle about $p$.

**Theorem.** If $p,q$ are through-contacts of $A,B$ respectively and $0<|p-q|<2$, then at **each** intersection of $\Gamma_p,\Gamma_q$ at least two hues from each triple are supported. At least **one** of those intersections belongs to $Z$.

For fixed $p$ there are at most **three** such $q$'s in $0<|q-p|<2$, and at most **two** in $0<|q-p|<1$. In particular if $\Gamma_p$ misses $Z$, the open radius-two disk punctured at $p$ contains **no** complementary through-contact.

## 1. The whole circle is covered by the other triple

Let $C_i(p)$ denote the connected component of $F_i$ through $p$ for $i\in A$. For any $r\in\Gamma_p$ approached by points of $F_i$ strictly outside $\Gamma_p$, every point of $C_i(p)$ has distance at least one from $r$. Indeed the approximating points are strictly farther than one from $p$, so use nonstraddling on the whole component and take limits. Approaches strictly inside force the reverse weak inequality.

Consequently, if $r$ is approached on the two radial sides by hues $i,j\in A$, then $K_{ij}\subset\Gamma_r$ when $i\ne j$. If $i=j$, then $C_i(p)\subset\Gamma_r$, so either chosen contact involving $i$ lies on $\Gamma_r$. Each of the **three fixed continua** can be contained in a unit circle about at most one center, since different circles have finite intersection. Denote the set of these possible centers by $D_p$, of size at most three.

If any point of $\Gamma_p$ lacked all $B$ hues, this would hold on a neighborhood by closedness, giving an open arc of points of $D_p$ by the preceding argument. Thus
$$
                  \Gamma_p\subseteq\bigcup_{j\in B}F_j.
$$
Similarly $\Gamma_q$ is covered by $A$.

## 2. The intersection count and possible one-sided failures

Both circles cross transversely. At each intersection $r$, the two sides of $\Gamma_q$ supply approaches by $A$ hues from inside and outside $\Gamma_p$. Thus $r\in D_p$; likewise $r\in D_q$. At least two $A$ hues are supported there: if there were only one, it would cover a full subarc of $\Gamma_q$ through $r$, contradicting nonstraddling against $p$, a transverse unit witness. The same applies to $B$.

Writing $r,s$ for the intersections, we have $q=r+s-p$. Hence there are at most three candidates $q$, by choosing two of the at most three points in $D_p$. For $|p-q|<1$, the smaller central angle between the chosen points exceeds $120^\circ$; among three points at most two unordered pairs can have this property.

Say hue $i\in A$ is degenerate at $r$ if $C_i(p)\subset\Gamma_r$. This requires both of the chosen $A$-contacts involving $i$ to use center $r$. Thus at most one $A$ hue is degenerate there, and degeneracy in $A$ can occur at only one of $r,s$, since both centers must occur among the three contacts. The same holds for $B$ using $q$.

For a **nondegenerate** $A$ hue supported at $r$, take any point of $C_i(p)$ at strict distance from $r$ compared with one. The sign of this comparison forces all nearby $F_i$ points onto that same weak side of $\Gamma_p$ by nonstraddling, using $p$ and the chosen point. This assigns it a sign $+$ or $-$. Nondegenerate $B$ hues have signs relative to $\Gamma_q$.

## 3. Work at an intersection without degeneracy in $B$

Choose the name $r$ so **no** $B$ hue is degenerate there, possible by §2. Suppose $r\notin Z$. Use the local coordinates
$$
                   u(x)=|x-p|-1,\qquad v(x)=|x-q|-1 .
$$
Their Jacobian at $r$ is invertible. Shrink a coordinate square about the origin so that all its robust graphs are subgraphs of the tree $G_r$, and the one-sided restrictions just proved apply. Only labels supported at $r$ can occur. Call the two $B$ sign classes $B_+,B_-$.

There is **no edge of $G_r$ between $B_+$ and $B_-$**. Otherwise a nondegenerate common continuum inside this square lies on $v=0$, so contains an interval there. That interval is covered by $A$ by §1. A subinterval therefore carries a third hue, giving a robust triangle in the square, impossible. On $u=0$, positive $v$ points have some $B_+$ label and negative $v$ points some $B_-$ label. On an open dense subset of this axis there are at most two supported hues: remove relative support boundaries and note again that a triple on an arc gives a robust triangle.

We claim that the supported $A$ hues can be partitioned into $A_+,A_-$ so that there are two paths between common points of the positive and negative $v$-axis:
* one whose interior lies in $u>0$ with no $A_-$ support,
* one whose interior lies in $u<0$ with no $A_+$ support,

and both endpoints can be chosen on the just-described dense open subset of $u=0$.

If no $A$ hue is degenerate, use the sign classes and arbitrary short half-square paths. The case of a degenerate hue is the only reason a detour can be needed.

## 4. Detour around a degenerate hue

Let $i\in A$ be degenerate. The two contacts $K_{ij},K_{ik}$ involving it, for $A=\{i,j,k\}$, lie on $\Gamma_r$ through $p$. They contain one-sided arcs there and cannot overlap in an interval near $p$. Otherwise every point of that interval is a through-contact of $A$ within distance strictly between zero and two from $q$, contrary to the already proved counting assertion applied at $q$. Thus $C_i(p)$ contains a through-arc of $\Gamma_r$ at $p$. By transverse nonstraddling, $F_i$ misses the punctured $u=0$ axis sufficiently close to $r$: at such a point the unit contact with that arc at $p$ is transverse.

The third contact $K_{jk}$ must lie on $\Gamma_s$, since $s$ is also required in §2. It contains a point of strict distance from $r$, so both $j,k$ if supported at $r$ have the same sign relative to $u$. Reverse the coordinate $u$ for this paragraph and the path argument if necessary, so these two hues occur only on $u\ge0$. Let the supported ones be $A_+$, and put $A_-=\{i\}$.

On $v=0,u<0$ only $i$ can supply the $A$ cover from §1. Its component through $r$ therefore has a point strictly in that half, so it cannot have a point with $u>0$, by nonstraddling against $p$. In particular, the compact subset of $F_i$ in a small closed positive half-square $u\ge0$ has singleton component at the origin: any connected subset joining that point to another would either reach $u>0$ or contradict absence on the punctured axis.

For clarity, choose a fixed small outer half-square radius $b$, measured in the coordinate maximum norm. For some $0<a<b$ no connected subset of this compact forbidden set joins radius $a$ to radius $b$; otherwise compact connected limits would join the origin to radius $b$. Hence in the closed positive half-square annulus $a\le\max(|u|,|v|)\le b$ there is a path avoiding $F_i$ from the positive axis side to the negative axis side. This is the elementary rectangle alternative after straightening the half-annulus: if there were no free crossing between these two sides, a compact connected part of the forbidden closed set would join the other two sides. For instance tile a rectangle by successively finer squares, marking those meeting the forbidden set. Either a side-adjacent free chain connects the chosen sides or a corner-or-side-adjacent marked chain connects the opposite pair, by tracing the boundary of the free cells reachable from the first side. In the latter case along arbitrarily fine meshes a Hausdorff limit gives the connected obstruction. A free chain gives a path with interior in the open rectangle.

The endpoints can be adjusted on the axis within the open free margin and the path moved just inside there to meet the dense open subset in §3. In the opposite half take any path with those endpoints, since $j,k$ are excluded there. This proves the claim.

## 5. Projecting the tree walk to a square

At the two selected endpoints choose supported labels $b_+\in B_+$ and $b_-\in B_-$. The positive path gives a walk in $G_r$ from $b_+$ to $b_-$ using only $B_+,B_-,A_+$. Indeed take the union of the graphs along the path, restricted to these allowed vertices. At interior points the graph is unchanged. At either endpoint at most two labels occur, so the nonempty restricted graph is connected there too. The union is connected by the finite closed-cover argument on a connected path. Similarly use the negative path to walk back using $B_+,B_-,A_-$.

Collapse each label class to its symbol. No edge between the two $B$ classes exists, so the first projected walk has net counts of the path $B_+,A_+,B_-$, and the return has those of $B_-,A_-,B_+$. The resulting closed walk has nonzero net oriented edge counts on this square. But every closed walk in the tree $G_r$ has zero counts on every edge, hence also after projection. This contradiction proves $r\in Z$ and finishes the theorem.

For the stated example of the through-contact hypothesis at an isolated charged triple, use a small circle around that site with no other cycles in its disk. All three triangle edges have nonzero net count there. For each edge, triangulate a larger disk reaching more than two beyond that circle and take the connected group of carrying triangles with nonzero count across it, as in [the lifted pairing proof, §3](component-lifted-circulation.md). Here literal steps suffice. A limiting group is a compact connected common contact, so it cannot reach the outer boundary by the diameter bound. A nonzero interior net coefficient requires a triangle whose chart center has that edge on a cycle, necessarily the isolated site. The group therefore contains that site in the limit as well as a point on the small circle. This works with no isolation hypotheses outside the small disk.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
