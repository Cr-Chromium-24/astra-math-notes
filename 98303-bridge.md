# A two-hub signed bridge in 98303

Let a proper six-label unit-distance coloring of the real plane or of the plane of real-algebraic points avoid
\[
                         256,\quad346,\quad356,\quad456.
\]
Use the [same-allowed-list transfer to a dense-open sample](closed-list-palette-dense-open.md). Write \(F_i\) for the closures of its disjoint genuine opens of dense union, \(S(p)\) for the labels at \(p\), and \(G_p\) for its [connected robust graph](robust-contact-cycles-closed-cover.md). The [census, §3](sixteen-palette-frontier.md) gives
\[
  H=K_6-\{16,26\},\qquad\text{possible common triple continua }356,\ 456.
\]
A cycle using an edge \(ij\) places \(p\) in \(Z_{ij}\); a cycle through \(i\) places it in \(Z_i\). The guard link at 6 has edges \(12,13,14,15,23,24\). We call 1,2 the hubs. The three other non-6 labels are leaves.

## 1. Large components and unit witnesses

For each hub \(i\) and \(\delta>0\), the \(Z_i\) sites on \(F_i\) components of diameter at least \(\delta\) are locally finite, summed over those components. Indeed in a cyclic graph through \(i\), take a nonincident cycle edge. For any adjacent angular row omitting \(i\), a common choice of rim labels for that edge must occur by true wheels on a shrinking witness. We need one fixed label in all such choices for the [large-component theorem, §§2–6](large-component-cycle-packing.md). For an edge between non-6 labels there is just one possible common choice avoiding \(i\) and 6. Choices with 6 can use only common neighbors of the two labels in the guard link other than \(i\): there is at most one, as the only pairs with two common neighbors are \(12,34\). This neighbor is also in the choice without 6. For an edge \(6a\) with a leaf \(a\), avoiding \(i\) forces the other hub. This proves the required property.

Also at a site on a cycle through either hub all of \(1,2,3,4\) have unit witnesses, meaning points at distance one from the site in their respective closures. Otherwise a small ball's unit shadow lacks a hue \(h\) from that set. For each robust edge avoiding \(h\), its common link on the residual three labels after deleting \(h\) and the two edge labels must then be complete: a noncomplete graph on three vertices is star-contained and impossible by [the common-star obstruction](common-star-no-genuine-support-continuum.md) on a witness continuum in that ball. For \(h=1,2\) take a cycle edge avoiding \(h\); the same common choices as above are not complete. For \(h=3,4\) take a hub-incident cycle edge avoiding \(h\). If it is \(12\), only one of the two common guard neighbors \(3,4\) remains, and for every other such edge there was at most one even before deleting \(h\). Thus completeness fails again.

## 2. A simultaneous charge extraction

Take a genuine guard disk \(D\) as in [the windmill opening](241663-active-start.md). On \(D+S^1\) no 6 occurs, and each robust edge forces a common guard-link neighbor on the other apex of every equilateral triangle over the corresponding guard and shadow point, by genuine wheels on shrinking witnesses. The edge \(15\) is impossible since it has no such neighbor. No point of \(Z_{12}\) lies there: a cycle using \(12\) has a second edge at 1, forcing 2, and a second edge at 2 forcing 1, while \(12\) forces 3 or 4. As the guard varies in a small arc this gives a nondegenerate continuum of at least three labels including 1 by closedness, impossible.

Use [projected guard winding, §§1–2](projected-guard-paired-transition.md) with \(1\mid2\mid345\). The only literal crossing of the first two symbols is \(12\), so along arbitrarily fine meshes a fixed rim has nonzero literal \(12\) count. It is clear of \(Z_{12}\). There are two sites \(p,q\) on a common \(12\) continuum strictly on opposite sides of this rim, with nonzero signed \(12\) coefficients and with both
\[
              K_{1k}\subset F_1\cap F_k,\qquad K_{2j}\subset F_2\cap F_j
\]
nondegenerate common continua **through each site**, where \(k,j\in345\) may depend on the site. The two corresponding edges are each on cycles of its graph.

Here are the details of the precise [large-component charge transfer](large-component-charge-transfer.md) used. Use hub 1 as the primary hue. Although the rim is clear of \(Z_{12}\) rather than of all \(Z_1\), the same proof applies: the signed count to split on the two sides is only that on \(12\), so every contributing nonzero triangle on this edge has center in \(Z_{12}\). Use distance to \(Z_{12}\) in selecting the finitely many primary components, and arrange site disks to avoid the rim just for sites of \(Z_{12}\). By upper semicontinuity the disks of other sites contribute zero on \(12\); their incident counts in the **whole** disk still give the ordinary hub balances used for all other labels. The simultaneous transfer of §3 there applies with both hubs by §1 above. Only the two separate hub balances with common \(12\) coefficient are needed. Indeed at each hub, summing whole oriented triangle walks in its selected clopen part gives a circulation on the site's graph and so its nonzero incident edges lie on cycles. No joint realization on the remaining induced graph is required. The signed \(12\) coefficient gives another nonzero edge at each hub, and their common continua follow as claimed.

The two sites obey \(0<|p-q|<1\). The weak diameter bound follows from nonstraddling on a closed hue component. For equality the only palette outside \(12\) is \(345\), impossible by [the unit crescent obstruction](unit-crescent-obstruction.md).

## 3. Thin centers

An alternating mark is a hue present on one parity of every generic six-slot angular chart at \(60^\circ\) spacings, the parity allowed to depend on the chart. The two signed sites cannot both mark at least two of \(345\), by the [one-hue unit gap](one-alternating-hue-unit-gap.md). Call a site with the signed conclusions of §2 thin for \(12\) if it does not have two such marks.

## 4. Angular restrictions at a thin center

At either signed end use the [angular tests for a signed hub pair](241663-hub-activation.md), replacing the pair graph by \(H\) here, allowed triples in single slots by \(356,456\), and the bilateral singleton prohibition by just \(1234\). Use the [outside-apex row](outside-apex-row.md) with the actual palette list. In detail, slots list exact constant supports on open arcs. We take every generic chart (all six lists locally constant), so the starting bearings are dense open. A slot is a singleton outside \(S\), a pair in \(H\), or one of the two possible triple continua. For a row \(X,Y\) of consecutive slots require disjointness, a common completing choice from the row for each robust edge, and
\[
   D(Y,\{x\})\cap S\ne\varnothing,\qquad
   D(Y,\{x\})\setminus(X\cup Y)\ne\varnothing\qquad(x\in X)
\]
and reciprocally, where \(D(X,Y)=\{i:\exists y\in Y\;\forall x\in X\;ixy\text{ allowed}\}\). At each of the three axes use
\[
  S\ \cap\!\!\bigcap_{r=t,t+3}
   [D(w_r,w_{r-1})\cap D(w_r,w_{r+1})],\qquad t=0,1,2
\]
nonempty and not a singleton from \(1234\), by the bilateral tangent test and §1. In a family containing all actual words each center edge needs some avoiding slot (neither label on it) by the circle-cover obstruction. On any word the intersection of unions of adjacent lists is its set of marks, since marked positions cannot be adjacent.

Write
\[
 I=1j,\qquad J=2k
\]
from the two additional signed edges \(1k,2j\) at the chosen site. The same signed cone comparison as in [the angular tests, §2](241663-hub-activation.md) applies at **both** hubs. Limiting secants of the common \(12,1k\) continua have projections of the same strict sign onto every 1-bearing arc, and of strictly opposite signs onto any exact \(J\) arc, by [one-component pair isolation](one-component-literal-pair.md). In particular a \(J\) slot cannot be opposite a slot carrying 1. Also the family must have either no word marking 1, or no word having three \(J\) slots: these would require the same angle to be both below \(60^\circ\) and above \(120^\circ\). If every bounding word marks 1 then no \(J\) may occur, as all antipodal axes are represented by a 1 slot, forcing the signed secants to coincide. Make all these tests also for hub 2 with \(I\) in place of \(J\). The code tries both choices of branch at each hub; it does not impose a test on the actual family just because some discarded word has that property.

The [finite calculation](verify-98303-bridge.js) first makes the angular words on every connected center graph using both hubs and having a cycle through \(12\). The cache key records support and all allowed angular rows, the only graph-dependent data in the word calculation. One representative rotation is enough (ties for least slot mask can cause multiplicity). Require avoidance and no two common marks in \(345\), then try each signed choice of \(1k,2j\) and each branch, using only edges on cycles. Apply the same avoidance and thinness test on the restricted family. The counts are
\[
\begin{array}{c|r}
 \text{graphs with rows}& 2587\\
 \text{surviving word avoidance}& 683\\
 \text{not guaranteed two marks}& 382\\
 \text{admitting some signed record}& 32\\
 \text{records including branches}& 128
\end{array}
\]
On these records:
* \(j\ne k\). Both \(I,J\) occur on actual open arcs: deleting all words containing either designated pair makes a thin center impossible by avoidance or the marks. Neither is a robust edge at the center, as no row with the exact pair slot has a common completion choice for that edge.
* With \(b\) the remaining leaf, a word failing to mark \(b\) uses **two** slots each of \(I,J\), and slots containing \(b\). Up to rotation and reversal there are just
\[
        I J I B J B,\qquad I J B I J B,\qquad J I J B I B,       \tag{1}
\]
where \(B\) means a slot containing \(b\). Indeed equal letters cannot be adjacent. Unless all pairs are antipodal, one letter repeats with one slot between; that middle letter must repeat opposite. The case of middle letter \(B\) is impossible by the \(I,J\) signs.

* The graph has only \(12,1k,2j,jk,j6,k6,jb\) as possible edges. Among the five non-6 labels only \(b\) can be a mark, since restricting to any proposed other mark fails avoidance or thinness. A word marking \(b\) normally uses only \(I,J,B\); in 28 exceptional word records, its entire structure is \((hb,\ell6)^3\) up to rotation, where \(h\ell\) is one of \(I,J\). A word in this notation may have several counted rotations.

## 5. The outgoing hub seams are strictly shorter than sixty degrees

For an exact angular slot \(A=ha\) with \(h\) a hub and \(a\) a supported leaf at our thin center \(t\), take its full common component of \(F_h\cap F_a\). Since the hub component through \(t\) is nontrivial, [one-component pair isolation](one-component-literal-pair.md) makes it a closed arc about \(t\) of length at most \(60^\circ\). Exact pieces are dense as no triple continuum involves \(h\), so its endpoints carry \(A\) on a simple cycle, as well as the [large-component literal endpoint charges](large-component-literal-endpoint-charge.md).

Suppose equality holds, with endpoints \(p,q\) a unit apart. Put \(p=0,\ q=e(0)=(1,0)\), using degrees. Every allowed triple avoiding \(A\) contains the other hub \(s\): in fact among \(3456\) only \(345\) is allowed, and \(a\) is already removed. Apply the [two-palette crescent argument, §1](241663-crescent.md) to the role of \(s\), which needs only this one forced hue. The left crescent \(W=\{x:|x|<1<|x-q|\}\) avoids both labels of \(A\). In any open family of unit-equilateral triangles within \(W\), the vertex occupied by \(s\) is locally constant. Otherwise local robust connectedness gives a pair involving \(s\) at one vertex; genuine wheels on its witnessing continua give one peripheral pair completing both center labels, impossible because every palette in that crescent uses \(s\). The far-arc role \(y\) in that argument cannot be \(s\) because its limit would cover \(120^\circ\) in one hue. Thus \(s\) occupies one of the two entire sectors there, with angular intervals at radius \(r\in(0,1)\)
\[
 X:\ (210+\alpha,270+\alpha),\quad Z:\ (90-\alpha,150-\alpha),
 \qquad \alpha=\arcsin(r/2).
\]
The same applies at \(q\) in reflected coordinates about \(q\). The roles cannot be the same upper or lower one, since the resulting parallel-translated open arcs on the unit circles have transverse same-hue contact. Reflect to have \(X\) at \(p\) and upper \(Z\) at \(q\). If needed exchange \(p,q\) and rotate by 180; this preserves the role assignment and lets \(t=e(60)\).

Use **absolute** angular slots of directions \(e(\theta+60i)\), \(0<\theta<60\), simultaneously at \(p,q,t\). Then \(p\) supports \(s\), and its slots 4 and 0 carry \(s\), the former by its own \(X\) sector, the latter from the upper sector at \(q\) as in [the crescent proof, §3](241663-crescent.md). It has no \(s\) in slots \(1,3,5\) by adjacency, and none in slot 2: each direction there has strictly opposite projections on appropriate rays in the limiting \(X\) interval \((210,270)\), contradicting nonstraddling on the sector through \(p\). The same statements at \(q\) use its **local** slots, rotated by \(180^\circ\) relative to the absolute slots; there too \(s\) is supported.

Slot 4 in absolute bearings at **both** \(p,q\) misses \(A\). Indeed its points at \(p\) are more than unit distance from \(q\), but less from a point of the common seam sufficiently near \(p\), since its tangent at \(p\) into the seam has angle \(330^\circ\). Likewise at \(q\) use tangent \(210^\circ\) and reverse endpoints. At \(t\) the corresponding slot 4 carries exactly \(A\) for generic angles. If \(A=13\), there are only the two residual palettes \(245,246\), so the full crescent argument of §§1–2 there applies: at either endpoint in its local slots 1 and 5 occur 4, and 2 and 3 carry 5 and 6 in either order. Apply \(3\leftrightarrow4\) for \(A=14\).

Now test the endpoint words, independently at the two ends, over all connected graphs containing both hubs and a cycle through \(A\), with these flags on every word and the family avoidance test. Restore the local-to-absolute rotation at \(q\) and use the thin-center words with \(A\) in absolute slot 4. These three absolute words must be pairwise disjoint in every corresponding slot. This follows by transverse same-bearing contact at any two unit neighbors, choosing simultaneous generic bearings and avoiding the finitely many parallels. The replay, reducing by \(3\leftrightarrow4\), gives
\[
\begin{array}{c|rrrr}
 A & \text{center words}& p \text{ words} & q\text{ words} &\text{compatible triples}\\
 13&145&0&0&0\\
 15&44&144&136&0\\
 23&114&32&88&0\\
 25&118&142&114&0
\end{array}
\]
Thus equality is impossible. All conclusions here concern a signed thin \(12\) site, and in particular both its compulsory \(I,J\) seams. They do not themselves exclude the list.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
