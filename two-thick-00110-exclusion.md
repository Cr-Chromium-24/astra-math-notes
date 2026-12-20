# Marked exclusion of the two-triangle word 00110

**Scope.** Assume the established conditional small-component setting: a finite marked-unit vertex-7-critical graph on distinct Euclidean sites, five-colorable high core, exactly three nonempty degree-six components and two unfiltered pin cover numbers >156. The remaining small component has selected-block word 00110 (0=bridge, 1=triangle). We eliminate this word for marked realizations, not just induced ones. No search is used.

Use the exact stop argument in Section 1 of the corrected 00110/01010 rigid-menu proof. From left to right the selected blocks are terminal bridge {p,a}, interior bridge {b,c}, triangles T₁,T₂, terminal bridge {h,q}, with omitted bridges connecting adjacent selected blocks. The right bypass high y passes T₂ and stops in T₁. Let z be q's other outside high. As established there, y sees q and both triangle noncuts, while z sees q and h; y,z are marked adjacent. Among the four S anchors, A,B see both leaves, C sees p only, and D sees q only. The three right degree-two lows h,v,w, with v,w the near and far triangle noncuts from q respectively, all see C: each needs two S pins, but shares an outside high with q, so at most one of A,B,D may see it. Recenter C=0 and rotate h=1. Then |v|=|w|=1 and y=v+w by the common-apex identity, since y and 0 are the two distinct unit apices over v,w. The two distinct unit apices over h,y are q,z. Thus with E=q−z we have
    q+z=h+y=1+v+w,  |E|=1,  E perpendicular to y−h,  |y−h|=√3.
Here |E|=1 is the marked qz edge; the perpendicular relation and Pythagorean identity follow by reflection between two intersecting unit circles. All used unit equalities to this point are marked edges or consequences of them.

The saturated pair-slot lemma says each of the six degree-two lows has exactly two S pins and that their pairs are AC, BC, AD, BD, CD, CD. In particular the right sites, all seeing C, occupy either one CD and both AC/BC slots or two CD and one AC/BC slot. The six points reflect about M=(C+D)/2, AC↔BD, BC↔AD, and CD↔CD.

**One CD on the right.** Reflection sends all three right sites to the three left degree-two sites a,b,c. Since a−b−c is a marked length-two unit path, the right triple {1,v,w} must contain two geometric unit edges. A unit edge on the unit circle changes angular direction by ±π/3. If 1 has both such edges, v,w are ω,ω̄, where ω=e^{iπ/3}, and v+w−1=0. Otherwise the two edges make a path centered at v or w. If centered at v, the directions are v=ω^{±1}, w=ω^{±2} with matching signs (the other possible direction from v revisits 1). Then v+w=±i√3, so |v+w−1|=2; the case centered at w is identical. Neither conclusion permits |y−h|=√3. This step uses the reflected unit relations only as geometric equalities, not as marked edges.

**Two CD on the right.** Write r for the lone AC or BC site among {1,v,w}. The two CD sites sum to D, as the unit common apices of 0,D. Thus D=1+y−r. If r=1 this gives D=y, contrary to y outside S. Otherwise r∈{v,w}. Since D sees q and q+z=1+y,
    |r−z|=|q−D|=1.
Also |r−y|=1 because y=v+w and the other noncut is unit from 0. The centers y,z are distinct and both joined to q by marked unit edges. The two common unit apices of y,z must therefore be q and r, the latter distinct from q. It follows that
    r=y+z−q=y−E.
The other of v,w then equals E. Since (y−1) is perpendicular to E, |r−1|²=|(y−1)−E|²=3+1=4. With |r|=1 this forces r=−1. Consequently 1+y=1+r+E=E, giving both q+z=E and q−z=E. Thus z=0=C (and independently q coincides with the other noncut), violating distinctness.

Both cases are impossible. Together with exact marked exclusion of 011110, the only currently surviving word under the two-thick three-component hypotheses is 01010. Its existing independently audited bound is 2,880 low coordinate charts up to Euclidean isometry; no realization of any chart is asserted, and no whole-plane conclusion follows.

AI-assisted working manuscript, independently checked, not peer reviewed.

Uses [the corrected rigid-chart stop argument](two-thick-rigid-charts.md) and [the saturated midpoint lemma](two-thick-marked-path-exclusions.md). See [the theorem and proof guide](two-thick-small-interface.md).
