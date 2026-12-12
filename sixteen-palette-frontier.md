# The sixteen-palette frontier: a census with common-contact lists

For a proper six-label unit-distance coloring of the real plane or the plane of real-algebraic coordinates, suppose exactly sixteen distinct unordered palettes occur on unit equilateral triangles. The tests below retain **15 orbits, or 4,245 labeled lists**, out of 21 orbits and 4,845 labeled lists. These are necessary tests, not evidence that any retained case occurs. This census is deliberately pinned to the stated tests, without later individual exclusions.

## 1. Enumeration and tests

Index increasing triples of $123456$ in lexicographic order starting from bit zero. Complementation pairs bit $i$ with bit $19-i$. The [standalone verifier](verify-sixteen-palette-frontier.js) enumerates the four **missing** triples, partitions the lists into orbits by all 720 permutations of the six labels, and takes the least allowed mask in each orbit. All tests are label-equivariant.

If $k$ complementary blocks have both faces present, then $s=16-2k$ have a single present face, and $k-6$ have neither. Thus $6\le k\le8$, and the number of labeled inputs for each $k$ is $\binom{10}k\binom{10-k}s2^s$.

Use the [rooted and continuum tests, §1](at-least-thirteen-triangle-palettes.md), with links $L_i$ on the five labels other than $i$, joining $j,k$ when $ijk$ is allowed. Every rooted link must be connected and contain a triangle. After omitting any one label, at least two of the other five links must retain triangles.

For common contacts use the dense genuine opens of a same-allowed-list real representative from the cited argument; preserving the exact realized family under replacement is unnecessary. The actual graph of nondegenerate compact continua in pairs of genuine closures remains connected after deleting any one label. Its upper graph $H$ starts with those pairs $ij$ such that $L_i\cap L_j$ is not contained in a star and both $L_i\setminus\{j\}$ and $L_j\setminus\{i\}$ contain triangles. On four vertices having no triangle is equivalent to being bipartite. Repeatedly delete a pair with exact common link a two-edge matching if any of its four required cross-pairs is missing from $H$. Test connectivity after every single-label deletion before and after this pruning.

Finally apply the pre-existing [261111 exclusion](six-pair-261111-full-exclusion.md). This is the only further deletion here. Among the 21 prior downsets in [the fourteen-palette census, §2](fourteen-palette-frontier.md) only $65535,261103,261111$ themselves have at least sixteen palettes, each exactly sixteen. The first two have already failed the earlier tests.

## 2. Counts

Entries are **orbits / labeled lists**. The last column includes the 261111 exclusion.

| Doubles $k$ | Input | Root tests | Initial support | Matching fixed point | Final |
|---:|---:|---:|---:|---:|---:|
| 6 | 15 / 3,360 | 12 / 3,270 | 10 / 3,120 | 10 / 3,120 | 9 / 2,760 |
| 7 | 5 / 1,440 | 5 / 1,440 | 5 / 1,440 | 5 / 1,440 | 5 / 1,440 |
| 8 | 1 / 45 | 1 / 45 | 1 / 45 | 1 / 45 | 1 / 45 |
| Total | 21 / 4,845 | 18 / 4,755 | 16 / 4,605 | 16 / 4,605 | 15 / 4,245 |

The exclusions prior to 261111 also have short witnesses. In 65535 every face hits $1$ or $2$, so after omitting 1 only root 2 retains a triangle. In 131063 the link of 6 is $K_{2,3}$; in 228863 it has isolated vertex 5. For 228351 the upper graph is the disjoint union of triangles on $156$ and $234$; for 261103 it is the disjoint union of the edge $12$ and the complete graph on $3456$.

## 3. Contact catalog

The last column lists possible three-label common continua by the [common-star veto](common-star-no-genuine-support-continuum.md) and the pair graph $H$, as in [the clique-list test, §1](five-fifteen-clique-exclusions.md). For a triple $T$ all three edges on $T$ must be in $H$; also the intersection of the three links must not be contained in a star. This intersection lies on the complementary three vertices, so it has to be their full triangle. Four or more labels cannot share a nondegenerate continuum since the residual link would lie on at most two vertices. These are lists for continua, in particular open circular arcs, **not** bounds on the number of hues supported at a single point.

| Mask | $k$ | Orbit size | Four missing triples | Upper graph $H$ | Possible triple contacts |
|---:|---:|---:|:---|:---|:---|
| 98303 | 6 | 360 | 256 346 356 456 | 12 13 14 15 23 24 25 34 35 36 45 46 56 | 356 456 |
| 122879 | 6 | 360 | 245 346 356 456 | 12 13 24 25 34 35 36 45 46 56 | 345 456 |
| 131067 | 7 | 180 | 125 346 356 456 | 12 13 14 15 23 24 25 34 36 46 56 | 346 |
| 229119 | 6 | 360 | 146 256 356 456 | 12 13 14 15 16 23 24 25 34 35 45 46 56 | 156 456 |
| 229359 | 7 | 180 | 134 256 356 456 | 12 13 14 25 26 34 35 36 45 46 56 | 256 |
| 241663 | 6 | 90 | 236 246 356 456 | 12 13 14 15 23 24 25 26 34 35 36 45 46 56 | 256 346 |
| 243711 | 6 | 360 | 235 246 356 456 | 13 14 23 24 25 26 35 46 56 | 256 |
| 245631 | 6 | 120 | 145 246 356 456 | 12 13 14 15 23 24 26 35 36 45 46 56 | 456 |
| 245695 | 6 | 360 | 136 246 356 456 | 12 13 14 15 23 24 25 34 35 36 45 46 | 346 |
| 245727 | 7 | 360 | 135 246 356 456 | 12 13 14 15 23 24 26 34 35 36 45 46 56 | none |
| 245743 | 6 | 720 | 134 246 356 456 | 12 13 14 25 26 34 35 36 46 56 | 256 346 |
| 245758 | 7 | 360 | 123 246 356 456 | 12 13 14 15 23 24 26 35 36 45 46 56 | 456 |
| 261117 | 7 | 360 | 124 234 356 456 | 12 15 16 23 24 35 36 45 46 56 | none |
| 262140 | 8 | 45 | 123 124 356 456 | 12 13 14 15 16 23 24 25 26 35 36 45 46 56 | none |
| 520157 | 6 | 30 | 124 135 236 456 | 12 13 14 15 23 24 26 35 36 45 46 56 | 123 145 246 356 |

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
