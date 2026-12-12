# The degree changes sign between distances one and two

Use the setting of [the equal-triple outer gap](equal-triple-outer-gap.md). Fix a triple $S$ of six hues and one orientation of its complement $T$. At a point $p$ with **exactly** the supports $S$, whose unit circle misses the robust cycle locus, write $d(p)\equiv3\bmod6$ for the signed literal winding on $T$. Alternatively, for a locally finite cycle locus it suffices that the unit circle miss charged sites, as in that theorem.

**Theorem.** For two such points $p,q$,
$$
               1<|p-q|\le2\qquad\Longrightarrow\qquad d(q)=-d(p).
$$
Consequently the relation $|p-q|<1$ on all these points is an **equivalence relation**. Each class has every two of its points at distance strictly less than $\sqrt3-1$, and a constant nonzero degree. Points of different classes of the same degree are at distance strictly greater than two. Different classes meeting a common closed unit disk have opposite degrees, so any closed unit disk meets at most two classes for this fixed $S$.

## 1. The upper contact branch

As in §§1–2 of the cited proof use the compact trace families and a generic perturbation of the two centers. Keep the original signed degrees and choose the perturbed separation $D$ with $1<D<2$; this works also when the original separation is exactly two. Use the same parameters
$$
                     P_t=e_t,\qquad Q_s=(D,0)-e_s
$$
with angles in degrees. The good interval is now $[-\beta,\beta]$ modulo a turn, with
$$
     |(D,0)-e_\beta|=\sqrt3,\qquad
     \cos\beta=(D^2-2)/(2D),\qquad 60<\beta<120 .
$$
The two circles' virtual arc unions for any one hue cannot meet at a unit pair $P_t,Q_s$ **when $0<t,s<\beta$**. Indeed the proof from §2 there applies unchanged in the near case, and in the far case when both endpoints of at least one of the two arcs are good. In the remaining far case both arcs, of length below 60, contain a positive bearing below $\beta$ and a nongood endpoint. Therefore both lie entirely in $(0,180)$. At a nongood endpoint $v$ of one arc, the open nearer interval of bearings on the other circle, if nonempty, is centered at the argument of $(D,0)-e_v$, strictly between $-90$ and zero. It does not reach zero since
$$
 |(D,0)-e_v-e_0|^2-1=(D-1)(D-1-2\cos v)>0
$$
by $\cos v<(D^2-2)/(2D)<(D-1)/2$. It cannot reach $-180$ either since its half-width is below 90. Equivalently all positive bearings have distance strictly above one there, including in the tangency case. At a good endpoint use the original width test: the nearer interval has length at least 60 and cannot fit between two strictly far endpoints of the shorter arc. Thus the two endpoints of the first arc are strictly far from every point of the second, and the width test applied at the good $s$ finishes the proof.

Here is a connected curve of contacts entirely in the indicated region. For $-30\le v\le30$, let $l=2\cos v$ and define
$$
       m(v)=\arccos\frac{D^2+l^2-1}{2Dl},\qquad
       (t,s)=(m(v)-v,\ m(v)+v).
$$
Then $|P_t-Q_s|=1$ by the cosine rule, and $m(v)>|v|$ because $D+1<l^2$. The largest of either argument occurs at $|v|=30$: $m$ increases with $|v|$ since $l^2>D^2-1$. Write $m_*=m(30)$, so $30<m_*<60$. At $v=30$, write
$$
                  e_{m_*-30}+e_{m_*+30}+e_b=(D,0).
$$
We have $\sin b=-\sqrt3\sin m_*<-\sqrt3/2$, so $-120<b<-60$ with the appropriate lift. Thus $60<m_*-30-b<150$, and
$$
          |(D,0)-e_{m_*+30}|=|e_{m_*-30}+e_b|<\sqrt3 .
$$
This proves the claimed strict good-bearing range.

## 2. A swapped pair of parameters

By compactness, the arc unions can be enlarged for the triangle maps while preserving disjoint barycentric supports on the entire contact curve just constructed, as well as for both intrinsic $60^\circ$ shifts. With the same orientation of the triangle of perimeter three, let the real lifts be $F,G$ respectively. The continuous function $G(s)-F(t)$ stays in one interval $[3k+1,3k+2]$ along the curve. But its endpoints use the two ordered pairs $(a,a+60),(a+60,a)$, $a=m_*-30$. Therefore
$$
                 |\,G(a+60)-G(a)+F(a+60)-F(a)\,|\le1 .
$$
The two increments lie within $1/2$ of $d(q)/2,d(p)/2$ respectively by (1) of the equal-triple proof. It follows that $|d(p)+d(q)|\le4$. As their sum is divisible by six, this proves the sign reversal.

Together with the outer gap this proves the class assertions: two successive steps of distance below one preserve the degree and have total displacement below two, so the endpoints must themselves be at distance below one.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
