# A two-palette crescent rigidity lemma and the 241663 chord obstruction

Work with pairwise disjoint genuine opens $O_i=\operatorname{int}F_i$ of dense union, $F_i=\overline{O_i}$, proper at genuine unit pairs and obeying a specified unit-equilateral palette list on genuine triples. We use [local robust connectedness](robust-contact-cycles-closed-cover.md), [genuine wheels on continua](common-star-no-genuine-support-continuum.md), and nonstraddling: distances from a closed hue point to a connected subset of that same hue cannot strictly straddle one, by genuine approximation.

For the list 241663 the omitted triples are $236,246,356,456$. Equivalently with the four leaves partitioned as $ab\mid cd$, no $6xy$ with $x\in ab,\ y\in cd$ is allowed. The windmill guard link consists of triangles $1ab,1cd$.

**Theorem.** No connected subset of $F_1\cap F_a$ contains a unit pair, for **any** of the four leaves $a$. In particular a nondegenerate compact continuum of this pair has diameter **strictly** less than one. Neither saturation nor local finiteness of any cycle locus is used.

Use degrees in the proof, $e(t)=(\cos t,\sin t)$, $R$ counterclockwise rotation through $60^\circ$. An arc in a closed hue excludes that hue at every unit witness transverse to the arc at an interior point: the witness's distances to the arc would strictly straddle one.

## 1. Two remaining palettes force complementary sectors

This step applies whenever $p=0,\ q=(1,0)$ are in common components of each label of a set $J$ (the components can be different for different labels), and the only possible palettes outside $J$ are
$$
                             bcd,\quad 6cd .
$$
Here the names are arbitrary. The left open crescent $W=\{x:|x|<1<|x-q|\}$ misses all those $J$ labels by nonstraddling. Let $V\subset W$ consist of the vertices of unit-equilateral triangles wholly in $W$. It is open by translation. At each point of $V$ there is just one supported **class** among $\{b,6\},\{c\},\{d\}$. Indeed every supported label occurs on a nearby genuine triangle by a small translation into that true hue then a smaller translation into the other genuine opens. If two different classes were supported, connectedness of the local robust graph would give a robust pair between different classes. Genuine wheels on shrinking continua of that pair, retaining the other two vertices in $W$, give one fixed peripheral pair completed by both center labels, impossible for different classes. Thus the supported class is locally constant on $V$. The three vertices of a triangle in $W$ have distinct classes, by genuine approximation.

For $120<t<180,\ 0<s<60$, put
$$
 y=e(t+s),\qquad x=y-e(t),\qquad z=y-e(t+60).
$$
They form a unit-equilateral triangle. The radii and angles of $x,z$ are
$$
 x: 2\sin(s/2),\ t+90+s/2;\qquad
 z: 2\sin((60-s)/2),\ t-60+s/2 .
$$
Both are in $W$, since the radii are below one and the respective angles at radius $r$ lie in
$$
       X:\ (210+\alpha,270+\alpha),\qquad
       Z:\ (90-\alpha,150-\alpha),\qquad
       \alpha=\arcsin(r/2).
$$
Here and below $0<r<1$. In particular $\cos(\arg v)<r/2$, equivalent to $|v-q|>1$. Translate the whole triangle by $-\varepsilon y$ for sufficiently small $\varepsilon>0$. It lies wholly in $W$. One may take the upper bound on $\varepsilon$ to be a continuous positive function of $t,s$, for instance half the minimum of 1 and all strict margins. Thus the parameter domain is connected and the three classes are fixed at the three respective vertices.

The $y$ role cannot have a single literal hue, since its limit runs over an arc of $120^\circ$, which has diameter greater than one. Hence $y$ has class $\{b,6\}$. Name $c,d$ so that $x,z$ have labels $c,d$, respectively. Passing to the limit gives the **entire** open regions $X\subset O_c,\ Z\subset O_d$: the formulas span them, and the closed supports have those interiors. In particular $p$ is in both supports, the component of $F_c$ through $p$ contains the arc $e([240,300])$, and the analogous $F_d$ component contains $e([60,120])$. For each compact interval of bearings within $(120,240)$, a full sufficiently thin open inward collar at the unit circle has class $\{b,6\}$ in $V$. For uniformity at bearing $u$ use $s=(u-120)/2,\ t=120+s$.

## 2. The far collars are literally constant on their two halves

Every compact interval strictly inside $(120,180)$ and its $60^\circ$ translate have, on sufficiently thin inward collars, **one literal hue each**, different and in $\{b,6\}$. To see this first enlarge the two compact intervals slightly within their halves. At any point of radius $\rho<1$ sufficiently close to one over either original interval, the point of the same radius differing by the angle $2\arcsin(1/(2\rho))$ toward the other interval is at unit distance and in that enlarged opposite collar. The angle tends to $60^\circ$.

A point supported in both $b,6$ in the first collar would have a robust $b6$ contact by local graph connectedness. A genuine wheel on a nearby witnessing continuum can put one genuine peripheral point in the opposite collar. It must avoid **both** $b,6$, by translating the center into each hue, impossible. This applies in both collars. Thus each has a single hue by connectedness, and the hues differ by genuine unit contacts. Overlapping intervals give a fixed assignment on the open halves. This completes the two-palette rigidity statement; the inward collar widths are allowed to shrink at all endpoints.

## 3. Windmill geometry and the two ends

Now take $J=\{1,a\}$ in 241663 and suppose one connected set $K\subset F_1\cap F_a$ contains both $p,q$. We can close it, and every single-hue component has diameter at most one, so $K\subset\overline D(p,1)\cap\overline D(q,1)$. We may reflect across the horizontal axis and name the opposite leaves $c,d$ as in §1 so that at $p$ the upper far half $(120,180)$ is 6, the lower $b$.

At $q$ apply §§1–2 to the right crescent, in coordinates $(1-x,y)$. Its upper sector has to be $c$, and its lower $d$. In fact the upper unit arcs at $p,q$ have the same open absolute bearings $(60,120)$; if both carried $d$, one of the translated points at distance one would be transverse to the other arc. Consequently the arc $e((0,60))$ about $p$ belongs to $F_c$: it is a boundary of the upper $q$-sector. In the reflected coordinates about $q$ its point of parameter $t$ has radius $2\sin(t/2)$ and angle $90-t/2$.

Every limiting $F_a$ secant at $p$ has angle in $[30,210]$. Otherwise one can choose $0<t<60$ so that the secant projects strictly negatively onto **both** $e(60+t)$ and $e(120+t)$. Indeed the simultaneous negative interval is $(210+t,330+t)$, with union $(210,390)$ modulo $360$. Take genuine $a$ points approaching in that direction. Their translates by those two vectors are eventually inside the genuine $d$ and 6 collars, respectively, giving a forbidden unit triangle. Thus every limiting $K$-secant at $p$ lies in $[30,90]$, by the disk at $q$.

In fact the whole arc $e((60,120))$ belongs to **both** $F_d,F_b$. Fix $u$ on it. A limiting $K$-secant exists at $p$ and projects strictly positively onto $u$; so does a limiting secant in the $F_d$ component at $p$ by the upper sector. Fixed short points of those sets are at distance less than one from $u$. Slightly outward radial perturbations of $u$ therefore straddle against $p$ on both connected sets, excluding $1,a,d$. Thus $u\in F_b\cup F_c\cup F_6$ by closedness. But the adjacent arcs at angles $60^\circ$ less and greater carry $c,6$, respectively, and their contacts are transverse. Only $b$ remains.

If the upper far half at $q$ were likewise 6, exactly this argument at $q$ would put $b$ on its upper unit arc, transversely conflicting with the $b$ arc about $p$. Thus the far 6 half at $q$ is lower. The secant conclusion there, now with the vertical orientation reversed as well, makes all limiting $K$-secants at $q$ point strictly **downward**, whereas those at $p$ point strictly **upward**.

## 4. The entire open chord excludes $a$

For $w=(s,0)$, $0<s<1$, put
$$
 h=\sqrt{1-s^2/4},\qquad y=(s/2,h),\qquad
 z=w+R(y-w)=(h-\sqrt3\,s/2)\,e(150).
$$
These points $w,y,z$ form a unit-equilateral triangle. The radius of $z$ lies in $(0,1)$, so it is in $W$ and avoids $1,a$. The point $y$ is interior to the $bd$ arc of §3. Since $z$ is unit from $y$ but is neither $p$ nor $2y$, the contact is transverse; $z$ avoids $b,d$. The $F_c$ component through $p$ contains $e(240)$. Its distances from $z$ strictly straddle one, since $|z-e(240)|^2=1+|z|^2$. Hence $z$ is genuinely 6.

If $w\in F_a$, approximate by genuine $a$ points. The equation for a unit neighbor on the open arc about $y$ is transverse at $w$ too ($w\ne p,2y$), so solve it there, keeping the third vertex in the open 6 margin. Translate the triangle a little to make the arc point genuinely $d$, keeping the other two margins. This contradicts the forbidden $a,d,6$. In fact the same argument for each supported label at $w$, using the two labels $b,d$ separately at the arc, gives $w\in O_1$.

Thus the intersection of $K$ with the horizontal axis is precisely $p,q$. In a punctured neighborhood of $p$, $K$ lies strictly above the axis; near $q$, strictly below. The upper part together with $p$ and the lower part together with $q$ are disjoint nonempty relatively closed subsets covering $K$, a contradiction. This proves the theorem.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
