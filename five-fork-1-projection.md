# Three active edges at order five: sectors and projections

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use one sample terminal as in [binary-component preparation](binary-component-preparation.md), including [ordinary preparation](nonfull-edge-preparation.md). Write Fᵢ for closed supports, S(z) for the list of labels at z, Γ_z for its unit circle. At Y=0 of order five assume the following pairs of its labels active, meaning each occurs as an exact list on an open arc of Γ_Y:

                         12, 23, 45.

Extra active edges are allowed. No assumptions are made on the orders of unit neighbors. A full direction is a limit of normalized nonzero displacements from Y to arbitrarily near points of a given closed hue. A true direction uses the connected component through Y. We call a label attached at Y if this component is nontrivial. We use the [contact tools, §1](equal-four-1-contacts.md), in particular nonstraddling, robust connectedness, and the radial comparison.

## 1. Punctured exclusion of 12 and 23

Fix an interior activation radius for 45. By [active-pair deletion](active-pair-deletion.md), there is a genuine sector of 2 at Y about one perpendicular v to that radius: among 1,2,3 the label 2 is isolated in the robust graph, since 12 and 23 are active. Choose interior activation radii for 12 and 23 not perpendicular to v.

We give the uniform projection argument. At a point z sufficiently near Y retaining any of the three pairs, the pair stays active. Indeed a short arc translated from its activation remains in a ball allowing only that pair. Neither member alone is possible against z. Also for any of these pairs, two sufficiently near points carrying its respective members and having the same projection onto the chosen radius must coincide, by [the projection comparison, §2](active-pair-deletion.md).

If z retains 45 then the entire segment z+sv, 0<s<δ, has just 2, with δ independent of sufficiently small z. Two fixed bracketing positions on the translated 45 arc exclude 4 and 5 by strict straddling for these s. Every list near Y without 45 (neither member present) lies in {2} or in {1,3}: robust connectedness and the local absence of robust 12 and 23 give this dichotomy. It is constant on that segment. At one fixed s, the singleton at sv gives the same singleton at z+sv for sufficiently small z, proving uniformity.

Now if such a z≠Y retains 12 too, apply the projection comparison for 12 with chosen radius n. Either n·z=0, immediately impossible, or from the one of Y,z whose segment points toward the other's projection take the step of length |n·z|/|n·v|. The singleton 2 reached has the same projection as a 1 point, again impossible. The identical argument applies to 23.

A nearby point retaining 12 is high: active pairs are impossible at order two by robust connectedness and at order three by [the prepared triple rule](prepared-triple-rule.md). At order four there cannot be two incident active edges since an activated letter requires robust degree at least two. Thus a site retaining 12 must either have 45 as well or have both 12,23 with order four, both impossible off Y. Likewise for 23. And no nearby punctured site can have 245: it would activate 45 so would need 1 or 3 in addition.

## 2. The projected island argument

We record a local observation used several times. Let z range sufficiently near Y off Y in a closed angular sector, or in the whole punctured disk. Let a be a central letter, absent on the sector boundary rays in the first case. Suppose that at all a points in this region:

* only r,s can accompany a;
* r,s are an active pair at Y and cannot occur together at these a points.

Then if a points approach Y here, there is a nondegenerate compact connected a set through Y within this sector or disk, respectively.

Indeed take the compact a part in a sufficiently small closed truncation, including Y. No component K can miss both Y and the outer circle. Otherwise project K onto an interior activation radius of rs. At each value of this compact interval there is a nonsingleton in K: on that projection line take an extreme point of the slice, which could not be a singleton since an open a ball about it would belong to K. The compact projections of K∩Fᵣ and K∩Fₛ cover the interval. They are disjoint by the projection comparison and the second hypothesis. Thus just one of r,s accompanies a on K. This is impossible by [the binary island patch, §1](binary-sector-extremes.md): take a neighborhood of K missing the tips and cuts and allowing only a and that one companion, then a relatively clopen piece of the compact a part within it containing K and an open patch about that piece with only the companion on its boundary.

The conclusion now follows as in [the sector limit, §2](binary-sector-extremes.md): either a nonzero point belongs to the component of Y already or a Hausdorff limit of components meeting the outer circle suffices.

Apply this to 2 with companions 4,5 using §1. On any open rim arc carrying 2, at each interior radius all its full directions have the same strict sign of projection. Indeed no full direction is tangent, by bracketing points on that arc. True directions exist by §1 and cannot have both signs by nonstraddling. Any opposite full sign would give points in that closed half-sector, with the bounding rays free of 2, so would give an opposite true sign by the observation.

## 3. Both gaps give attached labels

On the 12 and 23 activations the full directions of the other member have sign strictly opposite to that of 2 by [the sign comparison, §1](equal-five-edges-1-rules.md), using its actual component. Thus for i=1,2,3 the smallest closed direction arcs Iᵢ containing their respective full directions have length below 180°, and I₂ misses I₁ and I₃.

Measure angles in degrees from v. Write I₂=[−b,a] with a,b>0 by the genuine sector. Just beyond both ends, on sufficiently small angular intervals inside (a,180°) and (−180°,−b), respectively, only 4,5 are possible as limiting directions. In each interval shortened to a nondegenerate compact subinterval, a sufficiently small punctured sector therefore has just these options. A simultaneous 45 would be active at order two by §1. So each connected sector is a singleton. The two singletons are different: their genuine rays have strictly opposite projections onto the chosen 45 radius perpendicular to v, impossible for one hue by nonstraddling. Name them 4 on the positive-angle side and 5 on the negative-angle side. This choice holds arbitrarily close in angle to each endpoint, by connectedness on shorter intervals, or by nonstraddling against the already obtained opposite hue.

Hence 4 and 5 are attached. On their activation their full directions have strictly opposite signs, by the same sign comparison with both actual components. In particular
                 
                     I₄⊂(0°,180°),   I₅⊂(−180°,0°),

for their smallest closed direction arcs. No sufficiently near punctured point can carry 45. Together with §1 every punctured list near Y is now an independent set of 12,23,45 and has order at most three. Attachment of 1 or 3 has not been assumed or proved.
