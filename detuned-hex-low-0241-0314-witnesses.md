# Three finite unit motifs rule out B0241 and B0314 without fixing the remaining C tiles

*Research note, 12 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

In fine coordinates $Q(a,b)=a^2+ab+b^2$, normalizing unit separation to $Q=4$, use the closed native hexagon $\max(|a|,|b|,|a+b|)\le1$. Take the stock phases $A=(0,0),B=(1+\epsilon,0),C=(\alpha,1)$, where $\alpha=(1+\epsilon)/2$, and index each tile by adding $(2i,2j)$ to its stock phase. Primary hues are specified on four index parities $2(i\bmod2)+(j\bmod2)$, on a common six-hue alphabet.

**Theorem.** For every $0<\epsilon\le\sqrt5-2$, the primary words $A=0123,\ B=0241$ and $A=0123,\ B=0314$ both have no proper ordinary or weak selector, even if the hue of each actual C tile is initially unrestricted. These are two additional representatives beyond [the 17 previous all-low exclusions](detuned-hex-low-2405-four-motifs.md), leaving seven of the 26 normalized cases not excluded in this fixed low stock geometry. No hypothesis about a chosen primary backbone or about periodicity of the selector is imposed.

## 1. Only three C parities are fixed

The [exact arbitrary-C cap-shadow rules](detuned-hex-low-non-aligned-primary-shadows.md) imply for $B=0241$ the per-tile domains
$
                C_0\subseteq\{0,1,2,5\},\quad C_1\subseteq\{4,5\},\quad
                C_2=\{5\},\quad C_3\subseteq\{3,5\}.
$
The notation expresses a restriction at every actual tile of the given parity; it does not equate any of their as-yet unknown hues. An actual tile of parity 0, 1 or 3 has a nearest C neighbor of parity 2, via respectively a step of index displacement $(1,0),(1,-1),(0,1)$. The earlier $T_-$ strict C-only triangle and its copy on that neighbor have sites at exact unit translation by the chosen step. Therefore none of those tiles can be hue 5. The ensuing list pattern is
$
                         C_0\subseteq\{0,1,2\},\quad
                         C_1=\{4\},\quad C_2=\{5\},\quad C_3=\{3\}.
$
**No witness site below has a C offer of parity 0.** Thus one does not need to pick even one particular parity-0 label or assume it is periodic.

## 2. The static finite witnesses

Rows of each table are numbered from zero. A site $(i,j)$ has actual fine coordinates $((10i+1)/70,(10j+3)/70)$, not native tile indices. The raw list is the entire set of offered hues at that strict site. Each predecessor in a given row points along an exact unit edge to that row's site: every such integer-coordinate pair difference $(x,y)$ has $x^2+xy+y^2=196$. Removing the already forced predecessor values from the row's raw list leaves the recorded singleton, or the empty list at the terminal row.

### Regime 1

$0<\epsilon\le4/70$

| Row | Site | Raw list | Unit predecessors | Remaining |
|---:|---:|:---:|:---:|:---:|
| 0 | (-49,68) | 2 | none | 2 |
| 1 | (-91,82) | 4 | none | 4 |
| 2 | (-87,104) | 1 | none | 1 |
| 3 | (-65,78) | 23 | 0 | 3 |
| 4 | (-75,76) | 34 | 1 | 3 |
| 5 | (-97,98) | 13 | 2 | 3 |
| 6 | (-91,108) | 34 | 5 | 4 |
| 7 | (-75,72) | 234 | 1, 3 | 2 |
| 8 | (-69,82) | 23 | 7 | 3 |
| 9 | (-75,98) | 234 | 6, 8 | 2 |
| 10 | (-65,82) | 234 | 4, 9 | 4 |
| 11 | (-49,72) | 234 | 3, 10 | 2 |
| 12 | (-39,56) | 24 | 11 | 4 |
| 13 | (-23,46) | 24 | 12 | 2 |
| 14 | (-13,30) | 24 | 13 | 4 |
| 15 | (3,20) | 24 | 14 | 2 |
| 16 | (13,4) | 2 | 15 | empty |

### Regime 2

$4/70<\epsilon\le14/70$

| Row | Site | Raw list | Unit predecessors | Remaining |
|---:|---:|:---:|:---:|:---:|
| 0 | (-35,53) | 4 | none | 4 |
| 1 | (-35,49) | 3 | none | 3 |
| 2 | (-19,43) | 234 | 0, 1 | 2 |
| 3 | (-9,27) | 24 | 2 | 4 |
| 4 | (7,21) | 4 | 3 | empty |

### Regime 3

$14/70<\epsilon\le\sqrt5-2$

| Row | Site | Raw list | Unit predecessors | Remaining |
|---:|---:|:---:|:---:|:---:|
| 0 | (-7,22) | 3 | none | 3 |
| 1 | (49,22) | 3 | none | 3 |
| 2 | (49,26) | 4 | none | 4 |
| 3 | (65,16) | 234 | 1, 2 | 2 |
| 4 | (71,0) | 02 | 3 | 0 |
| 5 | (61,-6) | 04 | 4 | 4 |
| 6 | (45,0) | 24 | 5 | 2 |
| 7 | (39,16) | 234 | 1, 6 | 4 |
| 8 | (23,26) | 04 | 7 | 0 |
| 9 | (9,26) | 02 | 8 | 2 |
| 10 | (9,12) | 23 | 0, 9 | empty |

## 3. Exact parameter coverage and weak scope

The static replay checks the seven exact cuts $0,1/70,4/70,11/70,12/70,14/70,1/4$ and six exact intervening midpoints. For these site coordinates the underlying stock arrangement can change only when either $a$ or $a+b$ lies on a possible moving B side, integer plus $\epsilon$, or C side, integer plus $(1+\epsilon)/2$. The ordinate sides of all stocks and both axial and sum sides of A are independent of $\epsilon$. The $a$ residues mod 1 are $(1+10r)/70$, and the $a+b$ residues are $(4+10r)/70$, for $0\le r\le6$. These yield exactly the displayed cut superset on $[0,1/4]$; in particular the only residue in $[1/2,5/8]$ is $41/70$, giving the C cut $12/70$. The proof uses $0<\epsilon\le\sqrt5-2<1/4$; the conditional graphs from the narrowed partial C pattern in §1 are verified even on $[0,1/4]$.

The [integer-only companion](verify_detuned_hex_low_0241.py) scales by 560, checks strict offers and absence of closed alternatives (the only possible tile per stock is fixed by the two nearest axial centers, whose ties are checked absent), and explicitly rejects any C parity-zero offer. Then it checks the listed unit edges and row-by-row deductions. A separate integer-only V8 replay passed all 13 checks. Thus the parameter endpoints, including the ones where an unused part of the arrangement changes, cause no seam exception in the chosen motif.

To transfer the result to B0314, use $J(a,b)=(2\alpha-a,-b)$. This interchanges A/B, preserves the total C stock, and negates the A/B tile indices, without changing their parities. After applying $J$ to the primary words $0123,0241$, normalize the new A word to $0123$ by the old-to-new name permutation $0\mapsto0,\,2\mapsto1,\,4\mapsto2,\,1\mapsto3,\,3\mapsto4,\,5\mapsto5$. The new B word is exactly $0314$. Arbitrary C assignments remain arbitrary under this bijection, so the impossibility transfers in both directions.

All C-domain deductions needed on these finitely many actual tiles use finite strict witnesses, as do the motifs themselves and the nearest C-only edges used in §1. Generic sufficiently small rigid motions preserve the finite strict geometry and satisfy every weak site and unit-edge requirement by pose reanchoring. Therefore the same obstruction covers weak selectors and is locally stable under small phase changes at each fixed $\epsilon>0$. It makes no general low-zero claim about arbitrary C labels at $\epsilon=0$.
