# The mixed open roof host for profile 243695

AI-assisted companion note, not peer reviewed. We record the initial open-block facts used in the [exclusion of profile 243695](five-pair-243695-local-opening.md). In that profile, an actual 45 tip-shadow component meets both an open pure phase 2 and an open region containing only phases 1 and 3. Here an open region is pure if the corresponding phase fills it up to a null set. See the [exact replay](verify_five_pair_243695.py) for the marked rows.

## 1. The original normalization and one directed joint-hinge veto

Use priority 315264 for the original weak coloring. Its allowable candidate overlap upper graph is 13,14,25,26,35,46,56. For a root g approaching k define the retained original link K(g,k) by two simultaneous peripheral candidate replacements. Besides the later priority and overlap conditions at peripheral site v in the original edge vw, the candidate must be in the original co-degree N(gw); this is from reanchoring at v. Bounds on successive weak angular traces on a fixed positive witness family permit comparison with any sequence of typical nearby k-roots. This is the established retained-link method.

The following facts use this original normalization. The [five-pair lower bound](five-complementary-palette-pairs.md) forces realization of both triangles of each of the five complementary pairs in the allowed list.

- Each actual phase4 root with positive **346** score is genuinely open4. Its peripheral edge36 is missing from the only nonautomatic row K(4,6)={12,15,23,25,35}; the other four rows are bipartite or contained in an earlier link. Thus 346 supplies a nonempty O4 (its complement125 is also allowed, and both are mandatory because this completion has exactly five doubled pairs).
- An actual5 root with a positive 245 score is genuinely open5: both nonautomatic rows K(5,2),K(5,6)={12,13,14,16,34} omit24. Thus a.e. opposite 45 hinge rooted in O4 opens its actual5 endpoint. Indeed L4 minus 5 is the cycle {12,16,23,36}, bits {1,3}|{2,6}; the 45 roof host T={1,2,3}, so every opposite hinge carries 245 at the actual5 endpoint.
- |A3∩H2|=0 globally since K(3,2)={12,15,16,45} is bipartite. Here H_i is the closed essential support of actual phase i, and this statement does not assert its phase is globally open.

There is also a genuine one-angle shared-slot constraint giving |A1∩H2|=0. At any typical actual1 root approached by phase2, the retained original link is K(1,2)={23,25,35,36,45,56}. Delete vertex5, leaving path 2–3–6 and isolated4; choose bipartition {3}|{2,4,6}. By the marked density-root opposite theorem, any positive area mark A1∩H2 must have at a.e. marked root positive-angle opposite 15 hinges with one roof3 and another roof2,4,or6. The following exact ordered replacements in nearby root2 poses are incompatible at the common original5 slot:

| old rooted peripheral edge | all ordered replacements |
|---|---|
| 35 | 36 |
| 25 | 65 |
| 45 | 45 |
| 56 | 54 or 56 |

The 35 side makes shared old5 become6; each other side keeps it 5. As usual fix a positive angular family of these same exact hinges at a typical marked root; upper trace containment for its three angular slots and a three-error union bound put the two competing triangles jointly in these replacement lists at nearby2 roots, impossible. No pair independence of traces is asserted.

## 2. Actual opening of the two roof groups

The true open tip shadow W45 of open 4–5 unit edges admits only {1,2,3} almost everywhere. From §1, actual phases 1 and 3 have null intersection with the essential support of phase 2. The three universal orthogonalities in §1 of the [main argument](five-pair-243695-local-opening.md#1-three-universal-orthogonalities-all-in-the-same-input-coloring) show that phase 2 has null intersection with the supports of both phases 1 and 3. (That part of the main argument uses only exact finite rows and independent frozen small disks, and does not use this host lemma.) Consequently, within W45, almost every point of phase 2 belongs to its open pure region, and almost every remaining point belongs to an open {1,3}-only region. No separate openness of phase 1 or 3 is inferred here.

## 3. Both open groups occur in the same component

Use the [co-centered both-styles theorem](hexad-parity-uniform-same-site-roofs.md) at the actual g=4 open ball, h=5. Both roof styles are attained with positive angular measure at the same actual phase5 endpoint, and its opposite incidence opens it by §1, pose-a.e. On the connected circular arc where the root4 stays in the small ball, each of the two roof curves remains in W45. Because equality versus difference changes, at least one roof branch attains both bit classes on positive angular measure. For a.e. such fixed 5 endpoint the spatial null exceptions for the open representatives in §2 pull back to angular nulls, using fixed-direction translations and Fubini. Thus that branch actually joins an open phase2 point and an open {1,3}-only point in a single component.
