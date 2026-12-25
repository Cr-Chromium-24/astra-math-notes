# Every exact-five source has at least FOUR compressed balanced runs

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. This completes the exclusion of the simple exact-five minimum-three compressed-rim branch, using the preceding exact switch compilers and the witnessed-star degree cap. A local regular-map theorem and strengthened joint incidence inequality, not a full Hadwiger–Nelson resolution.

## 1. Setting and theorem

Use the same jointly prepared locally finite semialgebraic six-hue open-region map, degree-normalized true vertices, witnessed high sites, marked balanced-only unit arcs with high centers, adjacent-cusp absorption/double-FAR preparation, and low3 cusp same-pair pass-through compression as the preceding manuscripts. Exact4 simple degree4, full simple degree6, exact5 simple degree5 or repeated degree6, and all earlier checked propositions apply under their stated hypotheses.

A compressed balanced run is a connected constant-ordered-pair unit-circle arc centered at one high site, continued through paired low3 cusp pass-throughs only. It lies in the closure support of its adjacent hues and thus has angular length≤60°. Its endpoints are true vertices not suppressed by that compression. Exact-five source has total balanced angular length≥π (in every generic six-angle orbit there are at most three actual missing-hue singleton slots), hence at least three compressed balanced runs.

**Theorem.** In fact EVERY exact-five source has at least FOUR compressed centered balanced runs.
* For repeated exact-five this is already the independently checked strict balanced length >π theorem, 'repeated-exact5-arc-pressure-charge.md', which survives compression as in 'compressed-repeated-arc-pressure.md'.
* For simple exact-five we exclude equality of three compressed runs below.

## 2. Minimum-three geometry and available previous exclusions

Suppose p is simple exact-five emitting exactly three compressed balanced runs. The earlier minimum-three lemmas show that its unit rim must consist of three saturated B arcs and three singleton missing-hue M arcs alternating, each length60°, between six regular-hexagon true switch sites q_0,...,q_5. Renumber so the B edges are 0,2,4 in counterclockwise order. Every switch is high (support≥4) by the actual outward-wedge argument included and checked in 'simple5-min3-atleast4-switches.md': both B labels forced NEAR to its B neighbor, M NEAR to its M neighbor, and a small radial outward wedge outside both neighbor disks excludes all three thereby requiring an additional source hue.

The previous exact necessary sign/cyclic-order CSP extensions exclude all configurations with zero, one, two, three or four fiveplus switch sites. In particular, adopt the preceding ≥5 theorem to reduce this proof to the exactly-five and exactly-six cases. These dependencies are:
- 'simple5-min3-all4-exact-csp.md';
- 'simple5-min3-atleast3-switches.md' (excludes one and two);
- 'simple5-min3-atleast4-switches.md' (excludes exactly three);
- 'simple5-min3-atleast5-switches.md' (excludes exactly four).

The independently checked fully witnessed-star cap says an exact-five source in the joint prepared setting has at most five five-plus unit neighbors. In that setting, the exactly-six case is excluded directly. For completeness a direct elementary alternative in this special geometry is included in Section4, without strengthening any prior star cap.

## 3. Exactly-five switch placement: exact necessary mask replay

Suppose exactly five of the six regular switches are fiveplus. There is one exact-four switch. The B/M-preserving dihedral group (rotations by120° and reflection i→1−i) is transitive on the six individual indices: rotations move among the three of each parity, reflection swaps parity. Thus by rotation/reflection put the exact-four at q_0 and the fiveplus at q_1,...,q_5. Although a reflection reverses angular order, we may simply choose the physical reflected coordinate system and continue labeling inside/outside in that system; no sign or chord-distance constraint is changed. This is the unique placement representative.

Run precisely the preceding finite regular-hex rim-sign compiler and monotone central mask pruning from the ≥5 theorem, with this new placement HIGH=[1,2,3,4,5]. Summary of its domains and necessary conditions:
- Relabel the five p source hues 0,..,4, missing M=5; fix the first ordered B pair to (0,1), enumerate the other two ordered B pairs of distinct labels (20 each), total 400 triples.
- At q_0 choose its exact4 palette M + adjacent B pair + any one extra source hue. At each of q_1,...,q_5 choose an exact5 palette M + adjacent B pair + any two of the remaining three source hues, or full. Each high switch can be simple or, if exact5, repeated as allowed by preparation.
- Enumerate all common-hue near sets for the six rim unit edges, imposing B edge both adjacent source pair labels NEAR, M FAR, and M edge M NEAR plus any common label of the two exterior B half-arcs FAR. These come from strict actual half-arc chord witness pairs and fixed sign synchronization. Each source p-edge inside/outside labels fix sign, any extra supported source hue sign bit freely enumerated, M unshared.
- At each switch q_i impose the same six strict sign-cell coverage and ten cyclic sample single-run test justified in the previous manuscripts, including repeated exact5 q: generic interior rays within its six positive limiting sign-cell intervals avoid all local limiting sector boundaries, so zero-opening repeated hues cannot be sampled among those six. The four actual tangent side-label samples adjacent to S(p) intersections use disjoint hue sets at the opposite tangent rays (M,M at one; two actual B source labels at the other). A repeated hue cannot occur in both tangent groups, so every hue in the combined ten-sample sequence still has at most one cyclic run. Positive single-sector sample labels obey that constraint directly. This is only a necessary actual-sample condition, never an assumption that all high q are simple or all local sample assignments are realizable.
- At central p the twelve exact strict sign-cell NEAR sets around the regular hexagon are 01,012,12,123,23,234,34,345,45,450,50,501. All twelve masks initially allow all five source labels. Each locally compatible assigned q sign-vector deletes ONLY a hue shared with that q from a mask if its sign contradicts that cell. Unshared or unassigned hue bits impose NO restriction. Reject partial branches if a mask empties (density requires each cell) or if union of masks omits any source hue (p supports all five, each actual nonempty region must meet an open strict sign cell). These Boolean mask contradictions are monotone under additional assigned signs. At cyclic seam the last sign bits are included identically. Any complete survivor would be tested for the earlier central simple cyclic sample necessity. The present run has none even reaching that test.

The standalone script 'verify-simple5-min3-exactly5-csp.js' uses the exact same finite sign/ordering tests and integer mask pruning; only the placement changes. Local test memoization keys include all its actual inputs, affecting runtime only. The exact replay:
      B triples                                   400
      partial locally compatible cycles at seam     0
      completed central-coverage assignments         0
      central survivors                             0
      individual partial central-mask prunes   5,058,582
The final figure counts partial branch extensions/seam choices rejected by already necessary mask contradictions, not all full abstract rim configurations. The script asserts these counts. As there is no complete central coverage state, no continuous map with exactly-five high switches can exist. This is an exhaustive necessary finite condition, not a claim of solver sampling or actual realizability of a survivor.

## 4. Direct six-high exclusion in the regular hexagon (alternative to prior cap)

If all six switches are fiveplus, the five-plus star theorem for m=6>t(p)=5 implies that all six q_i have exactly five support, with the same omitted hue h∈L(p). They all support M since true B/M switches. Thus every other source hue k∈L(p)\{h} is shared with ALL SIX unit switches.

At p there are the same twelve strict sign intervals relative to the six regular-hex unit centers (six thin cusp intervals alternating six broad sectors). For a hue shared with all six, fixed signs dictate at most one of these twelve intervals: the full six-center strict sign vectors are distinct (the explicit NEAR sets 01,012,12,123,23,234,34,345,45,450,50,501). Hence each of the four source hues other than h is eligible in at most one strict cell. At least eight of the cells then have only h eligible; every actual hue sample in them must be h.

A simple p has a single local h sector of limiting width≤π. For arbitrarily small common sample radius choose one actual point in each of the twelve strict cells, cyclically ordered, as follows: broad cell rays can be chosen arbitrarily close to their limiting midpoint directions (60° increments), avoiding all local limiting boundary rays, so actual positive-sector directions are fixed sufficiently deep inside their respective strict sign cells for all small radii. In each thin cell choose an actual point at that radius avoiding finitely many boundary crossings on the centered circle. Its angular direction tends to the thin-cell limiting ray, between the broad midpoints. Thus the twelve sample directions occur near angular increments of30° cyclically, with deviations as small as desired by sufficiently close broad-ray choices and small radius. This sample construction depends only on the finite regular sector germs, as in the previous sign-cell tests.

Because p is simple, all actual h samples on the centered circle form at most one contiguous cyclic run. At least eight of the twelve must be h, so h covers a contiguous run with at least eight sampled positions (if all twelve, even more impossible). The angular range from its first to eighth positions in that run tends arbitrarily close to 7*30°=210° (choose broad sample deviations smaller than e.g. 3°). For sufficiently small radius this exceeds180° by a fixed positive margin, contradicting the h sector's limiting opening at most180°. More formally the sector widths converge while any such run has width at least 210° minus the combined small angular deviations, independent of which eight consecutive positions; choose deviations <10° each to preserve a strict >180° margin. This uses actual cyclic samples, not unit-distance boundary assignments. Hence exactly-six high switches cannot occur either.

The earlier fully witnessed-star cap≤5 is an independent shorter exclusion here; this direct argument explains the special finite regular-hex geometry without needing to strengthen that cap.

## 5. Conclusion and joint compressed endpoint pressure

All minimum-three simple5 cases have now been excluded, and the repeated exact5 strict-length theorem handles the other type. Hence every exact5 emits at least FOUR compressed runs, even after low-cusp pass-through compression. This increases the source minimum for ALL simple exact5 sites, not merely serving witnesses or low-fiveplus-degree subclasses.

Combine with the already checked compressed endpoint theorem:
Let V_c count cubic exact3 (not repeated low cusp), P4/A4 passive/active exact4 (degree4), S5 simple exact5 (degree5), C5 repeated exact5 (degree6), F6 full (degree6); J_R counts full sources whose ordered-pair word has ≥7 maximal runs, so the safe full compressed minimum is 6F6_R+J_R (do NOT assume every full has ≥7 compressed runs). Let E_c(R) count compressed balanced runs centered in the R-disk. New source lower bound
          E_c(R) ≥ A4_R + 4(S5+C5)_R + 6F6_R + J_R.
Because paired low3 cusp endpoint incidences are ALL compressed out and high/cubic endpoints remain, the existing degree bound gives
          2E_c(R) ≤ 3V_c,R+1 +4(A4+P4)_(R+1)
                         +5S5_(R+1)+6C5_(R+1)+6F6_(R+1).
Both formulas finite-buffer exact. In periodic maps with finite true-vertex count per period (buffer negligible on dividing by large disk area), with lower-case intensities, this implies
                 6 f6 + 2 j + 3 s5 + 2 c5
                              ≤ 3 v_c + 4 p4 + 2 a4.
The previous weighted actual-germ assignment of each repeated source to a simple fiveplus witness remains valid. The older additional source surcharge for simple exact5 serving witnesses is no longer needed, as ALL simple exact5 already require four; do not double-count it.

These improved inequalities do not alone contradict the all-high branch. The theorem rules out the previous minimal-three exact5 source class entirely under the stated joint regular-map hypotheses, not all exact-five sites and not arbitrary measurable or pointwise proper six-colorings.


**Related work.** The map-contact and unit-rim techniques build on Georgy Sokolov and Vsevolod Voronov, *On the chromatic number of the plane for map-type colorings*, [arXiv:2502.01958](https://arxiv.org/abs/2502.01958), DOI 10.1016/j.disc.2026.115321. These conclusions are scoped to the stated jointly prepared regular-map model.
