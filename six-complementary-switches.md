# Six simultaneous complementary switches are impossible

Let \(F_i\) be the closed supports of a proper dense-open six-hue sample. Suppose \(S(p)=A\) is a triple and the robust graph at \(p\) is the full triangle. Write \(B=(b_0,b_1,b_2)\) for the other triple, using indices modulo three. Let \(\kappa=\pi/3\), \(u_t=(\cos t,\sin t)\). Consider a regular unit hexagon about \(p\), in cyclic order \(r_i=p+u_{\theta+i\kappa}\) for \(i=0,\ldots,5\).

**Lemma.** It is impossible to have
\[
              S(r_i)=\{a_i,b_i,b_{i+1}\},\qquad
              a_i\in A,\quad a_i\ne a_{i+1}
\]
for every \(i\), with the \(a_i\) cyclically indexed. No regularity of changes along arcs, finiteness of the cycle locus or use of signed charges is assumed.

## 1. A common phase

Put \(p=0,\theta=0\) by a rigid motion. Its entire unit circle is covered by the hues of \(B\). To see this, if an open arc had a neighborhood using only \(A\), take a subarc with constant list by relative closedness and removing relative boundaries. A singleton is impossible by translating a genuine point of that hue near \(p\) to a unit neighbor in a one-label ball. A pair is impossible by the robust edge at \(p\): choose a nondegenerate common continuum of the pair arbitrarily close to \(p\); at a nearby point of the two-label ball distances to the continuum strictly straddle one, as in [the complementary gap, §1](unrestricted-complementary-gap.md). Finally a whole arc carrying every hue in \(A\) is impossible too. For a sufficiently small displacement of \(p\) tangent to an interior radius, its distances to two points of the arc on opposite sides of that radius strictly straddle one. Yet near \(p\) at least one label of \(A\) must occur.

On a sufficiently short angular interval about zero the available \(B\) labels at \(u_{t+i\kappa}\) are thus a nonempty subset of \(b_i,b_{i+1}\). On a dense open subset of simultaneous locally constant lists, adjacent lists are disjoint: a common hue on two corresponding arcs contradicts nonstraddling by transverse unit contact. Hence the choice on the six spokes is uniquely one of the two phases
\[
               b_i\text{ at every }i\quad(0),\qquad
               b_{i+1}\text{ at every }i\quad(1).
\]
Indeed a choice \(b_{i+1}\) forces the shifted choice at the next spoke and hence at all of them. Call the two open sets of offsets \(U_0,U_1\). Both occur arbitrarily near zero. Otherwise a constant phase there by density and closedness gives a through-arc of that hue at a spoke, whereas an adjacent vertex supports the same hue and is a transverse unit witness.

Consequently at least one time order, \(0\) followed by \(1\) or \(1\) followed by \(0\), occurs arbitrarily near zero. Reflecting the configuration reverses the time order but may also permute the label convention, so we keep both cases below.

## 2. A displacement test

Suppose the order \(0\) then \(1\) occurs arbitrarily near zero. We claim that every limiting unit secant \(v\) of \(F_{a_i}\) at \(p\) satisfies \(v\cdot r_i\le0\). Otherwise take genuine displacements \(y\to0\) of that hue with \(y\cdot r_i\ge c|y|\) for a fixed \(c>0\), possible by approximation. For sufficiently short offsets \(t\) about zero, consider
\[
                         x=y+u_{i\kappa+t}.
\]
These points lie in a ball using only \(a_i,b_i,b_{i+1}\), and cannot have label \(a_i\) by genuine-to-closed unit avoidance. Their radii \(\rho=|x|\) are strictly larger than one, with \(\rho-1\ge c'|y|\) for some \(c'>0\) uniform on this interval.

Put \(\psi=\arg x-i\kappa\) in the local lift. The two points of the original unit circle at distance one from \(x\) are on the neighboring spokes with offsets
\[
                 t_+=\psi+\arccos(\rho/2)-\kappa,\qquad
                 t_-=\psi-\arccos(\rho/2)+\kappa .
\]
Here \(+\) denotes the next spoke and \(-\) the preceding one. Both functions of \(t\) are strictly increasing and converge in \(C^1\) to the identity on a fixed small interval, and
\[
                           c''|y|\le t_- - t_+\le C|y|
\]
for positive constants, by the derivative of the arccosine near \(1/2\).

There exists a \(t\) with \(t_+\in U_0,\ t_-\in U_1\). To justify this without any bound on the number of phase changes, choose two short open intervals in the stated order, one in \(U_0\) then one in \(U_1\), well within the offset interval. The increasing local map \(f=t_-\circ(t_+)^{-1}\) has positive displacement between the two bounds just given, on a fixed interval containing both. Starting in the first interval it must enter the second after finitely many steps when \(y\) is sufficiently small; the upper displacement bound precludes jumping over it. Choose the start so all iterates up to that entrance are in \(U_0\cup U_1\): for example first take any orbit entering the open second interval, preserve its finite length and entrance by an open variation of the start, then intersect the finitely many inverse images of the dense open set under the increasing local homeomorphisms. The first \(0\) to \(1\) step supplies the desired \(t\).

The next spoke now has an open \(b_{i+1}\) arc at the contact, and the preceding spoke an open \(b_i\) arc. Each contact is transverse, since the two unit circles have center separation near one. Nonstraddling excludes both labels at \(x\), a contradiction. If the available order is instead \(1\) then \(0\), the same argument excludes \(v\cdot r_i<0\): now \(\rho<1\) and iterate \(t_+\circ(t_-)^{-1}\) with positive displacement to get \(t_-\in U_1,\ t_+\in U_0\). In either case the same weak half-plane constraint, inward or outward, holds on **all six** spokes.

## 3. The three center hues cannot cover the directions

Three occurrences of a common \(a\) would be alternating positions by adjacent inequality. The three half-planes for these radii \(120^\circ\) apart have no common unit direction, impossible since a closed support at \(p\) admits approaching genuine points. Thus each hue in \(A\) occurs exactly twice. Its two radii are either \(120^\circ\) apart or opposite. The simultaneous constraints restrict its limiting directions to an arc of length \(60^\circ\) or to two rays respectively. These three sets cannot cover all directions, yet at least one label in \(A\) occurs on every sufficiently short displacement from \(p\). This proves the lemma.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
