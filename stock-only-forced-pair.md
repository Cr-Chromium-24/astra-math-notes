# Three retained stock squares already prevent any gap-only completion

*AI-assisted research note; independently checked, not peer-reviewed.*

Even the rooms and portals are not needed for a forced-hue contradiction. Fix just the ten literal open stock-body boxes below, taken from three completed upper stock transition squares of the K=3 construction: the right and left squares of the even (0,0) joint and the left square of its odd left-rung neighbor (0,1). There is **no** proper six-coloring of the whole plane extending these ten prescriptions. One may discard/recolor every small corner or source chart, every central menu box, every southwest body piece, every room, every core and every corridor, and this particular incompatibility still holds as long as the listed ordinary open patches are retained with their exact labels. It applies equally to the original full-north, room, four-side and later core-rephrased stock variants where these particular boxes are unchanged. This is a finite prescribed-color extension obstruction, not an unconstrained graph or plane six-colorability result.

## Explicit patches in only three stock squares

Use physical scale 64 anchored in the same unrotated base tile as [stock full north junction](stock-full-north-junction.md). Define exact centers a=(-46,168), b=(10,138) in these scaled coordinates. The two columns are OPEN colored witness rectangles (x1,x2)×(y1,y2):

| Hue | Witness for a | Witness for b |
| --- | --- | --- |
| q | (-112,-108)×(180,184) | (-24,-20)×(80,84) |
| r | (-108,-104)×(144,148) | (72,76)×(124,128) |
| s | (-112,-108)×(168,172) | (-4,0)×(72,76) |
| u | (-56,-52)×(104,108) | (-40,-36)×(92,96) |
| v | (-24,-20)×(108,112) | (64,68)×(104,108) |

For a's first three boxes, the physical odd left-rung square of (0,1) is viewed from the local left frame by x=-128+X, y=192−Y (scale 64). This gives respective local ranges (16,20)×(8,12), (20,24)×(44,48), (16,20)×(20,24). These are near-below q, far-above v, near-above s before the left-rung gauge uqvspr, which maps them to q,r,s. Its near-above s box has local physical upward height 64+Y<88, so stays below the later left s-band trim y≥91 in the unrotated local tile. The other two a boxes use the base left frame x=-X,y=64+Y. They are respectively far-below u at (52,56)×(40,44), and far-above v at (20,24)×(44,48).

For b, its q,s,u witnesses are also in that base left frame, at (20,24)×(16,20), (0,4)×(8,12), (36,40)×(28,32): near-below q, near-above s and far-below u, with the s box well below the band trim. Its r,v witnesses are in the base right frame x=64+X,y=64+Y, at (8,12)×(60,64) and (0,4)×(40,44), respectively the actual switched right far-above r and near-above v. Neither approaches the later right near-below q cap cut. All boxes lie off the old chart disks and enlarged near caps, verified by their exact margins. Their literal hues are therefore unaffected by arbitrary old seam choices.

## Two matched disks forced to one hue

The scaled square-distance extrema to the five boxes in q,r,s,u,v order are
    a: [3988,4612], [3764,4420], [3844,4372], [3636,4196], [3620,4276],
    b: [3816,4520], [3944,4552], [3944,4552], [3880,4616], [3816,4520].
The companion [verify stock only forced pair](verify-stock-only-forced-pair.js) replays all frame and squared-distance comparisons. All minima are below (63.5)^2 and all maxima above (64.5)^2, with both thresholds actually straddled within each open rectangle. Consequently each point of the open scaled radius-1/2 disk at either center has a physical unit-distance neighbor on five distinct already prescribed hues. By distance continuity those witnesses are inside the open boxes, not on their boundary. Every point in either disk MUST therefore receive p if colored.

The center separation b−a=(56,−30) differs from the EXACT rational scaled length-64 vector v=(960,−512)/17 by (8,−2)/17. Move a by −(4,−1)/17 and b by +(4,−1)/17 to get centers a',b' with b'−a'=v. Each move has length sqrt(17)/17<1/4 scaled. Thus the two open radius-1/4 scaled disks about the new centers lie inside the earlier forced disks. Translation by v sends each point of the first small disk to a physical unit-distance point of the second. Both must be p so they cannot be simultaneously colored. This proves the obstruction without a numerical-search or a measure hypothesis. For any measurable partially filled open domain retaining these stock prescriptions, the combined uncolored area in these two disjoint physical radius-1/256 disks is at least pi/256^2, by the translation matching. All witness regions lie inside their three stock squares; both target centers and their small shifted disks lie within the same elementary coordinate grid cell (0<s,t<3). The old parity translations and half-turns give the same area/forced-pair obstruction in each elementary cell if all the prescribed stock phases are kept, with the unused hue transported by its gauge.

The earlier ability to rephase cores and close other individual pins is consistent with this theorem. It cannot remove these forced same-hue pairs, because they use no core hue or portal rectangle at all. At least one of the specific ordinary colored stock footprints has to be redesigned before a gap-filling strategy on this family can possibly succeed. This says nothing about the feasibility of doing such a redesign, nor about unrestricted six-colorability.
