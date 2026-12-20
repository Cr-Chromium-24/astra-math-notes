# The connected trapped pocket cannot be filled with its current exterior fixed

*AI-assisted research note; independently checked, not peer-reviewed.*

The loop constructed in [stock left pin crosscut](stock-left-pin-crosscut.md) encloses an actual missing component containing the open box (-31,-29)×(143,145) in physical scale 64. That **same component**, not merely a part of the enclosing polygon, contains an open square completely forbidden by six already colored witness regions. Thus a gap-only completion of the particular trapped pocket is impossible, even if all other gaps may be filled freely. The witnesses use two original central-table cells and four literal ordinary stock pieces. They do not use the enclosing passage or rooms, so merely repainting/re-routing those attachments cannot eliminate this obstruction. This is a scoped obstruction to retaining specified outside geometry, not to whole-plane six-colorability in general.

## The pin is in the original trapped component

Work in the same unrotated physical scale-64 coordinates and original phase. Define
    F=(69/2,75/2) × (177/2,183/2).
The polyline from (-30,144) through (0,144),(0,132),(36,132) to (36,90) has a fixed positive-width uncolored neighborhood: take closed half-unit-thick axis-aligned boxes enclosing its four segments. Their exact rectangles are [-61/2,1/2]×[287/2,289/2], [-1/2,1/2]×[263/2,289/2], [-1/2,73/2]×[263/2,265/2], and [71/2,73/2]×[179/2,265/2]. The verifier tests all four CLOSED boxes and the closure of F against each old conservative stock envelope and each current new rectangle; there is no intersection, even with these enlarged old envelopes. All boxes are entirely in coordinates 0<s,t<2. Thus the four-node envelope cutoff applies by the old reach 193/128, and new boxes from other placements cannot interfere (each is inside its own elementary cell). Consecutive open tube boxes overlap positively, the first overlaps the published enclosed missing box, and the last overlaps F. It follows that every point of F belongs to that exact connected missing component.

## Six literal witnesses

Translate the whole square F by each listed vector 64·(a,b)/d. These are exact physical unit vectors:
    hue   (a,b,d)          literal region reached
     p    (-51,-140,149)  base Q singleton open cell (12,16)×(28,32)
     q    (-260,-69,269)  base northwest near-below ordinary triangle
     r    (80,39,89)     base northeast far-above ordinary triangle, x>79
     s    (-220,21,221)  base northwest near-above ordinary triangle, y<105
     u    (51,-140,149)   base Q singleton open cell (56,60)×(28,32)
     v    (-168,95,193)   base northwest far-above ordinary triangle
The p/u table cells have literal singleton masks in the current central selection; no assumption about tie selection in any other table cell is used. For each vector a²+b²=d² exactly. The companion verifies the four corners of the *closed* shifted F are STRICTLY inside the correct ordinary convex body, outside even the conservative box covers of all old disk/cap overrides. The r translation lands strictly in the old retained x>79 part, and the s translation strictly below the new y=105 left notch. Other known cuts through old triangles occur in different ordinary roles; no listed translated box is cut. Thus for every single point in F there are six different immutable neighbor hues. Such a point has no color left under a gap-only extension.

This also certifies a nonzero necessary edit size, not just a boundary accident. If a proposed measurable modification entirely fills the pocket and recolors or removes some of the old outside region, at each point of F the neighbor of its proposed hue must be changed. The six witness squares are disjoint (they already have distinct literal proper hues); translating their modified subsets back to F and summing therefore shows at least (3/64)²=9/4096 physical area of these six regions must change in total. This is only a lower bound on changed outside area for this fixture. A nonmeasurable or pointwise-only argument needs no measure hypothesis to establish the original nonextension.

## Exact geometric way to release this pin without breaking the actual loop

This limit does not force abandonment of the actual enclosing loop. There is an explicit alteration of one ordinary shape that frees all of F for hue v while retaining the previous left/right repairs, the old two disks and every enclosing-loop path. The exact four-joint envelope screen for F has 164 candidate pieces. Testing the v mask and exact polygon distance extrema leaves ONE interaction: the original base left far-above v triangle T_v with vertices (-64,128),(0,128),(-32,96). There are no new v additions in this normalized placement, and all other placements' new boxes are strictly more than 64 scaled units away from F. In particular in the nearest opposite placement the maximum other x is −60 and F starts at 34.5; the opposite case at zero x shift starts at 189. The same finite cutoff applies to any old interaction.

Delete from T_v the closed notch having consecutive vertices
    (-30,98),(-24,104),(-24,105),(-12,128),(-30,128).
Equivalently, delete the part of T_v with x≥−30 and x≤g(y), where g(y)=−24 for y≤105 and g(y)=−24+12(y−105)/23 for 105≤y≤128. Every retained ordinary v point with x<−30 has horizontal gap >64 to F. Retained points on the other side have x>g(y) and y≥98. For y≤105 their squared separation from any point of F is bounded above by 61.5²+16.5²<4096. For 105≤y≤128, the bound (37.5−g(y))²+(y−88.5)² is convex in y, and its two endpoint values are 61.5²+16.5² and 49.5²+39.5², both strictly below 4096. Thus all old v interactions are removed. F is itself much smaller than unit diameter.

The notch is a real positive-width indentation into the left stock body from its upper side, not a recoloring of a seam or deletion of an isolated witness. The previous p cap in this same actual square has x≤−32, and the previous s notch for y≥105 begins at x=y−128, whereas g(y)≤y−129. The cuts are disjoint with margins. Their transformed repeats in the other left stock square share the same margins. The direct published enclosure traversal through this stock square stays at x+y≤65, and inside T_v it also has y−x≥128. Therefore where the traversal sees T_v, it has x≤−31.5 and misses the new cut. The opposite copy of this cut, seen across the rung, stays at x≤−98 and misses the published traversal at x≥−68. No chart collar or shared aperture touches the new cut. Each side notch remains a simple polygonal cap attached to one outer side, disjoint from the other notch and compact interior p cap. As before, detouring in arbitrarily small external collars around these disjoint cuts preserves the connected old scaffold. The new optional v square itself is an isolated addition; it is not claimed to connect to the scaffold. The same color-guided repeat as in the earlier repairs makes the notch and its optional square legitimate in every cell; different squares are also strictly distance-separated (the same-orientation translation steps and nearest opposite x shifts). Assign the open prescriptions and any relevant interior seam points with the same generic-translation periodic compactness argument, not by freezing arbitrary old seam colors.

Therefore retaining the current exterior is provably impossible for the full pocket, but a specific ordinary left body can be redesigned without destroying the enclosure. This locally releases the exhibited obstruction only. It does not certify any global filling of the remaining pocket or any new area-density objective.

Exact arithmetic replay: [verify-stock-trapped-pocket-fixed-exterior.js](verify-stock-trapped-pocket-fixed-exterior.js).
