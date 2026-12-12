# A closed-walk obstruction for a whole guard component

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra and independently checked within the project; not peer reviewed.*

Let $V$ be any nonempty connected open set of genuine 6 in a dense-open six-coloring, in which the link of 6 projects properly to three labels. In particular this applies to both 81919 and 98047. For ordinary real or algebraic input it applies to every connected open set prescribed to be 6, via [closed-list transfer](closed-list-palette-dense-open.md) with the other five admissions in the complement. No minimality or leaf saturation is needed.

For any closed walk of unit edges $x_0,\ldots,x_\ell=x_0$, choose on each directed edge one of its equilateral apices $h_j$ in $V$. Put $\epsilon_j=+1$ when the apex is on the left and $-1$ when on the right. Form the closed curve taking each edge by the short arc on the **unit circle about the chosen apex**, and let $w$ be its winding about any point of $V$. Set $S=\sum_j\epsilon_j$. Then
$$
                       \boxed{\quad 3|6w-S|\ \le\ \ell.\quad}
$$
Repeated vertices, edges and apices are allowed. This test only needs a finite set of guard apices within a common connected open set; it requires no contained disk of a prescribed radius.

## 1. The shadow is an annulus up to homotopy

All mutual distances in $V$ are strictly less than one by connectedness, openness and unit propriety. For a prescribed ordinary algebraic input the same property follows after transfer, or directly by approximating a unit pair inside open sets by an algebraic unit pair. Put $W=V+S^1$, $Q=V+B(0,1)$ with the open ball and $L=\bigcap_{h\in V}\overline B(h,1)$. Then
$$
                               W=Q\setminus L.
$$
Indeed a unit hit gives both strict signs by moving the center slightly in $V$; conversely the two signs give a hit by connectedness. Fix $h_0\in V$. Every disk forming $Q$ contains $h_0$, and $L$ is convex and contains $V$. Radial interpolation from any $x\in W$ to $h_0+(x-h_0)/|x-h_0|$ stays in $Q$ by star-shapedness, avoids $L$ by convexity, and fixes the circle about $h_0$ of radius one. This is a deformation retraction. Consequently the chosen rim arcs avoid $V$, their winding is independent of $h_0$, and it counts the class of the loop in $W$.

## 2. The degree is three modulo six without a saturation assumption

Use [the integer height construction, first section](guard-shadow-integer-lift.md) in $W$. Identify the three labels with $0,1,2$ modulo three and measure the target in units of one edge. Write $3n$ for the height gained on a positive circuit around $h_0$. For a link oriented with its guard on the left, use the lift transported along the short positive rim arc about its guard. There is one integer $m$ such that every such link with genuine endpoints has gain
$$
                          3m+1\quad\text{or}\quad 3m+2.
$$
Indeed the space of these links with marked guard is $V\times S^1$, path-connected, and the short arcs give the compatible transports along every path. The opposite orientation negates the gains. These bounds sum on any finite walk with genuine ends by a tiny common translation of all its sites and guards, as in the height construction; openness of $V$ retains all guards and the end lifts vary within their local constants. For a closed walk one can likewise translate the vertices, even if none was genuine originally. The translated arcs are homotopic in $W$ by the translation interpolation.

On a six-step positive regular wheel about any $h\in V$, summation gives $6m+2\le n\le6m+4$, since its circle encloses $h_0$. At either extreme **every** positive link with genuine endpoints has the same gain, since it is part of such a wheel. Here complete the wheel by a small common translation making all sites genuine, retaining the two end heights. We show the extreme is impossible.

Suppose all positive links have one fixed gain. At any $x\in W$ the positive outgoing unit edge vectors include an open arc of directions, by the open guard margin. Take two nonparallel such vectors $u,v$, and consider the four steps
$$
                         u,\quad -R_\alpha u,\quad
                         v,\quad -R_\beta v ,
$$
where $R$ denotes rotation. At zero parameters these are two backtracks. For small $\alpha,\beta$ the respective left, right, left, right guard choices all remain in $V$ by continuity. The displacement $(I-R_\alpha)u+(I-R_\beta)v$ has nonsingular derivative at zero. The same four-step construction therefore joins any two sufficiently nearby points of a ball about $x$, by shrinking the ball and angle ranges: translating the start a little preserves those margins and does not change the displacement map. Whenever both ends are genuine their projected labels agree, since opposite gains cancel, using a tiny common translation if needed for intermediate sites. These balls give one projected label each, agreeing on overlaps by genuine density. They give a single label throughout connected $W$, impossible on a link with genuine ends. Thus
$$
                                n=6m+3.
$$

## 3. A finite obstruction and a rhombus

On the walk in the statement the transported total is $3nw$. Each signed step differs from $(3m+3/2)\epsilon_j$ by exactly $1/2$. Hence
$$
                   |n|\,|6w-S|\le\ell .
$$
Since $|n|\ge3$, this proves the test. If a single such walk has $6w\ne S$, it also bounds the degree of the entire component.

In particular the four left equilateral apices of a counterclockwise unit rhombus cannot all belong to $V$. Indeed $S=4,\ \ell=4$, while $|6w-4|\ge2$ for every integer $w$, with no need to identify the winding. For a unit square centered at the origin these apices are
$$
          \left(\pm{\sqrt3-1\over2},0\right),\qquad
          \left(0,\pm{\sqrt3-1\over2}\right).
$$
Thus even an arbitrarily thin connected **open** guard neighborhood of a tree through these four sites is forbidden. The assertion does not follow merely from their belonging to four disconnected guard patches or to a closure of an arbitrary ordinary color class.
