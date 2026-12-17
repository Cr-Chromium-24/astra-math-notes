# From two intersecting triples to a genuine three-pair junction

Use six disjoint open hues with dense union in the plane, each avoiding unit distance. Lists are taken in their closed supports. A witness for a label at x is a point of its closed support at unit distance from x. Write \(\Gamma_x\) for the unit circle about x. An exact-pair arc has exactly the indicated list throughout. A pair is robust at x if a nondegenerate compact connected set common to the two closed hues occurs in every neighborhood of x.

## 1. A one-sided assertion

Suppose
\[
        S(O)=ijcd,\qquad S(Q)=cdh,\qquad Q,P,R\in\Gamma_O .
\]
Use distinct labels i,j,c,d,h,g. The three radii from O are pairwise nonparallel. Set
\[
        D=Q+P-O,\qquad E=Q+R-O .
\]
Suppose \(\Gamma_P\) is covered by c,d,h near O and D and \(\Gamma_R\) likewise near O and E. Coverage only means one or more of those labels at every indicated point. Finally assume h at Q has a witness. No list or contact assumption at P,R is needed beyond the stated covers.

**Claim.** Up to exchanging c,d, the exact restrictions of the lists at \(O,D,E\) to c,d,h are cd, ch, dh respectively. There are exact cd, ch, dh arcs arbitrarily close to Q on the three respective circles \(\Gamma_O,\Gamma_D,\Gamma_E\). In particular Q has all three robust edges. This assertion alone need not assert that the arcs reach Q.

We use the elementary nonstraddling and pinning comparison of the semicircle lemma, §1. In particular if a transverse intersection z of \(\Gamma_Q,\Gamma_P\) has a two-label coverage on \(\Gamma_P\) near z, then subarcs common to those two labels tending to Q cannot all belong to one fixed unit circle of center different from z. Indeed projection of each sufficiently short common subarc by unit circles to the indicated neighborhood on \(\Gamma_P\) must be constant. Otherwise a point strictly between two projection values would strictly straddle unit distance to their preimages, excluding both labels. The projection center must therefore equal the fixed circle center, whereas its limit is z. We will also use that no singleton at unit distance from a closed point of its hue is possible.

**The first pair.** If there are no open h-free gaps of \(\Gamma_O\) arbitrarily close to Q, h is through this circle about Q. Thus D lacks h by transversality. The c,d coverage of \(\Gamma_P\) near D requires both labels at D: either alone would be through against Q. On \(\Gamma_D\) near Q, h-free gaps would now be exact cd arcs, contrary to pinning at O using \(\Gamma_P\). So h is through on \(\Gamma_D\) at Q as well. A witness for h must be collinear with Q and each of O,D by transverse exclusion, impossible. Thus there are h-free open gaps arbitrarily close to Q on \(\Gamma_O\), and these are exact cd arcs since O carries both.

**The second and third pairs.** By pinning with these arcs, both D,E retain h. Each carries at least one binary c or d by transversality and its local cdh cover. Neither carries both binaries. Indeed if D did, take genuine h points approaching E and intersect their unit circles transversely with \(\Gamma_D\) near Q. The intersections have open relative neighborhoods without h. Both c,d would be compulsory there, contradicting pinning at O. Likewise for E.

If D retains c,h, approach O by genuine d points and intersect their unit circles with \(\Gamma_D\) near Q. The resulting d-free subarcs are exact ch arcs. If E also retained just c,h among the triple, these arcs would contradict pinning at E using the local ch coverage of \(\Gamma_R\). Thus E retains d,h, and the same proof supplies exact dh arcs on \(\Gamma_E\) arbitrarily close to Q. This proves the claim.

## 2. A two-by-two consequence

Now take O as the origin and put
\[
      q=e_\alpha,\quad q'=e_\beta,\quad p=e_A,\quad p'=e_B,\quad
      \alpha<\beta<A<B<\alpha+180 .
\]
Assume \(S(O)=ijcd,\ S(q)=S(q')=cdh,\ S(p)=S(p')=ijg\). At each of the four outer points assume its unit circle is covered by the complementary triple near O and the two translated corners obtained by adding a point of the opposite triple. Assume h has a witness at each q-type point and g at each p-type point.

Then all four outer triples are robust by §1 with roles exchanged as needed. The four translated corners have exactly two labels of each complementary triple. Moreover on \(\Gamma_O\) each q-type point is a genuine switch between cd and h, and each p-type point between ij and g: the stipulated pair is through on one punctured arm and the third label through on the other. Near both q-type points the two binary supports lie on opposite closed radial sides of \(\Gamma_O\), with the same inward binary at both. The analogous statement holds at both p-type points.

For the switch conclusion and opposite radial restrictions at each junction use [the local switch proof](witnessed-cross-local.md). For uniformity, let c be inward at q, d outward. The same radial sides hold near O relative to \(\Gamma_q\). Thus \(\Gamma_p\) near O has c through in direction \(A-90\) and d through in direction \(A+90\), by its local c,d cover there. These directions point respectively toward both q and q' and away from both, giving the uniform roles. Reverse the roles of the groups to get the other assertion, using \(\Gamma_q\) near O this time.

This is a forced-switch statement, not a prescribed order of the switches or an exclusion of all two-by-two families.

---

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Independently checked hand proof; not peer reviewed.
