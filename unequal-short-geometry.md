# Sharp single-family geometry of short unequal three-column periods

*AI-assisted research note; not peer reviewed.*

Let \(s=\sqrt3/2\). Three positive widths \(w_i\) (\(i\bmod 3\)) form a horizontal period \(P=\sum_iw_i<3/4\), with the same three-name mask repeated on each vertical column type. The bounds below are necessary from three-colorability of each type *separately* and sufficient for those independent tests, not for selecting all types together.

**Proposition.** If each column type by itself is ordinarily three-colorable, then
\[
 \frac35\le P\le \frac{3s}{4},\qquad
 0<w_i\le W(P):=\min(2P-1,s-P)\quad(i=0,1,2).
\tag{1}
\]
Conversely all these parameters pass every individual-family three-color test, and the full periodic product of any one column type with a sufficiently short open height interval can be made a single unit-free hue. Because the underlying type regions are open, the necessary ordinary test applies also to weak measurable coloring by generic translations of finite graphs into the conull set of density-one hue points.

## 1. A short equal sub-family is viable only in the displayed period range

Take \(a=P/3<1/4\). A column type of largest width contains a whole periodic sub-family of width \(a\). Its ordinary phase parameters satisfy the [exact three-band criterion](exact-horizontal-three-band-criterion.md), with \(p\in[1+3m,2+3m]\), \(m\ge0\). Write \(1/a=3N+\tau\), \(N\ge1,\ 0\le\tau<3\). With transverse separation \(d\), write \(R(d)=\sqrt{1-d^2}\) for the corresponding tangent projection. A linked range of tangent projections of length \(A\) gives \(pA\le1\). For each linked pair the two compatible phase-offset classes are the same-offset intervals \(pr\in[3k+1,3k+2]\) and the opposite-offset intervals \(pr\in[3k-1/2,3k+1/2]\) for integers \(k\).

We first rule out \(\tau\le1\) and \(\tau>2\) **without** assuming that singleton-stock rows are required. In either case \(a\le1/5\) (for \(\tau\le1\), \(N\ge2\) since \(a<1/4\)). For \(\tau\le1\), the \(N\)-th band's tangent projection has length \(R(1-(\tau+1)a)\ge R(1-a)>\sqrt a\). For \(\tau>2\), use the \(N\)-th band's full length
\[
R(1-(\tau+1)a)-R(1-(\tau-1)a)
 \ \ge R(1-4a)-R(1-2a)
 =\sqrt a(\sqrt{8-16a}-\sqrt{4-4a})>\tfrac25\sqrt a .
\]
The first inequality uses that \(d\mapsto |R'(d)|\) increases and that the two transverse intervals both have length \(2a\). The last follows already at \(a=1/5\), since the radicand difference is decreasing in \(a\) and \(\sqrt{24/5}>219/100,\ \sqrt{16/5}<179/100\).

Thus \(p< 5/(2\sqrt a)\) in either case. Since \(R(2a)>9/10\) and \(a\le1/5\),
\[
p(1-R(2a))
 < \frac{5}{2\sqrt a}\frac{4a^2}{1+R(2a)}
 < \frac{100}{19}a^{3/2}<\frac12.
\]
The largest tangent projection \(R(2a)\) for adjacent bands therefore gives
\[
              pR(2a)>3m+1/2,\qquad pR(2a)\le3m+2.
\]
This value is not in any opposite-offset interval. Hence all adjacent bands have identical phase offsets, and all bands do. But a linked pair has zero in the closure of its tangent projections: the pair at separation \(N\) bands if \(\tau\le1\), or at separation \(N+1\) bands if \(\tau>2\). The common-offset condition forbids that zero. This excludes both cases and leaves \(1<\tau\le2\).

In this branch the exact **single-type phase proof** in [the short viable-window note, §§2–3](short-equal-column-exact-viable-window.md#2-one-column-phase-criterion-bounds-the-frequency) applies directly. (Its §1 used a singleton test only to reach this same branch; the following phase inequalities there are single-type.) Thus \(m=0\) and \(a\in[1/5,s/4]\). In particular \(P=3a\) belongs to the period range in (1).

## 2. Largest width and exact individual-family constructions

Let \(w=\max_i w_i\ge P/3\); the ordinary duty-cycle bound shows each width is \(<P/2\). Apply the phase criterion to the complete width-\(w\) type. The tangent range of adjacent occurrences contains the equal-sub-family range at \(a=P/3\); in particular its length is at least
\[
R(2a)-R(4a)\ \ge R(2/5)-R(4/5)>\tfrac14,
\]
where monotonicity on \(a\in[1/5,s/4]\) follows by differentiating. Thus \(p<4\) and \(1\le p\le2\). The adjacent range includes \(R(P-w)>1/2\), so adjacent phase offsets must agree, hence all copies' offsets agree. The lower tangent magnitude of adjacent occurrences must then be \(\ge1/p\ge1/2\), giving \(P+w\le s\). If \(2P-w<1\) there would also be a linked second neighbor whose tangent projection range contains zero, since \(2P+w>1\); this conflicts with the common offset. Thus \(w\le 2P-1\), proving (1).

Conversely given (1), for a type of width \(w_i\) use the constant-across-copies floor phase \(\lfloor p_i y\rfloor\bmod3\) with \(p_i=1/R(P+w_i)\in[1,2]\). Any unit tangential magnitude within a band or between adjacent occurrences is at least \(R(P+w_i)\), so the absolute phase difference lies in \([1,2]\). Nonadjacent occurrences are separated by a horizontal gap \(\ge1\) (strict for their interior points). The same separation and the bound \(P+w_i\le s<1\) prove that the full single-type product with a short positive-height interval is unit-free.

## 3. Useful uniform margins and exact core transport

Write \(P_*=(1+s)/3\), \(q=2P-1\), \(t=1-P\), and \(L=P-2q=2-3P\). Then \(q<t\), and for actual widths in (1),
\[
\begin{split}
 1-s &\le w_i\le (2s-1)/3<1/4,\qquad
 0\le\eta_i:=q-w_i\le (5s-4)/3<1-s,\\
 P-w_i&>q,\quad L>0,\quad
 w_i+w_j-q=t-w_k\ge1-s\quad(i,j,k\text{ distinct}).
\end{split}
\tag{2}
\]
For the lower width use \(w_i\ge P-2W(P)\), whose minimum over (1) occurs at \(P_*\), giving \(1-s\). The maximum width occurs at the same \(P_*\). For \(\eta\) bound use \(q-\min w\le5P-3\) below \(P_*\) and \(q-\min w\le2s-1-P\) above it. The max of these two branches is \((5s-4)/3\). The last inequality follows from \(w_k\le s-P\). These margins are strict where required.

In local horizontal coordinates \(\xi\in(0,w_i)\) of type \(i\bmod3\), the exact horizontal move \(-1\) has residue \(q\) and advances one type whenever \(\xi<w_i+w_{i+1}-q\), arriving with coordinate \(\xi+\eta_i\). Its reverse \(+1\) gives the corresponding backward move. Thus a singleton on a full source \(i\) excludes its hue in the target \(i+1\) on \((\eta_i,w_{i+1})\); a singleton in the following type \(j=i+1\) excludes its hue in the preceding target \(i\) on \((0,w_i-\eta_j)\). These are the right/left one-hop cores, each of length \(t-w_k\ge1-s\), where \(k\) is the third type. Two forward hops give the right core of the final type of length \(L\), and two backwards give its left core of length \(L\). The common core from one exclusion arriving on each side also has length \(L\), since \(w_i-\eta_{i-1}-\eta_{i+1}=P-2q=L\). These formulas use actual interior horizontal unit edges, not rounding.
