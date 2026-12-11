# At least thirteen distinct equilateral triangle palettes in a proper six-coloring

*Research note, 12 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

Let $\mathcal M$ consist of the **actual** unordered three-hue sets appearing on exact unit equilateral triangles in a pointwise proper coloring by six labels. On either the real plane or the plane of real-algebraic coordinates, $|\mathcal M|\ge13$. No measurability assumption is made. In fact no allowed family of size at most twelve is possible.

## 1. Universal restrictions used in the finite check

Suppose such an allowed family $\mathcal M$ of at most twelve faces exists. By [the complementary-pair theorem](five-complementary-palette-pairs.md) it contains at least five complementary pairs $T,[6]\setminus T$ with both faces present. Define $L_a=\{\{b,c\}:\{a,b,c\}\in\mathcal M\}$, with all five other hues as vertices.

* Each $L_a$ is connected on its five vertices and contains a triangle. Use the [rooted-link theorem](density-root-odd-triangle-links.md) and its [triangle strengthening](five-pair-245687-support-disks.md).
* For each omitted hue $g$, at least two of the other five $L_a\setminus\{g\}$ contain triangles by [the two remaining rooted triangles theorem](two-rooted-triangles-after-omission.md).
* Apply [same-profile transfer and dense opening](universal-profile-preserving-dense-open.md) to pass from the ordinary input to a weak real-plane representative with dense genuine pure opens and with the same **allowed** list. No individual positive palette is needed to survive. Let $G$ have edge $ab$ exactly when the genuine supports of hues $a,b$ contain a nondegenerate compact common continuum. The [genuine continuum graph theorem](genuine-continuum-graph-two-connected.md) makes $G$ connected after deleting any one vertex.
* For $J_{ab}=L_a\cap L_b$, the [common-star veto](common-star-no-genuine-support-continuum.md) deletes $ab$ from an upper bound on $G$ if $J_{ab}$ is contained in a star, including if empty. The [bipartite-pruned wide-arc veto](guard-global-cone-six-contacts.md) also deletes it if either $L_a\setminus\{b\}$ or $L_b\setminus\{a\}$ is bipartite.
* If the exact $J_{ab}$ is the two-edge matching $uv,wz$, the [both-cross-matchings theorem](common-matching-both-cross-matchings.md) requires **all four** cross-pairs $uw,uz,vw,vz$ in $G$ whenever $ab\in G$. Thus begin with the upper graph from the preceding item and repeatedly remove a matching-link edge whenever its four required edges are not all in the current upper graph. Every removal leaves an upper graph on $G$, by induction. A candidate is impossible if the final graph is disconnected after removing some vertex.

The link statements can be used directly on the allowed family: they are necessary for the realized ordinary family and are monotone in its allowed supersets. The genuine-continuum arguments use link graphs of that same allowed list, not an assumption that every permitted triangle occurs in the new weak sample.

## 2. The short exact enumeration

Bits are lexicographic on the twenty increasing triples of $[6]$. Split them into ten opposite pairs; bit $i$ has opposite bit $19-i$. With $k$ doubles and $s$ occupied singleton pairs, the face count is $2k+s$. The standalone [verifier](verify_at_least_thirteen_triangle_palettes.py) enumerates exactly those with $k\ge5$ and $2k+s\le12$. The number in each stratum is independently $\binom{10}{k}\binom{10-k}{s}2^s$.

| Faces | Doubles | Labeled inputs | Both rooted tests | Initial upper graph 2-connected | After matching deletions 2-connected |
|---:|---:|---:|---:|---:|---:|
| 10 | 5 | 252 | 0 | 0 | 0 |
| 11 | 5 | 2,520 | 0 | 0 | 0 |
| 12 | 5 | 10,080 | 1,800 | 0 | 0 |
| 12 | 6 | 210 | 195 | 195 | 15 |

All final fifteen labeled masks have canonical mask **241500** under the 720 permutations of six labels. Its twelve allowed triples are those containing a complete pair from $\{1,6\},\{2,5\},\{3,4\}$. It is impossible by the [full circle-lattice exclusion](241500-full-exclusion-circle-lattices.md). This concludes the bound. The calculation uses only the listed universal restrictions and the final 241500 theorem, with no older orbit-by-orbit exclusions, 79-row lookup, or assumptions about completed families.

## 3. The other old twelve-face row, by hand

The older dense-opening catalogue had two twelve-face rows. For direct comparison, the other, mask $98280$, has palettes
$
 126,\ 135,\ 136,\ 145,\ 146,\ 156,\ 234,\ 235,\ 236,\ 245,\ 246,\ 345 .
$
In increasing two-hue notation, its relevant links are
$
 L_1=\{26,35,36,45,46,56\},\quad L_3=\{15,16,24,25,26,45\},\quad
 L_4=\{15,16,23,25,26,35\}.
$
The deletions of $2,4,5$ from $L_3$ give respectively a path, a four-cycle, and a path, excluding support pairs $23,34,35$. Minimum degree two forces $13$ and $36$. However $J_{13}=\{26,45\}$ forces $24$ by both cross matchings, while $L_4\setminus\{2\}=\{15,16,35\}$ is a path and excludes $24$. Thus this row has a direct proof requiring no catalogue.

Run the independent-access replay with `python3 verify_at_least_thirteen_triangle_palettes.py`. For the status of the unrestricted problem, see [O’Neill et al.](https://charlesponeill.com/maths-releases/hadwiger-nelson/).
