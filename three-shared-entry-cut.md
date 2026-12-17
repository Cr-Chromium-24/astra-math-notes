# Mixed and pure wall tests with real high primaries

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof, not peer reviewed.

Assume the single ordinary terminal sample with (T3),(R3) of [local triangles](three-shared-local-triangles.md) ([emitter qualification](three-shared-local-triangles-errata.md)). Thus at most three letters are shared on high edges; on those sharing three, neither direction has approaching exact intervals of central pairs. We use [local passage](three-shared-local-passage.md), [no dual](three-shared-local-no-dual.md), [incoming directions](three-shared-incoming-tips.md) and [sourced walls with entry](three-shared-entry-walls.md).

Suppose a high edge exists. By the last reference there is an eligible pair of directions. Take the supremum \(A\) of the shorter projective separations of all eligible pairs in this sample, with any naming of letters. Then \(0<A\le60\) in degrees by incoming directions §2. Take a pair at \(O\) of separation \(a>A-1\) and call its forbidden open projective interval \(I\). Use the sourced wall **constructed in §§2–3 of that last reference** at this \(O=0\) of list \(ijcd\) and sole activation \(ij\), with exterior letters \(h,g\). In particular there is no unit comparison on the same radial line, and the two-source rules hold. Write \(D\) for its set of \(cd\) doubles.

**Claim.** No private vertex of \(D\) exists. This contradicts incoming directions §1. We verify the replacements in the two wall cuts; in particular we need neither the finiteness of the double set nor the absence of high triangles.

## 1. Mixed vertices

The [mixed vertex argument](three-shared-mixed-wall.md) holds for this wall (and here for any eligible origin with its constructed wall). Indeed if a private \(w\) has extras \(ih\), every double neighbor \(z\in D\) has list \(cdjg\) activating \(cd\). A high common unit neighbor \(b\) of \(O,z\) would share exactly two letters with \(O\) by eligibility. It cannot share three with \(z\) either: its missing letter at \(z\) would be an extra, since active labels cannot be missing by local passage. The source witness of that extra on \(\Gamma_O\) gives the impossible \(|b|^2=2|z|^2+1\).

For the resulting two-shared comparisons at \(b\) use local triangles §3 on each. Both centers have unique activations. A mixed edge always has both common tips low: a high tip would give a cyclic triangle of pure edges. Hence the mixed activations use the same shared letter by the low-tip lists. For \(b=ijhg\) its activation \(hg\) from the edge to \(O\) is mixed on the edge to \(z\), whereas \(z\) activates privately. For \(b=cihg\) or \(dihg\) the edge to \(O\) requires its activation to be \(i\) with \(h\) or \(g\), while the edge to \(z\) requires it to contain \(c\) or \(d\), respectively. Thus all common neighbors are low.

As a consequence the sources \(x,y\) of \(z\) and nearby summands are low, with no detours, coincidences or high \(P\). Section 2 of the mixed vertex argument gives the exact \(ijh\) source \(x\), the other source \(y\) retaining \(hg\), and the stated product constraint with \(j,g\). The required \(j,g\) cover of \(\Gamma_w\) near \(z\) follows from **nonrobustness of \(cd\) at \(z\)**: no \(cd\)-only list is possible against \(w\). Thus §3 there, the rectangle and [zero-component crossing](zero-component-crossing.md) give the contradiction.

## 2. Pure sources

Use [the pure radial-gap proof](three-shared-pure-gap.md) with eligible **pairs** as selected in the opening paragraph. Its forbidden intervals now come from incoming directions §3. Every pair of different double neighbors of a private vertex in \(D\) is eligible; we do not take suprema over arbitrary directions at an unqualified site.

At a four-site \(v\in D\) with extras \(ij\), the same nonrobustness observation gives the \(i,j\) cover on each double neighbor's circle near \(v\), whether the neighbor has four or five labels. A **low** actual \(P\) source \(x\) of \(v=x+y\) is impossible by the intersection argument of the radial-gap proof §2: coincidence would require a high source, and among the double neighbors of \(v\) at least one is noncollinear with \(v,x\) since \(x\) is low. Thus a source \(x\) supplying \(P\) is either a detour limit or an actual high \(P\) point. Either belongs to \(U\) with list \(ijhg\) activating \(hg\). On \(v,x\) local triangles §3 forces \(v\) to activate \(ij\), since \(x\) activates privately. Thus there is no shared four-site of \(D\) with extras \(ij\), hence no private one with extras \(hg\) by incoming directions §1.

Suppose a private \(w\) with extras \(ij\) exists. Both \(O,w\) are eligible; in the expression \(w=x+y\) just obtained they are incoming neighbors of \(x\). Their opposite radial restrictions pin nearby planar \(ij\) doubles to \(\Gamma_O\cap\Gamma_w\), isolating \(x\) among such doubles, also in the tangent case. Thus \(ij\) is nonrobust at \(x\), and this pair of incoming directions at \(x\) is eligible by the isolated clause. For \(u\in[0,120]\) the smaller angle between \(x,y\), the angle at \(x\) is \(180-u\); the high-tip comparison of incoming directions §2 gives
\[
                    0<u<60,\qquad u\le A,\qquad |w|>\sqrt3 .
\]
The last statement uses the original origin \(O\).

## 3. Which transferred bearings require both labels?

For a unit vector \(b\) of any of the four bearings
\[
                         \arg x\pm120,\qquad \arg y\pm60
\]
the point \(p=x+b\) is a common unit neighbor of \(x\) with \(O\) or with \(w\), respectively. At \(V+b\) for \(V=O,w\) we have **at least one** of \(i,j\), and **both** when \(p\) is the common neighbor with \(V\).

Indeed at a low \(p\) there are cofinal exact \(hg\) intervals on \(\Gamma_x\); their translation to both centers gives \(ij\) by local triangles §§2–3. At a high \(p\) the cyclic triangle gives \(cdhg\) with sole activation \(cd\). If \(V+b\) lacked both \(i,j\), a central-only interval on \(\Gamma_p\) there would force \(cd\) through, impossible against \(V\) by transversality: \(b\) is nonparallel to \(x-V\) by the displayed bearings and \(0<u<60\). If \(p\) is adjacent to \(V\), the edge \(p,V\) goes from shared to private. Then \(V+b\) is the other common unit neighbor of \(V,p\) besides \(x\), carrying both \(i,j\) by the directed low-tip test or a cyclic high triangle. This verifies the four-bearing test without assuming the tips low.

## 4. Same-origin gap and turn

Apply §§3–4 of the radial-gap proof. Specifically, at \(w\) choose any double neighbor \(z\in D\) and another on the opposite open radial side. Use the coordinates \(x=e_0,y=e_u\) there, still centered at \(O\), and \(t=u/2\). The directions \(e_{180+\phi_\pm}\) to these neighbors satisfy \(\phi_-\le0,\ \phi_+>u\). The forbidden interval at \(w\) excludes difference below 60 by the \(ij\) witness \(x\), so the difference exceeds 120. For the resulting forbidden interval \((\phi_+,180+\phi_-)\), the bearings \(120,60+u\) are excluded by §3. At equality \(180+\phi_-=120\) the actual neighbor would carry at least one of \(i,j\), impossible. At equality \(\phi_+=60+u\) its antipode about \(w\) would carry **both** by §3 for \(V=w\). This is precisely where the simultaneous witness is required: both arms on the incoming circle are strictly exterior to the antipodal disk off \(w\), but one has a strict inward comparison to the antipode on the other incoming circle by incoming directions §3. Thus \(\phi_-<-60,\ \phi_+>60+u\), and the same radial calculation gives
\[
             |z|^2>2+2\cos(60-u)>3 .
\]
So \(z\) cannot have any five-neighbor in \(D\) by incoming directions §1, and all its double neighbors are private four-sites with extras \(ij\). This propagation comes **after** the strict gap.

The \(A\ge20\) estimate of the radial-gap proof uses eligible pairs at \(x\) or \(w\) only. For compactness of the ordered edges \(w,z\), the same limiting radii and five-neighbor bound still apply, and the first end of every such limit is private by §2 here. Thus the angular increments are in \((28.5,30)\), with uniform slack below 30 even under accumulation. For \(m=\arg w\) in the original coordinates, \(m+60\pm u/2\) avoid \(I\) modulo 180 by §3 at \(O\), as only one witness is required there. Therefore §4 of the radial-gap proof still gives an open forbidden interval for \(m+60\) of length greater than 9 by \(a>A-1,\ A\ge20,\ u\le A\). Six positive steps at a time advance by strictly between 171 and 180 degrees, uniformly below 180. The resulting decreasing projective lift cannot skip that interval in every period. This excludes the final pure private vertex and proves the claim.