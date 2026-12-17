# An initial sourced wall from a five-site

Working mathematical manuscript. Hand proof, not peer reviewed.

Use a single ordinary terminal sample with (T3),(R) of [radial reflection](three-shared-radial-reflection.md): all high edges share at most three closed labels, and no high site has exact active-pair intervals arbitrarily near a high neighbor. High means at least four closed labels.

**Claim.** If there is any site \(O\) of order five, a [sourced wall](three-shared-eligible-sites.md) exists about \(O\). Hence the same sample has an eligible four-site. This does not require any high neighbor at \(O\) or preservation under re-preparation.

Use \(O=0\). The [short-path test](three-shared-short-path.md) gives the exact active graph \(0\!-\!1\!-\!2\!-\!3\) and isolated letter 4, writing the five central letters as numbers and the sixth as \(q\). The wall labels are \(c=0,d=4\) (label 0 distinct in meaning from the origin). We detail the scope changes to [the common binary wall, §2](edgeless-four-wall.md): neither a low rim nor prohibition of high edges is assumed here.

## 1. Three states and their shadow

Use [exterior-free states](three-shared-exterior-free-states.md), applicable by [passage](three-shared-private-passage.md) at every high rim site. With \(U_i\) the state for \(\{i,i+1\}\), take
\[
                P=U_0\cup U_1,\qquad M=U_2,\qquad K
\]
where \(K\) closes the complement of the pair states. These closed states cover \(\Gamma_O\), are closures of their interiors, and respectively carry \(1,\,23,\,q\). A switch means membership in two of these three states. All switches are low: \(P,M\) has exact triple \(123\), \(P,K\) has \(01q\) or \(12q\), and \(M,K\) has \(23q\). No three states meet and no switch has \(d\). Two switches 60 degrees apart cannot give the same state pair: use the exterior–central low comparison in exterior-free states §2 for \(K\), and complementary coverage for \(123\). Generic slots at spacing 60 cannot share a state by transversality.

For nonparallel unit summands \(s,t\) jointly carrying all three states, \(Y=s+t\) has \(c\) or \(d\). Indeed one source \(s\) is a switch, so its circle has complementary coverage. Approximate \(t\) by interior points of the remaining state, whose indicated labels are then barred at the corresponding sums by transversality. At \(s\) of type \(P,M\), exclude \(q\) from the complement of \(123\); at type \(P,K\), exclude \(2,3\) from the complement of \(01q\) or \(12q\); at type \(M,K\), exclude \(1\) from the complement of \(23q\). Pass to the limit using closedness. Moreover each extra label at \(Y\), meaning one outside \(c,d\), has a unit witness at a **switch** source. Indeed each such label belongs to one fixed state assignment above, and a source supplying that state alone would have its assigned labels through on \(\Gamma_O\), impossible against \(Y\).

## 2. The wall

Apply the grid and winding construction of [binary entry, §§2,4](equal-four-2-entry.md). Its precise inputs are the generic shift distinction and the switch nonrepetition of §1. On cyclic \(6N\)-grids with generic offset, code the three states modulo three and lift choices with steps \(0,\pm1\). A shift by \(N\) never has difference divisible by three. The differences cannot cross a multiple of three for fine grids, since a sequence of such swaps would limit to a repeated intersection 60 apart. Choose the orientation of the cyclic code so the differences are positive.

For the linear interpolation \(b\) take a loop of nonzero winding of the level \(b(s+u)-b(s)=3/2\), for \(s\) modulo 360 and \(0\le u\le120\). The difference is zero below and at least two above; the integer-vertex triangulation and odd intersection argument in the cited §4 apply without changes. Mapping the loop to \(e_s+e_{s+u}\), with unit vectors in degrees, and passing to a Hausdorff subsequential limit gives a compact continuum \(B\). Every limiting pair of sources jointly carries all three states, since two interpolations confined to a single edge modulo three cannot differ by \(3/2\). Thus \(0<u\le120\) (no triple intersection), so
\[
              B\subset F_c\cup F_d,\qquad 1\le|Y|\le R<2.
\]
Each ray has a crossing to its opposite in each closed half-plane in \(B\), by limits of the corresponding portions of the winding loops.

Use [binary entry, §5](equal-four-2-entry.md) **only up to** the assertion that some double must be low; we do not use that assertion. The same-ray distances are strictly less than one, and opposite-ray distances strictly greater, so both required strict crossings exist off the bounding line at every unit comparison. No point of \(B\) has robust \(cd\): a nearby common continuum preserving the end signs would be pinned to two distinct circles by the two crossings (each point of a crossing has all distances to it weakly on one side by nonstraddling; the closed conditions meet). The doubles \(D=B\cap F_c\cap F_d\) are nonempty by connectedness and diameter greater than one. Each has a unit double neighbor on each open radial side by the thin-band argument there, or by [zero-component crossing, §2](zero-component-crossing.md).

In fact every double \(Y\) is high. Otherwise it has exactly \(cdh\) for some third letter by robust connectedness, and \(h\) has a switch witness \(s\) by §1. On each double neighbor's circle near \(Y\), \(h\) is compulsory: absent \(h\), neither a singleton from \(cd\) against that neighbor nor the exact pair by local nonrobustness is possible. Thus the neighbors are collinear with \(Y,s\). Since \(s\) is not itself double, both neighbors equal \(2Y-s\), a contradiction. The remaining sourcing condition also follows from §1. This establishes all sourced-wall hypotheses and proves the claim by the eligible-site lemma.