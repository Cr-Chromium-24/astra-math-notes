# At least eight of the ten complementary triangle splits are occupied

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

**Theorem.** In any ordinary proper six-label coloring of the Euclidean plane or the real-algebraic plane, the unit-equilateral triangle palettes meet at least eight of the ten unordered complementary splits of the six hues into $3+3$. A split $T\mid T^c$ is **occupied** when at least one of $T,T^c$ occurs. Equivalently, at most two balanced binary coarsenings of the hues, counted up to reversal, can avoid monochromatic unit-equilateral triangles. For weak proper measurable colorings the conclusion holds with occurrence meaning positive pose measure.

This is a lower bound on the number of splits represented, not on the number represented on **both** sides. A count of thirteen distinct palettes alone would allow seven occupied splits.

## Two types of three missing splits

Suppose three distinct splits are missing, so both faces of each split are forbidden. Pick representatives of the first two that intersect in two hues; this is possible by complementing one if necessary. Relabel these representatives $123,124$. The two repeated-membership pairs are $12,56$: the two hues in either pair are on the same side of each of these first two splits.

* If the third split leaves either repeated pair together, choose that pair and orient all three representatives to contain it. Their third hues are distinct. Relabeling gives $123,124,125$. Deleting these three triples and their complements leaves exactly the fourteen allowed faces of [profile 131064](131064-full-rail-profile-exclusion.md), already excluded.
* Otherwise the third split separates both $12$ and $56$. Its representative takes one hue from each of $12,56$, then one from $34$. Swapping within any of those pairs preserves the first two unordered splits as a family, so the third representative may be $135$. For the mate pairs $16,25,34$ the eight transversals are precisely $123,124,135,145$ and their complements. Removing $123,124,135$ and their complements leaves only $145,236$ among the transversals. All twelve mate-pair faces remain allowed. This is exactly [profile 245724](245724-full-exclusion.md), now excluded.

Both exclusions concern **allowed lists**: none of the remaining faces need actually occur. The same arguments apply to the weak case, since the two profile obstructions rule out even weak samples with those lists, and absent palettes have zero pose measure. The real-algebraic conclusion also follows from the same-list [ordinary-to-weak transfer](universal-six-palette-transfer.md). Finally a proper triangle uses three different labels, so in a balanced binary coarsening it is monochromatic precisely when its palette occupies the associated split. This proves the equivalence.

## Census and finite consequence

The first type has exactly $\binom62\binom43=60$ members. Its common pair is unique: for $123,124,125$ only $1,2$ have identical membership across all three representatives, and reversing a split does not affect whether membership is identical. The other $60$ of the $\binom{10}{3}=120$ choices are all of the second type. A short [exact replay](verify_eight_occupied_splits.js) independently generates both orbits under all hue permutations, verifies their disjoint union, and checks their minimum allowed-list bitmasks in lexicographic triple order.

There is consequently one finite real-algebraic unit-distance host on which every proper six-label coloring meets at least eight complementary splits. For each of the 120 triples of absent splits, the corresponding unit-edge and unit-triangle constraints on the algebraic plane have no solution. Compactness of the product of the finite discrete hue spaces supplies a finite inconsistent subsystem. Take the union of all their vertex sets, retaining the actual geometric edges and triangles. This is nonconstructive: no size, explicit host or existence of a proper six-coloring of that host is asserted.
