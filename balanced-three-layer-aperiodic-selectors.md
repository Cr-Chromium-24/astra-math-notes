# A three-layer sparse six-color cover whose selectors cannot be periodic

AI-assisted research note, not peer reviewed.

We give an exact cover of the plane by the domains of three Pritikin-type partial proper six-colorings, with three distinct scales. Points can be assigned a hue offered by a layer, but we show that, if all three layers use matching hue names and the phase is the one in the example, **any** such selection is aperiodic, even before requiring it to be proper. For the broader class of balanced Gaussian-irrational overlays, arbitrary phases and fixed layerwise hue permutations still preclude selection invariant under any full-rank lattice. The claims also hold for almost-everywhere selection and periodicity. This does not show that any proper selector exists, and does not decide the chromatic number of the plane.

The stock is a rational instance of the Pritikin-type skeleton in [Jaan Parts, *What percent of the plane can be properly 5- and 6-colored?*](https://arxiv.org/abs/2010.12668), §2.3, not his optimized curved stock or a new area record. Our [previous fixed-angle analysis](cyclic-sparse-coverage-resonance.md) gives coverage obstructions at unequal rational scales with the original exact angles. Here we vary the angles as well as the scales to retain additive phase balance and find a new obstruction at the selection stage. The [general plane problem](https://github.com/openai/math/tree/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026) asks for a proper coloring without the restriction to these layers.

## 1. The stock

Take
\[
 x=.9217,\quad z=.05,\quad H=.5,\quad r=.0057,\quad l=.0138,\quad W=2x
\]
as exact rationals and the open convex heptagon \(P\) with cyclic closure vertices
\[
 (0,l),(r,0),(x-z,0),(x+z,H/2),(x-z,H),(r,H),(0,H-l).
\]
For each pair-column \(i\) and row \(j\), the \(A_j\) tile is \(P+(iW,3Hi/2+jH)\), and the \(B_j\) tile is the horizontal reflection \(u\mapsto W-u\) of \(P\) followed by translation \((iW,3Hi/2+jH-H/2)\). Hue indices on each side are modulo three; the two palettes are disjoint. Untrimmed pentagons fill the column pair up to interfaces: their sawtooth bounds match because the top-to-bottom triangular-wave graph \(f(s)=x-z+8z\min(s,H-s)\) for \(s\bmod H\) obeys \(f(s)+f(s+H/2)=2x\). Across the vertical spine \(x=iW\), the adjoining horizontal row levels agree modulo \(H\): the right edge bands from pair \(i-1\) have shift \(3H(i-1)/2-H/2\), differing from \(3Hi/2\) by \(2H\). Four trimmed corners there leave a diamond open hole with axis vertices \((\pm r,0),(0,\pm l)\) relative to each spine-row junction. There are no other open gaps. Interfaces are omitted. The repeating unlabelled geometric cell has area \(WH\) and one hole of area \(2rl\); its hole fraction is \(rl/(xH)<.000171\). Its actual labelled periods include \(T=(W,3H/2)\) and \((0,3H)\).

Propriety is checked exactly. The maximal vertex-pair squared distance in \(P\) is \(99999133/10^8<1\); convexity makes the same a bound everywhere. In one column of a given side, equal hues used in different rows have open vertical separation \(>2H=1\). The horizontal gap for same-side tile pairs spanning at least two columns is greater than 1, as is the vertical gap for adjacent columns with relative row shift magnitude at least \(9H/2\). Thus only the \(A\)-\(A\) adjacent pair with shifts \((W,\pm3H/2)\) remains, with the analogous \(B\)-case following by reflections. Let \(n=(.25,.1)\) (not a unit vector). The difference between the minimum support of \(P+T\) against \(n\) and the maximum support of \(P\) is
\[
 n\cdot T+\min_{u\in P}n\cdot u-\max_{u\in P}n\cdot u
   =.269305,\qquad .269305^2>.0725=|n|^2.
\]
This exceeds the minimum unit clearance by projection. Reflect vertically for shift \((W,-3H/2)\), and use horizontal reflection and interchange of endpoints for \(B\). It follows that the colored open set is genuinely proper, with no use of float comparisons. The open hole fraction gives coverage ignoring null seams. The next section supplies seam ownership for every allowed scale.

## 2. Exact scale interval including both seam endpoints

Use the heptagon $P$ and stock translations/hues in Section 1. Write its vertices in the order there as $v_0,\ldots,v_6$, set $D_*^2=.99999133$ and $\lambda_*=1/D_*$. Its maximal distance is $D_*$, achieved by exactly the unordered vertex pairs $(v_0,v_3)$ and $(v_3,v_6)$, and their reflected copies in B. This follows by the 21 exact squared comparisons. There are no other diameter pairs in a closure because squared distance is strictly convex in either argument separately and a nonvertex is a nontrivial convex combination. For any $\lambda>\lambda_*$, the open tile interior contains a pair at scaled distance one: approximate a diameter pair by interior points and continuously contract its separating segment there to distance zero. So the problem cannot be fixed by changing seams.

Conversely every base radius $R>1$ is attained between interior points of two same-hue A tiles. The same-column row separation $3H=1.5$ already gives every radius in $(1,2)$ along a fixed interior vertical line, for example local abscissa $.1$. At the local height $H/2=.25$ the open tile slice contains all $0<x<w=.9717$. For each column difference $k\ge1$, choose the row difference a multiple of three so the vertical translation is $b_k=0$ when $k$ is even and $b_k=.75$ when $k$ is odd (the shear per column is $.75$). Taking both points at local height $.25$ realizes the open interval
\[
 I_k=\big(\sqrt{(kW-w)^2+b_k^2},\sqrt{(kW+w)^2+b_k^2}\big).
\]
$I_1$ has lower endpoint $<2$ since $(W-w)^2+.75^2<4$, and upper endpoint $>1$. For odd $k$, the upper endpoint of $I_k$ exceeds the lower endpoint of $I_{k+1}$ because $kW+w>(k+1)W-w$. For odd $k\ge3$, the upper endpoint of $I_{k-1}$ exceeds the lower endpoint of $I_k$ because the horizontal squared difference is $(2w-W)(2k-1)W=.1(2k-1)W>.75^2$. In each case the other overlap inequality follows as well: the unadjusted horizontal intervals advance with $k$, and when comparing a following even band with an odd band, $(k+1)W+w>kW-w+.75\ge\sqrt{(kW-w)^2+.75^2}$. For a following odd band its upper endpoint is already strictly greater than the preceding even band's upper endpoint. The sequence is unbounded, hence the union with $(1,2)$ covers $(1,\infty)$. Any $\lambda<1$ therefore creates an exact unit conflict in tile interiors.

For $1\le\lambda\le\lambda_*$ the unscaled jointly closed different-tile same-hue distances are all $>1$ except the same-column vertical minimum $1$; this is the exact reference stock separation calculation. Specifically, same-column separations use vertical row spacings at least $1.5$ in a tile of height $.5$; for adjacent columns and vertically close A pairs the projection margin uses $.269305^2>.0725$, and the remaining cases have horizontal or vertical gap $>1$ as in the reference stock. Scaling by $\lambda\ge1$ preserves all strict separations.
* For $1<\lambda<\lambda_*$ every closed tile already has diameter $<1$ and all different same-hue closed tiles are separated by $>1$. Assign any incident tile at every seam, leaving exactly the open diamonds.
* At $\lambda=1$, use the **upper** row on all same-side horizontal interfaces, meaning exclude any tile's top horizontal edge including its two endpoints. Every point there is also on the next row's bottom edge of the same side; that neighboring tile is available. If multiple hues are still possible, assign one arbitrarily. A same-column equality at distance 1 would require the top of its lower row and bottom of its upper same-hue row, which is excluded. No other inter-tile equality exists. This repairs the use of arbitrary closed ownership at scale one: the unscaled closures alone have vertical unit contacts.
* At $\lambda=\lambda_*$ use B on the vertical spines (including the diamond tips that lie on the spine), so no A tile retains $v_0$ or $v_6$. Use A everywhere on the A/B sawtooth (in particular at each reflected B ridge $v_3$), so no B tile retains its diameter-maximizing ridge. The sawtooth and spine sets are disjoint. The exact original complementary geometry supplies an incident B tile at every nonhole spine and every spine diamond tip, and an incident A tile at every sawtooth site; outside those sets choose any incident tile. Now no diameter pair is simultaneously selected and all different-tile same-hue separations are $>1$.

Thus for the fixed stock the open-interior admissible scales, and also the scales admitting seam ownership with exactly the scaled open diamonds blank, are precisely $[1,\lambda_*]$. The closed tiles are jointly proper exactly for the strict interval $(1,\lambda_*)$.

## 3. Phase orbit and explicit balanced irrational candidate

Identify the real plane with $\mathbb C$ and write the Fourier scaling-rotation coefficient of layer $j$ as $a_j=e^{i\theta_j}/\lambda_j$. Its pulled-back phase is $z_j(x)=\overline{a_j}(x-t_j)$; if $\sum_j a_j=0$, then $\sum_j z_j=s$ is independent of $x$. With geometric lattice $\Lambda=\langle(W,0),(0,H)\rangle$ or labelled lattice $L=\langle(W,.75),(0,1.5)\rangle$, each dual frequency lies in $\mathbb Q(i)$, because the lattice is rational. For any character the physical frequency is $\sum_j a_j\xi_j$. Thus, when $a_1/a_0\notin\mathbb Q(i)$, the relation
\[
 a_0(\xi_0-\xi_2)+a_1(\xi_1-\xi_2)=0
\]
has only diagonal solutions. By character averaging on expanding squares the orbit is dense on the whole additive coset $\sum_j z_j=s$ modulo the relevant lattice; all other frequencies average to zero. As before, actual simultaneous open holes exist exactly when $s\in\Lambda+3D$. Here $D=\{(x,y):|x|/r+|y|/l<1\}$ is the open diamond about the origin. Indeed necessity follows by adding the positions, and sufficiency follows by choosing the same offset $e\in D$ for all three local phases modulo $\Lambda$ and applying density to the resulting strict open chart. For comparison, if $a_1/a_0\in\mathbb Q(i)$, there are extra resonances: in the relation above any nonzero Gaussian-rational frequency difference can be cleared by an integer into the full rational dual lattice along with its multiple by $a_1/a_0$. In that case the common physical translations preserving all phase coordinates form a full lattice (after change to the layer 0 local scaling and rotation, each periodicity condition is rational), and one cannot use full sum-coset density.

Choose, with $c=.999999,\ d=.000001,\ t=.4999985$,
\[
 a_0=c,\qquad a_1=-c/2+d+i\sqrt3\,t,\qquad
 a_2=-c/2-d-i\sqrt3\,t .
\]
Their sum is zero, and $a_1/a_0\notin\mathbb Q(i)$. Their exact squared magnitudes are $.999998000001$, $.999994000009$, and $.999996000007$, strictly between $D_*^2$ and 1. All scales are different and lie in the strict proper interval. For $s=.39+.25i$ (realize it, e.g., by choosing $t_0=-s/\bar a_0,\ t_1=t_2=0$), $\operatorname{dist}(s_x,W\mathbb Z)=.39>3r=.0171$, so the three stock domains cover the plane including seams. The only nonzero geometric lattice-vector lengths at most one are $.5$ and 1 because $W>1$. After any of these strict upscales the former remains below 1 and the latter exceeds 1, so no unit displacement is a geometric period of any layer. In particular the unscaled vertical period-1 rail is no longer exact.

## 4. Hue availability bounds

Take the fixed rational sparse stock with column width $W=1.8434$, maximum one-side width $w=.9717$, $H=.5$, and labelled period lattice $L=\langle(W,.75),(0,1.5)\rangle$. Sections 1–3 give its geometry, scale interval and three-layer realization. The natural stock is indexed by A and B, with three respective hue names. A layer may independently permute all six names, but each hue belongs to one of those two families in each layer. We only use the closures of its corresponding tiles as **upper bounds** on whether the hue is offered. This makes all impossibility claims robust to seam and tie assignments.

Let $T=\mathbb R^2/L$, let $a_j=e^{i\theta_j}/\lambda_j$ be the conformal dual coefficients, and define the spatial local phases $z_j(x)=\bar a_j(x-t_j)\bmod L$. Assume $\sum_j a_j=0$ and $a_1/a_0\notin\mathbb Q(i)$. The phase tuples have fixed sum $s$ and are dense in the affine torus $\mathcal T_s=\{(z_0,z_1,z_2)\in T^3:\sum z_j=s\}$. Indeed the dual lattice lies in $\mathbb Q(i)$, and the only resonances of $\sum_j a_j\xi_j$ are the diagonal frequencies. We allow any $s$; it need not give a full cover, although the explicit $s=.39+.25i$ does. Let $F_{j,h}\subset T$ be the closed upper bound for availability of hue $h$ in layer $j$. It is the image of one closed heptagonal tile per labelled fundamental domain.

Here are three estimates used uniformly for each $F_{j,h}$:
* Its $T$ Haar fraction is $p<1/6$: all six tiles have equal area and the fundamental domain contains open holes of positive area.
* Its horizontal projection in $\mathbb R/W\mathbb Z$ is contained in a closed interval of length $w$. For A hues use $[0,w]$, and for B hues use $[W-w,W]$. Thus on every translate of any connected **nonvertical** one-dimensional subtorus of $T$, its Haar fraction is at most $\eta=w/W<.528$. The horizontal coordinate is a nontrivial circle homomorphism there, hence pushes Haar to Haar.
* On a **vertical** connected one-dimensional fiber its Haar fraction is at most $H/1.5=1/3$: for a fixed $x$ modulo $W$ the closed tile's slice in $y$ is contained in one row interval of height $H$ per label period $1.5$. This includes seam abscissae. In particular the uniform bound $\eta$ applies to all one-dimensional fibers.

## 5. No full-lattice-periodic selector

Suppose that a selector is invariant under a full-rank physical lattice $\Gamma$. Increments induced on $\mathcal T_0$ by $\Gamma$ form a subgroup; let its compact closure be $C$ and its identity component $K$. We need not assume $C$ connected. A character of $\mathcal T_0$ can be written using the first two $T$ coordinates as $(\xi_0,\xi_1)\in(L^*)^2$. It annihilates $C$ precisely when
\[
                   a_0\xi_0+a_1\xi_1\in\Gamma^*.
\]
The map on the left is injective on $(L^*)^2$ by the Gaussian irrational ratio. The annihilator therefore embeds in a rank-2 lattice and has rank at most two. A closed subgroup of a torus with annihilator of rank at most two has connected identity component of dimension at least $4-2=2$ (apply integer basis reduction to the annihilator). This dimension bound, rather than any equality $C=K$, is what follows from the arithmetic.

For a phase tuple $z$ consider the coset $z+K$. Each layer projection is a point, a coset of a connected circle, or all of $T$. Projection Haar distributions are Haar on these targets. Every pair of layer coordinates determines the third by the fixed sum, so any projection of $K$ onto two layers is injective. In particular if two layer dimensions are 1, their pair projection has dimension 2 and is the full product of the two projection circles. Under Haar on $z+K$, these two circle coordinates are independent. If one layer dimension is 0, the other two are full $T$.

Fix a hue $h$:
* **One frozen layer.** Choose the initial phase in an open diamond of that layer (a nonempty condition in $\mathcal T_s$). Its coordinate stays frozen on $z+K$, so never offers $h$. Each of the other two layers offers $h$ on a Haar fraction at most $p$, and $2p<1$.
* **Zero or one circle layers and no frozen layer.** The union of all three upper availability sets on the coset has Haar fraction at most $3p$, or at most $\eta+2p<1$, respectively.
* **Exactly two circle layers.** The fraction avoiding both of their closed upper availability sets is at least $(1-\eta)^2>(.472)^2>1/6$, by the independence just proved. The full remaining layer can cover at most $p<1/6$ of the coset.
* **Three circle layers.** Their tangent lines coincide in the local planes, since the first two tangent directions vary independently and the third tangent vector is minus their sum. If vertical, independence of the first two gives an avoiding fraction at least $(2/3)^2>1/3$, while the third occupies at most $1/3$. Otherwise the two independent circle projections give independent horizontal coordinates of all possible values. The third horizontal coordinate is determined by the fixed sum modulo $W$. In each layer the complement of its closed hue-supporting horizontal arc is an open arc of length $W-w>W/3$. The three such arcs have threefold sum equal to the entire horizontal circle: sum real interval lifts and reduce modulo $W$, since their total length is greater than $W$. Choose a triple of horizontal coordinates from these arcs with prescribed sum, and lift the first two through their arbitrary pair of circle coordinates. The third then has its required horizontal value. No layer offers $h$ there.

All cases produce a point of $z+K$ where the hue is absent even from the closed upper bounds, giving an open strict no-hue event in $\mathcal T_s$. In the first case choose $z$ with a frozen diamond once and use it for every $h$; the other cases allow every $z$. Since $K\subset C$ and the $\Gamma$ phase orbit is dense in $C$ by definition, for each hue some actual period translation $\gamma_h$ makes that hue absent at $z+\gamma_h$ in phase notation. There are only six such translations, and strict absence persists for $z$ in a common relative open neighborhood. By density of the physical phase orbit, its preimage contains a nonempty physical open set $U$.

A pointwise periodic selector gives $c(x+\gamma_h)=c(x)$ for all $x\in U$ and all six $h$, which is impossible by taking $h=c(x)$. For an a.e. selector with period invariance a.e., choose $x\in U$ outside the finite null union for these six period comparisons and the original and shifted availability rules. This gives the same contradiction. In particular no periodic weak measurable proper six-coloring can be extracted from this overlay, even if allowing a finite global hue permutation under periods (pass to a full-rank sublattice that fixes all six names). The proof does not transfer arbitrary nonperiodic selectors to a periodic one.

## 6. No single period at the explicit matching phase

Assume now that the phase is $s=.39+.25i$ and that the hue names match across layers. This includes the distinct-scale example in Section 3 and the equal-scale regular triple with the seam convention of Section 2.

### 6.1. Reduction to the circle case

Fix a nonzero alleged physical period $e$. Let $C$ be the closure of the increments from $\mathbb Ze$ on the zero-sum phase torus $\mathcal T_0$, and $K$ its connected identity component. It cannot have dimension zero. Otherwise $C$ would be finite (a closed subgroup of a finite-dimensional torus), and some nonzero $me$ would be a common spatial period of all three labelled phase coordinates. Then $\bar a_0 me,\bar a_1 me\in L\subset\mathbb Q(i)$, implying $a_1/a_0\in\mathbb Q(i)$, a contradiction. For $\dim K\ge2$ the four projection cases in Section 5 apply verbatim; they used only that dimension bound once $K$ was defined.

It remains to handle a connected circle $K$. Write its parametrization as motion by $(t v_0,t v_1,t v_2)$ in local planes modulo $L$, for some fixed lifts $v_j\in\mathbb R^2$, with $\sum_j v_j=0$. The parameter can be scaled so $v_j\in L$ (take one full turn); at least one $v_j\ne0$.

We use the same strict transfer as in Section 5: it is enough to exhibit one starting tuple $z\in\mathcal T_s$ and, for each hue $h$, an element of $K$ whose increment at $z$ makes $h$ absent from all three closed hue bounds. If $z$ itself has one common strict hue and no other offers, displacement zero handles the other five. No closure point needs to lie on the actual plane orbit: approximate each of the finitely many $K$ elements by actual integer period increments from $C$, then use the strict open chart neighborhood and the full physical density of $\mathcal T_s$ to obtain a nonempty open planar set of base roots. Pointwise or a.e. period invariance then supplies the contradiction, with only finitely many translated null sets in the latter case.

### 6.2. A frozen layer, or a nonzero vertical component

**Frozen layer.** If any $v_j=0$, the other two are nonzero and opposite. Put this frozen coordinate at the strict hole center 0, and choose the other phases with sum $s$. If the moving line is vertical, each moving layer offers a given hue on at most $1/3$ of the circular parameter, so there is a strict point avoiding both closed hue bounds. If the moving line is nonvertical, the horizontal pair ranges over every $x_a+x_b=.39\bmod W$. For each fixed hue, its horizontal avoidance interval in each layer can be taken as either $(w,W)$ (for an A hue) or $(0,W-w)$ (for a B hue), with $w=.9717$ and $W=1.8434$. Every one of the three possible pairwise interval sums contains $.39$ modulo $W$: the real intervals are $(2w,2W)$, $(0,2(W-w))$, and $(w,2W-w)$. Thus the moving layers can strictly omit the hue together and the frozen layer is still blank. For this case identity hue matching is not needed.

Now suppose all $v_j\ne0$. Work in the native B0 tile of column 0. Its row is $-.25<y<.25$. Its full B core abscissa interval is $(w,W-r)$, with $r=.0057$, and its top-right chop at ordinate just below $.25$ has boundary $x_b(y)=W-r+(r/l)(.25-y)$, where $l=.0138$. Use root targets whose lifted sum is $.39+2W+.25i$; this is $s\bmod L$ because $(2W,0)\in L$.

**All three vertical components nonzero.** Choose parameter sign so precisely two $v_{j,y}$ are positive, one negative. At an ideal tuple $z^*$ put all abscissae equal to \(x_c=(.39+2W)/3\in(w,W-r)\), the two positive ordinates at $.25$ and the negative one at $-.25$. The lifted sum is as prescribed. Starting at $z^*-\tau(v_0,v_1,v_2)$ for small $\tau>0$ puts all phases strictly inside B0, while advancing by $2\tau(v_0,v_1,v_2)$ crosses all three relevant row boundaries and leaves B0 everywhere. Here $x_c$ remains in the B core with a uniform positive margin, so no chop/seam ambiguity occurs at either shifted tuple.

**One vertical component zero.** There are then two remaining opposite nonzero vertical components, say $p$ and $-p$ with $p>0$. The zero-vertical layer has nonzero horizontal speed; orient time so that speed $d$ is positive and then identify the two others by their vertical signs. At small $\tau>0$ put their initial ordinates, in the order zero/positive/negative, at
\[
   .25-\tau p/4,\qquad .25-\tau p/4,\qquad -.25+\tau p/2 .
\]
They sum exactly to $.25$. Put the first abscissa at $x_b(.25-\tau p/4)-\tau d/2$ and the two others at the common value making the total abscissa $.39+2W$. As $\tau\to0$ the two latter abscissae tend to $(.39+W+r)/2=1.11955\in(w,W-r)$. All initial phases are strictly B0. Advancing by $\tau(v_0,v_1,v_2)$ moves the first layer strictly across the chop face while still $x<W$, into the open diamond centered at $(W,.25)$. The other two strictly leave the B0 row from its two opposite ends, staying within the B core abscissae. Thus the starting tuple has only B0 and the second has no B0. Since the vertical components sum to zero, exactly two vanishing vertical components is impossible.

### 6.3. Purely horizontal motion

It remains that all $v_j$ are horizontal and nonzero. Use horizontal coordinates modulo 1 after division by $W$. Put $\alpha=.39/W$, $\eta=w/W$ and
\[
             A=(\alpha+1)/3,\qquad B=(\alpha+2)/3.
\]
On the horizontal affine phase torus with sum $\alpha$, the box of first-two-coordinate deviations less than $.03$ around $(A,A)$ has all three coordinates in $(0,1-\eta)$: the third coordinate deviates by at most $.06$. In that open box all offered hues must belong to the common **A family**, because it misses every closed B horizontal support, regardless of vertical coordinates. The box of deviations less than $.1$ around $(B,B)$ puts all three coordinates in $(\eta,1)$ by the corresponding $.2$ bound on the third; there only B hues can be offered. Exact checks are $0<A-.06<A+.06<1-\eta$ and $\eta<B-.2<B+.2<1$. These claims exclude the other family's offers strictly, even when one stock is at a seam.

The projected circle of $K$ in the first two horizontal coordinates has primitive annihilator $(m,n)\in\mathbb Z^2$. Its coset invariant is $m x_0+n x_1\bmod1$. Neither coefficient is zero because neither first-two horizontal velocity is zero. If $|m|+|n|=2$, then $m=-n$ since $m=n$ would force $v_2=0$. The two box-center invariants differ by $(m+n)/3=0$ in that case, so the images overlap. Otherwise $|m|+|n|\ge3$, and the sum of projection half-widths is
\[
       (.03+.1)(|m|+|n|)\ge .39>1/3 ,
\]
strictly greater than the circular distance from $(m+n)/3\bmod1$ to zero (at most $1/3$). Again the images overlap. Because the annihilator is primitive, a horizontal invariant fiber is exactly one translate of the connected projected circle. Thus some tuple with horizontal coordinates in the all-A box moves along $K$ into the all-B box. This is valid for any unchanged vertical coordinates with sum $.25$ modulo the labelled lattice: one may initially take all three vertical lifts to be $(.25+.75)/3$, since the chosen A box has its horizontal lift sum $\alpha+1$. The actual horizontal-only orbit fixes its lifted vertical coordinates; when restoring horizontal torus representatives the lattice shear may change the vertical representatives, but cannot change the strict family conclusions. The A and B families here have disjoint common hue sets, which is why the initial support and the shifted support share no hue.

Together the cases give strict witnesses against every nonzero period in the stated model. Arbitrary permutations or other phases are not covered by the one-period result, though Section 5 still applies there.

The [exact arithmetic checker](verify_balanced_three_layer.py) checks the geometric constants and margins used above.
