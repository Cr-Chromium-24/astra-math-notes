# A constant short-circle carrier at six hexagonal centers is impossible

*Research note, 12 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

Let $O_h$ be disjoint genuine pure opens of a weak proper unit-distance coloring, and $F_h=\overline{O_h}$. Fix two different literals $d,e$ for which $F_d\cap F_e$ contains no nontrivial circular arc (for example a mate pair in either paired-rainbow coface, by the pruned bipartite-link veto). Write $\kappa=\pi/3$, $u_j=e^{ij\kappa}$, and let $p_j=u_j$, indices modulo six. Rigidly translating or rotating this configuration changes nothing.

**Theorem.** It is impossible that for some $\epsilon>0$ all 36 short arcs
$
            x_{jm}(\delta)=p_j+R_\delta u_m,\qquad |\delta|<\epsilon,\quad j,m\in\mathbb Z/6
$
belong to $F_d\cup F_e$. Only these arcs, not complete circles, are assumed. This is a geometric two-literal obstruction: it does not supply the centers, angular charts, an initial double-mate seed, or an arc assignment in any palette profile.

## 1. Exact relative phase transport

A point of a carrying arc with just one of $F_d,F_e$ has a relative open arc neighborhood in that support (the other support is closed). At a unit contact of two carrying arcs, if this source arc is transverse to the unit joining vector, then the target cannot belong to the same support. Otherwise approximate the target by true points of that literal and solve the unit-distance equation on the source arc, using the nonzero derivative; this contradicts true-to-closed same-hue noncontact. In particular at a contact transverse on both sides, either both sites have both supports, or both are relative pure and have opposite literals. Regularity of actual fine boundary germs is irrelevant.

For a fixed small $\delta>0$, consecutive $m$'s on a fixed $j$-circle are unit neighbors and transverse at both ends. Adjacent centers $j,j+1$ with equal $m,\delta$ also give a unit edge, and the two tangent dot products are equal: they are $J R_\delta u_m\cdot(p_{j+1}-p_j)$. Each is a nonidentically-zero sine/cosine linear expression, with isolated zeros. Choose one real $r>0$ smaller than $\epsilon$ so all these finitely many dot products are nonzero on $0<\delta<r$ (zeros at $\delta=0$ cause no issue). Thus on the common punctured interval all 36 relative status functions are
$
                         (-1)^{j+m}b(\delta),
$
where $b(\delta)=1,-1$ denotes the two relative-pure support labels at $(0,0)$ and $b(\delta)=0$ denotes both supports. The nonzero phases are relatively open. They are not both empty on any subinterval, since that would put a nontrivial circular arc in $F_d\cap F_e$.

## 2. One sign flip and one contracting reparametrization

For arcs of the form $x_{jm}$ and $x_{kl}$, their exact unit-contact equation is
$
        F(\delta,\beta)=|p_k+R_\beta u_l-p_j-R_\delta u_m|^2-1=0.
$
If $v$ is the baseline unit displacement, its first derivatives at zero are $F_\delta=-2v\cdot Ju_m$, $F_\beta=2v\cdot Ju_l$.

**Sign flip $f$.** Use $(j,m)=(5,1)$, $(k,l)=(2,0)$, with nominal sites $p_0,p_1$ and displacement $v=u_2$. For $h=\sqrt3/2$, $u_2\cdot Ju_1=u_2\cdot Ju_0=h$. The IFT solves $\beta=f(\delta)=\delta+O(\delta^2)$, positive for small positive $\delta$, with both end incidences transverse. In fact the same-angle edge has squared norm $5-4\cos\delta$, because $u_0-u_1=-u_2$; hence $f(\delta)=\delta-\delta^2/h+O(\delta^3)$, though only its first-order term is needed. The phase exponents $5+1$ and $2+0$ are both even. Therefore $f$ preserves mate status and reverses every nonzero $b$.

**Quadratic map $g$.** Use $(j,m)=(0,3)$, $(k,l)=(2,4)$, with nominal sites $0,p_3$ and displacement $v=u_3$. Here $F_\delta(0,0)=0$, $F_\beta(0,0)=-2h=-\sqrt3$, and $F_{\delta\delta}(0,0)=2|Ju_3|^2+2v\cdot u_3=4$. Hence
$
                 \beta=g(\delta)=\tfrac{2}{\sqrt3}\delta^2+O(\delta^3).
$
These are analytic IFT maps, so the series can be differentiated. For positive sufficiently small $\delta$, $g(\delta)>0$, $g'(\delta)>0$, and the target derivative is still nonzero. The source derivative along the solution is $4\delta+O(\delta^2)$, also nonzero there. The source exponent $0+3$ is odd and target exponent $2+4$ even, so opposite colors at the unit edge mean $b(g(\delta))=b(\delta)$, including mate status. All maps and comparisons are restricted to sufficiently small positive parameters with both input and output inside the common interval.

## 3. Contradiction by conjugating the flip

Use $y=-\log\delta$ for sufficiently large $y$. In this coordinate $g$ becomes $G(y)=2y-\log(2/\sqrt3)+O(e^{-y})$, with derivative $2+O(e^{-y})$, and $f$ becomes $U(y)=y+O(e^{-y})$. By choosing a common large threshold, $G'\ge 3/2$, $G(y)>y+1$, and all comparisons just proved apply to these inputs and outputs. Fix $y$ above this threshold with the corresponding $b\ne0$, and keep $[y-1,y+1]$ entirely above threshold. For $t_n=G^n(y)$, the interval $G^n([y-1,y+1])$ contains $[t_n-(3/2)^n,t_n+(3/2)^n]$, by the derivative lower bound. Thus $U(t_n)$ lies inside this image for large $n$, and the inverse evaluation $y_n=G^{-n}(U(t_n))$ is defined by successive inverse branches with every intermediate argument still above threshold. It satisfies
$
                    |y_n-y|\le (2/3)^n|U(t_n)-t_n|\to0 .
$
The forward and backward $g$ operations preserve the phase, and $f$ flips it, so the phase at $e^{-y_n}$ is opposite that at $e^{-y}$ for every sufficiently large $n$. This contradicts openness of the nonzero phase at $e^{-y}$. The short-arc constellation is therefore impossible.
