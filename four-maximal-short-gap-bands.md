# At most four successive maximal three-palette bands with short gaps

Let \(s=\sqrt3/2\), \(d_*=\sqrt{15}/4\), \(e_0=d_*-s\). In an ordinary proper six-coloring, consider successive full horizontal open bands of width \(s\), each prescribing any three of the six labels. The intervening gaps may use all six hues in any manner. Suppose every gap between the listed bands is \(<d_*\) (gaps may be zero).

**Theorem.** There are at most four such bands. For four, the only possible ordered gap widths are \((e_0,0,e_0)\), and this is attained by the known curved-strip construction. The claim is local to the portion between the bottom and top of the listed bands; behavior beyond the outer bands is irrelevant. No hue measurability is required.

Moreover, in any solution whose core bands already use canonical width-\(1/2\) vertical columns, the four-band pattern forces the known circular seams, except for ownership of the seam sets themselves. For a general solution, simultaneous finite-phase straightening produces a solution with these canonical cores.

## 1. Both zero and positive gaps must alternate

Every adjacent pair of palettes is disjoint, by [the sharp gap theorem](sharp-critical-strip-mixed-gap.md). Thus the palettes alternate between one triple and its complement. Simultaneously straighten the finitely many core bands into canonical width-\(1/2\) columns, as in [the three-band result](three-maximal-bands-mixed-seams.md#1-simultaneous-finite-phase-straightening). This keeps ordinary properness of all edges and allows arbitrary legal ownership at column boundaries.

There cannot be two consecutive positive gaps, by the [fully mixed three-band theorem](three-maximal-bands-mixed-seams.md). There cannot be two consecutive zero gaps either: the first and third bands have the same palette separated by \(s<d_*\), contradicting the sharp gap theorem. Any positive gap satisfies \(g\le e_0\), by the [strict cap witnesses](three-maximal-bands-mixed-seams.md#2-gap-seam-pinning-and-the-two-opposite-bounds): if \(e_0<g\le s\), near one facing cap at its grid seam the other cap blocks all its hues, and if \(s<g<d_*\), the gap midpoint is fully blocked from both caps. Every positive gap next to a zero one also satisfies \(s+g\ge d_*\), since the first and third critical bands of that three-band block use the same palette. So any such gap is exactly \(e_0\).

## 2. The pattern zero–positive–zero is impossible

Suppose four critical bands \(A_1,A_2,A_3,A_4\) have gap pattern \((0,g,0)\). By §1, \(g=e_0\). Translate vertically so \(A_2\) is \(0<y<s\), the positive gap is \(s<y<s+g\), \(A_3\) is \(s+g<y<2s+g\), and the remaining bands adjoin at \(0,2s+g\). Their palettes are respectively \(T,B,T,B\).

The two occurrences of either palette are separated by \(s+g=d_*\). For any given hue appearing in both bands, the horizontal distance between its two sets of open column intervals must be at least \(R(d_*)=1/4\). If it is smaller, pick strict points near the facing heights and then move one point deeper into its band to cross unit distance within that hue. Since each hue interval has width \(1/2\) modulo period \(3/2\), their maximal possible separation is \(1/4\), attained only when their centers are antipodal, with shift \(3/4\bmod(3/2)\). This holds for every matched hue, hence their entire grids differ by that shift with the same cyclic orientation. In particular the physical grids of same-palette bands differ by \(1/4\bmod(1/2)\).

The physical grid of \(A_2\) and that of \(A_3\) also differ by \(1/4\bmod(1/2)\): at an \(A_2\) grid seam all \(B\) hues are strictly blocked anywhere in the open gap. For the \(A_3\) cap to allow even its own column hue arbitrarily near the lower end of the gap, the corresponding horizontal coordinate must have \(R(q)-s\ge e_0\), where \(q\ge1/4\) is its larger distance to the column ends. Equality at \(q=1/4\) is the only possibility, exactly the center of that column. If the grids coincide instead, both palettes are already blocked at a common seam; the same inequality excludes this case too.

At a fixed horizontal coordinate \(x\) not a seam of either of these two grids, let \(q_B,q_T\) be its larger distances to the column ends in \(A_2,A_3\), respectively. Then \(q_B,q_T\in(1/4,1/2)\) and \(q_B+q_T=3/4\). Write \(b_B=R(q_B)-s\), \(b_T=R(q_T)-s\). The adjacent caps allow at most their own column names \(B_x,T_x\) at \((x,s+e)\), \(0<e<g\).

The only candidate \(B_x\) is forbidden whenever \(e>g-b_T\). Indeed the nearest horizontal separation to the matching \(A_4\) hue is \(3/4-q_B=q_T\), by the antipodal hue shift. The infimum vertical gap to that band from \((x,s+e)\) is \(s+g-e=d_*-e\). Under the stated strict inequality this is less than \(R(q_T)\), so a strict witness in the \(A_4\) column exists by varying height inside the band (the witness height required for the smallest horizontal separation is less than one unit from the tested point). Similarly \(T_x\) is forbidden whenever \(e<b_B\), since its nearest horizontal separation to \(A_1\) is \(q_B\) and its infimum vertical separation there is \(s+e\). All comparisons are strict when the inequalities are strict, so the witnesses can be taken in open columns, without relying on grid boundary assignments.

Strict concavity gives
\[
             b_B+b_T=R(q_B)+R(q_T)-2s
                 >R(1/4)+R(1/2)-2s=e_0=g.
\]
Hence some \(e\in(g-b_T,b_B)\subset(0,g)\) forbids both possible names. This is a contradiction regardless of the coloring attempted inside the gap.

## 3. Maximum and sharp example

Since the gaps alternate zero and positive types, any list of five or more bands contains a block of four with gap pattern \((0,\text{positive},0)\), now ruled out. A four-band list can only have \((e_0,0,e_0)\).

This surviving pattern occurs in the [explicit capped four-slice diagram](four-band-curved-local-six-fixture.md), a coordinate recovery of the classical width-\(\sqrt3+\sqrt{15}/2\) strip. Its four actual full width-\(s\) bands have height intervals
\[
 (-d_*,s-d_*),\qquad (0,s),\qquad (s,2s),\qquad (s+d_*,2s+d_*).
\]
Their palettes are \(B,T,B,T\), and the intervals immediately give the claimed gap widths. All exact unit contacts of that construction, not just the palette restrictions, are verified in the linked note. This proves sharpness under the stated short-gap convention; it is not a new best strip width.

For canonical cores in any surviving four-band solution, same-palette columns are shifted \(3/4\bmod(3/2)\) and grids across each positive gap are shifted \(1/4\bmod(1/2)\), by the same arguments as in §2. Consequently the middle two grids agree modulo \(1/2\). In the first positive gap, whose lower palette is \(B\) and upper palette \(T\), let \(e\) denote height above its lower cap and \(b_T(x)=R(q_T(x))-s\) computed in the upper \(T\) grid. The nearby \(T\) cap allows its own label only if \(e\ge e_0-b_T(x)\). The other \(B\) core just above the \(T\) band forbids the candidate \(B\) for \(e>e_0-b_T(x)\), by the same antipodal-gap test. Thus off the equality curve the switch is forced: below it use the lower cap's own hue, above it the upper one. Reflecting the argument gives the last gap's forced switch. With the middle heights normalized as in the classical example this gives the circular curves \(y=s-f(x)\) and \(y=s+f(x)\), where \(f(x)=\sqrt{1-\max(t,1/2-t)^2}\) in the common middle grid. The argument imposes no claim about unique ownership on the curves.

For completeness, the ordinary compactness argument also gives a nonnumeric near-critical restriction away from the endpoints in gap space: for any \(\kappa>0\) with \([\kappa,d_*-\kappa]\ne\varnothing\), there exists \(\delta>0\) so that three prescribed three-palette bands of widths in \((s-\delta,s]\) and both gaps in that interval cannot coexist. Otherwise take widths tending to \(s\) and convergent gaps, normalize a common vertical reference level, pass to fixed palettes, and use finite compatibility on the limiting open bands and their intervening region; every finite strict band membership is eventually retained. Pointwise compactness yields the forbidden three-band limit. This last claim does not assert uniformity as gaps approach zero or \(d_*\).

**Density consequence.** Distinct maximal prescribed three-palette bands cannot overlap in height: for equal palettes their union would be a single open three-palette strip wider than \(s\), while for distinct palettes the overlap would admit at most two hues on a positive-width open strip. Thus any collection of them is disjoint. Group successive bands by gaps \(<d_*\) within a group. Each group has size \(k\le4\); its internal total gap is at least \(0,0,e_0,2e_0\) for \(k=1,2,3,4\) respectively, and between groups there is a gap at least \(d_*\). Charging \(d_*\) of a separating gap to each preceding group, the maximal core-height proportion is
\[
    \max_{1\le k\le4}\frac{ks}{ks+d_*+\mathrm{cost}_k}
        =\frac{4s}{2s+3d_*}\approx0.747 .
\]
Limits over arbitrary intervals of growing length satisfy this bound, since at most two endpoint groups contribute uncharged core height and their sizes are uniformly bounded. This is an upper Banach density bound for the heights covered by such maximal bands, not a density claim for any individual color.

*AI-assisted research; not peer-reviewed.*
