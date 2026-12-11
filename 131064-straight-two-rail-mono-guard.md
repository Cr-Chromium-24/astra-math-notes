# Profile 131064 forces a monochromatic square-root-three pair in one of its two guards

Private exact marked theorem and explicit anchored mixed unit host. It does not exclude the unmarked palette family. It strengthens the earlier low-face marked disjunction for this profile by ruling out simultaneous absence of both guard marks, without relying on a dense-opening procedure.

The allowed unit-triangle palettes (canonical mask $131064$) are
$$
126,134,135,136,145,146,156,234,235,236,245,246,256,345.
$$
Call $G=\{1,2\}$ the two guards and $B=\{3,4,5\}$ the outer trio.

**Conclusions.**
1. Every ordinary proper coloring of the algebraic or real plane with this allowed list has a monochromatic distance-$\sqrt3$ pair in hue $1$ or hue $2$.
2. For every positive integer $n$ the two-rail construction below is an explicit genuine induced unit graph on $10n+5$ algebraic sites. With its two incoming unit guard edges prescribed as $12$, the usual properness and actual triangular palette constraints force a same-hue guard pair at distance $\sqrt3$. In particular any fully genuine $12$ unit pose yields such a finite anchored obstruction nearby, with an explicit size bound in terms of its true open margins.
3. Forbidding just the hue-2 mark does not suffice for the geometric straight-rail step: a checked finite example below has an activated nine-vertex $6$-cycle with all its true wheel neighbors and no same-hue 2 pair at distance $\sqrt3$. No whole-plane example is asserted.

## 1. The straight guard rail rule

A unit edge of palette $12$ has two exact opposite equilateral apices, both necessarily hue 6 since $126$ is the only palette containing $12$. Around a hue-6 center, its legal rim graph $L_6$ is the complete bipartite graph between $G$ and $B$, plus the guard edge $12$. Thus in a genuine six-rim containing an adjacent $12$ pair no two consecutive $B$'s are possible. If neither guard hue is allowed a monochromatic $\sqrt3$ pair, then a run of three consecutive guard sites is also impossible: they would alternate $121$ or $212$ by unit properness, and the first and third rim sites are at distance $\sqrt3$.

The only remaining cyclic group word containing adjacent guards is
$$
GG\,B\,GG\,B .
$$
Indeed 0 or 1 outer sites force a guard run of 3; 3 outer sites with no adjacent pair force alternation and thus no $GG$; and 2 outer sites leave two positive runs of guards with total four, both of length at most two. Hence the edge diametrically opposite the prescribed $12$ edge on this rim is itself another $12$ edge. Its other equilateral apex is again 6. Repeating yields arbitrarily long straight rails of hue-6 sites at separation $\sqrt3$. No assignment of orientation to the two guard labels within an edge is needed.

## 2. Fully explicit finite mixed host

Use $\lambda=e^{i\pi/3}$, $t=1+\lambda$ and $N=3n^2$. In one stock take
$$
\begin{split}
p_j=jt&\quad (0\le j\le n),\\
jt+1,\ jt+\lambda&\quad(-1\le j<n),\\
jt+\lambda^2,\ jt+\lambda^5&\quad(0\le j<n).
\end{split}
$$
This consists of $n$ full wheels at $p_0,\ldots,p_{n-1}$ plus the terminal $p_n$; the incoming edge is $\{-1,-\lambda\}$, and consecutive wheels share precisely the outward guard-eligible brace of the earlier wheel, the inward brace of the later one. There are $5n+3$ distinct sites. One can see distinctness from the separate columns $a-b=0,\pm1,\pm2$ in $a+b\lambda$ coordinates, and the increasing indices in each column.

The true edges are exactly those of the wheels and the two terminal edges joining $p_n$ to the final brace. Indeed any nonneighboring pair of wheel centers is at distance at least $2\sqrt3>3$, preventing an edge between their unit-radius patches. For two consecutive wheels, project in the $t$ direction. Their shared brace spokes have midpoint projection between their two centers; any two exclusive sites in the respective wheels are separated in that projection by at least $\sqrt3>1$. Thus no extra edge between those exclusive lists is possible. The terminal site's only unit neighbors are its inward brace, by the same projection. Each wheel has 12 edges and six unit triangles, adjacent wheels share exactly one edge, and the terminal adds two edges and one triangle. Counts are $11n+3$ edges and $6n+1$ faces in one rail.

Take its union with the rotation about $0$ by
$$
z_N=\frac{2N-1+i\sqrt{4N-1}}{2N}.
$$
The two stocks meet only at the common $0$: the squarefree part of $4N-1=12n^2-1$ is $11\bmod12$, so $z_N\notin\mathbb Q(\sqrt{-3})$. The exact equal-radius stock contact calculation says that a mixed unit edge must join $x$ to $z_Nx$ with $|x|^2=N$. For clarity, expansion in the nontrivial irrational $\sqrt{3(4N-1)}$ forces collinearity of the unrotated stock vectors; in their common primitive lattice line unequal absolute norms already have squared difference at least one and strict angle increases it; equal norms give the factors $2\mp(z_N+\bar z_N)=1/N$ or $4-1/N>1$. The first is exactly the named branch. Under these coordinate bounds only $p_n$ has norm $N$: positive brace indices $j<n$ have norm $3j^2+3j+1$, the inward brace at $j=-1$ has norm 1, and the side spokes have norm $3j^2+1$. So there is just **one** interstock edge, $p_n\sim z_Np_n$, and no cross triangle. The mixed host counts are $10n+5,\ 22n+7,\ 12n+2$ for vertices, edges, and exact triangles, respectively.

Prescribe both incoming edges $12$. Their common roof $0$ is automatically forced 6. If neither guard has a mono-$\sqrt3$ pair among these sites, the rule in §1 forces every subsequent rail center on both stocks to be hue 6, including the terminal unit pair. Contradiction. If the original incoming edge vertices of a true pose have genuine purity margins at least $r>0$, the rotated incoming vertices move from them by exactly $|z_N-1|=1/(\sqrt3 n)$. Taking $n>1/(\sqrt3 r)$ makes both prescribed incoming edges genuinely available after the rigid placement; every site of the two-rail graph is within $n\sqrt3$ of the shared roof. Thus any ordinary sample with such anchored margins has a concrete finite witness around that actual edge. The general ordinary consequence below does not assume open margins on the input.

## 3. Weak positive-angle forcing and ordinary transfer

Assume an ordinary sample avoids both guard mono marks. The universal priority-max transfer preserves them: at every exact algebraic distance-$\sqrt3$ pair the conditional law has product marginals, so a prohibited equal guard label cannot be positive at both sites; real $L^2$ translation extension retains the two-site rule. Thus take a weak sample with those two marked bans and the same allowed list.

There must be a positive spatial-angular measure of true-color $12$ unit poses; otherwise merge labels 1 and 2 into a weak five-coloring, impossible by the established plane lower bound and weak-to-ordinary compactness. Reanchor at one exact roof and use the law $126$; the set of poses $(x,\theta)$ in which the incoming brace at $x+R_\theta(-1),x+R_\theta(-\lambda)$ has true labels $\{1,2\}$ consequently has positive measure and its center has hue6 almost everywhere.

For each fixed finite rail or terminal chord, the appropriate pair/triangle constraints hold conull in $(x,\theta)$, by the rigid pose coordinate changes and Fubini. In particular take the countable family of rails of all lengths and, for each $n$, the unit chord between the two radius-$\sqrt3 n$ positions with angular separation $\delta_n=\arg z_{3n^2}$. There is a common typical $x$ where the incoming brace condition holds on a positive-angular-measure set $\Theta$, and each of those countably many tests has at most an angular-null exception. Every $\theta\in\Theta$ outside a null set gives the prescribed straight rail at every depth, by §1. Since $\delta_n\to0$, angular $L^1$ continuity implies $|\Theta\cap(\Theta-\delta_n)|>0$ for all sufficiently large $n$. Testing the terminal chord at any nonexceptional angle in this intersection gives a true hue-6 unit pair in the weak pose law, contradiction. This proves the ordinary marked result without any dense-opening step, and gives a finite algebraic marked inconsistent subsystem by ordinary compactness.

## 4. An exact one-hue limitation

If only hue 2 is barred from mono-$\sqrt3$, a rim with an activated $12$ edge may have a cyclic group word of run lengths $3,1$ around two isolated $B$'s, with triple guard labels $121$; this bends the two adjacent 6-rail edges by $120^\circ$ as a traveled path. Such bends are not merely a formal possibility. The following exact induced set in $\Lambda$ has nine activated hue-6 centers forming an equilateral coarse triangular cycle of side three; it includes the entire six-spoke rim of each center. Coordinates are integer pairs $a,b$ for $a+b\lambda$:

- 1: $(-1,1),(1,0),(0,-1),(1,2),(3,2),(2,4),(4,3),(0,4),(-2,6),(-3,5),(-4,7),(-1,3)$.
- 2: $(0,1),(2,1),(2,3),(0,5),(-2,5),(-2,3)$.
- 3: $(-1,0),(1,-1),(0,2),(2,0),(1,3),(3,1),(3,4),(4,2),(1,5),(-1,6),(-1,4),(-3,7),(-4,6),(-3,4),(-2,2)$.
- 6 (cycle order): $(0,0),(1,1),(2,2),(3,3),(1,4),(-1,5),(-3,6),(-2,4),(-1,2)$.

There are 42 vertices, 96 actual unit edges and 54 actual triangular faces, checked with $Q(a,b)=a^2+ab+b^2$. Every actual palette is in $M$, the two braces at every 6 center are exactly its two cyclically neighboring rail edges, and no two hue-2 sites have squared distance 3. This is only a finite cage, not a sample on the full plane. It shows why the straight argument cannot simply replace the two-hue ban by a one-hue ban.

Exact fixture replay (Node.js): [verify_131064_triangular_guard_cycle.js](verify_131064_triangular_guard_cycle.js). It checks every actual edge, triangle, and forbidden distance-√3 pair in the 42-site cage and that each of the nine full 6 wheels has precisely the two claimed activated neighboring centers. No search is used in this replay.

---

AI-assisted working note, independently checked within the project and not peer reviewed. The unrestricted six-versus-seven question remains open; see the [Hadwiger–Nelson background](https://github.com/openai/math/blob/main/lean/docs/158.md).
