# 5. Isolating and framing a five-cycle endpoint

Part of [Equal five-label edges](equal-five-edges.md). Use [Part 1](equal-five-edges-1-rules.md) and the [rectangle crossing and compactness tools, §1](equal-four-1-contacts.md). Suppose X on Γ_Y is high and H_X is a five-cycle. Then G_X is precisely its complementary five-cycle by the degree hypothesis. The following argument allows replacement of X by a possibly nearby high endpoint on Γ_Y.

## 1. A persistent singleton sector isolates the center

Near X all robust edges are among G_X, and all sufficiently close high neighbors X′ of Y have the same activations: each old exact central pair arc can be shortened in a two-label neighborhood, where the nearby high circle Γ_{X′} also has the same exact pair by the singleton prohibition. Degree two is saturated.

At any interior radius u of an activation p in H_X, use both open opposite tangent sectors at X. Only the three labels outside p remain. Their graph in G_X is one edge R plus an isolated letter i. Hence each connected sector is either pure i or covered by R (local robust connectedness). If one such sector is pure i, X is isolated among high neighbors of Y. Indeed the same sectors, slightly narrowed, are available uniformly about all sufficiently nearby X′: fixed bracketing subarc offsets give the exclusions on sectors of one fixed aperture and radius by the distance comparisons. Choose this radius also small enough that robust edges throughout lie in G_X. A pure i-sector persists as the corresponding pure i-sector at X′, by overlapping at fixed small distance and using the same local robust-graph separation; k is absent near X.

Since H_X is a five-cycle, the label i has an activation with another letter j, say at interior radius v chosen nonperpendicular to some ray h in the sector, so that X and X′ have straight true i segments of a common fixed small length along h, with the same strict radial comparison to v. For every w in a sufficiently short unit arc about v the points X+w and X′+w carry i in the same two-label neighborhood. Their distances to the far ends X′+εh and X+εh of the other segments, respectively, have the same strict sign relative to one. Nonstraddling therefore gives the corresponding weak inequalities on |w−(X′−X)| and |w+(X′−X)|, uniformly on that arc. For the ≤ sign this is impossible immediately, and for the ≥ sign it requires |2w·(X′−X)|≤|X′−X|² for all w in an interval, impossible for nonzero displacements tending to zero.

## 2. One exact pair on a side suffices

Suppose at X on Γ_Y one sufficiently short punctured side carries the pair fA, exact generically. We show X is isolated among high neighbors of Y. Name G_X in cyclic order f,A,B,e,d. The true f,A arms in tangent direction h (along the given side) force all limiting secants of B,e,d into respective open half-circles with −h interior. Use the active pairs Bf,ef,Ad, choosing interior radii nonperpendicular to h.

There is therefore an angular open semicircle about X containing h on which no sufficiently near punctured point is high. To see this, a high point must carry at least two of B,e,d. The three indicated half-circles contain the direction −h, so the directions lying in at least two of them form the median half-circle (order their left ends after cutting at h). The closed sets of actual limiting directions satisfy the strict comparisons, giving a margin by compactness.

Use an interior activation Ad with tangent axis not on the boundary of this high-free semicircle. Its remaining graph is f isolated and the edge Be. If one of the two sectors is pure f we are done by §1. Otherwise the one inside the high-free semicircle is covered by Be.

Cross short closed annular sectors from the original fA arm (a circular arc tending along h) to an interior ray of that Be sector within the high-free semicircle. The two closed groups f,A versus B,e,d supply the respective angular sides. At every point of intersection of the groups their local robust graph must contain a cross edge of G_X, either AB or df. The two corresponding common supports are disjoint here, since all points are low. Thus a crossing continuum between the radial levels lies in one of those two common supports, by connectedness. Let the inner radius tend to zero and pass to a Hausdorff limit, retaining a fixed outer level. This supplies a true arm through X in B or d. Together with the original f or A arm, this gives true arms in both members of an active pair Bf or Ad. Opposite signs for the full limiting directions of that pair exclude any accumulating sites carrying all five letters. This proves isolation.

## 3. Extraction

On Γ_Y in a sufficiently small interval around the original X, k is absent, and all near high sites have the same H_X. On every low subinterval the generic lists are exact pairs in G_X: a triple interval would give a robust triangle. Such pairs cannot change at a low point since a change between intersecting pairs gives a robust triangle by the short shift argument, and disjoint pairs would force a high site. Thus each low interval has a fixed generic pair carried throughout by closedness; isolated extra memberships do not matter.

The high sites have no interior by the tangent exclusion. From a low point move toward X to the first high site. It has a one-sided pair, generically exact, hence is isolated by §2. Consequently any edge with a cycle-type endpoint gives one with an isolated cycle-type endpoint, whose two sides on the other circle carry disjoint pairs, generically exact (no common through label by activation of all five).

## 4. The fifth sector

Normalize G_X=f,A,B,e,d in cyclic order. Take X=0. The actual one-sided pairs at X on Γ_Y are fA and Be. Take the direction of the first to be 0 and the other 180. Then Y=e₉₀ or e₂₇₀.

All limiting directions of f and A are restricted to respective open semicircles containing 0, and those of B,e to semicircles containing 180. Use the true rays already available and the active edges Bf,Ae,ef. The full limiting direction sets of each of those pairs are disjoint. For A,B choose their two bounding semicircles as given by Ae and Bf respectively. They meet, since AB is robust; but only on one of the two halves between 0 and 180. Reflect coordinates across the horizontal tangent if needed so that this is the upper half. On the lower closed half, the direction sets of f,A and of B,e are therefore disjoint, and each group occurs at its respective end. By compactness and connectedness there is an open gap where only d can occur; thus d has a genuine sector.

Consequently every active pair has opposite full limiting signs at X. In a sufficiently small punctured ball no two nonconsecutive letters of G_X can coexist, and only one- or two-label lists occur. At any high neighbor W the two short sides on Γ_W through X must therefore be constant pairs, disjoint by the nonparallel witnesses. There are at most two high tangent axes modulo 180: we give the needed angular description next.

## 5. Angular order

There are true common rays in the order

          fA:0,     AB:b,     Be:180,     ed:180+v,     df:180+w,

with 0<b<180, 0<v<w<180. To see this, the upper arc has a d-free neighborhood in the direction compactification: the two semicircles for d from Ad and Bd point away from 0 and 180 respectively, and d's genuine sector lies on the lower half. Their intersection lies entirely there. On the upper half a passage between the two known arms therefore forces AB. Formally cut into the groups f,A and B,e and use annular sector crossing to obtain a true AB contact. Its ray is interior since A and B limiting directions omit 180 and 0 respectively. In the lower half there are no AB directions. Pass from Be to the open d-only sector of §4 and then to fA; the respective first exits into the group d,f,A from B,e and into A,f from B,e,d must use ed and df. Annular sector crossing on these two disjoint angular pieces gives the required rays.

Every high tangent axis at X must be a pair of antipodal rays in this table. Indeed each open angular gap between successive contacts has length <180 because its endpoints share an activated hue with a full strict half-circle sign. An interior tangent would give strictly opposite comparisons of the two arms of that hue to a high witness. Thus the only possible additional line has b=v or b=w. The corresponding tangential arms are pinned onto the high circle by the strict comparisons from their other incident arms. As in [the row and fan comparisons, §3](equal-five-triangle-1-fan.md), opposite high witnesses on one line are impossible since the same true contact would be pinned onto two externally tangent circles.

## 6. Menus

Let 0<θ<180 be the angle of the tangent line, choosing the oriented radius e_{90+θ} or its antipode. Exclude the finitely many thresholds above. Any generic nonsender contains at least one of the following activated edges, only where indicated:

             index   pair           condition
               0      Bd          θ<min(b,v)
               1      Bf          θ<min(b,w)
               2      ef          v<θ<w
               3      Ae          θ>max(b,v)
               4      Ad          θ>max(b,w).

Indeed a true-incidence wedge cut by the tangent forbids the corresponding hue by strict straddling. Remaining labels are split by the signs of their incident arms; both signs must be represented by local radial coverage since k is absent. Among the three or fewer survivors the opposite-sign pairs are the displayed edges, by direct comparison in §5. Explicitly, for the lift e_{90+θ} the possible negative roles are A when θ>b, f when θ<w, d when θ<v; the positive ones are B when θ<b, e when θ>v, d when θ>w. Every other hue in S has its incident rays on opposite sides. Reverse all signs at the other lift. A triple list contains such a pair just as a two-list does. If one side is entirely missing from the survivors no central-only list is possible there.

Near the prescribed high Y the two sides are more specific. Just after the crossing (small positive θ), B is compulsory with d or f; just before (θ approaching 180), A is compulsory with d or e. Thus at Y there are true A and B rays in the respective tangent directions 0,180 when Y=e₉₀ and 180,0 when Y=e₂₇₀. The two-hue group AB is confined locally near Y to the closed radial side toward X if Y=e₉₀, away from X if Y=e₂₇₀. All other central hues have the opposite role because of their respective strict true comparisons in §5. The punctured half-neighborhood on the AB side at Y is covered by A,B, including its circular boundary by closure. Annular half-box crossing between the two different tangent arms gives a true AB contact (keep an outer radius fixed and let the inner radius decrease). In particular AB is robust at Y. The generic A and B tangential arms are supplied by closure of the corresponding strict radial side, which near fixed offsets cannot use the other letter. If Y=e₂₇₀, A and B cannot occur at −Y: their true tangential arms at X on Γ_Y lie strictly farther than one from −Y off X, whereas the true AB direction b points strictly toward −Y. The other three are all confined to the exterior of Γ_X near −Y, hence k is through on Γ_X at −Y.
