# A midpoint obstruction in a two-by-two cell

Working mathematical manuscript. Hand proof, not peer reviewed.

Use [the close-cell setting](two-shared-close-cell.md). At a dual pole put the origin, and take complementary classes of partnered low primary boundary points
\[
                    p,p':12k,\qquad q,q':34m .
\]
Regard all four as unit vectors. Suppose that \(p,p'\) differ in effective sign and have projective separation at most 60 degrees. No separation or effective-sign hypothesis is placed on \(q,q'\).

**Claim.** The projective angle between \(p+p'\) and \(q-q'\) is strictly greater than 60 degrees. Equivalently the midpoint directions of the shorter arcs for \(p,p'\) and \(q,-q'\), taken modulo 180 degrees, differ by more than 60 degrees.

Indeed the one-direction calculation of [the close-cell proof](two-shared-close-cell.md) applies. Its §1 gives the two differences of selected private colors for fixed q and for fixed \(q'\), respectively, using just the opposite effective signs at \(p,p'\). Section 2 makes the two new intersections
\[
                            W=p+p'+q,\qquad W'=p+p'+q'
\]
low: this uses only the projective separation bound on \(p,p'\), not the other axis. The count in §3 therefore forces both W and \(W'\) to be robust triples of type \(12k\), each different from p and \(p'\), and different from one another. In particular q already has three partners \(p,p',W\), and \(q'\) has \(p,p',W'\). By the [three-partner bound](equal-four-1-contacts.md) we must have
\[
               |p+p'-(q-q')|\ge2,\qquad |p+p'+(q-q')|\ge2 .
\]
The distances here are positive because the triple types differ.

Both vectors in the claim have length strictly between 0 and 2 by distinctness of the four projective bearings. If their projective angle were at most 60 degrees, choose a sign on the second vector to make their ordinary angle at most 60. For lengths \(r\ge s>0\) the squared difference would then be at most \(r^2+s^2-rs\le r^2<4\), a contradiction.

*Independently checked AI-assisted working proof; not peer reviewed.*
