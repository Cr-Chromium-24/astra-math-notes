# A 55-site ordinary terminal veto and an exact finite compiler for profile 131064

*Research note, 12 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

This gives a finite alternative to the [earlier whole-plane rail proof](131064-full-rail-profile-exclusion.md). **This provides an explicit finite terminal gadget, not an instantiated finite Euclidean graph that is not five-colorable.** Attached along the edges of any finite genuine non-five-colorable Euclidean unit graph, it compiles an unmarked finite obstruction to the particular allowed palette profile 131064. Even that compiled conclusion is not an unrestricted non-six example.

Use $G=\{1,2\}$, $B=\{3,4,5\}$, $M=131064$, $\lambda=e^{i\pi/3}$, $t=1+\lambda$, $w=t\lambda=2\lambda-1=i\sqrt3$, $z=(5+i\sqrt{11})/6$. The only palette laws used are that each actual proper unit triangle with two G vertices has third hue 6, and a triangle with literal 6 cannot have two B vertices. In particular a triangle with a G and B vertex cannot complete with another G. These are restrictions of the stated profile, so the argument also excludes any smaller allowed triangle family satisfying them after a common relabeling.

## 1. A 21-site collinear stopper

Three collinear sites $a,a+w,a-w$ at spacing $\sqrt3$ cannot all be literal 6 in the following finite stencil. The proof uses **both** $\xi=z$ and $\xi=\bar z$. For either choice put $s_\xi=(1-\xi)t$, a unit vector because $|1-\xi|=1/\sqrt3$. (For the conjugate choice, $s_{\bar z}=\lambda\overline{(1-z)t}$; it lies in the conjugate mixed unit orbit, not literally $\overline{(1-z)t}$.)

For $u=\lambda,-\lambda$, attach the three sites
$
 l=a+tu-\xi u,\qquad r=a+tu-\xi\lambda u,\qquad k=a+s_\xi u.
$
The outer pins $q=a+tu=a\pm w$ and the point $k=q-\xi tu$ are the two equilateral unit-triangle apices on $lr$. In fact $l-r=\xi(\lambda-1)u$, the two $q$ differences have unit length, and $k-l=-\xi\lambda u,\ k-r=-\xi u$. The point $k$ is unit from $a$. Thus $q=6$ disallows $BB$ at $l,r$; $k\ne6$ disallows $GG$ at $l,r$; the two endpoints are non-6 since adjacent to $q$. Hence they are one G and one B, forcing $k\in B$. This works for both $k=a\pm s_\xi\lambda$.

Choose one sign $\sigma=\pm1$ and attach
$
 X=a+\sigma s_\xi,\qquad Y=a+\sigma s_\xi\bar\lambda,\qquad
 R=a+\sigma\,3(1-\xi).
$
Both $X,Y$ are unit from $a$. The site $X$ is unit from $a+\sigma s_\xi\lambda$, and $Y$ is unit from $a-\sigma s_\xi\lambda$ because $\bar\lambda+\lambda=1$; hence both $X,Y$ are G by those triangles with $a=6$ and known B. Also $Y-X=-\sigma\lambda s_\xi$, and its far apex
$
 X+\lambda(Y-X)=a+\sigma(2-\lambda)s_\xi
                =a+\sigma\,3(1-\xi)=R
$
must be 6. This uses a single actual unit triangle, not an infinite rail.

Use $(\xi,\sigma)=(z,+1),(\bar z,-1)$, with both braces in each sign-choice instance as above. The two forced 6 roofs are now unit apart, since their difference is
$
 3(1-z)+3(1-\bar z)=3(2-5/3)=1.
$
This directly contradicts properness. At $a=0$ the union of all named sites has **21 distinct sites, 39 actual unit edges, 16 actual unit triangles**. No invented edge, external mark rule, parity choice, or circle limit is used.

## 2. The explicit 55-site terminal graph

Normalize the two terminals to $1,\lambda$; their unit edge $1-\lambda$ is left unaltered. Take $0$, the six rim sites $u_j=\lambda^j$, and the four nominated outer roofs $q_j=t\lambda^j$, $j=0,1,3,5$, all indices modulo six. The roofs of $u_j,u_{j+1}$ are $0,q_j$.

Assume the terminals have labels 1 and 2 in either order. Then $0,q_0$ have hue 6. The two adjacent potential extra guards $u_2,u_5$ are prohibited using **two** copies of the already independently audited 21-site coarse-equilateral-triangle veto. Its root coordinates are $1,\lambda^2,\lambda^4$; for $j=0,5$, use the exact isometry
$
 X\longmapsto \lambda^{j+4}(X-1).
$
The three roots become $0,q_j,q_{j+1}$. If $u_2$ were a guard, the edge $u_1u_2$ would force $q_1=6$, violating the $j=0$ copy. If $u_5$ were a guard, the edge $u_5u_0$ would force $q_5=6$, violating the $j=5$ copy. Both are non-6 by adjacency to the center, hence both B. The adjacent rim triangles with $u_3,u_4$ force those respective sites into G. Their unit edge then gives $q_3=6$. The three sites $0,q_0,q_3=0,t,-t$ are the collinear stopper's roots after rotation by $\bar\lambda$. Include the stopper from §1 under this isometry to get the contradiction.

The exact point set is this union, with duplicate coordinates identified. The previously audited coarse-triangle prototype is specified in [the coarse-triangle note](131064-coarse-triangle-21-site-veto.md); the new standalone [exact replay](verify_131064_one_edge_veto.js) regenerates it, checks all required mixed-roof, guard-triangle and inter-roof edges of §1, checks the exact root isometries, and prints the terminal gadget census **55 distinct vertices, 151 actual unit edges, 69 actual unit triangles**. Invoke with `--points` for all integer quadruples $(x_1,x_2,y_1,y_2)$ representing $(x_1+x_2\lambda+z(y_1+y_2\lambda))/3$. All three constituent stencils and their images are in this one algebraic coordinate domain. No model solver or field quotient is used.

## 3. De-pinning by attachment to any true finite non-five core

Let $F\subset\mathbb R^2$ be a finite set whose genuine Euclidean unit-distance graph is not 5-colorable. For each actual unit edge $xy$ of $F$, attach one isometric image of the single terminal graph $T$, using
$
             v\longmapsto x+(v-1)\frac{y-x}{\lambda-1}.
$
The multiplier has modulus one. Images preserve actual unit edges and triangles, and restricting any proper labeled $M$-coloring to an image gives a proper $M$-coloring of the entire terminal gadget. Any extra edges, triangles, or overlaps across images cannot invalidate the restriction argument. The union has at most $|F|+53|E(F)|$ sites. No edge of $F$ can now be $12$. Merging the global labels 1 and 2 on $F$ gives a genuine proper 5-coloring of $F$, contradiction. This is a uniform finite compiler requiring no coloring decisions and no pinned labels in its output.

An explicit **local** gadget also gives a short direct proof of the full **ordinary** profile theorem: any proper plane coloring with this palette would have no $12$ edge by §2, so merging 1 and 2 globally would give a proper plane five-coloring, contradicting [OpenAI, The Euclidean plane is not five-colorable, Theorem 1.1, September 2026](https://github.com/openai/math/blob/adc7f1241b42e322a6451854ab7e4b4c146bf78a/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/paper.pdf). This also gives the algebraic-plane version using the lower bound there. Alternatively graph compactness gives a finite Euclidean $F$; its finite unit-edge realization can be transferred to real algebraic coordinates by real closedness while preserving distinct vertices and asserted unit edges.

**Finite core status.** The cited OpenAI proof does not instantiate a finite Euclidean non-five graph; its [Corollary 1.5 proof](https://github.com/openai/math/blob/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/introduction.tex#L1345) expressly uses a compactness-supplied existential graph. The recent [Decalion research catalogue](https://github.com/decalion89/chromatic-number-of-the-plane#towards-an-explicit-graph-for-six) likewise distinguishes its explicit finite-field six-chromatic examples from the missing Euclidean graph. No actual non-five Euclidean core or already instantiated unmarked point set is supplied here. The compiler is nevertheless effective on a given core in algebraic coordinates; exhaustive enumeration of algebraic point sets and finite five-colorings would eventually supply one by the cited existence, with no practical size estimate.

The terminal gadget by itself is not an unmarked obstruction: reduce its coordinates modulo 2 into $\mathbb F_4$, sending both $\lambda$ and $z$ to the same primitive cube root and $1/3$ to 1. On the five exact unit orbits $1,z,\bar z,(1-z)t,(1-\bar z)t$ times the six Eisenstein units, each step reduces to a nonzero element (all factors shown are nonzero). This gives a proper four-coloring; use the allowed four-name subpalette $\{1,3,4,5\}$. Do not infer the unrestricted plane is not six-colorable.
