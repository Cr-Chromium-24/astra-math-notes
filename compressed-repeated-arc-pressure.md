# Compressed balanced-arc endpoint charge with repeated exact-five outgoing pressure

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. This companion combines the independently checked repeated-exact-five outgoing-pressure theorem with the paired low-cusp pass-through compression. Finite-window and periodic inequalities only; no complete high-branch contradiction.

## 1. Hypotheses and compression

Use the same jointly prepared locally finite Jordan semialgebraic proper six-hue map, with exact4 degree4, full degree6, simple exact5 degree5, repeated exact5 degree6, cubic low3 degree3 and repeated low3 cusp degree4. All nontrivial unit-circle arcs balanced with high centers. We depend on:
* 'repeated-exact5-arc-pressure-charge.md': each repeated exact5 has balanced angular length strictly >π; each selected simple five-plus witness q has reciprocal balanced germ(s) centered q ending at repeated source p involving p's repeated hue H; selected B/B extreme witnesses give two genuine incoming germs at q; the direction/shape argument forces witness q simple.
* The paired low-cusp statement of 'low-cusp-high-radius-two-paired-arc.md': all balanced half-germs incident at a low3 repeated cusp p are same ordered-pair pass-through groups of two for each center. This is the precise condition for compressing those cusp endpoint incidences. No true high vertex is compressed.

Join each pass-through pair belonging to the same center and the same ordered actual inside/outside labels through its low cusp. These are compressed balanced runs: concatenate finitely many original genuine balanced edges, through only paired low3 cusp points, without any label change. The source unit circle is compact, intersects finitely many boundary pieces/true vertices, so this process is finite for each center. A compressed run still lies on the unit circle of one unique center, and its entire closed interval belongs to the two adjacent closure support sets, in particular a connected subset of either. The connected-closure diameter≤1 theorem then gives angular length≤π/3. No compressed run can be a closed full circle (diameter2). Its two ultimate endpoint germs are at noncompressed vertices. This conclusion uses closed support and connectedness, not an assumption that the actual hue region stays one connected component through a cusp. Each original balanced edge belonged to only one center, and every compressed run belongs to that same unique center.

For a finite observation disk count all such runs centered in the disk, not only runs whose endpoints lie there. Each endpoint is within one of its center. Compressing all the low-cusp pass-throughs removes EVERY balanced endpoint incidence at low3 repeated cusps by the paired theorem. It removes no genuine cubic low or high endpoint incidence. A high source with actual balanced angular length B needs at least B/(π/3) compressed runs just as before. All actual balanced angular length is preserved; only subdivisions at paired cusps are suppressed.

## 2. Both four-outgoing lower bounds survive compression

First, for every repeated exact5 p the checked theorem gives B(p)>π, so at least four compressed runs. No claim about its number of retained actual edges is needed.

Second let q be a simple exact5 site serving a repeated exact5 source p in the earlier normal-witness sense. The reciprocal q-centered balanced edge issuing from p has two adjoining labels A,H, with H the repeated hue at p (as proved in the earlier arc-pressure note: the near single A adjacent to the FAR H cusp separates the two strict signs relative q, hence their common germ is S(q) and both supported at q). Compressing this edge through any paired low cusps keeps the same two labels. The endpoint p is HIGH and is never suppressed. The other ultimate endpoint r of this q-centered run therefore lies in F_H by closed support along the entire run. If the run length were exactly π/3, r and p would be unit-separated and form an equilateral triangle with q, so r-p is not along the normal axis pq. But p repeats H and q lies on that normal axis, and every H support point unit from p must lie along it. Contradiction. Thus this run is STRICT shorter than π/3 despite compression. Since an exact5 q has total balanced angular length≥π, it cannot have only three compressed runs (each ≤π/3, one strict). Therefore every serving simple exact5 q still has at least FOUR compressed runs.

The distinct incoming half-germs at a simple five-plus normal witness q are unchanged by compression at other points, because q is high and remains an ultimate endpoint. Each selected middle repeated source p contributes at least one p-centered balanced germ at q; each selected extreme B/B source contributes two. A genuine half-germ cannot have two distinct unit-circle centers. Thus the previous weighted source-to-witness germ charge survives without modification.

## 3. Full source minimum: keep the safe compressed count

Let J_R count full sources in the observation R-disk whose ordered inside/outside label word around the unit circle has at least seven maximal constant-pair runs. Any full source's entire unit circumference is balanced boundary in this class. Each actual constant-pair run has angular length≤60° by connected support diameter. Thus at least six runs; the compressed runs (which only join same-pair pieces at low cusps) may be MORE than the maximal constant-pair runs if additional same-pair vertices of other types remain, but never fewer. If J includes a source then at least seven compressed runs; otherwise use six. This is exactly the safe bound 6 F6+J, J≤F6, from the paired compression theorem. We do NOT assume that all full sources have ≥7 compressed runs merely because the earlier uncompressed true-rim theorem gave ≥7 genuine edges. A true low rim vertex could be a low cusp pass-through and not add a pair switch. The distinction matters.

## 4. Finite buffered inequalities

With counts over radius-R disks as in the earlier arc-pressure note, write C5 for repeated exact5, S5 for simple exact5, F6 full, S_w serving simple exact5, F_w serving full, A4/P4 active/passive exact4, V_c cubic low3. Let E_c(R) be number of compressed balanced runs centered in the R-disk. The exact source lower bound is
       E_c(R) ≥ A4_R + 3 S5_R + S_w,R + 4 C5_R + 6 F6_R + J_R.
The two endpoint-germs of each compressed run lie in the unit buffer. None is at a repeated low3 cusp, by the paired pass-through theorem. Thus
       2 E_c(R) ≤ 3 V_c,R+1 + 4(A4+P4)_(R+1)
                         +5 S5_(R+1)+6 C5_(R+1)+6 F6_(R+1).
All counts use actual (noncompressed) true vertex degrees on the right, excluding low cusps entirely. Independently choose for every repeated p one simple normal witness q, choosing B/B for all extreme sources as previously proved. Count their distinct incoming germs to get
       C_mid,R + 2 C_ext,R ≤ 5 S_w,R+1 + 6 F_w,R+1.
The two identities are complementary geometric constraints, not to be mistaken for independent extra incidences beyond the total endpoint count. The S_w outgoing term is justified by Section2 whether or not the reciprocal endpoint p lies in the observation disk.

In a periodic finite-intensity map, divide by disk area and fixed buffers become negligible. Lower-case letters denote intensities. The source/endpoint inequality becomes
        6 f6 + 2 j + s5 + 2 s_w + 2 c5 ≤ 3 v_c + 4 p4 + 2 a4,
alongside c_mid+2 c_ext ≤5 s_w+6 f_w. In particular, replacing f_w by its upper bound f6,
        6 f6+2 j+s5+2 c5 + (2/5) max(0,c_mid+2 c_ext−6 f6)
                    ≤ 3 v_c + 4 p4 + 2 a4.
These are strictly strengthened cusp-free incidence inequalities compared with retaining all low cusp degree capacities or omitting the exact5 outgoing gains. They are not contradictions without further bounds on the cubic low and exact4 geometries. The finite buffered formulas require no periodicity, stationarity, or finite global density assumption.


**Related work.** The map-contact and unit-rim techniques build on Georgy Sokolov and Vsevolod Voronov, *On the chromatic number of the plane for map-type colorings*, [arXiv:2502.01958](https://arxiv.org/abs/2502.01958), DOI 10.1016/j.disc.2026.115321. The present conclusions have only their stated regular-map scope.
