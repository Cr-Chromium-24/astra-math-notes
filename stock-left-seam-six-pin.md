# One literal left seam still forces an entire forbidden square after the right-side repair

*AI-assisted research note; independently checked, not peer-reviewed.*

Preserve JUST the two ordinary completed north-left stock bodies on one rung, with any of the usual whole-chart matched left-rung phases using the invisible seam switch. These pieces alone prohibit extension to a plane six-coloring. They force every point of one physical open square of side 3/32 to have no available hue. In the original uniform spacing-three brick and the all-cell matched-pair repair, these pieces survive literally, so the forbidden square occurs in every elementary cell by the usual translations and half-turn. It has area 9/1024 per cell, is disjoint from both formerly obstructed disks now actually colored, and does not rely on anything in the reworked right stock half or in new attachments. This is a particularly small stock-prescription obstruction, not a statement about arbitrary six-colorings or left seams without the invisible switch.

## Explicit six-neighbor certificate

Use scale-64 PHYSICAL coordinates, base even joint (0,0), neighbor odd joint (0,1). For each point in
    F=(-27,-21)×(166,172)
the following six vectors, all of scaled length 64, translate it into six monochromatic ordinary stock regions. The table lists a vector as 64·(a,b)/d, and the colors are those of the uniform old design:
    Hue   (a,b,d)          Stock body / ordinary role
      p   (-195,-28,197)   odd left, far-below
      q   (-63,16,65)      odd left, near-below
      r   (-231,-160,281)  odd left, far-above
      s   (60,-221,229)    base left, near-above
      u   (-104,-153,185)  base left, far-below
      v   (-32,-255,257)   base left, far-above

For each triple a²+b²=d² exactly. Convert shifted centers to the base body's local coordinates X=−x,Y=y−64 or the odd body X=128+x,Y=192−y. These two isometries preserve the scaled radius-3 open coordinate square. A whole translated square is strictly interior to an ordinary color role if its local center has distance >3 from all four sides of (0,64)^2 and both role sign tests for X−Y and X+Y−64 hold with magnitude >6. To avoid any stock disk or cap override we conservatively require the entire square to avoid the square of coordinate radius 6 about (0,0), and radius 1 about each of (64,0),(0,64),(64,64). These are overestimates for every actual local near or remote chart (including the upper R/L cap of maximum physical radius 89/1000 at the near point). The companion [verify stock left seam six pin](verify-stock-left-seam-six-pin.js) verifies all tests by clearing d to integer numerators. Thus the certificate uses full open regions, not isolated exactly chosen witnesses.

The same six translations work with any optional far switch at the two left endpoints provided the invisible seam transposition was applied. Indeed in p,q,r,s,u,v order let T=(r s), X=(q v), f=(r u)(s v), H=rvpusq, and from base to odd take transport fT^α H X T^βf^-1. The actual body sequence of the odd neighbor in its near-below, near-above, far-below, far-above positions is q,s,p,r after this transport, independently of α,β (compute from its pretransport sequence q,s,u,v or q,s,v,u). At the base, the far switch only exchanges the two far colors u,v; its near-above is still s. So the six translated squares still exhibit six distinct hues under all four legitimate label choices. This conditional statement does not need any other seam, any face classification or any periodicity.

For the repaired uniform periodic scaffold of [stock all cell pin escape](stock-all-cell-pin-escape.md), only the literal right body was trimmed. The two supporting left stock squares are untouched by every repeat of those cuts (distinct actual middle arm squares have disjoint interiors). The forbidden square lies in the same elementary cell as the two old repaired disks but disjoint from both: its x interval is (-27,-21), whereas their neighborhoods are near x=-46 and x=10 at this scale. Its shape is carried by the old quarter-cell symmetries stated in the repair; after each translation or half-turn it remains forbidden by the same proof with the actual color gauge. It already misses all new boxes directly. Per elementary cell this one obstruction forces at least (6/64)^2=9/1024 actual omitted physical area, irrespective of how anyone assigns the remaining gaps while keeping the two left stock bodies. The quantities are local and not an estimate for arbitrary whole-plane coloring methods.

Consequently genuine right-body redesign succeeds at the old matched-pair test but cannot complete the uniform scaffold. At least one literal left ordinary footprint, or the invisible phase on its seam, must also change. No inference is made about coherent variants with no such invisible left seam, or about independently redesigned left shapes.
