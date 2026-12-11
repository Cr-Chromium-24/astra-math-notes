# Sharp forced-hole graphs after shifting a primary hex stock

Research note, 11 December 2026. Developed with GPT-6.2 Astra Ultra and independently checked within the project; not peer reviewed.

This studies an actual relative displacement of the two primary hex layers, which creates positive-area holes before the third layer is added. It gives an exact classification of the third-layer translate that can cover those holes, and of the chromatic number of the **forced subset**. It does not claim a proper coloring of the rest of the plane.

Use fine coordinates $(a,b)$, actual point $(a+b e^{i\pi/3})/2$, and $Q(a,b)=a^2+ab+b^2$, so a unit displacement has $Q=4$. The shared closed hexagon is $\max(|a|,|b|,|a+b|)\le1$, with strict interior given by the strict inequalities. Set
$
 A_{ij}=(2i,2j),\quad B_{ij}=(1+\epsilon+2i,2j),\quad 0<\epsilon<1 .
$
Allow any C translate of the same center lattice $2\mathbb Z^2$. A C tile has a single hue, with no period requirement. Other tile labels and all choices among overlapping offers can be arbitrary.

There are exactly three possible **relative C-tile placements** for a pair of forced hole triangles. In two of them the full forced-hole graph changes from triangular to king at the sharp threshold $\epsilon=3-4/\sqrt3$; in the third it changes at the much earlier threshold $\epsilon=2/\sqrt3-1$. At threshold equality the graph is still triangular. Thus for large enough displacements a third stock of even three hues is impossible regardless of the A/B hues.

## 1. Exact open holes and all C translations covering them

The open complement of the closed A/B stocks is the periodization by $2\mathbb Z^2$ of
$
\begin{aligned}
 H_-&=\{(x,1-y):0<y<x<\epsilon\},\\
 H_+&=\{(1+u,1+v):u>0,\ v>0,\ u+v<\epsilon\}.
\end{aligned}
$
Indeed in a primary ordinate row $b=2j+v,\ |v|<1$, the allowed abscissae in each tile form a closed interval of length $2-|v|$. Between successive center abscissae the gaps alternate $1+\epsilon,1-\epsilon$, so only the long gap can produce an uncovered interval. For $0\le v<1$ its endpoints are $1-v$ and $\epsilon$, relative to the A center; for $-1<v<0$ they are $1$ and $\epsilon-v$. The latter is the upper triangle of the next seam row. On each horizontal seam $b=2j+1$, the closed A tiles of the rows immediately above and below already cover the line by adjacent intervals. This proves exact closed A/B coverage away from the two open triangles.

Any open hole triangle covered by C must lie entirely in a **single open C hexagon**. Distinct C centers are separated by at least one in physical coordinates, and their closed hexes lie in radius-$1/2$ disks. They can therefore meet only at isolated tangencies, where their union has no open neighborhood. More explicitly at a corner shared by two such disks they are external tangent disks and leave an open wedge in every neighborhood; at any other boundary point there is at most one disk that could locally contain the point. The C system is locally finite. Hence an open neighborhood contained in the closed C union lies in the open C interiors, and connectedness of each hole fixes a unique actual tile.

Let $(\alpha,\beta)$ be the center of the C tile covering $H_-$, and suppose the tile covering $H_+$ has center $(\alpha+2m,\beta+2n)$. Taking coordinate and coordinate-sum extrema gives
$
\begin{array}{c|ccc}
 &\text{abscissa of center}&\text{ordinate of center}&\text{sum}\\
H_-&[\epsilon-1,1]&[0,2-\epsilon]&[\epsilon,2]\\
H_+&[\epsilon,2]&[\epsilon,2]&[1+\epsilon,3].
\end{array}
$
The conditions are both necessary and sufficient, including their endpoints: all the extreme triangle lines correspond to boundaries of the **open** hole. Substitution shows that only $(m,n)=(0,0),(1,0),(0,1)$ are possible, with these exact feasible center ranges:
$
\begin{array}{c|l}
(m,n)&\text{range for }(\alpha,\beta)\\\hline
(0,0)&\alpha,\ \alpha+\beta-1\in[\epsilon,1]\\
(1,0)&\alpha\in[\epsilon-1,0],\quad \alpha+\beta\in[\epsilon,1]\\
(0,1)&\beta=0,\quad\alpha\in[\epsilon,1].
\end{array}
$
For example, each regime is nonempty for every $0<\epsilon<1$. In each range A/B/C therefore give a true **closed cover of the entire plane**. This is a geometric coverage assertion only, not a proper-selector assertion. The open holes are forced to use their own C tile hue independently of any conventions on closed tile seams.

## 2. Sharp tile contact graph of the forced open holes

Index C tiles by $(i,j)$ with base tile centered at $(\alpha,\beta)$, so that it contains $H_-$ and $H_+-(2m,2n)$. Neighboring tile colors are forced unequal whenever there is at least one actual unit pair among their respective forced holes. The resulting graph is translation-invariant in the tile indices even if tile hues are arbitrary.

First, the graph contains all nearest-neighbor triangular lattice edges: use a fixed strict point of $H_-$ and the corresponding translated point in the next tile. C tile centers of physical separation at least 2 cannot have any strict unit contact, since every forced point lies strictly within distance $1/2$ of its center. The remaining center separations are exactly $\sqrt3$, with fine-coordinate differences $d=(2,2),(4,-2),(2,-4)$ and their negatives (the triangular integer norm does not represent 2, by reduction modulo 3). A same-lobe comparison at any of these displacements is strictly too far: one of the fine coordinates $a,b,a+b$ is displaced by 4, and its width in a lobe is only $\epsilon<1$; a unit displacement has the magnitude of each of these three coordinates at most $4/\sqrt3<3$.

It remains to compare opposite lobes. Their differences before shifting the upper lobe back into the base tile are
$
 S=(1+u-x,v+y),\qquad u,v>0,\ u+v<\epsilon,\quad 0<y<x<\epsilon .
$
For any given $d$ the possible differences are $d\pm(S-(2m,2n))$.

### Same-tile placement $(m,n)=(0,0)$

For $d=(2,2)$, $d+S$ is always far since its coordinates are positive and the first exceeds 2. The other sign has coordinate sum $4-(1+u+v-x+y)>3-\epsilon$. Thus it is also far when $\epsilon\le\theta:=3-4/\sqrt3$, by $Q(a,b)\ge3(a+b)^2/4$, with strictness even at $\epsilon=\theta$.

For $\epsilon>\theta$, take lower-lobe limiting parameters $x=y=s=(1-\epsilon)/2$ and upper-lobe limiting $u=0,v=\epsilon$. These are allowed closure points since $s<\epsilon$. The resulting difference $d-S$ is balanced at $((3-\epsilon)/2,(3-\epsilon)/2)$, of strictly near $Q=3(3-\epsilon)^2/4<4$. With the same lower limiting point, set $u=\epsilon,v=0$ in the upper lobe; the difference is $(3s,2-s)$ and $Q=4+2s+7s^2>4$. The two inequalities persist for actual open points, and interpolation within the open triangles gives a strict unit pair. This introduces the extra edge of index gain $(1,1)$.

For $d=(4,-2)$, adding $S$ has first coordinate $>4$; subtracting gives a positive first coordinate $>2$ and a negative second coordinate $<-2$. The latter yields $Q=(a+b)^2-ab>4$. For $d=(2,-4)$, subtracting $S$ gives second coordinate $<-4$, while adding $S$ again has opposite coordinates each of magnitude $>2$. Thus no other diagonal contacts occur.

### Horizontal-split placement $(m,n)=(1,0)$

The opposite-lobe difference set $S-(2,0)$ is the image of $S$ under the isometry $R(a,b)=(-a-b,b)$. To see this, in the parameter expression for $S-(2,0)$ substitute $u'=\epsilon-u-v,\ v'=v,\ x'=\epsilon-x+y,\ y'=y$; this is a bijection of the respective open triangle parameters and gives precisely $R(S)$. Therefore the same exact threshold $\theta$ applies, but the extra direction is $R(2,2)=(-4,2)$, or index gain $(-2,1)$.

### Vertical-split placement $(m,n)=(0,1)$

Write $S'=S-(0,2)$; its first coordinate is positive and second negative. For $d=(2,2)$, each of $d\pm S'$ has positive coordinates with one exceeding 2. For $d=(4,-2)$, adding has first coordinate $>4$, while subtracting has positive first coordinate, negative second and coordinate sum
$
                  3-(u+v)+(x-y)>3-\epsilon>2.
$
Its norm is again strictly far. For $d=(2,-4)$, adding has second coordinate $<-4$, while subtracting gives
$
                     (1-u+x,\,-2-v-y).
$
Its infimum of $Q$ is 3, approaching $u,v,x,y=0$; indeed if $A=1-u+x\in(0,2)$ and $B=2+v+y>2$, then $Q(A,-B)\ge Q(A,-2)=(A-1)^2+3$. For fixed $u,x$ the norm increases strictly with $B$, so maximize by $v=\epsilon-u,y=x$ on the closure, giving $B=A+1+\epsilon$. Its closure maximum is then
$
 Q(A,-(A+1+\epsilon))=A^2+(1+\epsilon)A+(1+\epsilon)^2
          \le 3(1+\epsilon)^2 ,
$
attained at $A=1+\epsilon$ in the closure. Thus a strict unit pair occurs precisely for $\epsilon>\tau:=2/\sqrt3-1$; at equality the maximum occurs only at boundary choices. Attain the near and far signs strictly by approaching the two limiting configurations and interpolate in the open product of the triangles. The extra direction has index gain $(1,-2)$.

## 3. Exact chromatic consequence and constructive partial solution

Up to a lattice basis change, the forced-hole graph is exactly the ordinary triangular grid when the corresponding threshold has not been exceeded, and the king graph of the square integer grid when it has. For example in the same-tile regime below/at threshold its exact 3-coloring is $i+2j\bmod3$, and above threshold its 2-by-2 blocks are K4. The horizontal-split graph is the isometric reflection of that case. For vertical split above threshold take basis $(0,-1),(1,-1)$; nearest edges give those two directions and their difference, and the extra edge is their sum. Thus the **forced open subset itself** has a proper coloring using exactly three or exactly four assigned C hues, according to the sharp threshold. This is a partial construction within the complete geometric cover, not a solution for the remaining A/B overlap regions.

Above threshold the exact four-hue C rules on this subset also have a simple classification. In the king coordinates label the four hues by $\mathbb F_2^2$. Every 2-by-2 block contains all four hues, so the sum of the labels on its corners is zero. Telescoping the two discrete differences then gives
$
                         H(i,j)=u_i+v_j.
$
The two directional step sets $\{u_{i+1}+u_i\}$ and $\{v_{j+1}+v_j\}$ are disjoint subsets of the three nonzero group elements: axial inequalities make them nonzero, and diagonal inequalities forbid equality. Conversely this condition makes every king edge proper. In particular at least one direction has constant step throughout. No preimposed periodicity of C labels was used.

If C is limited to three hues, the above-threshold K4 is a finite strict unit obstruction for the full selector even though its edges can use different points within a given tile. The same holds for a weak measurable selector: each geometric hole is open and contains only its one C offer, and simultaneous small translations of any needed unit edge preserve those open sites. Local $L^1$ shift continuity makes a weakly vanishing fixed-angle overlap null in every direction, so it cannot violate one of these strict open contacts. In either regime the exact graph conclusion is a lower bound based only on forced holes; A/B constraints and unforced C usage elsewhere may make completion harder.
