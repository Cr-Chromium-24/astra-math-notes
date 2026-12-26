# Final 3-adic valuation layout for five infinite selfs in a rank-one square
Dated 27 December 2026. This is a purely combinatorial consequence of the new unbounded three-ring theorems and exact square selectors. All five self half-free coefficients are nonzero. No common cross divisibility, geometry, or field assumptions beyond the rank-one square are used. No assertion that the remaining layout exists or fails coloring.

## 1. Slightly stronger orientation of three-ring theorem
The combined proofs `three-ring-unbounded-3adic-low-ge2.md`, `three-ring-unbounded-3adic-low1.md`, `three-ring-3adic-arbitrary-minimum-scaling.md` construct a proper coloring of the pair of two lower-valuation rings with a common nonzero hue increment under the highest self step. This is true in every branch: character cases give the same increment on both retained rings; the forced-third constructions and finite gain words explicitly twist both; the arbitrary-minimum subgroup lift can use the same pair coloring in all residue cosets. Therefore if three self valuations are DISTINCT, the largest belongs to a LEAF of the actual path, and largest minus smallest is at least 3, the path three-colors. Indeed the remaining two rings form an actual edge (actual middle and other leaf), and one can relabel this pair so its smaller self valuation is the reference middle of the pair theorem, even if it is the other leaf of the original path. The highest leaf is then attached to the true original middle, which inherits the pair's common hue shift. Its two forbidden middle colors rotate identically under its self step and its two-list extends equivariantly. This is the only orientation change; we do not claim the theorem when the largest belongs to the actual middle.

## 2. Restrictions from repeated valuations
From the earlier orientation-free character lemma `three-ring-orientation-free-character.md`, if two infinite self free valuations are equal and the third is no greater, any selected path on this triple three-colors independently of orientation and crosses. In the exact square nine-path family every 3-subset except the all-core triple is a genuine path. Hence for any pair of equal valuations:
- there are at most one other root of no higher valuation;
- if there is exactly one such root, those three roots must be the entire core triple.
It follows that the only possible multisets/layout categories are:
(A) all five valuations distinct;
(B) the minimum occurs exactly twice, all other three values distinct and higher;
(C) the minimum occurs exactly three times, precisely at the three cores, with two distinct higher values at the outsiders;
(D) a nonminimum value occurs exactly twice, with exactly one lower-valued root, those three roots precisely the three cores, and the outsiders have distinct higher values.
Indeed an equal class of size≥4 would yield more than one completing third, impossible; a repeated group of size3 must all be the cores and minimum, with no other repetition possible; a group of size2 permits only the two specified alternatives, and no second repeated group can occur at a higher value since the first pair already gives two no-higher third candidates.

## 3. Three categories excluded
(C) is entirely excluded by the arbitrary-minimum square supplement, including its k=2 special staircase branch.
(D): choose the larger-valued outsider and the two cores of distinct valuations (one minimum, one from repeated class). This selected path has highest outsider leaf, three distinct values and gap≥3, because there are four distinct levels in increasing order. Apply §1.
(A): if the largest is an outsider, select a triple containing it and the two globally smallest roots. If the largest is a core, the exact six core-pair/outsider paths give exactly two paths in which it is a leaf, one for each outsider; the two other-root pairs partition the remaining four roots into disjoint pairs. This follows because the two outsiders orient the directed core cycles oppositely. Choose the pair containing the global minimum. In either case the selected triple has three distinct values, highest leaf, and gap≥4, so §1 applies.

## 4. Category (B) and the unique remaining layout
If the largest is an outsider, choose it, one of the two minimum roots, and a root of either intermediate valuation. This is a selected path with highest leaf, distinct valuations and gap≥3, coloring by §1.
If the largest is a core C, its two paths as leaf partition the other four roots into two pairs, each consisting of a different core and a different outsider. If the two minimum roots lie in different pairs, either triple has distinct valuations with gap≥3, so colors. Thus the two minima must be one core A and one outsider D, both paired on the same path with C. Call the other core B and other outsider E. The path (C,A,D) has middle A; because the D and E core cycles orient oppositely, the other path with largest C as leaf is (C,B,E). These are listed leaf-middle-leaf; the other selected path on core pair A,B and outsider E is (B,A,E) with middle A.

Write the sorted four distinct values as r<r1<r2<r3, where the two minima A,D have r, the core C has r3, and B,E carry r1,r2 in either order. The triple (C,B,E) has distinct values, largest-leaf C and gap r3−r1≥2. If this gap≥3, §1 colors; hence r2=r1+1, r3=r1+2. The triple (B,A,E) has minimum middle A, its two leaves of distinct higher values r1,r2, and gap r2−r. If this gap≥3, §1 colors. Thus r1=r+1, r2=r+2, r3=r+3.

Therefore the sole residual valuation layout in the five-infinite-self rank-one square is:
* minimum r at one core A and one outsider D;
* maximum r+3 at another core C;
* remaining core B and outsider E have r+1,r+2 in either order;
* the D-cycle path with C as leaf is specifically (C,A,D), i.e. it pairs the two minimum roots on the other positions.
This statement is invariant under the square's relabelings. It reduces the possible 3-adic patterns to a single consecutive four-level shape with two orders of its intermediate labels. Fractional cross scaling for r>0 is not excluded separately here; the ternary path theorem used in the reductions already handles arbitrary r and arbitrary crosses. The remaining geometry and coloring of this exact layout is open in this manuscript.