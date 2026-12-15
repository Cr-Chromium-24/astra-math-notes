# 8. Interleaving the two rows of a high edge

Part of [Equal four-label edges](equal-four-edges.md). By [Part 6](equal-four-6-roles.md) and [Part 7](equal-four-7-capacity.md) the unit circle of a high-edge endpoint has three active clusters, joining the two sides of a high switch into one cluster. We call this circle with its angular assignments a row. There is one intervening open gap between each successive two clusters. A cluster or gap switches if its two exterior end labels are different.

**Claim.** A high edge either joins two degree-one vertices or joins two degree-two vertices. In the former case both rows have an exact 60° touching geometry. In the latter case every cluster and every gap on both rows switches.

## 1. The two-neighbor row

In Part 7 §5 coordinates write the five nondegenerate primary arcs as
               
          A:[0,p],[q,a],[180+c,180+d],       B:[a,R],[T,360],

where 0<p<q<a<R<180, 0<c<d<a, 180+a<T<360. Use H₀=[T−360,p], Hₐ=[q,R] for the high clusters and V=[180+c,180+d] for the ordinary cluster. Every one of the five constituent arcs has length strictly below 60 by partnership and the active-side test. The gap G=(p,q) has length at least 60 and opposite exteriors, as in Part 6 §4. The gaps I=(R,180+c), L=(180+d,T) contain 180 and 180+a respectively. Each has length ≤120; V has opposite exteriors since the A classes have multiplicities 2+2 and G has opposite ends.

We will need
                         
                       180+c≥a+60,        180+d≤300.

For the first inequality, 180+d>a+60 by the T bound and the length of L. But a+60 cannot be interior to V by the unit witness at the high site of bearing a. For the second, 180+c<300 by R<180 and the length of I, and the high witness of bearing 0 forbids the interior of V at 300. This suffices.

Each of H₀,Hₐ has width strictly below 120. Each cluster and its two adjacent gaps together span more than 120. For V this follows from T−R>120: if a≤120 use R<a+60 and T>300, and if a≥120 use R<180 and T>180+a. For Hₐ use 180+c−p>120. For H₀ use 180+q−d>120 by q>60 and d≤120. Therefore a double outsider inside a gap can have its shifted neighbors 60 away only in the immediately adjacent clusters, as in Part 3 §4. Any cluster narrower than 60 must switch by the same comparison of constant gap portions on either side. In particular a nonswitching high cluster has width ≥60. A gap with equal exteriors has width ≤60 by binary comparison.

Since the two B endpoints have different exterior colors and so do the two ends of G, the two H clusters either both switch or both do not. Likewise the two gaps I,L either both switch or both do not.

## 2. Translated comparisons

For a high edge x,y use global bearings, so r=x+u and s=y+u are at the same parameter u in the two rows. Primary interiors cannot overlap since every diagonal from one row meets each diagonal from the other, and generic translated supports are disjoint by transversality: avoid parallelism of u and y−x and take both memberships locally constant. Thus every cluster on one row fits in a closed gap of the other, with its interior in the open gap.

Throughout any common open gap interval the exterior colors are unique, constant and opposite. This interval misses the two horizontal directions along the edge, where one center has its high neighbor. A double exterior would be impossible against a through exterior on the translated gap, and two translated double exteriors are impossible by the argument of Part 2 §2: in the absence of a robust exterior edge at r or its presence at s a central hue would have to be through near r on Γ_s, impossible against x. Reverse for the contradiction. Here each gap site is low. The two single exterior choices must be opposite by transverse incidence and constant by closedness.

At touching low primary ends in different rows the exteriors also differ. For if both have k and the primary at r is P, complementary coverage at r forces the other x-diagonal as a union on Γ_r near s, since m is absent at s. Just one member of that diagonal can occur at s by the different matchings, giving a through-arc against y. The end directions are not horizontal, so this is impossible.

Consequently a switching cluster on the x row has a double exterior on the y row somewhere in its **closed** parameter interval. Indeed at the two ends the opposite colors are present on the y row, by common open gaps with the true exits at the x endpoints, or by the touching comparison. The interval's interior on the y row is covered by the two exterior labels. Closedness gives the double. It lies in an open y gap, even if at an x endpoint, since a y primary could not carry both exterior colors there.

## 3. Interleaving

Each gap in either row contains the interior of a cluster of the other. For a two-neighbor first row this holds for G because its endpoint colors differ: without any opposite activation its whole interior would be a common gap with constant exteriors, inconsistent with the endpoint colors. Also V switches, giving the double exterior of §2 on the opposite row. Its 60-neighbors must be active in that row. By the inequalities of §1 and width of V, its preceding neighbor is in [a,180+c), its following one in (180+d,360]. They cannot be in a cluster interior of the first row, hence lie respectively in the closures of I,L. Even a touching point here locates an actual opposite cluster in the indicated gap, since the cluster cannot extend into an adjoining primary interior. The high parameters a and 360 are themselves cluster interiors, not exceptions.

For a one-neighbor first row in Part 6 §2 coordinates, the high cluster of the opposite row contains the parameter 180 strictly, hence lies in the middle gap. The ordinary upper cluster within (60,180) switches, giving the opposite-row double as above. Its preceding 60-neighbor is active on the second row and lies in the closure of the first gap: it is above 0 and before the ordinary cluster by its width <60, and cannot be in the interior of H. The lower ordinary cluster gives the last gap by reflection.

As each row has exactly three clusters, there is precisely one cluster in each opposite closed gap. Across any space between successive clusters in the two-row order the facing exterior colors are opposite, by §2 whether at touching or across a positive common gap. In particular a cluster switches **if and only if** the opposite gap containing it switches.

## 4. Degrees and orientations

On a one-neighbor row the high cluster cannot switch: by Part 7 the two diagonals have the same repeated exterior, and both ordinary clusters switch. If the opposite row had two high neighbors, its I,L would contain this high cluster (at the antipodal parameter of the edge there) and one of the two ordinary clusters of the one-neighbor row. These have different switch statuses, whereas I,L have equal switch status. Thus there is no mixed edge.

For two one-neighbor rows, each nonswitching H has width at least 60 by Part 3 §4. Its containing middle gap has equal exteriors and hence width ≤60. The two intervals therefore agree exactly, taking the gap closure. In the coordinates of Part 6 §2 the clusters are now
                  
                H=[300+a,360+a],   U=[120+c−L,120+c],
                V=[180+c,180+c+M],

with 0<a,c<60 and 0<L,M<60. To see c<60 use 120+c<180. If H has exterior k at both ends, U has m then k and V has k then m: the middle gap has equal exteriors and the other gaps switch, since they contain ordinary clusters. When the centers are exchanged, rotating by 180 exchanges parameters a,c by these touches.

Finally take adjacent two-neighbor rows. If one row had nonswitching H clusters, both would have width at least 60 and occupy nonswitching gaps of the other. Those can be only I,L, each of width at most 60. Thus both H clusters would coincide exactly with the closures of the two opposite I,L gaps. On their own row these H clusters are separated in the two circular directions by G of width ≥60 and by the arc of width T−R>120. On the opposite row the separating ordinary cluster V has width strictly below 60. This is impossible.

Thus every H cluster switches on every two-neighbor row. Each gap also switches, since it contains a switching cluster of the other row. In particular on such a row all three cluster starts have the same exterior, and all three ends have the other exterior. The orientations agree in global angular order on adjacent rows.
