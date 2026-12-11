# The forced B2345/C1045 row fails throughout the entire low transverse interval

*Research note, 12 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

The central transverse stocks in fine coordinates have native hexagon $\max(|a|,|b|,|a+b|)\le1$, norm $Q=a^2+ab+b^2$ with unit condition $Q=4$, and phases
$
 A:(0,0),\qquad B:(1+\epsilon,0),\qquad C:(\alpha,1),
 \qquad \alpha=(1+\epsilon)/2,\qquad t=1-\alpha .
$
Their actual native centers are obtained by adding $(2i,2j)$ to the stock phase. Assume $0<\epsilon\le\sqrt5-2$, so $3/8<t<1/2$, and A/B parity words are $0123,2345$ on a fixed six-hue alphabet, in order $2(i\bmod2)+(j\bmod2)$. The hue given to each actual C tile, and the subsequent pointwise selector, are otherwise arbitrary.

**Theorem.** There is no proper ordinary or weak selector. In this row the [exact low cap-shadow proof](detuned-hex-low-non-aligned-primary-shadows.md) forces C to the parity word $1045$, without imposing periodicity on the selected point hues. The result below supplies the missing contradiction **uniformly in the entire low interval**, using a phase-tracking gate and a rigid binary ribbon; it is not just qualitative persistence from the undetuned stock. Given the three fixed words, the geometry proof below also works at $\epsilon=0$ (there is no general arbitrary-C forcing claim at zero).

## 1. The binary ribbon remains rigid under detuning

Set
$
 T_0=\{(-r,-1-v):r,v>0,\ r+v<t\},\qquad T_1=T_0+(0,2).
$
The only offers on $T_0$ are $A_{0,-1}=1$ and $C_{0,-1}=0$. At its absolute ordinate $b=-1-v$, the relevant A/B row has index $-1$, and $w=b+2=1-v\in(0,1)$. The A section is $(-1,v)$; the B gap is $(\epsilon-1+v,\epsilon)$, containing $-r$ since $r+v<t<1-\epsilon=2t$. The C local point in its row of center ordinate $-1$ is $(-r-\alpha,-v)$, whose coordinate sum exceeds $-1$ because $r+v<t$; all other closed offers are excluded. On $T_1$, the two hue roles switch by changing the native vertical parity. Every point has an exact unit neighbor in the opposite chart by the translations $\pm(0,2)$. Because the chart is open, at each such starting point there are two nonparallel unit steps into the opposite chart. Compose their two out-and-back walks. Vary only the return angles; the endpoint map has rank two at the exact return, with intermediate open memberships preserved. An even unit walk on these two-label charts preserves hue. Therefore each point's hue is constant in a neighborhood within its ribbon, and connectedness of the triangles forces each entire ribbon to be constant, with opposite hues.

The point $p=(-1/100,7/10)\in T_1$ cannot be hue 1. The A-only cap $P+(0,2)$ of $A_{0,1}$ has closure vertices $P_0+(0,2)=(-t,3-t)$ and $P_1+(0,2)=(-t,3)$. Their displacement from $p$ is respectively $(-t+.01,2.3-t)$ and $(-t+.01,2.3)$. The first has opposite signs and magnitudes below 2, hence $Q<4$; the second has $Q>Q(-.5,2.3)=4.39>4$, since the horizontal coordinate is greater than $-.5$ and the squared norm increases with it on this range. Interior approximation in this convex cap gives a true unit blocker of hue 1. Thus $T_1$ is hue 0 and $T_0$ hue 1.

The isometry $I(a,b)=(2\alpha+2,2)-(a,b)$ swaps A and B, sending their indices $(i,j)\mapsto(1-i,1-j)$, and sends the C index to $(1-i,-j)$. For these words it acts on labels by $(05)(14)(23)$. The common translation $(-4,-4)$ preserves all stock labels. Transforming the whole finite forcing witness, not assuming any symmetry of the selector, shows that
$
 R=I(T_0)+(-4,-4)=\{(-2t+u,-1+v):u,v>0,\ u+v<t\}
$
is entirely hue 4.

## 2. A detuning-tracking gate forces the same hue

Take
$
 q=(11/10+\epsilon,-19/20).
$
Its only offers are $B_{00}=2$ and $C_{0,-1}=0$. Check the native relative vectors: B gives $(.10,-.95)$, C gives $(\alpha+.10,.05)$, both strictly inside. The only possible A index $i=1,j=0$ has relative sum $-1.85+\epsilon<-1$, while $A_{00}$ fails horizontally. No other closed offer occurs.

The A2-only cap at $A_{1,0}$ is $P+(2,0)$. Relative to $q$, the cap's vertices $P_0+(2,0)$ and $P_1+(2,0)$ have vectors
$
 (t-.10,\ 1.95-t)\quad\text{and}\quad(t-.10,\ 1.95).
$
The first has $Q\le Q(.40,1.575)<4$ since $t>3/8$; the second has $Q\ge Q(.275,1.95)>4$. Both are strict, hence $q$ has a unit neighbor of sole hue 2 in the cap and must be hue 0.

Now use the connected closed segment in parameter $\xi$
$
 s(\xi)=(-2t+\xi,\ .99),\qquad .02\le \xi\le .15.
$
Despite using segment endpoints, its entire image is in one **strict** list chart: the A00 section is $(-1,.01)$; the B gap is $(-2t+.01,\epsilon)$; and C has only $C_{-1,0}$ with local vector $(1-t+\xi,-.01)$ strictly in its hexagon. Thus only $A_{00}=0,C_{-1,0}=4$ occur. The displacement from $s(\xi)$ to $q$ is $(2.10-\xi,-1.94)$, since $2t+\epsilon=1$. The endpoint squared norms straddle 4:
$
 Q(2.08,-1.94)=4.0548>4,\qquad Q(1.95,-1.94)=3.7831<4.
$
At the exact unit root the same strict list therefore forces hue 4.

But every $s(\xi)$ on that segment has a unit neighbor in $R$. Its displacement from the corner $(-2t,-1)$ of $R$'s closure has norm $Q(\xi,1.99)\ge Q(.02,1.99)=4.0003>4$. Its displacement from the vertex $(-2t,-1+t)$ has norm $Q(\xi,1.99-t)\le Q(.15,1.615)<4$. Interior points of $R$ retain both strict signs; the connecting segment gives the required unit edge. Both endpoints are forced hue 4, contradiction.

All charts and caps are the actual open stock offers and exclude other closed tiles at the witness points. The ribbon argument uses ordinary finite walks to implement each needed connection; thus it yields a finite list obstruction combined with the caps and the prior C-label forcing. At a fixed $\epsilon>0$ the finite strict witness survives small common rigid motions and small changes in both stock translations. For a weak selector, generic sufficiently small reposes satisfy all finitely many pointwise offers and unit-edge rules by reanchoring; hence weak selectors are excluded as well.

This lifts the number of all-low excluded union-five/six primary words among the earlier 26 normalized representatives from 15 to **16**. In particular it says nothing about the only slightly similar still-unresolved B2405 forced word $C=5341$, or about the ten remaining cases altogether.

Optional arithmetic replay (integers are in the indicated coordinate units):
$
\begin{array}{c|r|r}
\text{vector in fine coordinates}&\text{denominator}&Q\text{ numerator}\\\hline
(-.5,2.3)&10&439\\
(.40,1.575)&200&130825\\
(.275,1.95)&200&176575\\
(2.08,-1.94)&100&40548\\
(1.95,-1.94)&100&37831\\
(.02,1.99)&100&40003\\
(.15,1.615)&200&114919
\end{array}
$
The signed comparisons use $4$ times the squared indicated denominator.
