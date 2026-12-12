# The four remaining thirteen-palette candidates

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

On the six labels a **block** is an unordered pair of complementary triples, equivalently a balanced $3+3$ cut. A block is occupied if either triple occurs as the palette of a unit-equilateral triangle. Under an ordinary proper six-coloring on the real or the real-algebraic plane, **at least seven of the ten blocks are occupied**. If exactly three blocks are missing, all three keep the same pair of labels together.

The stronger bound of [eight occupied blocks](eight-occupied-splits.md) is proved separately. Here the weaker three-cut filter is just an intermediate step in the thirteen-face census.

## 1. The three-cut test

Choose a positive side arbitrarily on each of three missing cuts and record for each label its three signs. The six resulting words cannot be distinct. Indeed if distinct, they occupy six vertices of the sign cube. In every coordinate there are three pluses and three minuses, so the two unused vertices are antipodal. Flip coordinates to make the omitted words $+++$ and $---$. The remaining words form three antipodal pairs; label the three with one minus $a,b,c$ in order of that minus, and their antipodes $A,B,C$.

Every occurring palette must be nonmonochromatic in each coordinate, since either monochromatic side is a missing triple. This holds for a mate-pair face. Among transversals it holds only for $abc,ABC$: when just one of $a,b,c$ is replaced by its mate, the coordinate of that replacement is all plus, and the complementary case is all minus. Thus three separating missing cuts would give the [excluded paired profile 245724](245724-full-exclusion.md).

In particular any three missing cuts keep some pair together throughout. There are just four balanced cuts keeping a fixed pair together. If four cuts have no separating triple, they are exactly these four for some pair. For a direct check, two distinct cuts split the six labels into two doubletons $P,Q$ and two singletons $r,s$, with the two partitions $Pr\mid Qs$ and $Ps\mid Qr$. Each additional cut must preserve $P$ or $Q$, and cannot preserve both. If one additional cut preserves just $P$, it is $Px\mid yrs$ for $Q=\{x,y\}$; a cut preserving just $Q$ is $Qu\mid vrs$ for $P=\{u,v\}$. Together with $Pr\mid Qs$ those two cuts separate all six labels, a contradiction. Hence the four cuts all preserve the same pair.

All four such blocks missing would forbid every triangle containing that pair. This contradicts the [rooted-link connectivity theorem](density-root-odd-triangle-links.md): one member is then an isolated vertex in the other member's link. This proves the block claim. The [standalone census](verify_seven_complementary_blocks.js) also tests all $2^{10}$ cut families: those with no separating triple have counts $1,10,45,60,15,0,\ldots,0$ by size starting at zero, with all fifteen size-four families equal to the fixed-pair stars.

## 2. What this leaves at thirteen palettes

Take the universal tests in [the thirteen-palette bound, §1](at-least-thirteen-triangle-palettes.md), and apply them now at exactly thirteen faces. Run the same rooted, initial support and iterated matching tests, then discard every candidate whose missing cuts include a separating triple. The census above reproduces all counts with increasing lexicographic palette bits. For the bipartite-pruned test, the neighbor-deleted link has only four vertices, so checking absence of a triangle is equivalent to bipartiteness.

| Doubled blocks | Labeled inputs | Rooted tests | Initial support | After matching | After three-cut test |
|---:|---:|---:|---:|---:|---:|
| 5 | 20,160 | 7,920 | 1,440 | 1,440 | 1,440 |
| 6 | 1,680 | 1,560 | 1,560 | 120 | 0 |

The two rows exhaust thirteen faces by the [five-doubles theorem](five-complementary-palette-pairs.md). The survivors have canonical masks **81883, 81885, 90031, 90043**, each with 360 labelings. Thus any exact thirteen-palette example would have five doubles, three singletons and two empty blocks. This test alone neither realizes any candidate nor raises the total bound to fourteen.
