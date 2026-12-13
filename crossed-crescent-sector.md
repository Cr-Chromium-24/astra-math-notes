# A crossed two-contact crescent forces a sector

Use disjoint genuine open hues \(O_i=\operatorname{int}F_i\) of dense union, \(F_i=\overline{O_i}\), proper on genuine unit pairs, with all genuine unit equilateral palettes in a fixed list. Let \(J\) be a set of hues. Suppose that every allowed palette disjoint from \(J\) contains \(h\). The [single-chord crescent](241663-crescent.md) applies to unit endpoints in the same components of each hue of \(J\). We give a variant in which **neither** unit pair need share a component.

**Lemma.** Suppose
\[
 |v-w|=|p-q|=1,\quad 0<|v-p|<1,\quad 0<|w-q|\le1,\quad |v-q|,\ |w-p|\le1.
\]
For every \(i\in J\), suppose \(v,p\) belong to a common \(F_i\) component and \(w,q\) belong to a common \(F_i\) component. Then a nonempty open sector with vertex \(v\), reaching all sufficiently small positive radii in a fixed interval of directions, lies in \(O_h\). In particular \(v\) **cannot alternate** \(h\), by [the alternating tangent lemma, §1](reciprocal-switch-single-hue.md). The conclusion holds with any ordering satisfying these hypotheses.

## 1. The angular margin

Use degrees and write \(e_t=(\cos t,\sin t)\). Normalize \(v=0,\ w=e_0,\ p=d e_\theta\), where \(0<d<1\) and reflection permits
\[
          0\le\theta\le\beta=\arccos(d/2),\qquad 60<\beta<90.
\]
The upper bound follows from \(|w-p|\le1\). The closed lens \(\overline D(v,1)\cap\overline D(w,1)\) contains \(q\). The farthest point of this lens from \(p\) is one of its two corners \(e_{\pm60}\), with the lower one at least as far. Indeed the norm squared is strictly convex, so takes its maximum on the boundary. On the arc about \(v\) the direction opposite \(p\) is not in the arc, since the arc faces right and \(p\) has positive first coordinate. The analogous direction from \(w\) opposite \(p-w\) has positive first coordinate and misses the left-facing arc about \(w\). Thus only the corners can maximize. Consequently \(\theta\ge\beta-60\) from \(|p-q|=1\), **strictly** if \(|q|<1\).

We claim there is an angle \(\phi\), with an open margin, such that all sufficiently small \(x=r e_\phi\), \(r>0\), have their distances to \(w,q\) on **strictly opposite** sides of one, and such that
\[
                  |e_t-p|>1,\qquad e_t\cdot e_\phi<0
\]
hold on a common open interval of bearings \(t\) of length **greater** than \(120\).

* If \(|q|<1\), use \(\phi=90+\epsilon\) and \(180+\epsilon<t<360+\theta-\beta\), with \(0<\epsilon<\theta+60-\beta\). Then \(x\) is exterior at \(w\), interior at \(q\).
* If \(|q|=1\), it has bearing \(\theta-\beta\in[-60,0)\). Indeed \(|q-p|=1\), the other bearing \(\theta+\beta\) exceeds \(60\), and \(q\ne w\). Use \(\phi=90-\epsilon\) and \(180-\epsilon<t<360+\theta-\beta\) for \(0<\epsilon<\min(\beta-\theta,180-\theta-\beta)\). Now \(x\) is interior at \(w\), exterior at \(q\). The interval has length at least \(120+\epsilon\).

These inequalities follow directly from the two arcs \((\theta+\beta,360+\theta-\beta)\) and \((\phi+90,\phi+270)\). Take a **compact** subinterval \([a,b]\) still of length greater than \(120\), vary \(\phi\) slightly, and then choose a uniform small radius. For all these \(x\), all \(x+e_t\), \(a\le t\le b\), are strictly inside the unit disk at \(v\) and outside the one at \(p\).

## 2. A forced role

The points \(x\) avoid every label in \(J\), because distances to a connected subset of a single closed hue cannot strictly straddle one at a point of that hue, by genuine approximation. Apply this to the components through \(w,q\). By the same argument at the components through \(v,p\), each point \(x+e_t\) avoids those labels.

In the connected family of unit equilateral triangles
\[
                 (x,\ x+e_t,\ x+e_{t+60}),\qquad a<t<b-60,
\]
the role of label \(h\) is locally fixed. Here \(r,\phi\) vary as above. For detail, at each triangle all three vertices have neighborhoods avoiding \(J\). Some vertex supports \(h\), by small translation into the dense genuine opens. At a vertex supporting \(h\), another support would, by [local robust connectedness](robust-contact-cycles-closed-cover.md), give a robust edge incident to \(h\). On a nearby witnessing continuum use the [genuine wheel argument](common-star-no-genuine-support-continuum.md) in directions near those to the other two vertices. Their genuine pair would admit completion both by \(h\) and by another label, impossible because it avoids \(h\) and both palettes must use \(h\). Thus the vertex has only label \(h\); no second vertex can share it by genuine-to-closed unit avoidance. This proves local constancy.

Neither moving vertex can have this role. For fixed \(x\), each traces a connected arc of length in degrees greater than \(60\), containing two points a unit apart. Hence \(x\) has the role and the asserted sector follows.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
