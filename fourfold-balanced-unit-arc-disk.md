# A proper six-colored closed disk with a four-hue center and balanced unit-circle arcs

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

This is a **positive** local construction: the entire closed disk of radius 13/10 has a proper six-coloring whose four quadrant interiors meet at the center in hues A,B,C,D, and whose unit circle contains nontrivial balanced boundary arcs between opposite pairs of those very center hues. Thus a four-valent center incident with four distinct hues and balanced unit-radius arcs is genuinely locally feasible; it is not forbidden by the local geometric argument used for the bounded-radius cubic arc-removal theorem. The novelty/use is this explicit local topology, NOT the size of the colored disk (other earlier strip constructions give bigger six-colored disks without this prescribed feature). It does not furnish a whole-plane coloring.

## 1. The coloring

Use polar coordinates r,θ with angles understood modulo 360°. Let R=11/20 and T=13/10. The disk is covered by a central disk 0≤r≤R and the closed annulus R≤r≤T.

**Central disk.** Give nonzero points the four rotating quadrant hues:
- A: angles [5°,95°];
- B: [95°,185°];
- C: [185°,275°];
- D: [275°,365°] modulo 360°.

At a common quadrant endpoint use either incident quadrant hue. Give the origin hue A.

**Annulus.** Four groups of angular sectors, each a pair of antipodal 45°-wide sectors, partition the angular circle. In cyclic order, the sectors and their allowed labels are:

| angular sector | R≤r<1 | 1<r≤T |
|---|---|---|
| [345°,390°] mod 360° | E | E |
| [30°,75°] | A | C |
| [75°,120°] | F | F |
| [120°,165°] | B | D |
| [165°,210°] | E | E |
| [210°,255°] | C | A |
| [255°,300°] | F | F |
| [300°,345°] | D | B |

For annular points at an angular endpoint, select either incident sector and then use that sector's allowed hue for the applicable radial row. For annular points with r=1 choose either adjacent radial-row hue in the selected sector, but NEVER hue A (a non-A choice always exists, including the A/C or C/A sectors). This single restriction ensures properness against the origin; all the other possible choices will be shown safe for nonzero sites. At the common radius r=R choose either its central-quadrant hue or its annular allowed hue; for definiteness choose the central quadrant. The resulting function is everywhere defined on the closed disk, including r=T, r=1, r=R, the origin and all angular endpoints. The proof below checks all potential same-hue memberships using closed radial and angular ranges, except for the explicit origin precaution.

## 2. Annulus-annulus unit distances

Each individual hue on the annulus is confined to a pair of antipodal closed angular sectors of width 45°: for A,C these are [30°,75°] and [210°,255°], for B,D [120°,165°] and [300°,345°], and for E or F their corresponding antipodal pair. For two same-hue points their minor angular difference φ is therefore either ≤45° (same sector) or ≥135° (opposite sectors), including angular endpoints. Squared distance at radii r,s is r²+s²−2rs cos φ.

In the first case cos φ≥√2/2. The expression r²+s²−√2rs is convex separately in each radial variable on the closed rectangle [R,T]². Its maximum is attained at a corner (apply the one-variable interval convexity inequality twice). All four corners are strictly <1:
- (T,T): (338−169√2)/100<1, since 2·169²=57122>238²=56644;
- (R,T) or (T,R): (797−286√2)/400<1, since 2·286²=163592>397²=157609;
- (R,R): (242−121√2)/400<242/400<1.

In the opposite-sector case cos φ≤−√2/2, so the squared distance is at least R²(2+√2)=121(2+√2)/400>1, since 2·121²=29282>158²=24964. Thus all annular same-hue pairs avoid unit distance, for every choice at their angular/radial endpoints.

## 3. Central-central and central-annulus contacts

Two nonzero central points of the same hue lie in a closed quadrant of angular spread 90°, with radii ≤R. Their squared distance is bounded above by 2R²=242/400<1.

Consider x nonzero central with hue A, B, C or D and radius 0<r≤R, and an annular point y of the same hue and radius ρ. By rotation through a multiple of 90° it suffices to establish the geometry for A, even though the origin's particular chosen hue will be checked separately.

For A the central angles occupy [5°,95°]; its inner annulus hue A occurs only in [30°,75°] at R≤ρ≤1, so the minor angle φ between x,y is ≤70°. Hence cos φ≥cos70°>cos72°=(√5−1)/4>3/10, where the last strict inequality follows from √5>11/5. The squared distance r²+ρ²−2rρ cos φ is convex as a function of ρ on [R,1]; it suffices to check the endpoints. At ρ=R its value is ≤2R²<1 (since cos φ>0), and at ρ=1 its value is strictly less than
                         1+r²−(3/5)r < 1
because 0<r≤11/20<3/5. Thus no such pair is a unit pair, also at ρ=1 when the inner hue is selected there.

The outer annulus hue A occurs only in [210°,255°] at 1≤ρ≤T; the minor angle from [5°,95°] to this opposite sector is at least 110° and therefore has negative cosine. Thus r²+ρ²−2rρ cos φ > ρ² ≥1 for every r>0, including ρ=1 when the outer hue is selected there. The arguments for B,C,D follow by rotating their quadrant and appropriate inner/outer annular sectors by 90°,180°,270° respectively. E and F do not occur in the central disk. Finally the origin is at distance one only from the r=1 circle, where hue A was explicitly avoided. All remaining origin contacts cannot cause a unit pair. This proves the full closed-disk coloring, with all overlap and boundary choices contemplated in Section 1 valid.

## 4. The intended map-type feature

Within the open disk of radius R, the origin is a four-valent vertex with the four distinct hue interiors A,B,C,D present in every sufficiently small neighborhood, each a positive-angle sector. For example the arc of radius 1 with 30°<θ<75° separates the inner open hue-A annular sector from the outer hue-C annular sector; its center is the origin and BOTH hue A and hue C belong to the closure palette of that center. Thus this is a nontrivial balanced unit-radius arc of exactly the kind ruled out at a cubic center by the bounded-radius cubic deformation proof, but now locally legitimate at a four-valent, four-hue center. The arcs (120°,165°), (210°,255°), and (300°,345°) give analogous examples. Their boundaries have exact radius one; they are not nearly-circular tolerance approximations.

The remaining task for this constructive lane is to arrange compatible copies or extensions of such four-valent modules that cover arbitrarily large domains without new same-hue unit conflicts. The present fully filled disk alone does not answer six-colorability of the plane; an isolated disk of this radius is not otherwise new.