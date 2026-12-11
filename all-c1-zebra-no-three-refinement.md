# No three-label refinement of any C¹ zebra

AI-assisted research note, independently checked; not peer reviewed.

Let $h=\sqrt3/2$. Use a $C^1$ zebra as in [the smooth macro classification](c1-macro-zebra-classification.md): the boundaries are the translates $y=f(x-j/2)+jh$ of a $1$-periodic $C^1$ graph with $|f'|\le1/\sqrt3$ and the exact adjacent-circle lens condition. Name the open bands alternately in two macro colors. **Neither macro's union of open bands is ordinarily three-colorable at unit distance.** This includes the joint extremal case $\max f-\min f=1-h$ and $\sup|f'|=1/\sqrt3$. In particular no proper plane six-coloring can omit all unit equilateral triangles wholly inside either group of a complementary three-hue split if it has that split's global embedded $C^1$ macro boundary with genuine two-sided opens. Neither ordinary fine measurability nor a boundary label assignment is assumed. The rough-interface case is not decided.

We use the continuous real lifts on positively trimmed bands and the ordinary-to-measurable transfer from §1 of the [strict-slope theorem](strict-slope-wavy-zebra-no-three-refinement.md), which did not require strict slope. The within-band edge rotation to a horizontal edge also works at equality: the height derivative for horizontal component $r\ge1/2$ has magnitude at least $1/\sqrt3$, so the two differences from trimmed boundary graphs remain monotone (non-strict monotonicity suffices). In particular, all rightward within-band edges with horizontal projection $>1/2$ are in one increment interval $[1,2]+3k_j$ in each lifted band $V_j$.

## 1. The steep cross-poses are connected on the horizontal cylinder

Use $U_1$, with lower graph $y=f(x)+2h$, and $U_0$, with upper graph $y=f(x-1/2)+h$, for the adjacent even macro bands. For a downward exact unit edge from $U_1$ to $U_0$, parametrize by its source horizontal position $x$, signed horizontal displacement $r$ with $|r|<1/2$, and source height $y$. Set $\lambda(r)=\sqrt{1-r^2}$. The height choices are exactly

$
                   f(x)+2h < y < f(x+r-1/2)+h+\lambda(r).
$

As before the source's upper and target's lower constraints are redundant, with slack at least $2h-1-\delta>0$. The base condition for this interval is

$
            F(x,r)=\lambda(r)-h+f(x+r-1/2)-f(x)>0.                 \tag{1}
$

On $[-1/2,1/2]$, $F\ge0$ by the lens condition. For an interior $r$, an equality is a unit contact from a lower boundary point of $U_1$ to an upper boundary point of $U_0$ that is not one of the exact hexad's proper crossings. Therefore by the smooth macro theorem it is tangent at the target and the two boundary normal lines are parallel. Its direction is the downward normal at the source. Thus the only possible zero at given $x$ is

$
                 r=\gamma(x)=f'(x)/\sqrt{1+f'(x)^2}.
$

Furthermore, at such a zero, $\gamma(x+\gamma(x)-1/2)=\gamma(x)$ by parallel normals (the two graphs have slopes $f'$ at their respective arguments). The formula extends trivially to $\gamma=\pm1/2$ by periodicity. Let $E=\{x:F(x,\gamma(x))=0\}$, which is closed and includes the boundary cases $\gamma=\pm1/2$.

At $r=0$ we always have $F(x,0)\ge0$; **on the horizontal cylinder $\mathbb R/\mathbb Z$, it is positive except at at most one point**. In fact put

$
g(d)=\sqrt{1-(1/2-d)^2}-h,\qquad 0\le d\le1/2.
$

The adjacent lens and periodicity give $|f(t)-f(t')|\le g(d)$ for the shortest phase separation $d$. The function $g$ is strictly increasing up to $d=1/2$, where $g(1/2)=1-h$, so $\delta\le1-h$. If $\delta<1-h$, there is no zero at $r=0$. If $\delta=1-h$, every maximum/minimum pair of phases must be antipodal modulo 1; hence the maximum and the minimum are each unique on the cylinder and interchanged by the half-shift. The only zero of $F(x,0)=1-h+f(x-1/2)-f(x)$ is that maximum.

There is no interval $[a,b]$, $a<b$, entirely in $E$ whose endpoints have $\gamma=1/2$ and whose interior has $\gamma<1/2$. If there were, $T(x)=x+\gamma(x)-1/2$ is continuous, fixes $a,b$, and hence its image contains all of $[a,b]$, though it need not be contained in that interval. It preserves $\gamma$ on the interval. For any interior $y$ with $\gamma(y)<1/2$, take an inverse $z\in(a,b)$. It has $\gamma(z)=\gamma(y)$, so $z=y+(1/2-\gamma(y))$. Repeat; this marches by a fixed positive step and must leave the bounded interval, contradiction. For endpoints with $\gamma=-1/2$ and interior $\gamma>-1/2$, use $T+1$, which fixes those endpoints and by periodicity still preserves $\gamma$; inverse iteration then marches in the other direction.

Now every point of the open base (1) connects to the feasible part of the line $r=0$ **modulo $x\mapsto x+1$**. For a point above $\gamma(x)$, use the component $I$ of $\{\gamma<1/2\}$ on the horizontal circle containing its abscissa: one can travel along the above-graph section $r=(\gamma(x)+1/2)/2$, using a vertical move into it first. If at any abscissa in $I$ one has $\gamma\le0$ and $F(x,0)>0$, reach the $r=0$ corridor there. Otherwise, if $I$ is a proper interval, both endpoints have $\gamma=1/2$, and $I$ cannot lie wholly in $E$ by the preceding inverse iteration argument and closedness. At a point of $I\setminus E$ every vertical position is feasible, so reach $r=0$. If $I$ is the entire circle, a global minimizer of $f$ has $\gamma=0$ and $F(x,0)>0$, and is accessible. The below-graph argument is identical with signs reversed (use a global minimizer also when the below portion spans the circle). A point on the graph itself is off $E$, so already has a full vertical fiber. The feasible part of $r=0$ is a circle with at most one point deleted, hence connected. This proves the cylinder connectivity. Continuous midpoint heights prove the same for the ordered edge poses modulo a common horizontal unit translation.

For any compact family of positive base positions on this cylinder, choose finitely many explicit-in-principle connecting compact paths and local neighborhoods. We can lift those paths to the real pose space. Their reference endpoints may differ by integer horizontal translates, but all strict margins survive a small trim. Section 3 shows it is harmless to use these different deck translates when comparing edge branches.

## 2. Good lower arches at almost every horizontal phase

Keep the upper-band source row $p_\varepsilon(x)=(x,f(x)+2h+\varepsilon)$. First use $\varepsilon=0$ for geometric tests, moving up a little after establishing strict apex signs. Put $t_\pm=1\pm s$ for $s>0$ sufficiently small, ultimately $s<1/3$. Endpoints $p_0(x),p_0(x+t_\pm)$ have horizontal displacement $t=t_\pm$ and vertical displacement $b=f(x+t)-f(x)$. Their common unit apices are given by the formula of §2 of the strict-slope theorem with square-root factor $H_d=\sqrt{1-d^2/4}$, $d=\sqrt{t^2+b^2}$. The two unsigned near-horizontal projections forming the steps to either apex are $t/2\pm H_d b/d$, positive for the small $s$ considered.

For $t_+>1$, $d>1$, hence $H_d/d<h$. Periodicity and the Lipschitz bound give $|b|\le s/\sqrt3$. Therefore both projections are strictly $>1/2$. By the exterior part of the adjacent lens, the top-boundary point of $U_1$ at the upper apex abscissa is at distance strictly larger than 1 from $p_0(x)$. It is above $p_0(x)$ and the upper apex lies at unit distance with the same horizontal displacement, so the apex is strictly **below** the top graph. It is strictly above the lower graph for all sufficiently small $s$, by the uniform band width and uniform convergence to the boundary spoke as $s\to0$. Thus at fixed $s$ the strict apex margin is uniform over $x$ by periodicity and compactness. For all sufficiently small $\varepsilon>0$ the whole upper arch lies in $U_1$, including its endpoints, and survives a still smaller trim.

For $t_-=1-s$, put $g(s)=\sqrt{1-(1/2-s)^2}-h$, the lens bound for the increment $|b|$. For every $x$, $|b|\le g(s)$. If $|b|<g(s)$, both horizontal projections are strictly $<1/2$. Indeed at $b=g(s)$, the lower apex with displacement $(1/2,-h)$ from $p_0(x)$ is exactly unit from $p_0(x+t_-)$: its vertical difference is $h+g(s)$ and its horizontal difference is $1/2-s$. Thus the largest projection is $1/2$ at this value. For fixed $t$ near 1 the expression $H_d|b|/d$ increases strictly with $|b|$ in the small range in question, as follows by differentiating its square $b^2/(t^2+b^2)-b^2/4$. The same argument for negative $b$ swaps the endpoints.

At any such strict $x$, the lower apex lies **strictly below** the upper graph of $U_0$. The corresponding point of the graph at its abscissa lies within the unit disk of each endpoint by the interior adjacent lens, and lies below them; the lower apex is the lowest point of either disk at that abscissa. Equality would put the apex on the boundary at distance 1 from both endpoints. Both spokes would be noncrossing because their projections are strictly below $1/2$, hence each would have to run along the normal line at the apex. But both endpoints are strictly above it, and distinct, so two such radial unit directions cannot be collinear. Uniform proximity to the limiting boundary spoke as $s\to0$ keeps this lower apex above the bottom graph. This gives positive margins for the lower arches on compact subsets of the strict set.

We may choose $s>0$ as small as needed such that that strict set is conull in one period. If $|f(x-s)-f(x)|=g(s)$, varying $s$ in the global weak lens inequality and differentiating at equality gives $f'(x-s)=g'(s)$ or $-g'(s)$. On a bounded period only countably many levels of $f'$ have positive measure; $g'$ is strictly monotone on $(0,1/2)$. Thus outside countably many $s$ the equality set has measure zero. There is no need to take $s$ rational here.

Choose a compact set $K$ within the good phases, of period measure as close to 1 as desired. For small positive $\varepsilon$ the lower arches at $K+\mathbb Z$ survive. Use the cross-pose cylinder paths of §1 for their directed lower edges, together with an exact vertical reference edge at a global minimizer abscissa (which has strictly positive interval in (1)). Finitely many lifted paths and their integer translates, including local connectors at the endpoint heights, suffice by compactness. Choose the trim sufficiently small to preserve these paths and all indicated arch sites. The upper arches at $t_+$ work simultaneously for each of the two bands, since they are vertical translates. They require no measure exclusion, and their strict margins are uniform. We retain the same $\varepsilon,\eta$ for both bands and all tests.

## 3. A cross edge makes the horizontal lift branches agree

The two trimmed bands joined by the reference edge have one continuous phase modulo 3, via the construction in the strict-slope note. In each band, any actual within-band unit edge has horizontal magnitude $>1/2$. Otherwise the points' vertical separation is strictly smaller than the separation of the bottom graph at the lower point's abscissa and the top graph at the higher point's abscissa, for the same horizontal displacement. These bounding sites are in the unit lens for $|r|\le1/2$, so the original distance would be strictly less than 1. Thus every within-band edge is in the rightward class already described, or its reverse.

Let $k_j$ denote the actual real lift branch for rightward edges in $V_j$; on such an edge the real difference equals the averaged increment $a(p,q)\in[1,2]$ plus $3k_j$. Both $k_j$ lie in $\{0,-1\}$. In fact each band's full straight core has width at least $h-\delta\ge2h-1>\sqrt7/4$. Use a fixed core row with room above for the two-step unit arch of horizontal length $3/2$, altitude $\sqrt7/4$, and both horizontal increments $3/4$. Two such arches reach the same point as three horizontal unit edges, requiring $[4,8]+12k_j$ to meet $[3,6]+9k_j$. This forces $k_j=0$ or $-1$.

There is a uniform constant $C$ bounding the lift change between any two points on the lower offset row $p_\varepsilon(x)$ of either band whose horizontal parameters differ by at most 2, independently of the ultimate small $\varepsilon,\eta$. Join each point by one unit edge to a fixed core row near its lower boundary; the vertical change is $<h$ uniformly, and its horizontal projection $>1/2$. The two resulting row sites are within horizontal distance 4. In that straight positive-width core, two nearhorizontal nonparallel four-step returns give an open interval of exact short **horizontal** displacements with uniform margins, so a fixed bounded number of them spans any horizontal separation at most 4. The real increments of every within-band step have magnitude at most 2 because $k_j=0$ or $-1$. This proves uniform $C$. A fixed reference point of each band has a finite unit path within that band to the corresponding offset row's point at abscissa zero (the within-band graph components are open by four-returns). The integer translates of that fixed path have bounded lift differences, independently of the integer translate, by the same within-band increment bound. In particular the horizontal growth at a reference orbit and at the row at integer abscissae differs by only $O(1)$.

Write $\psi_j(x)$ for the real lift along the offset row of $V_j$. Upper arches give $\psi_j(x+t_+)-\psi_j(x)\ge2$ when $k_j=0$, or $\le-2$ when $k_j=-1$. For integer $N$ and fixed $0<t<2$ use

$
\begin{split}
\int_0^N(\psi_j(x+t)-\psi_j(x))\,dx
 &=\int_N^{N+t}\psi_j(x)\,dx-\int_0^t\psi_j(x)\,dx\\
 &=t(\psi_j(N)-\psi_j(0))+O(C).
\end{split}
$

The last bound is uniform in $N$ by the bounded lift fluctuations. In particular the signed absolute growth in each band at integer shift $N$ is at least $2N/t_+-O(1)$ in its branch sign.

Take an actual ordered cross edge $p_0\to q_0$ between the two bands and translate by $n e$, $e=(1,0)$. Write $p_n,q_n$ for its endpoints after that shift and $d_n=a(p_n,q_n)\in[1,2]$. The exact four-face winding relation for $p_n,p_{n+1},q_{n+1},q_n$ gives

$
              a(q_n,q_{n+1})-a(p_n,p_{n+1})=d_{n+1}-d_n .
$

Hence the difference in the two actual real lift growths, between 0 and $N$, is $3N(k_0-k_1)+d_N-d_0$ (take $p_n$ in the upper band, $q_n$ lower). If $k_0\ne k_1$, the opposite signed growth constraints from the upper arches applied in both bands force the magnitude of this difference at least $4N/t_+-O(1)>3N+O(1)$ for large $N$, since $s<1/3$. This is impossible. Thus $k_0=k_1$.

For any directed cross edge define its branch integer by

$
                \ell(p,q)=(\phi_0(q)-\phi_1(p)-a(p,q))/3 .
$

It is constant on connected trimmed pose families by continuity. The same single horizontal four-cycle relation shows $\ell(p+e,q+e)=\ell(p,q)+k_0-k_1=\ell(p,q)$. Consequently it is also unchanged by horizontal deck translations. The finite strict pose paths and their translates from §§1–2 **therefore put all good lower-arch edges in one and the same branch**, including in the maximum-amplitude case where only cylinder connectivity was used.

## 4. The final contradiction

Reverse both lifts if necessary so their common rightward branch is positive; this does not affect any lower-arch difference bound. For $\psi=\psi_1$, all $x$ have $\psi(x+t_+)-\psi(x)\ge2$, and on $K+\mathbb Z$ the two downward edges to their common lower apex have lift differences in a single interval of width 1. Subtracting them gives $|\psi(x+t_-)-\psi(x)|\le1$ on $K+\mathbb Z$. Elsewhere use the uniform bound $C$.

The constant $C$ was fixed before the choice of the compact good set and final trimming. Choose $\ell=|[0,1]\setminus K|$ so small that $1+C\ell<2t_-/t_+$. Apply the shift integration identity over $[0,N]$ for integer $N$; the upper arches give

$
             t_+(\psi(N)-\psi(0))\ge 2N-O(C),
$

while the absolute lower-arch estimate gives

$
             t_-(\psi(N)-\psi(0))\le (1+C\ell)N+O(C).
$

Division by $N$ and the strict choice of $\ell$ give incompatible bounds. This rules out an ordinary three-label selector of either full $C^1$ zebra macro. The [strict-slope theorem](strict-slope-wavy-zebra-no-three-refinement.md) also remains useful as a direct short proof for strict-slope shifted bands without assuming the exact lens. Neither result supplies regularity for arbitrary proper plane six-colorings.
