# Excluding the pure wall component at a near-extremal origin

Working mathematical manuscript. Hand proof, not peer reviewed.

Use [the source alternatives](two-shared-wall-sources.md) in the same prepared sample under (T),(R),(S). If any high edge exists then there is a choice of regular origin O such that **every component of its finite wall graph has mixed extras**: the private vertices carry cdih and the shared vertices cdjg, up to independent exchanges i,j and h,g for each component. Here \(S(O)=ijcd\), O activates ij, and c,d are the wall labels.

The choice of origin matters. We do not bound the winding number of a finite unit cycle or assume a radial parametrization of the wall.

## 1. The angular parameter of the origin

Consider all high-edge endpoints W (in this same sample) having the following properties, after naming \(S(W)=ijcd\) with sole activation ij:

* cd is nonrobust at W;
* there are two distinct incoming neighbors \(Z_r=W+n_r\) (list cdhg, sole activation cd);
* i and j both have nontrivial components through W.

Call these sites eligible. They exist by [private arms](two-shared-wall-arms.md) applied to any first wall. By §1 of that argument the two directions have distinct projective bearings with projective separation strictly below 60 degrees. That proof uses only the incoming edges, active-pair deletion and nonrobustness of cd, not a particular wall. The last part of §3 there shows both private labels have opposite strict signs of projection on any interior ij activation radius and do not coexist near W off W. Therefore each \(\Gamma_{Z_r}\) near W has i,j through on opposite punctured sides by (R). This makes W regular in the source lemma: for any common ij witness, one of these two arc tangents is transverse and supplies the opposite strict comparisons.

For later use the whole open shorter projective interval between the two incoming directions is forbidden to a unit witness of **either** i or j. Indeed lift the directions as \(n_r=\epsilon_r e_{\phi_r}\), with the two \(\phi_r\) in an interval of length below 60, in degrees. Choose an interior ij activation radius sufficiently near \(R_{60}n_1\), available by the incoming-edge rule. Its projections on \(Je_{\phi_1},Je_{\phi_2}\) have the same strict sign. Hence the true i arms on the two circles have limiting bearings both \(Je_{\phi_r}\) or both their negatives, by the activation signs. A witness strictly between the \(\phi_r\) modulo 180 strictly straddles those arms. Apply the same test to j.

Let A be the supremum of the projective separations of pairs of incoming neighbors at all eligible sites. We have \(0<A\le60\). Choose O eligible with a pair of separation \(a>A-1\), and form its wall. Write I for their open forbidden projective interval of length a.

## 2. A hypothetical pure component

If a component is pure, write w for **any** private vertex in it. By the source lemma w has the same four letters and activation as O. It is eligible. It can be written \(w=x+y\) with O at zero, x outgoing from both O and w, and smaller angle \(0<u<60\) between the two unit summands. Also x is eligible, now with active pair hg and remaining pair ij. Indeed the source proof pins all nearby ij doubles at x to both \(\Gamma_O,\Gamma_w\), hence isolates x among them. Every sufficiently close hg double is high, hence also carries ij, by activation persistence and the prepared triple rule. Thus on \(\Gamma_O\) near x the hg cover from (R) gives actual opposite arms: a constant through label on both sides would contradict its nonparallel activation witnesses. O and w are two incoming neighbors of x with projective separation u. In particular \(u\le A\).

All four bearings
\[
              \arg x\pm120,\qquad \arg y\pm60
\]
are limits of exact active intervals at **both** O and w. In fact the common tips of x with O and with w supply these hg intervals at x, and [private translation](two-shared-private-pairs.md) sends each interval to both centers. Thus these four bearings, reduced modulo 180, avoid I, and also avoid the open forbidden intervals at w.

Fix a neighbor z of w in the component, and any neighbor of w on the other open radial side. Use local orthogonal coordinates, reflecting if necessary, with \(x=e_0,\ y=e_u\). Put \(t=u/2,\ r=|w|=2\cos t>\sqrt3\). Write the directions to the two chosen neighbors as \(e_{180+\phi_-}, e_{180+\phi_+}\) with
\[
               t-90<\phi_-<t<\phi_+<t+90 .
\]
Indeed each step points strictly toward the origin because its endpoint is within radius two. The lower annular bound one gives \(\cos(\phi_\pm-t)\le r/2=\cos t\), so \(\phi_-\le0\) and \(\phi_+\ge u\). Equality in the latter would make that neighbor x, which lacks cd.

The difference \(\phi_+-\phi_-\) is either below 60 or above 120 by the incoming projective test. In the first case the shorter interval contains u, forbidden because x is an ij witness of w of bearing \(180+u\). In the second the forbidden interval is
\[
                         (\phi_+,180+\phi_-).
\]
Its left endpoint is below 120 and its right endpoint above \(60+u\), since \(t<30\). But \(120\) and \(60+u\) are the activation limits from above. Neither can be an endpoint here either: 120 is the actual bearing \(180+\phi_-\) if equality holds, and \(60+u\) is antipodal to the second incoming direction if it equals \(\phi_+\). For the antipodal case, on the circle of that incoming neighbor through w both i,j arms give strict **farther** comparisons to the antipode (the two closed unit disks are externally tangent). This contradicts the strict opposite roles of a common ij witness there. At the incoming direction itself both i,j are absent. Hence
\[
                      \phi_-<-60,\qquad \phi_+>60+u .
\]
Each step turns more than \(60+t\) from the inward radius. Consequently
\[
 |z|^2 > r^2+1-2r\cos(60+t)=2+2\cos(60-u).
\]
If \(s=|z|=2\cos(v/2)\) with \(v\in[0,120]\), this says \(u+v<60\). In particular **all** vertices in this component lie outside radius \(\sqrt3\).

We also have \(A\ge20\). If \(u\ge20\) this follows at x. Otherwise for both steps the radius-two upper bound gives
\[
 \cos(\phi_\pm-t)\ \ge\ (r^2-3)/(2r)
       =(2\cos u-1)/(4\cos t)>1/5>\sin 10 .
\]
Here \(\cos20>9/10\), e.g. by \(1-\theta^2/2\) in radians. Thus both angles to the inward radius are below 80, so the shorter projective separation of these two neighbors at w exceeds 20.

## 3. A forbidden interval and a small drift

For each edge of the pure component its positive smaller angular increment about O satisfies
\[
                           28.5<\Delta<30 .
\]
Indeed
\(\cos\Delta=(r^2+s^2-1)/(2rs)\) is strictly increasing in either radius in \((\sqrt3,2]\), by differentiation. At \(r=s=2\) the angle is \(2\arcsin(1/4)>28.5\), since \(14.25\pi/180<1/4\). For fixed r put \(s_0=2\cos((60-u)/2)<s\); at \(s_0\) the formula gives angle 30, proving the strict upper bound.

On the other hand a fixed projective interval of length greater than 9 misses the bearings of **all private vertices**. To see this, for each w write \(m=\arg w\) in the original coordinates, so \(\arg x,\arg y=m\pm u/2\) in some order. By §2 both
\[
                            m+60\pm u/2
\]
avoid I projectively (the four bearings there supply both 60-shifts modulo 180). In coordinates on I from 0 to a, a point \(m+60\) lying in I with both these offsets outside must have coordinate between \(a-u/2\) and \(u/2\). No wraparound is involved since \(a\le60,\ u<60\). In particular the interval from 0 to \(a-A/2\), of length greater than \(A/2-1\ge9\), is forbidden to \(m+60\).

Every vertex has a neighbor on its positive open radial side. Repeatedly choosing such a neighbor gives a periodic forward cycle after deleting a prefix, by finiteness. Start at one of its private vertices and follow every sixth step. These sites are private by bipartition. Their lifted bearings increase by strictly between 171 and 180 each time. Modulo 180 this is a strictly negative drift of magnitude below 9. Repeating the cycle gives a decreasing lift unbounded below (there are only finitely many increments), which cannot skip a fixed open interval of length greater than 9 modulo 180. Contradiction.

The mixed components and the assumptions (R),(S) are not excluded by this argument.

---

Prepared with GPT-6.3 Astra Persistent. Independently checked hand proof; not peer reviewed.
