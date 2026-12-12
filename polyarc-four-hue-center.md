# A four-hue center is necessary in a bounded polyarc six-color map

*Research note, 12 December 2026. Developed with Astra and independently checked within the project; not peer reviewed.*

Assume a locally finite plane map with edges made of straight segments and circular arcs of uniformly bounded radii, with monochromatic connected open regions whose union contains no monochromatic unit pair. No valence condition is imposed. By a *doubly pinned center* we mean the center $c$ of a nondegenerate unit interface arc as in [the double-pinning theorem](polyarc-double-pin-no-trivalent.md): the two side hues are distinct, say $A$ outside and $B$ inside, with an incident far region of hue $A$ at $c$ and an incident near region of hue $B$ there.

**Theorem.** If the map uses at most six hues, there must be a doubly pinned center incident to at least **four distinct open-region hues**. In particular high-valence trichromatic vertices alone cannot make a six-color map possible in this class.

We use only open-region hues throughout; the assigned colors, if any, on the trace itself play no role.

## 1. A positively spanning hue has radial slack

Let $O_h$ be the union of all open regions of hue $h$. Suppose at a point $p$ there are finitely many directions $u_j$ whose positive cone is the plane and some $b>0$ with
$
           p+t u_j\in O_h\quad(0<t<b)
$
for every $j$. Then
$
      \Delta_h(p):=\inf_{z\in O_h}\big||z-p|-1\big|>0.
      \tag{1}
$
Indeed no $z\in O_h$ has $|z-p|=1$: translating $z$ by a sufficiently small $t u_j$ keeps it in $O_h$, giving a prohibited unit edge to $p+t u_j$. If a sequence $z_k\in O_h$ approaches this distance, pass to $z_k\to p+v$, $|v|=1$, approaching from a fixed side. When $|z_k-p|>1$, choose $u_j$ with $u_j\cdot v>0$. Then for one sufficiently small fixed $t>0$ we have $|z_k-p-t u_j|<1$ for all large $k$. Interpolation along the open ray gives a unit edge. For approach from below use $u_j\cdot v<0$ and reverse the inequalities. This proves (1). The same lower bound extends to the closure by continuity.

## 2. The repeated gap hue

At a doubly pinned center with only three incident hues write $C$ for the third. Orient the unit arc around $c$ as $c+v(\theta)$, where $v(\theta)=(\cos\theta,\sin\theta)$, $|\theta|\le a$, $0<a<\pi/2$. As in §2 of the double-pinning proof, directions near both $(0,1)$ and $(0,-1)$ are **unavailable** to $A,B$ sufficiently close to $c$. In fact choose small angular neighborhoods so the two endpoint projections on every such direction have opposite signs and magnitudes at least $\sin(a)/2$. For $0<t<\sin(a)$, the squared distances from $c+t u$ to the arc endpoints lie strictly on opposite sides of 1. Neither side hue can occur there in an open region, by connectedness of the corresponding open products and the near/far dichotomy.

Only the three incident hues occur in a sufficiently small neighborhood, by local finiteness. Choose four directions, one just to each side of each perpendicular direction, avoiding the finitely many departing tangents at $c$. These directions positively span the plane and sufficiently short open rays along them miss all trace edges. Thus the rays are of hue $C$, and (1) applies. The argument also shows two incident hues alone are impossible.

## 3. Simultaneous local removal

Suppose there is no center as claimed in the theorem. Then all doubly pinned centers form a locally finite set $P$ of three-hue points, each with the gap hue $C(p)$ just found. The set $Z$ of centers of all current unit arcs is locally finite, since a center is at distance 1 from its arc. For each $p\in P$ choose a small closed square with $p$ in its interior, contained in $B(p,\rho_p)$, where
$
   \rho_p<\min\{1/4,\ \Delta_{C(p)}(p)/4,\ 
                                   \operatorname{dist}(p,Z\setminus\{p\})/4\}
$
and the distance to the empty set is infinite. These squares are disjoint and locally finite. Erase their interior traces, color their interiors by $C(p)$, and add their straight sides to the subdivision, splitting intersections. All old open regions outside remain as before, possibly split into components. Artificial edges between regions of one hue may be kept; the double-pinning argument uses only the open-face near/far relations.

Every single square is safe by its diameter. The radial slack keeps its new hue safe against all old open points of that hue. For two centers $p,q$ with $C(p)=C(q)=h$, both are in $\overline{O_h}$, so
$
   \max(\Delta_h(p),\Delta_h(q))\le\big||p-q|-1\big|.
$
The two allowed displacements together are less than half this distance margin. Hence all square fillings are safe simultaneously.

No new unit arc was created. At every $p\in P$ just one hue is now locally present; every other potential unit-arc center in $Z$ has its old germ unchanged. A surviving double pin there would have been a double pin already: restrict its arc to an open subarc away from new square boundaries. The side and center regions are restrictions of original open regions. A near or far classification of such a pair cannot switch upon restriction, since the corresponding nonempty open products have strict distance bounds. Thus the new map has no double pin, contradicting the double-pinning theorem.

The remaining case is a center with at least four incident hues and a genuine doubly pinned arc. No exclusion of this case or of unrestricted planar six-colorings follows here.
