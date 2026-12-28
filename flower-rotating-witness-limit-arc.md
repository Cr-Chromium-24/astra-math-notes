# A circular arc in any limiting obstruction near the Gibbs–Parts disk

If a sequence of configurations obstructs six-colourability in disks shrinking to the Gibbs–Parts radius, what must their limit contain? The [five-hole construction](flower-five-prescribed-holes.md) forces a circle to be covered by five rotations of the limit set. In particular, the original limit set contains a nondegenerate circular arc.

Let $D_R$ denote the closed disk of radius $R$ centred at the origin. Set
$$
R_0=\sqrt{(25+9\sqrt5)/10},\qquad
r=\frac{1}{2\cos(\pi/10)},\qquad C_r=\{x:|x|=r\}.
$$
Suppose $\Delta_n>0$ tends to zero and $F_n\subset D_{R_0+\Delta_n}$ are nonempty compact sets (in particular, they may be finite). Assume that each unit-distance graph on $F_n$ has no proper colouring with six colours. If $F_n$ converges to $K$ in Hausdorff distance, then, writing $S$ for rotation by $2\pi/5$ about the disk centre, we have
$$
              C_r=\bigcup_{j=0}^{4} S^j(K\cap C_r).
$$
The same conclusion applies separately to any Hausdorff-convergent subsequence. If the disks have different centres, translate their centres to the origin before taking limits.

**Proof.** The qualitative construction gives, for every sufficiently small $e>0$, a number $d(e)>0$ and one proper six-colouring of $D_{R_0+d(e)}$ outside five open radius-$e$ balls centred at the vertices of a regular pentagon on $C_r$. Fix $e$. For all sufficiently large $n$, $\Delta_n<d(e)$. Fix any $q\in C_r$; rotate the colouring so the five centres are $S^j q$. At least one open ball must meet $F_n$, since otherwise restricting that rotated colouring would six-colour $F_n$. Undoing that ball's rotation shows
$$
  \operatorname{dist}\!\left(q,\bigcup_{j=0}^{4}S^j K\right)
       \le e+d_{\rm H}(F_n,K).
$$
First let $n\to\infty$, then let $e\downarrow0$. The finite union of rotations of $K$ is closed, so $q$ belongs to it. Its preimage has norm $r$, giving the claimed equality.

Each $S^j(K\cap C_r)$ is closed relative to the circle. If $K\cap C_r$ contained no nondegenerate arc, all five sets would be nowhere dense in $C_r$ and their finite union could not cover it. Thus $K\cap C_r$ contains a nondegenerate closed subarc. Subadditivity and rotation invariance of one-dimensional Hausdorff measure also give
$$
            \mathcal H^1(K\cap C_r)\ge\frac{2\pi r}{5}.
$$
This last bound is on the **total measure**, not on the length of any single subarc.

Only the qualitative five-hole construction is needed. The argument does not assert the existence of the hypothetical configurations, that any finite member contains an arc, that their limit is uncolourable, or that the arc is a colour boundary.