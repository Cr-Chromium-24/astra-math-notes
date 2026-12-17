# Pure private vertices and the radial gap to a five-site

Working mathematical manuscript. Hand proof, not peer reviewed.

Use the ordinary sample and (T3),(R) of [radial reflection](three-shared-radial-reflection.md). Suppose some eligible origin exists. For any eligible \(O\) use the wall \(B\) of [the four-site construction](three-shared-four-wall.md), with \(O=0,\ S(O)=ijcd\), sole activation \(ij\), outside labels \(h,g\), and double set \(D=B\cap F_c\cap F_d\). A private vertex is a four-site of \(D\) activating its extras (its pair other than \(cd\)); a shared one activates \(cd\).

**Claim.** One can choose an eligible \(O\) for which no private vertex has extras \(ij\) or \(hg\). We need neither finiteness of \(D\) nor exclusion of mixed private vertices.

We adapt [outer drift](two-shared-outer-drift.md). The crucial estimate is made **before** iterating a walk: the shared neighbor of a pure private site lies farther from this wall origin than any four-site of this wall adjacent to a five-site in \(D\) can lie. We give the argument to specify the scopes and strict comparisons.

## 1. The forbidden interval

At any eligible center \(W\) in this same sample with active pair renamed \(ij\), take two distinct incoming neighbors \(W+n_r\), \(r=1,2\) (list \(cdhg\), sole activation \(cd\)). By [eligible sites, §§1,3](three-shared-eligible-sites.md), the directions have projective separation strictly between 0 and 60 degrees. Write \(n_r=\epsilon_r e_{\phi_r}\) where the lifts \(\phi_r\) have precisely that separation. On each incoming neighbor's circle near \(W\), \(i,j\) occur on opposite short punctured sides. An interior activation radius sufficiently near \(R_{60}n_1\) has the same strict sign of projection on \(Je_{\phi_1},Je_{\phi_2}\), where \(J\) is positive quarter-turn. Such radii exist by the common tips of the incoming edge. Thus the actual \(i\) arms have tangent directions either both \(Je_{\phi_r}\) or both their negatives, by the opposite activation signs. A unit witness whose radius lies projectively strictly between the lifts would straddle these arms, impossible. The open shorter projective interval between the two incoming directions is therefore forbidden for **either** \(i\) or \(j\).

Let \(A\) be the supremum of the projective separations of pairs of incoming neighbors over all eligible sites with any letter names. Thus \(0<A\le60\). Choose \(O\) with such a pair of separation \(a>A-1\); let \(I\) be its open forbidden projective interval. Fix that wall.

## 2. The detour source

Let \(v\in D\) be a four-site with extras \(ij\). On each double neighbor's circle near \(v\), \(i,j\) cover. Indeed a four-neighbor has list \(cdhg\) by radial reflection §2, and use (R). A five-neighbor would omit one of \(i,j\) by (T3), and this missing label passes through \(v\) there by radial reflection §1.

In the representation \(v=x+y\) supplied by the four-site construction, a source supplying \(P\) cannot be an actual \(P\) source. If \(x\) were such, it would be low, and \(x,y\) distinct nonparallel since coincidence requires a high detour. Choose a double neighbor \(b\) of \(v\) not collinear with \(v,x\): there are at least two neighbors and neither can be \(x\). For \(x'\to x\) interior to exact \(ij\) arcs on \(\Gamma_O\), the circles \(\Gamma_{x'},\Gamma_b\) intersect near \(v\) by transversality. Their intersection there has \(i\) or \(j\) by the cover, impossible by transverse exclusion at \(x'\) (the limiting radii \(x,y\) are nonparallel).

Thus a detour source \(x\) is required. It has list \(ijhg\) activating \(hg\); the [local pure test](three-shared-local-pure.md) on \(x,v\) forces \(v\) to activate \(ij\). Here and below each such two-shared edge has low common tips by the [triangle test](three-shared-five-triangle.md), and both unique activations have low closures of exact intervals by (R). This proves that a shared vertex cannot have extras \(ij\), hence no private vertex can have extras \(hg\) by radial reflection §2.

Suppose now some private vertex \(w\) has extras \(ij\). It is eligible, and \(w=x+y\) with \(x\) outgoing both from \(O\) and from \(w\). Thus \(O,w\) are incoming neighbors of \(x\). Opposite radial roles of \(ij\) at each of \(O,w\) toward their common witness \(x\), given by eligible sites §3, pin all nearby \(ij\) doubles to both \(\Gamma_O,\Gamma_w\), hence isolate \(x\) among them. This works even for tangent circles. In particular \(ij\) is nonrobust at \(x\), and a punctured neighborhood of \(x\) also has no \(hg\) double: activation persistence would force order four and hence \(ij\). On \(\Gamma_O\) near \(x\), \(h,g\) cover by (R), so each punctured side carries one fixed label; they must differ because activation supplies transverse witnesses. Thus \(x\) itself is eligible.

The smaller angle \(u\) between \(x,y\) is in \([0,120]\) by the lift. The two incoming directions at \(x\) are \(-x,y\), with ordinary angle \(180-u\). The projective test excludes 180 and the closed range \([60,120]\). Hence
\[
              0<u<60,\quad u\le A,\quad |w|=2\cos(u/2)>\sqrt3 .
\]
All four bearings
\[
                   \arg x\pm120,\qquad \arg y\pm60
\]
are limits of exact activation radii at **both** \(O\) and \(w\). Indeed the two incoming edges supply exact \(hg\) intervals at \(x\) approaching the indicated tips, and each such interval translates to \(ij\) on both centers' circles by the local pure test §1. Thus these bearings, modulo 180, avoid \(I\) and every open forbidden interval at \(w\).

## 3. The radial gap

Take any neighbor \(z\in D\) of \(w\) and a second neighbor in \(D\) on the other open side of \(Ow\). Both are shared four-sites with extras \(hg\) by radial reflection §2. No unit comparison is on the radial line. Keeping the **same origin** \(O\), use orthogonal coordinates, reflecting if necessary, with \(x=e_0,\ y=e_u\). Write \(t=u/2,\ r=|w|=2\cos t\). The directions from \(w\) to the two neighbors can be written \(e_{180+\phi_-}, e_{180+\phi_+}\), where
\[
                   t-90<\phi_-<t<\phi_+<t+90 .
\]
Indeed each step points strictly inward as \(r^2+1>4\) and its endpoint has radius at most two. The lower radius bound one gives \(\cos(\phi_\pm-t)\le r/2=\cos t\), so \(\phi_-\le0,\ \phi_+\ge u\). Equality in the latter would make the neighbor \(x\), which lacks \(cd\).

By §1 the difference \(\phi_+-\phi_-\) is below 60 or above 120. Below 60 the open forbidden interval contains \(u\), since \(\phi_+>u>0\), contrary to the witness \(x\) of \(ij\) at \(w\). Above 120 the forbidden interval is
\[
                      (\phi_+,180+\phi_-).
\]
The left endpoint is below 120, and the right above \(60+u\) since \(t<30\). But \(120\) and \(60+u\) are activation limits from §2. The right endpoint cannot equal 120 either, since the actual neighbor in this direction lacks \(ij\). Nor can \(\phi_+=60+u\): this would put a common \(ij\) witness at the antipode of the second incoming neighbor about \(w\). Both \(i,j\) arms on that neighbor's circle through \(w\) are strictly farther from the antipode than one off \(w\), by external tangency. But one of these letters has a strict inward comparison toward that witness from \(w\), by transverse arms on the other incoming circle (eligible sites §3). This contradicts nonstraddling. Consequently
\[
                 \phi_-<-60,\qquad \phi_+>60+u.
\]
Both steps turn by more than \(60+t\) from the inward radius. In particular, for \(s=|z|\),
\[
             s^2>r^2+1-2r\cos(60+t)=2+2\cos(60-u)>3 .
\]
Equivalently \(s=2\cos(v/2)\) with \(u+v<60\), taking \(0\le v\le120\).

This is the estimate about the original wall origin. By radial reflection §2, **\(z\) has no five-neighbor in \(D\)**: that would give \(s^2\le3/2\). Each of its double neighbors is thus a private four-site with extras \(ij\), so the same argument applies there. No such propagation was assumed in obtaining the estimate.

We also have \(A\ge20\). This follows at \(x\) if \(u\ge20\). Otherwise for both steps the upper annular bound gives
\[
      \cos(\phi_\pm-t)\ge (r^2-3)/(2r)
        =(2\cos u-1)/(4\cos t)>1/5>\sin 10,
\]
using \(\cos20>9/10\) and the elementary radian bounds. The angles to the inward radius are both below 80, so the projective separation at \(w\) exceeds 20.

## 4. Compact drift

Consider all ordered unit edges \((w,z)\) of \(D\) with \(w\) a private four-site of extras \(ij\). Their set is compact. Indeed their limits in the compact product still have radii at least \(\sqrt3\), so neither end can have order five by radial reflection (the other would have order four with radius at most \(\sqrt{3/2}\)); and order six is impossible by (T3). Thus the limits have the same exact four-lists. The first end is still private by §2.

For every such edge the smaller positive angular increment \(\Delta\) about \(O\) satisfies
\[
                        28.5<\Delta<30 .
\]
In fact \(\cos\Delta=(r^2+s^2-1)/(2rs)\) is strictly increasing in each radius on \((\sqrt3,2]^2\). At \(r=s=2\) the angle is \(2\arcsin(1/4)>28.5\) degrees. At fixed \(r=2\cos(u/2)\) the smaller comparison value \(s_0=2\cos((60-u)/2)<s\) gives angle 30, proving the upper bound. By compactness that strict upper bound has uniform slack.

On the other hand some fixed open projective interval of length greater than 9 misses the bearings of **all** such \(w\). Indeed for \(m=\arg w\) in the original coordinates, §2 gives that \(m+60\pm u/2\) both avoid \(I\) projectively. In coordinates with \(I=(0,a)\), if \(m+60\) belongs to \(I\) it must therefore have coordinate between \(a-u/2\) and \(u/2\). Thus the interval from 0 to \(a-A/2\), of length greater than \(A/2-1\ge9\), is forbidden to \(m+60\).

Start at the supposed private \(w\) and repeatedly take a double neighbor on the positive angular side. By §3 and radial reflection, every step is one of the compact family of edges in either order, and every sixth vertex is again private with extras \(ij\). In six steps the lifted bearing increases by strictly between 171 and 180 degrees. Modulo 180, subtracting 180 at each six-step block gives a decreasing lift with decrements below 9 and uniformly bounded away from zero. It cannot skip the fixed forbidden interval in every period. This contradiction proves the claim.