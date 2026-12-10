# The short common-guard case, including rows omitting the guard

*AI-assisted research note; not peer reviewed.*

Use orthogonal coordinates, three consecutive equal open column types of width \(a\) in each horizontal period \(P=3a\), and a fixed triple from six labels for each column type. The row triple is an arbitrary measurable function of height. At a point only the intersection of its row and column triples may be used. Actual selector hues need not be measurable in the ordinary problem; weak measurable selectors with a.e. adherence are also included. Column seams and null exceptions can be discarded.

**Theorem.** If the three column triples share a hue, then there is no selector in the entire surviving short range
\[
                    \frac15\le a\le \frac{\sqrt3}{8}.
\]
In particular the guard is **not** required to occur in all row masks. Combined with the separately proved palette patterns, this gives the scope in §6; it is not a statement about general plane six-colorings.

We can assume the column triples together have all six hues (otherwise finite unit-graph translation off the seams and the known lower bound six already exclude). Hence there is exactly one universal column hue \(g\), and the six non-guard positions have exactly one repeated private hue. Up to renaming, translation, and reflection, the cyclic column types are
\[
       T_0=\{g,1,2\},\qquad T_1=\{g,3,4\},\qquad T_2=\{g,1,5\}.
\]
Set \(\varepsilon=5a-1\); throughout the interval \(0\le\varepsilon<a/2\), since \(\sqrt3/8<2/9\).

## 1. Exact list transfer and horizontal instructions

Take the density-one height sets of the finitely many row-mask types. We can work with an ordinary proper coloring on all open columns satisfying the lists at all these heights. Indeed, to prescribe such lists on any finite unit-distance graph, translate the graph by a sufficiently small common vector. The finitely many prescribed row choices all hold on a set of translations of density one at zero, and strict column membership persists; a generic choice misses the seams and all null exceptions. If starting from a weak selector, for each edge its exact fixed-direction conflict has measure zero in base points by local \(L^1\)-translation continuity of the same-hue overlap along the unit circle. Thus the finitely many unit edges can simultaneously be kept proper. Compactness then realizes the prescriptions in the original positions with all exact unit constraints. This is the same transfer as in [the full triangular-overlap proof](short-equal-triangular-overlap-full.md#1-transfer-to-exact-good-height-lists).

Within a column write \(\xi\in(0,a)\) for its local horizontal coordinate. The exact horizontal shift \(-1\) advances the column type by one on \(\xi<a-\varepsilon\), landing at \(\xi+\varepsilon\) since \(-1\bmod P=a+\varepsilon\). Similarly \(+1\) moves one type backward on \(\xi>\varepsilon\), landing at \(\xi-\varepsilon\). Thus a hue forced on every copy of a full type in a row excludes itself on the right core \(R_1=(\varepsilon,a)\) of the next type and on the left core \(L_1=(0,a-\varepsilon)\) of the previous type. At \(a=1/5\), these two cores are both entire columns and the fractional coordinate is unchanged. All such moves are actual unit edges.

## 2. Exhaustive admissible row-mode table

Let \(j\in\{3,4\}\). The table gives every row triple that survives the immediate list and horizontal exclusions. It lists only forcing needed later. The symbols \(G\) indicate a singleton guard in one of the three types, and \(H\) an initially forced shared hue \(1\). A blank entry makes no claim; the types are \(0,1,2\) from left to right cyclically.

| Mode | Row triple | Forced on full type 0 or listed core | On type 1 | On type 2 |
|---|---|---|---|---|
| \(N_j\) | \(g,1,j\) | \(g/1\) (two options) | \(g/j\) | \(g/1\) |
| \(F_j\) | \(2,j,5\) | \(2\) | \(j\) | \(5\) |
| \(H^2_j\) | \(1,2,j\) | \(2\) on \(R_1\) | \(j\) | \(1\) |
| \(H^5_j\) | \(1,5,j\) | \(1\) | \(j\) | \(5\) on \(L_1\) |
| \(G_{12}\) | \(g,1,2\) |  | \(g\) | \(1\) on \(R_1\) |
| \(G_{15}\) | \(g,1,5\) | \(1\) on \(L_1\) | \(g\) |  |
| \(G_{25}\) | \(g,2,5\) | \(2\) on \(L_1\) | \(g\) | \(5\) on \(R_1\) |
| \(G_{2j}\) | \(g,2,j\) | \(2\) on \(R_1\) | \(j\) on \(L_1\) | \(g\) |
| \(G_{5j}\) | \(g,5,j\) | \(g\) | \(j\) on \(R_1\) | \(5\) on \(L_1\) |

Without \(g\), a row must contain a middle label \(j\). If it lacks 1, hitting both outer columns forces \(2,5\), giving \(F_j\). If it includes 1, its remaining label must be 2 or 5; otherwise both outer types are singleton 1 and a signed horizontal unit shift joins some pair of their sites. These are the \(H\) modes. With \(g\), the other two names are a pair of the five private-position labels. The pair \(3,4\) makes both outer types singleton \(g\), impossible by the same exact horizontal edge. The ten private-label pairs minus this one give exactly the \(N,G\) rows in the table. All core entries follow by one horizontal move from the initially fixed full column. No forcing of 2 or 5 on any core is assumed for \(G_{12}\) and \(G_{15}\) at nonaxial widths.

## 3. Shared-hue exclusions in an open interval of near-vertical offsets

Choose an open projection interval
\[
\mathcal I=
\begin{cases}
(\varepsilon,a/2),&\varepsilon>0,\\
(a/2,a),&\varepsilon=0,
\end{cases}
\qquad
\mathcal H=\{\sqrt{1-r^2}:r\in\mathcal I\}.
\]
For two good heights at a separation in \(\mathcal H\), write \(r\) for the corresponding required horizontal displacement. A hue fixed across an entire source type excludes itself in the adjacent types at the target height on the caps of width \(r\) facing its source column (use the signed projection crossing the common seam). For \(r<a/2\) it excludes itself on the **entire** same-type target column by choosing \(+r\) or \(-r\) inside that column. For \(r>a/2\) it still excludes itself in its own-type left cap \((0,a-r)\) and right cap \((r,a)\). Here and below all coordinate intervals are in the open columns; a contradiction in any nonempty open part suffices.

**A \(G\) row forces the other row to omit \(g\).** Any target \(G\) row has a full singleton \(g\), so a same-type or adjacent-type unit edge with projection \(r<a\) immediately conflicts. For a target \(N_j\):
- If \(g\) is fixed in an **outer** source type, first suppose \(\varepsilon>0\). Its entire corresponding outer target type must use 1. One horizontal hop removes 1 from the other outer type on the one-hop core pointing **away from the shared seam**, and therefore forces \(g\) there. The direct \(g\)-exclusion cap faces the seam and intersects that core since \(r>\varepsilon\). If \(\varepsilon=0\), choose the same-type target exclusion subinterval at the **opposite** end of its own column from the common seam: use local \((0,a-r)\) if the source type is left of the seam (so the other target type has a left cap), or \((r,a)\) if it is right (so the other type has a right cap). The exact horizontal hop preserves local coordinate. Its image lies inside the opposing target cap of width \(r\), since \(r>a/2\). Thus 1 there is forbidden by the horizontal hop and \(g\) by the near-vertical edge, again a contradiction.
- If \(g\) is fixed in the **middle** source type, both adjacent target caps at the outer columns force 1. With the middle between these two caps, their signed horizontal difference interval modulo \(P\) includes \((a,a+2r)\). If \(\varepsilon>0\), then \(a+\varepsilon\) is strictly in this interval and is the residue of \(-1\); a choice of copies gives an exact horizontal unit edge between the caps. If \(\varepsilon=0\), use instead \(2a\) in the interval, which is the residue of \(+1\); this is strict because \(r>a/2\).

**An \(H\) row forces the other row to omit 1.** Against another \(H\) row the two singleton \(1\)'s give a unit edge at once in the same type or across the outer-type seam. Against an \(N_j\) row, apply exactly the preceding outer-source argument with \(g\) and 1 interchanged. The only other modes containing 1 are \(G_{12},G_{15}\). Their one-hop forced 1 cores in the respective outer types point **toward** the outer/outer seam (\(R_1\) in type 2, \(L_1\) in type 0). If the two carriers differ, the direct exclusion cap therefore intersects the core; if they agree, the source is full and its same-type target exclusion intersects the same core (in the axial case the forced 1 core is full, and the same-type target exclusion contains two nonempty caps). Both give a unit conflict.

These rules are symmetric with respect to the sign of the vertical displacement.

## 4. Rigid complement pairs, then an odd horizontal path

For two good heights separated by a member of \(\mathcal H\), the preceding constraints force the following eliminations.

* \(G_{25}\) can only have a g-free target. But \(F_j\) repeats its 2 or 5, \(H^2_j\) repeats 2, and \(H^5_j\) repeats 5. In each case the two named cores on the same type admit projected displacement \(r\): at the nonaxial widths \(W,L_1,R_1\) (where \(W=(0,a)\)) have the required differences for \(r<a/2\); at the axial width these cores are all full and \(r<a\). Thus \(G_{25}\) is absent a.e.
* \(G_{2j}\) can only meet \(H^5_k\) for \(k\) the other middle label. Indeed \(F\) or \(H^2\) repeats 2 on compatible cores, and \(H^5_j\) repeats \(j\). Conversely \(H^5_k\) excludes all 1-containing modes by §3, every \(F\) and every \(G_{5j}\) by repeated 5, the already-null \(G_{25}\), and \(G_{2k}\) by repeated \(k\). Hence it must meet \(G_{2j}\). The pair \(G_{5j}\) and \(H^2_k\) is symmetric. A positive-measure occurrence of either mode forces its partner on open intervals at both signs of \(\mathcal H\). These intervals consist of density-one partner heights, so the two-way rule makes the original density-one set stable under the neighborhood \(\mathcal H-\mathcal H\) of 0. Iteration contradicts the required partner on these intervals. Thus all \(H\) modes and all \(G_{2j},G_{5j}\) are null.

The only unresolved singleton-guard rows are now \(G_{12},G_{15}\), whose targets at offsets in \(\mathcal H\) must be \(F_j\), since the other g-free modes disappeared. At a nonaxial \(G_{12}\) row, hue 2 must actually occur somewhere. Otherwise the entire row, off its seams, uses only \(g,1\). Choose an odd positive integer \(n\) with \(\mathrm{dist}(n,P\mathbb Z)<a\): for \(a<3/14\) use \(n=3\) and \(5P-3=3\varepsilon<a\); for \(a\ge3/14\) use \(n=5\) and \(0<8P-5=24a-5<a\), since \(a\le\sqrt3/8<5/23\). There is an open set of starting \(x\) with both \(x,x+n\) in the middle column type. Choose \(x\) in it so the finite horizontal unit path \(x,x+1,\ldots,x+n\) avoids every seam. Its two endpoints must be \(g\), impossible under a two-coloring of an odd-length path. Thus at least one actual site of hue 2 occurs in type 0. For an \(F_j\) target at projected difference \(r<a/2\), one of the \(\pm r\) positions remains inside the same open column and is necessarily 2. This is the required exact forbidden pair. The same argument for \(G_{15}\) gives a site of hue 5 in type 2. This step uses an ordinary exact list selector from §1, so the private site need not itself have been a density point of the original weak selector.

At the axial width \(\varepsilon=0\), the \(G_{12}\) full middle \(g\) removes guard from both outer columns, making type 2 entirely 1. A horizontal unit shift to type 0 eliminates 1 there, forcing type 0 entirely 2. The \(G_{15}\) row correspondingly forces type 2 entirely 5. Thus even with \(r>a/2\) the two full repeated private columns at \(G_{12}/F_j\) or \(G_{15}/F_j\) have an exact unit pair since \(r<a\). This handles the endpoint without relying on the location of a single private site.

The presence of any of these modes on positive height measure would permit choosing a source good density height and a good target in its open offset interval; all pair tests would then contradict coverage. Hence only \(N_j,F_j\) remain a.e.

## 5. The two remaining height families cannot cover

Let \(Y\) be the union of the \(F_j\) height sets and \(X\) the union of \(N_j\). Every \(F_j\) forces hue 2 in full type 0. Adjacent repeated copies of that type admit horizontal displacements \((2a,4a)\). Therefore \(Y\) density heights cannot be separated by any
\[
D=(R(4a),R(2a)),\qquad R(u)=\sqrt{1-u^2}.
\]
This open interval contains \(s=\sqrt3/2\) since \(2a<1/2<4a\); use good heights arbitrarily near any putative density pair, retaining a difference in \(D\).

Every \(N_j\) offers only \(g,1\) in the adjoining outer column types \(T_2,T_0\) across their cyclic seam. Their two open intervals merge horizontally to a width \(2a\) periodic block, disregarding its internal seam. An equilateral unit triangle with horizontal base uses horizontal projections \(0,1/2,1\). Their residues mod \(P=3a\) are \(0,1-P,1/2\), with a largest empty gap \(1-P>a\). A horizontal common translation therefore places all three abscissae strictly off the missing middle-type interval and off the inner seam. As its two base heights coincide and its apex is at height difference \(s\), two density-one \(X\) heights separated by \(s\) would permit this exact two-list triangle. If the heights are not already good, take a small common translation to actual \(N\) heights while preserving the open horizontal memberships; the density-one requirements have simultaneous positive measure. This proves the separation-\(s\) prohibition for \(X\).

Given any \(Y\) density height \(z\), the interval \(z+D\) is \(X\) a.e., thus made of density-one \(X\) points. The separation-\(s\) prohibition then yields \(z+D-s\) a.e. in \(Y\), so every point of this open interval is density-one \(Y\). Since \(D-s\) contains a fixed neighborhood of zero, iteration from one \(Y\) density point would fill the line, contradicting the prohibition at distances in \(D\). Thus \(Y\) is null. The \(N_j\) modes alone omit 2 and 5, which is impossible by the ordinary lower bound six and finite graph translations. The common-guard theorem follows.

## 6. Exact whole-template scope

For three prescribed triples using all six labels, either there is one universal hue (the present proof), or every hue belongs to one or two columns. In the latter case exactly three labels are repeated, so up to order the pair-overlap counts are \((3,0,0),(2,1,0),(1,1,1)\). The repeated triple in \((3,0,0)\) has combined duty cycle \(2/3\), forbidden by [the band duty-cycle consequence](three-column-universal-guard-no-six.md#1-each-prescribed-column-type-has-duty-cycle-below-one-half) (finite translations off the internal seam merge its two open columns for that one triple). The chain \((2,1,0)\) is covered by the [lower](short-equal-chain-overlap-lower.md) and [upper](short-equal-chain-overlap-upper.md) chain proofs; the triangular \((1,1,1)\) is covered by the [full short triangular proof](short-equal-triangular-overlap-full.md), with finite common translations off all column seams into the prescribed density families before height-only compactness. Widths \(a<1/4\) outside this interval are excluded by the [short viable-window reduction](short-equal-column-exact-viable-window.md), and equal widths \(a\ge1/4\) by [the large-width proof](beyond-canonical-three-columns.md#1-full-obstruction-for-a-large-width-cone).

Together, these results rule out precisely this template: three equal open vertical strips per period with one fixed triple on each cyclic strip type, and a measurable row triple at every height up to null exceptions, in orthogonal Euclidean coordinates. Actual hues need not be periodic, and in the ordinary problem need not be measurable. Arbitrary unequal strips, more strip types, non-Cartesian selectors, and the general six-vs-seven problem are not covered by this assembly.
