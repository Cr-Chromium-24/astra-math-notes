# Three remaining hues force a literal circulation of size at least three

Use a proper dense-open sample with locally finite robust cycle locus $Z$, as in [component-lifted circulation](component-lifted-circulation.md). Let $A(h,r)$ denote the **component** circulation summed over the closed radius-$r$ disk, $r\ge1/\sqrt3$. Only finitely many component vertices are incident with its nonzero coefficients. Its *literal projection* replaces each component vertex by its hue and sums signed edge coefficients.

**Theorem.** Suppose the incident vertices use at most three distinct hues. Then they use exactly three, and the literal projection is $d$ times the oriented triangle on those hues for an integer $d\ne0$. Put $\alpha(r)=2\arcsin(1/(2r))$. One has
$$
                 \operatorname{dist}\!\left(
                \frac{d\,\alpha(r)}{2\pi},\,\mathbb Z\right)
                  \ \ge\ \frac13.
$$
In particular, at radius one, **$|d|\ge3$**. If the component sum stays unchanged also for radii slightly below one, then **$d\equiv3\pmod6$**. Either orientation of the literal triangle may be used.

For example, in a six-hue sample at **any** $h$ with exactly three supported hues and with no charged site at distance one, the other three hues must carry this odd multiple of three. A charged site here means $a(q)\ne0$ in the small-loop notation of the disk theorem. Indeed any support edge involving a hue at $h$ would have an inside terminal at unit distance by the nonstraddling argument in [charged neighbors, §2](high-support-unit-neighbors.md), and the finite local sum is stable on both sides of one.

## 1. Avoiding simultaneous extremal contacts

We record the following perturbation fact for a **fixed** finite collection of labeled components and a fixed $s>1/2$. Outside a closed set of centers of empty interior, no two points of these components of the same hue, both on $S(h,s)$, are unit apart. The components can coincide.

By the [component sign lemma](short-lifted-cycle-barrier.md), for any same-hue pair $C,C'$ all cross distances are at most one or all are at least one. For their unit pairs $x,y$ write
$$
              x=m+u/2,\qquad y=m-u/2,\qquad |u|=1.
$$
Use primes for another pair and put $v=m-m'$, $w=(u+u')/2$. The two cross comparisons are $|v\pm w|$, and $|w|^2=1-|u-u'|^2/4$. The possible centers are
$$
                  h=m\pm\sqrt{s^2-1/4}\,R u
$$
where $R$ is the quarter-turn.

* If both cross distances are at most one, adding their squared inequalities gives $|v|\le|u-u'|/2$. Thus the possible centers are in two Lipschitz images of subsets of the unit circle.
* If both are at least one, then
$$
       |u-u'|\le 2|v|,\qquad 2|v\cdot w|\le |v|^2.
$$
Cover the compact set of such pairs with finitely many pieces on each of which the midpoints have diameter at most $1/2$ and the directions are within $1/4$ of a fixed unit vector $u_0$. For two pairs of the same piece,
$$
         |v\cdot u_0|\le |v|^2/2+|v|/4\le |v|/2 .
$$
Hence their midpoint coordinates perpendicular to $u_0$ determine the midpoints with Lipschitz inverse, and the directions are Lipschitz functions of those midpoints. Again the displayed centers are in finitely many Lipschitz images of bounded subsets of a line.

Such images have area zero, for example by dividing the parameter interval into short intervals and covering their images by proportional disks. Compactness of the unit pair set makes the exceptional set closed. This proves the perturbation fact without any smoothness hypothesis on the supports.

## 2. Arcs of one hue are disjoint from their shift

First fix $s>1/\sqrt3$ with no site of $Z$ on the circle, at which the sum in the hypothesis is realized. A small perturbation of the center leaves this sum unchanged by local finiteness. Use §1 to take a center with strict avoidance on its circle for the finite vertex list of that sum. Use the disk theorem at this perturbed center and **this same radius**: the angular proof there for circles avoiding $Z$ gives a total winding of one, not just existence of a winding cycle.

For each incident component $C$ let $I_C$ be the closed shortest arc containing its trace directions on the circle. The trace is nonempty and compact, and its chord diameter is now strictly below one. Hence $I_C$ has length strictly below $\alpha=\alpha(s)<2\pi/3$, with endpoints in the trace. Directions of any two incident components joined by an edge have a common member, by their actual paired contact.

For each hue $i$ take $L_i$ to be the union of its arcs $I_C$. Then
$$
                              L_i\cap(L_i+\alpha)=\varnothing.
$$
Indeed, for two near components all trace cross distances are strictly below one by perturbation; the whole combined trace therefore lies in an arc strictly shorter than $\alpha$ by the open-semicircle argument of the disk theorem. In the far case every cross distance of trace points is strictly greater than one. The two arcs must be disjoint since otherwise one would contain an endpoint of the other, impossible as each is shorter than $\alpha$; both intervening gaps exceed $\alpha$ by the endpoint comparisons.

## 3. From the lifted angular degree to the literal triangle

Map the finite support graph of the circulation to the angular circle by sending a component vertex to the midpoint of $I_C$. On each edge first travel to a direction common to its two traces, pause there, then travel to the other midpoint, using short arcs. Write $\gamma$ for this graph map. This has the angular increment of the midpoint construction: each half has length below $\alpha/2$, so the combined increment agrees with the unique short arc. The image of a chain realizing the circulation thus has total winding one by the disk theorem. In particular the arcs $L_i$ cover the circle, since omitting one direction would give zero winding on every closed walk.

Use three labels, adding unused ones temporarily if necessary. Enlarge the three finite closed arc unions to open sets $U_i$, still disjoint from their respective $\alpha$-shifts, possible by compactness. At no direction do all three occur, since its shift must be covered. A continuous partition of unity subordinate to this cover gives a map $f$ into the boundary of the triangle of labels. One can take normalized distances to the respective complements. At $t,t+\alpha$ the sets of positive barycentric coordinates are disjoint.

The graph map $f\circ\gamma$ is homotopic on the triangle boundary to the literal projection. Indeed parametrize the latter on each edge by waiting at the first label, traversing the literal edge during the pause of $\gamma$, and then waiting at the second label. At each time both maps use only labels in the open cover at that direction, a common face of dimension at most one. Straight interpolation inside that face gives the homotopy, agreeing at vertices.

Consequently the literal projection has winding $d=\deg f$, since the angular winding was one. Parameterize the triangle perimeter by a circle of length three, each literal edge of length one, and lift $f$ to $F:\mathbb R\to\mathbb R$ with $F(t+2\pi)=F(t)+3d$. Two points on the perimeter with disjoint barycentric supports differ by between one and two modulo three. Hence for one integer $m$, independent of $t$ by continuity,
$$
                 3m+1\ \le\ F(t+\alpha)-F(t)\ \le\ 3m+2 .
$$
Averaging over one period gives the assertion, since the mean increment is $3d\alpha/(2\pi)$. This excludes $d=0$, and thus requires all three labels. The literal circulation on the triangle has that same coefficient on each oriented side.

## 4. Radius endpoints and a shell consequence

For an arbitrary closed radius $r\ge1/\sqrt3$ move first to $s>r$ sufficiently close, missing $Z$ on the new rim and adding no sites to the sum. Such radii form an interval. The preceding inequality holds at every such $s$ with the same $d$, hence at $r$ by continuity. At $r=1$, taking $s>1$ gives $\alpha(s)<\pi/3$, so $|d|\ge3$. If the sum stays unchanged on both sides, the inequality holds throughout a neighborhood of one. Since $d\ne0$ and $\alpha$ is strictly decreasing, $d/6$ cannot be an endpoint of the allowed intervals modulo one. Its only possible residue is $1/2$, proving $d\equiv3\bmod6$.

For the three-supported center with no unit charged neighbor described after the theorem, there must be charged sites at distances in **each** of
$$
          \left[\frac1{2\sin40^\circ},\,1\right),
          \qquad
          \left(1,\,\frac1{2\sin20^\circ}\right].
$$
Indeed on the constant-sum radial interval about one, the distance of $d\alpha/(2\pi)$ to its value at one can be at most $1/6$ by continuity within a single allowed interval. Thus $|\alpha-60^\circ|\le60^\circ/|d|\le20^\circ$. If either indicated shell were free of charged sites, local finiteness would extend the same sum a little beyond the corresponding endpoint, contradicting this bound.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
