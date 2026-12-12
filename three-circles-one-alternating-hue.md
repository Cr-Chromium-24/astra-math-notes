# An equilateral triple of unit circles cannot alternate even one common hue

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

Write $u_t=(\cos t,\sin t)$, $\kappa=\pi/3$, and let $F$ be the closure of a genuine fine open $O$ avoiding unit distances. The proper weak setting suffices: no point of $O$ can be unit from any point of $F$, by translating the former along a sequence of genuine approximations to the latter.

**Theorem.** Let $p,q,r$ form an equilateral triangle of side $\sqrt3$. On each unit circle $i+u_t$, $i\in\{p,q,r\}$, suppose there is a dense open set $D_i$ of angular parameters, invariant under $t\mapsto t+\kappa$, and a locally constant function $h_i:D_i\to\{0,1\}$ such that
$
 h_i(t+\kappa)=1-h_i(t),\qquad
 h_i(t)=1 \ \Longrightarrow\ i+u_t\in F .
$
Then a contradiction follows. In particular the 0 classes may have no common label whatsoever, even pairwise across circles.

It is enough to have these requirements on dense open chart sets wherever both angular sites are charted: take the finite intersection of those sets and their shifts by $j\kappa$, $0\le j<6$. By intersecting across the three circles too we use a **common** invariant dense open $D$. For a concrete list test, at each center let the dense angular alphabet split into two parts, one consisting of lists that contain a fixed hue shared by all three centers, the other a pairwise intersecting family that may vary with the center. On any such circle neighboring chart sites must have opposite parts, by the same-hue arc argument below.

## Proof

1. **A transverse contact cannot read 1 at both ends.** At a generic 1-site a short arc lies in $F$. If the other site belongs to $F$ and is at unit distance transversely to the arc, approximate that point by genuine points in $O$. Nearby brackets on the arc at distances respectively less and greater than 1 persist; the intermediate value theorem contradicts genuine-to-closed noncontact. Here and below a generic site means a parameter in $D$; transversality at a site means its circle tangent has nonzero scalar product with the joining vector. The same argument applies to each hue of a closed support list.

2. **The two target phases must coincide.** In oriented coordinates take $p=0,\ q=(\sqrt3,0),\ r=R_\kappa q$, exchanging the two targets if needed. A transverse unit contact
$
                p+u_t,\quad q+u_s
$
rotates about $p$ to a transverse unit contact
$
                p+u_{t+\kappa},\quad r+u_{s+\kappa}.
$
If $t,s\in D$, then $h_q(s)=1,\ h_r(s)=0$ would force both $h_p(t)$ and $h_p(t+\kappa)$ to be 0. Thus $h_q(s)\le h_r(s)$.

This inequality holds on $D\cap I$ for the whole open half-circle $I=(\pi/2,3\pi/2)$. Indeed there $0<|q+u_s|<2$, so the target site admits two unit contacts with the first circle, and neither has a tangency at the first circle (such a tangency requires the target site to be $0$ or $2u_t$). A tangency at the second circle would require $u_t=q$ or $u_t=q+2u_s$; the first is impossible and the second requires $\cos s=-\sqrt3/2$, a finite exception. Away from those exceptions either contact branch is locally a diffeomorphism $s\mapsto t$, by the two nonzero partial derivatives of the unit equation. Any violation of the inequality would persist on an open interval in $D\cap I$; within that interval one can avoid the exceptions and take $t\in D$ by density, a contradiction.

For $s\in D\cap(\pi/2,3\pi/2-\kappa)$, apply the inequality also at $s+\kappa$. Alternation gives its reverse at $s$. This equality interval has length $2\kappa$, so its translates by multiples of $\kappa$ cover the angular circle. Therefore $h_q=h_r$ everywhere on $D$.

3. **Two-sided transport.** Every transverse unit contact between $p+u_t,q+u_s$ with $t,s\in D$ now reads opposite bits. The pair $11$ is excluded by step 1, and $00$ would rotate to $11$ between the first and third circles by step 2. Same-circle chords of length one also read opposite bits, by alternation.

On each of the first two circles let $C_i^b$ be the relative closure of the open  $b$-set in $D$, for $b=0,1$. These two closed sets cover the angular circle. Give the two exclusive parts phases $-1,+1$ respectively, and the overlap phase zero. The exclusive parts are open and the zero set contains no interval since it misses $D$. Along any transverse cross-circle unit incidence, the two nonzero angular partial derivatives give a local diffeomorphism $T:U\to V$ of small open angular intervals. On the open dense set $E=D\cap U\cap T^{-1}(D\cap V)$, bits reverse. For either bit $b$ the closure in $U$ of the generic $b$-set restricted to $E$ equals $C_p^b\cap U$, since the generic $b$-set is open and $E$ dense. Likewise on $V$ with $T(E)$. Taking closures under $T$ gives
$
                 T(C_p^b\cap U)= C_q^{1-b}\cap V .
$
The same holds under the angular shift by $\kappa$ on each circle. This proves phase reversal at **every** transverse unit incidence, including zero-to-zero, without testing two arbitrary closure points for unit noncontact.

4. **Apply the two-circle phase obstruction.** Sections 1–4 of [Two complete circles of one two-literal axis cannot have centers at distance $\sqrt3$](two-full-axis-circles-sqrt3-veto.md), starting at the normalization in §1, use only the phase properties established in step 3: openness of each nonzero phase, no interval of zeros, and negation along every transverse unit incidence and angular shift by $\kappa$. In particular the quadratic branch there is used only at nonzero perturbations where both incidences are transverse. The phase-preserving motions force a pure one-sided interval next to $\pi/6$; the monotone return transports it across the sector, and the nonlattice odd triangle gives a contradiction. This proves the theorem.

This geometric lemma requires alternating **whole dense angular charts**, not mere local sectors, isolated switches or a finite configuration of supported sites. It does not by itself exclude a palette profile.

## A second form: only two centers, with aligned phases

For just two centers $p,q$ at distance $\sqrt3$ under the same alternating-hue hypotheses, suppose in addition that $h_p=h_q$ on the common invariant dense open angular set $D$. Then a contradiction follows again. Indeed a transverse contact between two generic sites $p+u_t,q+u_s$ cannot read $11$. If it read $00$, the half-turn about the midpoint of $p,q$ would yield a transverse contact between $p+u_{s+\pi},q+u_{t+\pi}$ reading $11$, since the functions agree and three shifts by $\kappa$ reverse the bit. Thus steps 3–4 apply unchanged.

For instance, three consecutive vertices of a regular unit hexagon cannot all have the same alternating hue on their unit circles. For each neighboring pair of centers, the same absolute direction gives a translated unit contact; it is transverse except at the two directions parallel to that side. Thus neither $11$ nor (by shifting both directions by $\pi$) $00$ can occur. Local constancy extends this to the exceptional directions in $D$. The two outer centers consequently have identical phase functions and separation $\sqrt3$, as required.

More generally, if three same-parity vertices carry identical angular bits on $D$, and at each such vertex either bit 1 always carries hue $a$ or bit 0 always carries hue $b$, two vertices have the same alternative. The aligned two-center obstruction applies, using the complemented bits in the second case. No assertion about the remaining bits at those two vertices is needed.
