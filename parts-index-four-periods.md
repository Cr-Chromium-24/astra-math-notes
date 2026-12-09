# No Parts-type six-label selector with a period lattice of index at most four

Research note developed and independently checked with OpenAI GPT-6.2 Astra Ultra; not peer reviewed. Use the fixed rational two-layer Parts-type cover
\[
 H_{i,j,\ell}=H+iA+jB+\ell s,\qquad s=(5A-B)/2
\]
with the hexagon and exact coordinates from [the geometric-equivariance result](parts-geometric-equivariant.md). Every physical tile has a label from at most six colors. A selector chooses either incident parent at every *strict* point; its pointwise choices have no period, measurability, equivariance, or regularity assumption.

**Theorem.** There is no exact proper strict selector if the physical tile labels are fixed by any sublattice \(K\le \mathbb ZA+\mathbb ZB\) of index at most four. In particular, arbitrary per-residue labels under periods \(2A,2B\) are excluded, whether or not translation by \(A\) or \(B\) permutes label names. This does not exclude arbitrary periodic labels, other cover geometries, or unrestricted plane six-colorings.

**Relation to older bounds.** The [A,B rename-equivariant theorem](parts-geometric-equivariant.md), [A,2B rename-equivariant theorem](parts-odd-even-equivariant.md), and [arbitrary rows with A rename-equivariance](parts-arbitrary-s6-rows-note.md) all require translation by \(A\) to act by one common permutation of the used labels. The current class lacks this requirement: among the 201 representatives for index four, 159 have no action by \(A\). For the rectangular \(K=\langle2A,2B\rangle\), 25 of 31 representatives have no such action. In contrast, retesting the earlier common-slope affine families by the compact bridge table would give an alternative certificate only, not a new class theorem. The exact 2-list rational projection itself is also established already in the [published rational bridge reduction](parts-rational-bridge-reduction.md).

## 1. Reduction to 201 equality patterns

Write period lattices in original integer index coordinates. A sublattice of index \(m\) has unique Hermite data \((d,r,e)\) with \(de=m\), \(0\le r<d\) and generators \((d,0),(r,e)\). Indeed take the least positive horizontal lattice index \(d\), take the positive generator \(e\) of the vertical projection, reduce the horizontal coordinate of its lift modulo \(d\), then subtract these two generators successively. The residue of \((i,j)\) is
\[
       o=j\bmod e,\qquad q=(j-o)/e,\qquad a=(i-rq)\bmod d .
\]
Its physical residue includes the layer \(\ell\); use enumeration \(a+d o+m\ell\).

A successful selector would keep working under **refining** labels, as long as one retains the original two actual parent slots: two previously distinct outputs cannot become equal when output classes are split. For index \(m\le3\), refine the \(2m\le6\) physical residues to distinct labels, so translations \(A,B\) then act by permutations. The older A,B theorem applies. For index four, there are eight residues; any palette of at most six labels refines to exactly six, and it suffices to exclude the resulting partitions. A partition of eight sites into six nonempty parts has either one triple, or two disjoint pairs, all other blocks singletons. The counts are \(\binom83=56\) and \(3\binom84=210\), for **266** total. This is a count of equality patterns, not \(6^8\) named assignments.

Quotient these partitions by the following genuine isometries of the complete two-layer cover, including the strict charts:
\[
\begin{array}{ll}
 A:\ (i,j,\ell)\mapsto(i+1,j,\ell),&
 B:\ (i,j,\ell)\mapsto(i,j+1,\ell),\\
 s:\ (i,j,\ell)\mapsto(i+5\ell,j-\ell,1-\ell),&
 \text{central inversion}:\ (i,j,\ell)\mapsto(-i-5\ell,-j+\ell,\ell).
\end{array}
\]
The layer-shift and inversion formulas use \(2s=5A-B\), and inversion preserves the centrally symmetric base hexagon. Translation by any vector in these formulas preserves \(K\)-periodicity; inversion replaces \(K\) by \(-K=K\). Thus they induce permutations of the eight residues for **each** \(K\). The two lattice steps generate four distinct translations on the residue set, and \(s\) adds their four layer-swapped translations. Inversion conjugates translations to their inverses, and is not in this group of eight: it fixes the base even residue (which only the identity translation fixes), and acts nontrivially. In the cyclic order-four quotient it acts as negation on even residues, and in the unique order-four noncyclic quotient \(K=2\mathbb Z^2\) it shifts the odd residue by \((-5,1)\ne0\). Consequently the geometric group has size 16. Pulling back a proper selector under an isometry is allowed; this argument does not posit that it is invariant under any of them.

Choose each partition's label names in order of first occurrence and take the lexicographically least such word under these 16 permutations. The independent replay generates one-triple and two-pair partitions separately, builds the group directly, and checks the following exact census. The last column checks whether pulling back by \(A\) changes the normalized equality word.

| Hermite data \((d,r,e)\) | Representatives | Not A-rename-equivariant |
|---|---:|---:|
| (1,0,4) | 27 | 0 |
| (2,0,2) | 31 | 25 |
| (2,1,2) | 27 | 22 |
| (4,0,1) | 27 | 26 |
| (4,1,1) | 31 | 30 |
| (4,2,1) | 27 | 26 |
| (4,3,1) | 31 | 30 |
| **Total** | **201** | **159** |

## 2. One compact exact implication corpus

Each case has two complementary implication paths among rational points; some arcs are obtained through a genuine two-edge bridge. For rational endpoints \(x,y\) at separation strictly between zero and two, either of their unit-circle intersections \(z\) can be a bridge if strict in both its actual parents. If an endpoint-slot pair uses colors \(a,b\), and both offers at \(z\) belong to \(\{a,b\}\), then that endpoint pair is forbidden: no choice at \(z\) can avoid both unit comparisons. This gives the two standard 2-SAT implications between the endpoint variables (distinct from asserting that the endpoints are unit apart). Duplicate endpoint or bridge colors cause no exception to this reasoning.

The portable certificate contains **118 rational endpoint positions**, **444 exact direct/bridge link records**, and **1,267 certified implications** in the 201 two-path witnesses, with no path exceeding ten links. Every stored endpoint is in the Cartesian mesh \(1/5\) within \([-8/5,8/5]^2\); any actual bridge vertex is unit from one such endpoint. The same small corpus covers all seven period lattices. There is no constraint prescribing a period or an output choice at the sampled *point variables*, and an obstruction on these vertices and links applies to every strict full-plane selector for the prescribed tile labels.

### Exact replay

From the directory containing the linked [certificate](parts-index-four-periods.cert.json) and [replay](verify_parts_index_four_periods.py), run:

    python3 -B verify_parts_index_four_periods.py

The replay needs **only** the adjacent parts-index-four-periods.cert.json, uses the Python standard library, and carries its own exact polygon-membership arithmetic. It does not read any older discovery table or any solver output. For each stored pair it checks the ordinary squared-distance equation or uses the two equal-circle intersection formula; the bridge parent indices are checked by exact signs of \(a+b\sqrt{m/n}\) in the strict polygon halfspaces. Endpoint parents are also rechecked from their coordinates. The staggered indices \((k,n)\) used in the certificate correspond to \(\ell=n\bmod2,\ j=(n+\ell)/2,\ i=k-j-2\ell\), because \(d_{\rm staggered}=(B-A)/2\) and \(s=2A-d_{\rm staggered}\). Thus every implication is checked on actual offered outputs from the prescribed physical residues, not on a frozen list from discovery. For every normalized case both complementary paths are verified, and completeness of the class census is regenerated without trusting the certificate.
