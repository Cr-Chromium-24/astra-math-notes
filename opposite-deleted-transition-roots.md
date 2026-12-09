# Opposite deleted-label transition loci have no unit pair

Research note developed and independently checked with OpenAI GPT-6.2 Astra Ultra; not peer reviewed. This concerns an attempted
measurable unit cut after deleting two labels. It requires **no** BV or
fractional Sobolev hypothesis. It does not exclude all such cuts, and
does not prove nonexistence of a six-coloring.

## 1. Statement and exact trace inputs

Let a finite weak proper measurable coloring of the plane be given, and
let \(a,b\) be two distinct named original labels. Write \(A_a,A_b\)
for their phases. Suppose the union of the other phases is partitioned
a.e. into measurable \(E,F\) with zero cross-unit measure:
\[
 \mathbf1_E(x)\mathbf1_F(x+v)=0
             \quad dx\,d\sigma(v)\text{-a.e.},
\]
where \(\sigma\) is angular probability on the unit circle. No prohibition
is placed on unit pairs within either whole group \(E\) or whole group
\(F\). In the following use \(g,h\) for any of the four groups
\(E,F,A_a,A_b\). Define the closed transition locus
\[
 L_{g,h}=\left\{x:\ \text{for every }r>0,\quad
   \limsup_{\ell\to0,\,\ell\ne0}
   \frac{\int_{B(x,r)}(1_g(q)1_h(q+\ell)+1_h(q)1_g(q+\ell))\,dq}
        {|\ell|}>0\right\}.
\]
Closedness is the usual smaller-ball monotonicity; the limsup can be
infinite and is over all vector directions.

**Theorem.** There is no exact unit pair
\[
                  x\in L_{E,A_a},\qquad y\in L_{F,A_b}.
\]
The symmetric statement for \(L_{E,A_b},L_{F,A_a}\) holds. In contrast,
no assertion is made here for \(L_{E,A_a},L_{F,A_a}\) at distance one.

We use the [primary circle transfer and density rules](https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/palettes.tex)
and the [primary localized circle smoothing estimate](https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/transitions.tex).
These inputs do not use the total palette size: they work for any finite
proper coloring. In particular the only use of no-unit independence for a
given palette label is independence of that one phase. To use these facts
with grouped (not individually independent) \(E,F\), refine each retained
original phase \(A_i\) into \(E\cap A_i,F\cap A_i\). The resulting finite
refinement is weak proper. Use traces realized by typical samplings for
this fixed refinement and sum the corresponding coordinates to get
the weights of \(E,F,A_a,A_b\). For any two sublabels \(E\cap A_i,F\cap A_j\)
their union may be merged into one weak proper label, since the sublabels
are each independent and have no cross-unit pairs. A realizing
sequence for the refinement is typical for the coarsening and its grouped
limit is a valid trace there. Thus:
- The Sixty-degree Exclusion holds for presence of \(A_a\) and \(A_b\).
- The fixed two-center shell transfer (3) forbids simultaneous trace
  presence of \(E\) at a source direction and \(F\) at an admissible target
  direction. First use the pair merge for each of the finitely many sublabel
  pairs \(E\cap A_i,F\cap A_j\), then take their union.
- If a nonparallel two-sum at a root uses an angular-typical direction
  of trace \(E\) presence, its sum point has spatial \(F\) density zero;
  similarly \(F\) excludes \(E\), and \(A_a,A_b\) each exclude themselves.
  To verify the grouped claim at angular-a.e. direction in its trace
  presence, choose a present refined sublabel whose presence has angular
  density one there (possible by finite differentiation). Merge with
  each opposing sublabel and apply density transfer (2). Sum the
  finitely many resulting zero spatial densities. This proves the rule
  for all choices of the nonparallel second vector at a given such
  first direction.

At \(x\in L_{E,A_a}\) there is a grouped trace supported on \(E,A_b\).
Indeed at a typical \(E\)-to-\(A_a\) translating root \(q\), its first
circle omits \(F\) by the cross assumption, and the translated circle
at \(q+\ell\) omits \(A_a\) by original properness. Thus the omitted
\(F,A_a\) mass on the first shell is bounded by
\(\left|\mathcal S(1_{A_a}-1_{A_a}(\cdot+\ell))(q)\right|\),
where \(\mathcal S=\sigma*\). In the reverse order the bound is
\(\left|\mathcal S(1_F-1_F(\cdot+\ell))(q)\right|\).
For every bounded ball, each has localized \(L^2\) norm
\(o(\sqrt{|\ell|})\): cut off in a fixed larger ball and use
\(|\widehat\sigma(\xi)|\lesssim(1+|\xi|)^{-1/2}\) with the difference
multiplier and dominated convergence, as in the primary estimate
(or the [fractional deletion note](fractional-delete-two-irreducibility.md#1-direct-changes-have-only-locally-finite-possible-first-order-loci)).
For a transition set in each fixed ball of area at least a positive
constant times \(|\ell|\), Cauchy--Schwarz makes the mean omitted
mass \(o(1)\). Then take balls shrinking to \(x\), choosing the shift
separately after fixing the bound for each ball, and use a weak-*
limit of typical near-root circles of the refinement. Fubini for the
fixed shift and the conull sets of typical spatial and circle samples
justifies all selections. This gives the required trace at \(x\);
the same argument at \(y\in L_{F,A_b}\) gives a trace supported on
\(F,A_a\).

## 2. The two traces become complementary alternating shell masks

Assume \(|x-y|=1\). Identify the plane with \(\mathbb C\) and take
\(x=0,y=1\). The angular transfer between these two traces uses
\(y+e=x+e+1\). It is admissible except at the two parallel directions:
the first endpoint is the identity angular diffeomorphism, the other
endpoint is the permitted constant, and the two summands are
nonparallel off those directions. It follows that the \(E\)-presence
mask of the trace at \(x\) and the \(F\)-presence mask of the trace
at \(y\) are disjoint a.e.

At \(x\), the only other trace coordinate is \(A_b\), whose positive
presence has angular mass at most \(1/2\) by 60-degree exclusion; so
\(E\) presence has mass at least \(1/2\). Similarly at \(y\), \(F\)
presence has mass at least \(1/2\). They must be complementary masks
both of mass \(1/2\). Each trace is in fact deterministic: outside
\(E\) presence the \(A_b\) coordinate equals one, already saturating
its allowed support, so the \(A_b\) coordinate vanishes a.e. on \(E\)
presence. The same applies to \(F,A_a\) at \(y\).

Put \(\kappa=\pi/3\). Write \(B(\theta)\in\{0,1\}\) for the \(A_b\)
bit at \(x\); the \(F\) bit at \(y\) is the same \(B(\theta)\), or,
equivalently, the \(A_a\) bit at \(y\) is \(1-B(\theta)\). Saturation
of the \(A_b\) mask under 60-degree exclusion gives
\[
                         B(\theta+\kappa)=1-B(\theta)\quad\text{a.e.}
\]
The \(A_a\) mask at \(y\) satisfies the same flip. Say a two-sum near
either center is *mixed* when its two trace angles carry both trace
labels, with angular density directions as in §1. A mixed two-sum
at \(x\) excludes \(F,A_b\) in spatial density, and a mixed two-sum
at \(y\) excludes \(E,A_a\). Thus the same spatial point cannot be
mixed from both centers: four spatial zero densities would contradict
that these groups partition the plane.

## 3. Nonlinear angular charts and consequences on their axes

Take \(z_0=1/2+i\sqrt{11}/2\), the upper intersection of the
two circles of radius \(\sqrt3\) about \(x,y\). Write
\(\theta_x=\arg(z_0)\), \(\theta_y=\arg(z_0-1)\),
\(\alpha=\theta_x-\kappa/2\), \(\gamma=\theta_y-\kappa/2\).
In particular \(z_0=e^{i\alpha}+e^{i(\alpha+\kappa)}=
1+e^{i\gamma}+e^{i(\gamma+\kappa)}\).

For angular deviations \((s,t)\) at the first pair and \((u,v)\)
at the second pair, use the smooth implicit correspondence
\[
 e^{i(\alpha+s)}+e^{i(\alpha+\kappa+t)}
     =1+e^{i(\gamma+u)}+e^{i(\gamma+\kappa+v)},
       \qquad (u,v)=\Psi(s,t).
\]
Each sum map has nonzero Jacobian \(\sin\kappa\) at \((0,0)\);
hence \(\Psi\) is an actual smooth local diffeomorphism with
\(\Psi(0,0)=(0,0)\). The angle \(\delta=\gamma-\alpha\)
has \(\cos\delta=5/6,\ \sin\delta=\sqrt{11}/6\). Resolving
\(i e^{i\alpha}\), \(i e^{i(\alpha+\kappa)}\) in the ordered basis
\(i e^{i\gamma}, i e^{i(\gamma+\kappa)}\) gives
\[
 D\Psi(0,0)=\begin{pmatrix} A&B_0\\-B_0&D\end{pmatrix},\qquad
 A=\frac{15+\sqrt{33}}{18},\quad B_0=\frac{\sqrt{33}}9,\quad
 D=\frac{15-\sqrt{33}}{18}.
\]
Indeed \(A=\sin(\kappa+\delta)/\sin\kappa\),
\(D=\sin(\kappa-\delta)/\sin\kappa\) and
\(B_0=\sin\delta/\sin\kappa\). All four entries are nonzero.
Here \(B_0\) is a scalar, not the angular mask \(B\).

Set \(X(s)=B(\alpha+s)\) and \(Y(u)=1-B(\gamma+u)\). For a.e.
input or output pair, the second slot carries the complement
of the bit of its angular deviation, by the \(\kappa\)-flip.
Thus \((s,t)\) is mixed at \(x\) exactly when \(X(s)=X(t)\),
and \((u,v)\) is mixed at \(y\) exactly when \(Y(u)=Y(v)\).
Taking off the finite angular null sets by the two product
charts and their diffeomorphism, we have
\[
 \{(s,t):\,X(s)=X(t),\
       Y(\Psi_1(s,t))=Y(\Psi_2(s,t))\}
                                      \text{ locally planar null}.    \tag{*}
\]

Both bit states of \(X\) have positive upper density at zero
in symmetric intervals. Otherwise one state has density one
there, so on any \([-Cr,Cr]^2\) the \(X\)-inequality pairs
occupy \(o(r^2)\) as \(r\downarrow0\). The preimage of
\([-r,r]^2\) under \(\Psi\) lies in such a larger square and
the map distorts area by a bounded factor. By (*) the
\(Y\)-equality pairs in \([-r,r]^2\) then have measure \(o(r^2)\).
This is impossible: the sum of squares of the two \(Y\)-state
lengths is at least \(2r^2\).

Now fix almost any small \(t\) and consider the \(s=0\) axis
evaluations \(Y(\Psi_1(0,t)),Y(\Psi_2(0,t))\). The two axis output
maps of \(t\) are local diffeomorphisms (derivatives \(B_0,D\)),
so both evaluations are at \(Y\)-density points for a.e. \(t\).
Also take \(t\) in the conull Fubini set for (*). If the two
evaluations were equal, almost all of a shrinking \(s\)-interval,
in the density-one-at-zero sense, would have equal \(Y\) bits
after applying \(\Psi(s,t)\): the two maps of \(s\) at fixed \(t\)
are nonsingular (their derivatives near \(s=t=0\) are near \(A,-B_0\)).
Since the \(X\) state of this fixed \(t\) has positive upper
density at zero, some such intervals have a positive-measure
set with both \(Y\)-equality and \(X(s)=X(t)\), contradicting
Fubini for (*). Thus the \(Y\) bits on that axis differ for a.e.
small \(t\). On the other axis, fixing \(s\) and varying \(t\),
the same proof works with the derivatives \(A,-B_0\) for
evaluating and \(B_0,D\) for varying.

Define local smooth maps \(P_+,P_-\) by taking the first output
coordinate on an axis as a function of the second output coordinate
on that axis:
\[
 P_+(\Psi_2(0,t))=\Psi_1(0,t),\qquad
 P_-(\Psi_2(s,0))=\Psi_1(s,0).
\]
These maps fix zero and satisfy
\[
 Y(P_\pm(r))=1-Y(r)\quad\text{a.e. near zero},\qquad
 P'_+(0)=\lambda=B_0/D>1,\qquad
 P'_-(0)=-\mu=-A/B_0<-1 .
\]
These are exact a.e. flip relations for the **nonlinear** maps.
No approximation of rough values of \(Y\) by perturbing their
arguments has been used.

## 4. The nonlinear flip relations are incompatible

Since the maps are nonsingular, the two successive \(P_-\)
flips imply invariance under its square near zero, and hence
under its inverse \(\phi=(P_-\circ P_-)^{-1}\). In a smaller
two-sided interval \(\phi\) is an increasing contraction, fixes
zero and has derivative \(\beta=\mu^{-2}\in(0,1)\). For an
explicit local \(C^1\) linearization put
\[
                        \ell_n(r)=\beta^{-n}\phi^n(r).
\]
Shrink the interval so that \(|\phi(r)|\le c|r|\) with
\(\beta<c<\sqrt\beta\). The difference \(\ell_{n+1}-\ell_n\)
is bounded in absolute value by \(C\beta^{-n-1}c^{2n}|r|^2\)
from \(\phi(r)-\beta r=O(r^2)\), so the functions converge
uniformly. Their derivatives are the products
\(\prod_{j<n}(\phi'(\phi^j(r))/\beta)\); the logarithms of
the factors are bounded by \(C c^j|r|\) on the smaller interval,
so the derivatives converge uniformly to a positive continuous
function. Thus \(\ell\) is a local \(C^1\) diffeomorphism,
and \(\ell\circ\phi=\beta\ell\).

Let \(Y^\sharp=Y\circ\ell^{-1}\) and
\(P=\ell\circ P_+\circ\ell^{-1}\). We have
\(Y^\sharp(\beta r)=Y^\sharp(r)\) and
\(Y^\sharp(P(r))=1-Y^\sharp(r)\) a.e. near zero, with
\(P'(0)=\lambda>1\). On any sufficiently small compact
positive interval, the maps \(r\mapsto\beta^{-n}P(\beta^n r)\)
converge to \(r\mapsto\lambda r\) in \(C^1\); their inverse
derivatives remain uniformly bounded. Invariance under
\(\beta\), iterated on this local range, and the exact \(P\)
flip give
\[
        Y^\sharp(\beta^{-n}P(\beta^n r))=1-Y^\sharp(r)
                            \quad\text{a.e. on the compact interval}.
\]
Here, for each integer \(n\), the evaluation maps and their
needed iterates preserve null sets, and both the normalized and
shrunk arguments are in the interval of validity for large \(n\).
Bounded measurable functions pull back continuously in \(L^1\)
under this \(C^1\) convergence of nonsingular maps (approximate
by continuous functions and use bounded inverse derivatives).
It follows that \(Y^\sharp(\lambda r)=1-Y^\sharp(r)\) a.e.
on a sufficiently small positive interval.

In the variable \(\log r\), invariance under contraction gives
a measurable periodic extension from the negative half-line,
of period \(-\log\beta=\log\mu^2\), while the dilation flip has
step \(\log\lambda\) and implies the period \(2\log\lambda\).
These periods are incommensurate. In \(\mathbb Q(\sqrt{33})\)
the conjugation interchanges \(A,D\) and negates \(B_0\).
Consequently
\[
   |{\rm N}(\lambda)|=\frac{B_0^2}{AD}=\frac{11}{16}<1,
       \qquad |{\rm N}(\mu^2)|
               =\left(\frac{AD}{B_0^2}\right)^2
               =\left(\frac{16}{11}\right)^2>1.
\]
If the logarithms had rational ratio, some positive powers
of \(\lambda,\mu^2\) would equal one another in this same
number field; taking absolute norms rules this out. Thus a
measurable periodic function invariant under both periods
must be constant a.e. (e.g. its Fourier series in the first
period has no nonzero modes). This contradicts the exact flip
of a \(\{0,1\}\)-valued function. It proves the theorem.

## Scope

The argument forbids an exact unit edge of opposite-deleted
transition roots, including arbitrary exceptional orientations
and no density hypothesis on either spatial root. It does not
assert that a nontrivial cut creates such roots at exact unit
distance. In the moving triangle, when just two sites change
and the unchanged site retains one of the deleted labels, the
two new/old deleted labels at the changed sites can be the
**same** other deleted label, a case not forbidden here.
No conclusion about deleting two labels in arbitrary measurable
colorings without the fractional hypothesis is claimed.
