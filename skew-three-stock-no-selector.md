# No proper selector for a skew three-stock hexagonal cover

We rule out both ordinary and weak measurable six-hue selectors **of this specific cover**, with no periodicity, chart constancy, primary choice, ternary rule, or other condition imposed on the selector. The result is an exact candidate exclusion, not a conclusion about six colors outside the given offer lists. Earlier binary/ternary pruning certificates are not needed.

## 1. The skew stocks

Use $(a,b)$ to represent $(a+b\omega)/2$ in the Euclidean plane, with $\omega=e^{i\pi/3}$. Unit separation is $Q(\Delta a,\Delta b)=4$ for $Q(a,b)=a^2+ab+b^2$. Each native stock uses the open hexagon
$$
H=\{(a,b): \max(|a|,|b|,|a+b|)<1\}
$$
at the respective centers
$$
A_{ij}=(2i,2j),\qquad B_{ij}=(1+2i,2j),\qquad C_{ij}=(1/2+2i,1+2j).
$$
In parity order $(0,0),(0,1),(1,0),(1,1)$ the hue rows are $0123,2345,1045$. The open chart domain $D$ is the complement of the lines $2a,2b,2(a+b)\in\mathbb Z$. All sites used below are strictly in $D$. On this domain A and B already jointly cover: at the one allowed ordinate row $|b-2j|<1$, the axial and sum inequalities leave an open interval of length $2-|b-2j|>1$ for the centers' combined integer abscissae. Any completion convention on the removed mesh lines is immaterial to the impossibility.

Translation by $(4m,4n)$ preserves labels. Translation by $(0,2)$ applies $(01)(23)(45)$. The half-turn $J(a,b)=(3,2)-(a,b)$ exchanges A/B, preserves C, and carries labels by $\sigma=(05)(14)(23)$.

## 2. A whole open raw two-list component is forced

Set
$$
T_0=\{(-r,-1-t): r,t>0,\ r+t<1/2\},\qquad T_1=T_0+(0,2).
$$
On $T_0$ the native A at $(0,-2)$ supplies hue 1, C at $(1/2,-1)$ supplies hue 0, and neither possible B center passes the three inequalities. For B at $(-1,-2)$ the relative sum is $a+b+3>1$; for B at $(1,-2)$ the relative abscissa is $a-1<-1$. Thus $T_0,T_1$ have the same two-element list $\{0,1\}$, with native roles swapped. Both are single open mesh triangles.

Every point $p=(-r,-1-t)\in T_0$ has a unit neighbor in $T_1$: the corner $(0,1)$ of $\overline{T_1}$ is far because $2+t>2$ is its positive ordinate displacement and both coordinates are positive; the corner $(0,1/2)$ is near because the displacement coordinates are nonnegative with sum $3/2+r+t<2$. Move the witnesses slightly into $T_1$ and interpolate. Conversely, for $q=(-r,1-t)\in T_1$, the corner $(0,-1)$ of $\overline{T_0}$ is near (opposite coordinate signs, both magnitudes below two), while the corner $(0,-3/2)$ is far: with $d=5/2-t>2+r$, $Q(-r,d)=(d-r)^2+dr>4$. Interpolate inside $T_0$.

The bipartite unit graph between $T_0,T_1$ is connected. For any point $p$, its unit circle meets the other open triangle in an arc. Choose two nonparallel unit directions $u,v$ to that triangle. The exact four-edge walk with successive displacements $u,-u,v,-v$ returns to $p$. Independently vary the directions of the second and fourth steps, holding the first and third fixed. Their two tangent vectors are linearly independent, so the endpoint covers an open neighborhood of $p$, by the inverse function theorem. The intermediate memberships persist because they are strict. Every graph component therefore meets each triangle in a relatively open set. Connectedness of the triangles and existence of a crossing edge imply one common graph component.

At $p_0=(-.01,.7)\in T_1$, hue 1 is prohibited by a true unit neighbor in the geometric A1-only open triangle with vertices $(-.5,2.5),(0,2.5),(-.5,3)$ (closure vertices listed). This whole open triangle has sole hue 1: A at $(0,2)$ passes all tests; B at $(-1,2)$ fails the sum test since $a+b>2$ and B at $(1,2)$ fails the abscissa test; C has candidate $(.5,3)$, whose relative sum is $a+b-3.5<-1$. The interior endpoints $(-.49,2.51),(-.49,2.98)$ have squared $Q$-distances from $p_0$ equal to $2.6377<4<4.3344$. Thus $p_0$ must be hue 0. Since every path in the above bipartite two-list graph alternates the hues, $T_0$ is entirely forced hue 1.

In particular
$$
R=J(T_0)+(-4,-4)
  =\operatorname{int}\operatorname{conv}\{(-1,-1),(-1/2,-1),(-1,-1/2)\}
$$
is entirely forced hue $4=\sigma(1)$. This result transforms the proof, not an unknown selector; the selector need not be symmetric.

## 3. An unconditional gate forces hue 4 next to the reflected ribbon

The site $q'=(15,-13)/14$ has raw offers $\{2_B,0_C\}$: A at $(2,0)$ fails its sum test, while B at $(1,0)$ and C at $(1/2,-1)$ pass all tests. The whole segment from $u=(23,9)/14$ to $u'=(25,9)/14$ lies strictly in
$$
3/2<a<2,\qquad 2<a+b<5/2 .
$$
Here $0<b<1$; A2 at $(2,0)$ passes all tests, and both B at $(1,0)$ and C at $(5/2,1)$ fail the sum test. At the two segment endpoints
$$
14^2 Q(u-q')=724<784<804=14^2 Q(u'-q').
$$
They lie in one open mesh triangle, hence the segment gives an actual unit neighbor of sole hue 2. It follows that $q'$ is forced hue 0.

On the segment $-.994\le a\le-.9937,\ b=.999$, the strict list is $\{0_A,4_C\}$. Indeed $-1<a<-1/2,\ 0<b<1,\ 0<a+b<1/2$; A at $(0,0)$ and C at $(-3/2,1)$ pass, B at $(-1,0)$ fails the sum test. Along this entire closed segment all sites are in the same strict mesh triangle. The endpoint $Q(q'-(a,.999))-4$ values, multiplied by $(14\cdot10^4)^2$, are $5207600$ and $-7745956$, respectively. So some $s=(a,.999)$ with $-.994<a<-.9937$ is exactly unit from $q'$. It must be hue 4.

But $s$ has an actual unit neighbor in $R$. Its squared $Q$-distance to the corner $(-1,-1)$ is strictly larger than $Q(.006,1.999)=4.008031>4$, since both displacement coordinates are positive. To $(-1,-1/2)$ it is smaller than $Q(.0063,1.499)=2.25648439<4$. Both witness signs extend to interior points of $R$; interpolate inside $R$ to get the exact unit edge to a point already forced hue 4. This is the contradiction.

## 4. Exact finite character, weak transfer, and stability

Although §2 uses a continuum graph to make the proof short, “connected” there means connected by ordinary finite walks. Choose the one actual $R$ endpoint needed in §3 and use a finite walk from its inverse image in $T_0$ to $p_0$; reflect and translate that finite witness, including its unary anchor. Together with the two gate edges and the last conflicting edge this is a finite strict list obstruction. The proof itself does not give a short explicit coordinate list for that walk or a numeric stability radius.

All named lists, including the unary anchors, are verified strictly and therefore constant on a neighborhood of each of those finitely many chosen sites. A common small translation preserves those lists and all their actual unit edges. Weak properness means the monochromatic event has measure zero for a.e. unit direction with respect to position and angle. For each fixed hue and bounded position window the integral of its two indicators across a fixed shift is continuous in the shift (local $L^1$ translation continuity). Hence the event is null for every fixed unit direction. For finitely many fixed edges in the finite strict witness, the translated placements in a sufficiently small disk cannot all have an edge conflict if some weak selector exists: each fixed edge excludes only a null set of translations. This contradicts the finite list obstruction. The same strict finite witness also persists under sufficiently small rigid phase perturbations of the stock layers, or small parameter changes preserving the same offered lists at these sites; this is qualitative existence of an open bad neighborhood, not an explicit size or a claim that perturbed stocks remain proper or cover.

The [exact arithmetic replay](verify_skew_three_stock_no_selector.py) checks the strict distance signs. It does not enumerate the finite walk in §4. The same replay is given below:
```python
def q(a,b): return a*a+a*b+b*b

p = (-10,700)  # thousandths
p_end = [(-490,2510),(-490,2980)]
assert [q(a-p[0], b-p[1]) for a,b in p_end] == [2637700,4334400]
assert 2637700 < 4000000 < 4334400
q0 = (15,-13)  # fourteenths
u = [(23,9),(25,9)]
assert [q(a-q0[0], b-q0[1]) for a,b in u] == [724,804]
assert 724 < 784 < 804
end = [(-9940,9990),(-9937,9990)]  # ten-thousandths
D = 140000
sgn = [q(q0[0]*10000-a*14, q0[1]*10000-b*14)-4*D*D for a,b in end]
assert sgn == [5207600,-7745956]
assert q(6,1999) == 4008031 > 4000000
assert q(63,14990) == 225648439 < 400000000
```

---

AI-assisted working note, independently checked within the project and not peer reviewed. This fixes the three offered stocks and differs from approximate six-color constructions such as the [periodic unit-distance work of O’Neill et al.](https://charlesponeill.com/maths-releases/hadwiger-nelson/). The [Hadwiger–Nelson question](https://github.com/openai/math/blob/main/lean/docs/158.md) remains open for unrestricted six-colorings.
