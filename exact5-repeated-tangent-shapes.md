# Exact-five repeated-cusp sources: eight tangent charts, opposite balanced pairs, and no π sectors

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. This concerns a normalized exact-five support site with one repeated hue in antipodal zero-opening cusp sectors. It sharpens its possible cyclic local geometry and identifies which hue pairs its balanced unit arcs can carry. The surviving necessary angular charts are not a realizability or extension theorem.

## 1. Setting

Use the locally finite Jordan semialgebraic map with six proper open hue interiors, closure support lists L(x), finite true vertices/incident regions, and joint degree-normalized balanced-only preparation. At an exact-five source p, denote its missing hue by M. By the earlier dual-angular valence result, if p has a repeated hue then exactly one hue H repeats in two zero-opening antipodal cusp sectors, and four other source hues occur once, with sector openings in [0,π] and sum 2π. Label these four singles 0,1,2,3 in their counterclockwise cyclic order (skip the two occurrences of H). A zero-opening single is allowed at this point.

We use fixed incident-sign uniqueness and synchronized near/far signs for shared hue at unit-separated support sites. For any shared hue at p and q, its limiting directions at p must lie entirely in the corresponding closed directional semicircle about q-p (NEAR) or the opposite (FAR), by the linear term of the squared-distance identity.

At a generic point on S(p,1) the rim label is EITHER actual missing hue M (off all boundaries), OR a balanced unit arc with two distinct actual adjacent labels from L(p), one inside and one outside. This is the prior balanced-only binary-rim fact: generic p-unit circle points not on boundary have only M available, and any unit-circle interface has both side hues supported by its center. Semialgebraicity/local finiteness makes exceptions finite. On adjacent 60° positions the actual palettes are disjoint, proved by perturbing angles to obtain same-hue distance signs both below and above one if they intersect, approximating from their fixed connected actual hue regions. This applies to any inside/outside or missing-hue occurrence.

## 2. Exact tangent chart compilation

Fix a base phase for the six directions q_j=p+e(theta+j*pi/3) avoiding the finite actual rim exception angles and all central limiting-sector tangent alignments. The six associated tangent rays form an equally spaced set. Let m_h count how many lie strictly in each singly occurring limiting sector h, h=0,...,3. Genericity gives
                    m_h∈{0,1,2,3},        Σ m_h=6.
The repeated H unavailable at all six generic positions, since its two antipodal limiting rays lie strictly on opposite sides of the relevant tangent direction half-planes.

We derive a finite exact availability table. Orient the angle coordinate in units of 60°, choose the first tangent ray in sector order as zero, and let the six tangent rays be the integers mod six. Suppose sector h starts just before ray number a, ends just after a+m_h−1, where a is cumulative sum of earlier m's. More formally its start lies in (a−1,a), end in (a+m_h−1,a+m_h), with a zero-count sector wholly in that one tangent gap. This includes multiple sectors in a gap. Index q_j by the lower tangent ray j of its NEAR direction semicircle (j,j+3). The entire sector is eligible NEAR at the consecutive integer positions
                      j=a+m_h−3,...,a−1     (mod six),
and FAR at their opposite positions. This is exactly the necessary limiting half-plane inclusion; if m_h=3 the range is empty. The geometry and orbit use the same counterclockwise orientation throughout. A cyclic reindexing of the q's changes no feasibility condition, so we may start at the first tangent after sector 0's start even if sector 0 contains none.

Let A_j collect the eligible NEAR singles. At each position j a generic actual palette can only be singleton M, OR ordered pair (h,k) in A_j×A_(j+3) of distinct labels (inside h, outside k). Impose disjointness of the palette sets at cyclic consecutive positions, including 5 and 0. These are necessary conditions, not sufficient actual coloring conditions.

Enumerate the 44 ordered integer compositions (m_0,m_1,m_2,m_3) of six with each count≤3, recursively form A_j as above and enumerate all six ordered palettes. The accompanying exact small verifier 'verify-exact5-repeat-tangent.js' uses only integers and exhaustive nested choices, no trigonometry, numerical solver, or sampling. Exactly eight charts survive, total 20 ordered sequences:
        counts    sequences
        0303       2
        1122       1
        1212       6
        1221       1
        2112       1
        2121       6
        2211       1
        3030       2
Every balanced palette in EVERY survivor is one of the two OPPOSITE pairs of cyclic singles, {0,2} or {1,3}. No adjacent cyclic single-sector pair ever appears in a balanced palette.

In the extreme charts 0303 and 3030, the only eligible singles are the two zero-count labels: their NEAR positions are the opposite consecutive three-position blocks, as given by the same formula. Every balanced palette uses precisely these two labels. Since M singleton and that same balanced pair cannot each occur on neighboring positions, the statuses (balanced pair versus M) necessarily alternate around the orbit, giving exactly the two found sequences.

This exact finite result holds at every generic angle, and each nontrivial balanced arc contains generic angles. Thus every balanced unit-circle arc centered at p uses an opposite pair of its four cyclic singly occurring hues, irrespective of p's other sector widths.

## 3. A π-opening single sector is impossible

If a single sector has limiting width exactly π, it contains exactly three generic tangent rays at every phase. The table then requires the opposite cyclic single to have count three at every phase as well, and both others count zero. For an interval of width ω the count over generic phases takes the floor and ceil of ω/(π/3), both values on nonempty phase intervals when this ratio is nonintegral; this is elementary integer counting in a rotating equal-spacing lattice. Hence the second width is also π, the remaining two widths zero. The positive semicircular sectors tile the entire circle; all zero-angle germ directions (including both H cusps) are the two opposite boundary rays of these semicircles. By the 0303/3030 ordering there is one single zero sector on each of these two rays; call their hues C,D. The broad single hues and H can share unit support only at the two perpendicular unit normals q± of this axis. Every other point of S(p) has only the possible source supports C,D, plus M. More precisely this follows from the necessary limiting semicircle inclusion and the repeated-axis restriction above, giving a neighborhood of such a point meeting only those three hues.

At every generic orbit the balanced palette is {C,D} and the six statuses B or M alternate. The inside/outside orientation of a balanced {C,D} is uniquely determined away q±: the zero-limit ray of C lies in one strict semicircle relative to q-p, D in the opposite. As the direction q-p crosses either q±, those orientations reverse.

The six statuses are piecewise constant on the base phase circle away from finitely many breakpoints (actual rim vertices and tangent alignments). Inside a fixed angular phase interval, we show its alternating-parity choice cannot flip at any ordinary breakpoint. If it flips, all six slots switch B to M or M to B simultaneously. Pick a switching point y and its two adjacent unit-chord rim neighbors x,z at angular difference ±60°, with y not q±. Suppose y's clockwise/before side is balanced B and its after side M (the reverse case swaps signs). Its neighbors have the opposite transition M to B. For each of the two balanced hues C,D, comparing their same hue actual half-arcs at x and y on opposite facing sides gives strict distances <1, while those at z and y give >1; the chord ranges are respectively angles slightly less and slightly more than 60°. Thus by connected neighboring open hue regions and incident-sign uniqueness, both C,D incident at y have sign NEAR to x, FAR to z. The missing hue M has the opposite signs (FAR to x, NEAR to z) by comparing its actual half-arcs. This proof uses just the presence of each hue on the half-arc, not its inside/outside side. All actual nearby points of those three hues have their respective signs by finite incidence. A small open radial displacement from y toward p lies strictly inside BOTH B(x,1) and B(z,1); a displacement away lies outside both. For y=(1,0), x,z=(1/2,±sqrt(3)/2), squared distances at (1±t,0) are (1/2±t)^2+3/4, strict both below one for sufficiently small t>0 with the minus, and both above for plus. Both wedges are excluded to all three hues. No other hue is supported at the chosen y, so a sufficiently small neighborhood contains no fourth hue. Density contradicts this complete exclusion. It suffices to have one y in the switching orbit not q±, even if neighboring orbit points are special.

Now consider the single phase at which the six tangent rays meet the two antipodal limiting directions (all their other generic phases have the same counts). The six-orbit statuses just before and after must either be the same alternating-parity choice or flip all six. The points q± align with two opposite orbit positions, which have opposite parity, so exactly one is B immediately before the special phase. If the status pattern does not flip, that same point remains B immediately after; but its inside/outside C,D labels reverse. This gives the same hue incident at the point on both strict sides of S(p,1), contradicting fixed sign uniqueness since p supports it. Therefore the pattern must flip. Choose any of the other four orbit positions y (not q±) and apply the preceding three-hue near/far contradiction. This proves the π-opening case impossible. This argument explicitly includes the possible zero-angle single sectors of the π case, and does not assume any smoothness curvature beyond the given regular sector limits and actual rim arcs.

## 4. Remaining shape restrictions

The repeated H cusps split the cyclic single sector list into two nonempty groups whose openings each sum to π. If either group contains only one singly occurring sector, it has width π, impossible by Section3. There are exactly four singles; hence each group contains exactly TWO. Choose cyclic indices so limiting directions of H are 0 and π with four sector openings
                 a, π−a, b, π−b     (0<a,b<π).
In particular all four singles have strictly positive opening. Zero single widths are now excluded too (their partner in that semicircle would have width π). The expression and range hold even when sector widths are exactly π/3 or 2π/3.

In degrees, write a,b in (0,180), and consider tangent phase alpha∈(0,60) relative to the H axis. The count m_0 in (0,a) and count m_2 in (180,180+b) are governed by the same alpha, because those sectors start at opposite cusp rays. If a<60 then m_0=0 exactly on alpha∈(a,60). The table forces m_2=0 on that same open set (0303). Thus b<60 and b≤a; by the identical reverse implication a≤b, so b=a. If a>120 then m_0=3 for alpha∈(0,a−120). The table forces m_2=3 there (3030), implying b>120 and b≥a; the reverse gives equality. If a∈[60,120] then m_0 is always one or two, never extreme; if b were outside that range it would attain an extreme on a nonempty open phase interval and the table would require the same extreme for m_0, impossible.

Therefore the remaining normalized exact-five repeated-cusp shapes obey the following necessary alternative:
* both a,b lie in the closed interval [60°,120°], or
* a=b lies in (0°,60°) or (120°,180°).

The equal endpoints 60°,120° belong to the first branch; a or b of zero or 180° has been rigorously excluded, and no angular width other than those exclusions is ruled out by this count alone. The equal extreme branch has antipodally matching sector widths; the middle branch need not.

The 20 discrete palette sequences were only necessary local chart solutions. No claim that their phase transition continuity, actual curved region geometry, adjacent support witnesses or global extension is achievable. In particular this is not an elimination of all exact-five sites with a repeated hue (the two profile branches remain open). The new contribution is their precise cyclic angular and balanced-source pair restriction, plus elimination of all zero-opening singles in this type.


**Related work.** The map-contact and unit-rim techniques build on Georgy Sokolov and Vsevolod Voronov, *On the chromatic number of the plane for map-type colorings*, [arXiv:2502.01958](https://arxiv.org/abs/2502.01958), DOI 10.1016/j.disc.2026.115321. The present conclusions have only their stated regular-map scope.
