# A 31-site pinwheel excludes five or six guard spokes for ordinary profile 131064

AI-assisted research note, independently checked; not peer reviewed.

Put

$
M=\{126,134,135,136,145,146,156,234,235,236,245,246,256,345\},
\quad G=\{1,2\},\quad B=\{3,4,5\}.
$

A profile-$M$ coloring is proper on unit edges and uses only $M$ on genuine unit equilateral triangles. Its literals $G$ are the two guards. Around a hue-6 center there are no consecutive $B$ spokes on a regular unit rim. The only unit triangle containing both guards is $126$; a triangle containing hue 6 and one $B$ literal must use a guard as its third literal.

**Theorem.** In every ordinary coloring of the algebraic or real plane satisfying $M$, every unit wheel with a hue-6 center has between two and three $B$ spokes. Thus a regular wheel about 6 activates either zero or two of the rim edges as literal $12$ edges. There is a single explicit 31-site exact induced unit graph on which fixing the center to 6 and any five consecutive rim sites to $G$ is already inconsistent. This is a marked finite obstruction, not an exclusion of the unmarked profile.

## 1. The actual geometry

Use $\lambda=e^{i\pi/3}$, $z=(5+i\sqrt{11})/6$ and cyclic indices $j\bmod6$. Put 

$
o=0,\quad u_j=\lambda^j,\quad a_j=u_j+u_{j+1}.
$

Each $a_j$ is the outer roof across the real unit edge $u_ju_{j+1}$. The six coarse pivots $a_j$ lie at radius $\sqrt3$ from $o$. The coarse face $F_j=\{o,a_{j-1},a_j\}$ has circumcenter $u_j$ and side length $\sqrt3$. Define

$
s_j=zu_j,\qquad
L_j=a_j+z(u_j-a_j),\qquad
R_j=a_j+z(u_{j+1}-a_j).
$

The actual shifted image of $F_j$ is the unit triangle $T_j=(s_j,R_{j-1},L_j)$: its defining affine map is $x\mapsto (1-z)x+zu_j$, with similarity factor $|1-z|=1/\sqrt3$. Both $(o,s_j,s_{j+1})$ and $(a_j,L_j,R_j)$ are unit triangles, because $z$ has modulus one and adjacent circumcenters are unit apart. Together with the original wheel and its $a_j$ these are 31 distinct algebraic sites. Direct exact replay finds 72 unit edges and 30 unit equilateral triangles, including all contacts named here. The proof does not assume there are no other contacts.

## 2. A finite group rule for full faces

Call $F_j$ full if all of its coarse pivots are literal 6. Then $T_j$ has no hue 6, each of its sites being adjacent to its own original pivot, and $T_j$ has at most one guard. Say a guard in $T_j$ points to the coarse pivot from which that guard site is made. Two adjacent full faces must each have exactly one guard, pointing to opposite endpoints of their shared coarse side: at each endpoint of that side, the corresponding hinge triangle based at its hue-6 pivot demands at least one guard among the two shifted spoke sites. Thus both faces must use their sole guards for the two distinct endpoints. This is the local tripod rule with no extra assumption.

Four consecutive full faces around $o$ are impossible: each of the two internal faces must point to $o$, the common endpoint of its two shared sides. Those two faces are adjacent and cannot point to the same endpoint. In particular an all-guard original rim, which forces all six $a_j$ to be 6, is impossible on this graph.

## 3. Five guards are also impossible

Suppose the original wheel has exactly five guard spokes, say $u_0,\ldots,u_4\in G$, and $u_5\in B$. Then $a_0,\ldots,a_3$ are all 6, as roofs of $12$ edges. Thus $F_1,F_2,F_3$ are full. Neither $a_4$ nor $a_5$ can be 6: either would add a fourth consecutive full face. Since each is an apex of an original rim edge with one guard and $u_5\in B$, neither can be a guard either; there is no $12B$ triangle. Consequently $a_4,a_5\in B$.

The middle full face $F_2$ must point to $o$. Its neighbors $F_1,F_3$ must then point to $a_1,a_2$, respectively. In the three actual shifted triangles the sole guard sites are therefore $L_1,s_2,R_2$, respectively. In particular $s_1,s_3,R_0,L_3$ are in $B$: to be nonguards in a full face is to be in $B$.

* The pivot triangles at $o,a_0,a_3$ force $s_0,s_4,L_0,R_3$ all to be guards. In each case the other shifted spoke is a $B$, and the pivot is 6.
* The shifted $T_0=(s_0,R_5,L_0)$ and $T_4=(s_4,R_3,L_4)$ now each contain two guards, forcing $R_5=L_4=6$.
* Their own pivots $a_5,a_4$ are $B$; the pivot triangles $(a_5,L_5,R_5)$ and $(a_4,L_4,R_4)$ force $L_5,R_4\in G$.
* But $T_5=(s_5,R_4,L_5)$ then forces $s_5=6$, impossible because $s_5$ and $o$ are unit neighbors.

This handles five guards; §2 handles six on these same sites. Since no two $B$ spokes can be consecutive about 6, there are precisely two or three $B$ spokes. Each $B$ suppresses two rim edges from the activated $12$-edge count, and these suppressed edges are distinct, so that count is $6-2|B|\in\{0,2\}$.

## 4. A literal coarse-boundary consequence independent of the original rim marks

The same argument from the three full faces does not require any assumed status on the original six spokes until one tries to prove $a_4,a_5\in B$. More generally, whenever $o,a_0,\ldots,a_3$ are literal 6, both $a_4,a_5$ avoid 6 by §2. In the shifted construction $R_5=L_4=6$ still holds. They imply $a_4,a_5$ cannot both be in $B$, by the last two bullets. **At least one of these two missing coarse pivots is therefore a literal guard.** In particular, this is a finite marked transfer about arbitrary $6$ sites of radius $\sqrt3$, including when some of the four inherited coarse 6 neighbors are not known to be activated roofs of true $12$ edges.

Exact no-search checker: [exact replay](verify_131064_five_guard_pinwheel.js). It checks all real edges and triangles using the coefficients of $1,\sqrt{33}$ in squared norms and checks the few required palette rows. Any earlier bounded exploratory rejection is irrelevant to this proof.
