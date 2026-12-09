# Three complementary palette pairs with prescribed arithmetic poses

AI-assisted research note, independently checked; not peer reviewed. The [basic arithmetic transfer note](congruence-controlled-complementary-triangles.md) proves one pair independently of the three-pair theorem and supplies exact geometry and the conditional pair law used here. This strengthening additionally uses the [measurable three-pair theorem](three-complementary-palette-pairs.md). No six-coloring is constructed or ruled out.

**Theorem.** Put \(\alpha=e^{i\pi/3}\), \(\Lambda=\mathbb Z[\alpha,1/7]\),
\(A=m\Lambda\) for \(m\) coprime to 7, and
\(U=\{u\in\Lambda:|u|=1,\ u\equiv1\bmod A\}\). Given any
\(a_0,a_1\in\Lambda\) and any \(v_0,v_1\in\Lambda\) with \(|v_j|=1\), use the
two triangle templates
\[
 {\cal T}_j=
 \{(a,\ a+v,\ a+\alpha^\epsilon v):
       a\in a_j+A,\ v\in v_jU,\ \epsilon=\pm1\},\qquad j=0,1.
\]
In any ordinary proper six-coloring of the algebraic plane (or of the real
plane), **one common congruent placement** of the two templates contains
at least three distinct unordered complementary palette pairs, each
represented across the two templates. More precisely, for each of those
three unordered pairs \(\{S,S^c\}\), one of its palettes occurs on a
template-0 triangle and the other on a template-1 triangle in that same
placement. The ordering of the palettes within each complementary pair
and the two signs \(\epsilon\) are not prescribed. Different complementary
pairs can use overlapping geometric triangles. Both template congruences
are the original narrow two-signed/base congruences: no reflection across an
unprescribed side, extra residue class, or limit of the congruence
condition is part of the conclusion.

For fixed parameters, some finite algebraic unit-distance graph forces this
with respect to a finite designated list of choices of placement and
triangles. Neither the graph nor its size is explicit here.

## 1. Same conditional pair law, with a cross count

Suppose no congruent placement has at least three cross complementary pairs.
The closed invariant space consists of proper labelings with this property.
It is closed since a violation has a finite witness: a placement plus two exact
triangles for each of three different cross pairs. Just as in the basic note,
average over the full ambient algebraic translations and rotations, not only
over \(H=A\rtimes U\). On the resulting invariant probability space let
\(M_0,M_1\) be the random sets of all triangle palettes in the two untransformed
templates. Their cross count
\[
 \operatorname{cross}(M_0,M_1)=
 \#\bigl\{\{S,S^c\}:\
 (S\in M_0,\ S^c\in M_1)\ \text{or }(S^c\in M_0,\ S\in M_1)\bigr\}
\]
is at most two. The count concerns only cross pairs, not all complementary
pairs in \(M_0\cup M_1\). Both \(M_j\) are \(H\)-invariant finite-valued
variables. On the factor \({\cal F}={\cal F}_p\vee\sigma(M_0,M_1)\)
the conditional two-site label law at distinct \(\Lambda\)-sites is the
product of the continuous marginal vectors \(T_xp\) and \(T_yp\).
The basic proof of this identity used invariance of the palette variables
and did not require a vanishing cross count: the weighted Bessel argument
uses translations in \(A\) and rotates about \(x\in\Lambda\), possible since
\((1-u)x\in A\) for \(u\in U\). The underlying full-group Haar diagonals are
taken in the unconditioned ambient law.

For every fixed template-0 triangle \(ABC\), let \(q_0\) be its actual
conditional joint label law, supported on \(M_0\). As in the basic note,
approximate the same physical ordered triangle with poses from
template 1, using density of \(A,U\). By strong \(L^2\) continuity of the
marginal vectors, followed by an a.s. subsequence and compactness of the
finite probability arrays, there is a (not necessarily measurable)
array \(q_1\) supported on \(M_1\) with the same product pair marginals
as \(q_0\). In particular the supports agree at each site. The same result
holds on a common conull event for the countably many fixed triangles being
used. No continuity of the unprojected triple law is asserted.

## 2. When a coordinatewise maximum can be missing

Work on any positive-mass atom \(B\) of \((M_0,M_1)\), so the two
families are now fixed. All statements below about actual joint laws are
pointwise in the conull conditional event. The notation for a probability
is its conditional probability on \({\cal F}\). Let \(ABC\) be a template-0
triangle with \(AB\) its designated base, and \(D\) its reflected tip across
\(AB\); \(ABD\) is in the same template exactly, using its other sign.

Choose a maximum of the marginal probabilities at each vertex of \(ABC\).
If any of the three supports is a singleton, pairwise independence at the
other two sites puts the selected triple in both \(M_0\) and \(M_1\).
Otherwise the three supports are disjoint pairs partitioning the six labels,
because of the three unit edges. Encode each support by two bits.
With \(r_{ijk}>0\) the three-fold product masses, both arrays take the form
\[
                 q_l(i,j,k)=r_{ijk}+\tau_l(-1)^{i+j+k}
                 \qquad(l=0,1).
\]
The form follows by the zero sums along each coordinate of \(q_l-r\).
An opposite bit string gives a complementary palette, and the eight
bit strings give eight distinct unordered transversals, four complementary
pairs.

If either coefficient is zero, its array contains all eight corners.
The other array either contains all eight, or contains all four corners of
its enhanced parity. In both cases this produces all four cross pairs.
If the coefficients have opposite signs, their enhanced parities are
opposite, again producing all four cross pairs. Under the cross bound
\(\tau_0,\tau_1\) must therefore have the same strict sign. All four
enhanced corners are in \(M_0\cap M_1\); call the other parity *suppressed*.
Every suppressed corner in \(M_0\cup M_1\) generates one distinct
cross pair. Thus at least two suppressed corners are absent from both;
call those common forbidden corners.

Suppose the selected coordinatewise maximum corner is missing in either
\(M_l\). This corner must be suppressed and gives \(q_l=0\)
there. Then its strictly positive product mass equals \(|\tau_l|\), a
lower bound on all other suppressed product masses by nonnegativity. Being
coordinatewise maximal, it is also a global product maximizer. Hence all
four suppressed product masses are equal. Every marginal is now fair:
recode a suppressed corner as \(000\); equality at \(000,011,101,110\)
gives \(\rho_1\rho_2=\rho_1\rho_3=\rho_2\rho_3=1\) for the three positive
one-site odds \(\rho_t\). Both arrays are pure enhanced parity, since each
vanishes on at least one common forbidden corner and hence has
\(|\tau_l|=1/8\).

Say \(X,Y,Z,W\) are the bits at \(A,B,C,D\), respectively; \(W\) lies
in the same leftover label pair as \(Z\), since \(D\) is unit adjacent to
both \(A,B\). The bits \(X,Y\) are independent fair, and \(Z\) is their XOR
or its complement deterministically in the true conditional law. Pairwise
independence of \(W\) from \(X,Y,Z\) separately implies
\(w_{xy}=\Pr(W=1\mid X=x,Y=y)\) is constant on the four base assignments:
equal row sums and equal column sums give equality along each diagonal,
then equal parity sums give equality between the two diagonal values.
No fairness of \(W\) is assumed. Any common forbidden corner \((x,y,z)\)
requires \(W=1-z\) at the corresponding base state on the true reflected
triangle \(ABD\), because \(ABD\) obeys \(M_0\) and \(W\) has no other label.
Thus two common forbidden corners that differ in the **designated tip**
coordinate contradict constancy. If there are three or four common
forbidden corners, both tip bits are represented as each parity has only
two corners at either tip bit.

The only live case of a missing selected corner is consequently exactly two
common forbidden suppressed corners sharing the same designated tip bit.
The other two suppressed corners share the opposite tip bit and lie in
\(M_0\cup M_1\). The matching enhanced complements share the first tip
bit, and these are exactly the two cross pairs of the two palette families.

## 3. A fixed tie rule removes the live case

This part uses the two fixed face lists on \(B\), not the realized labels at
other sites. If \(\operatorname{cross}(M_0,M_1)<2\), the live case cannot
arise and any tie rule suffices. Otherwise write the two distinct unordered
complementary pairs as \([S]=\{S,S^c\}\), \([T]=\{T,T^c\}\). Choose
representatives with \(|S\cap T|=1\); it is possible because distinct
pairs can only have representative intersection size 1 or 2, and flipping
one representative changes the size from 1 to 2 or back. The two choices
with intersection size 1 are simultaneous complements of each other.
Consequently they give the same special unordered pair
\[
                P_*=(S\cap T)\ \cup\ (S^c\cap T^c).
\]
Let \(L=S\setminus T\) and \(R=T\setminus S\), the two remaining 2-sets;
these partition the four labels outside \(P_*\). After simultaneous
complementing \(S,T\) they merely swap.

In any occurrence of the live case, the three two-label supports define a
partition of \([6]\) into three pairs. Its designated tip pair must equal
\(P_*\): the two enhanced representatives share exactly one tip label,
and their complements share the other. On each of the other two
support pairs one representative uses each of its two labels, since the
two enhanced representatives differ in both base bits. Thus those
other two pairs form one of the two perfect matchings from \(L\) to \(R\).
The two candidate partitions share only \(P_*\); the remaining two blocks
in one matching are disjoint as *pair types* from those in the other.

For each candidate partition, if one of its two transversal parity
classes is wholly contained in \(M_0\cap M_1\), it is unique: inclusion
of both parity classes would put all four complementary pairs of that
partition in the cross family. Pick an arbitrary preferred label on
\(P_*\). In each candidate partition with such a parity class, pick
one of its transversals in that parity with this preferred label
(each parity has exactly two transversals with either choice at \(P_*\)).
Set the tie preference on its two other support pairs to the two labels
in that transversal. These assignments never conflict, since the two
partitions share no other pair types. For all unspecified ties take the
least label.

Apply this single, fixed local rule to round the maxima of \(T_xp\) at
every \(x\), using the specified preference when the maximum tie is between
the two labels of a pair. If a rounded triangle palette is missing in either
\(M_j\), the preceding argument produces the live case, with fair marginals
on that candidate partition. Its enhanced parity is wholly common, and
the fixed tie rule by construction selects in that parity, a contradiction.
Thus all selected triangle palettes in template 0 belong to
\(M_0\cap M_1\). The argument did not need any other edge reflections:
only the actual \(ABD\) over the designated base.

## 4. Real selector and finite conclusion

Crucially, fix **one** positive atom \(B\) and use its fixed tie preference
as a deterministic external parameter. The resulting origin indicator
\(g_i\) is a measurable function of the six \(p\)-values, hence in
\(L^2({\cal F}_p)\), not just in \(L^2({\cal F})\). Its algebraic translates
do implement this very same rule at all sites, even though \(B\) need not
be invariant under the full real translation group. On the ambient space
\(x\mapsto T_xg_i\) is a strongly continuous real \(L^2(\mu)\) translate
of the indicator; restricting to \(B\) gives strong \(L^2(\mu(\cdot\mid B))\)
continuity by the norm bound \(\mu(B)^{-1/2}\). No continuity of a
random tie rule on the enlarged factor is needed.

With this fixed scheme the real selector argument of the basic note applies:
dense poses of template 0 give zero forbidden triangle and improper edge
product under \(\mu(\cdot\mid B)\); with jointly measurable indicators and
Fubini/Tonelli one sample is weak proper and has all its positive palettes in
\(M_0\cap M_1\). Every complementary pair of that intersection would
contribute to the cross count, so there are at most two. This contradicts
the measurable three-pair theorem.

Finally, by compactness, finitely many forbidden witness predicates and
unit-edge constraints already have empty intersection; their finite
vertex union and finite list of three-pair witnesses give the stated
finite forcing property. This still does not construct a finite non-six
graph: the three-pair property is consistent with the three-color stock
being split into more names, and the finite graph from compactness is not
known explicitly. What is added to the unrestricted three-pair theorem is
simultaneous arithmetic control of the two pose classes for all three
distinct complementary pairs.

## 5. One common pose, with a uniform Euclidean window and full residue palettes

There exists a finite \(R\), **independent of \(m\) and of the finite lists
below**, with the following further properties. Prescribe finitely many
pairs of pose templates as above, and optionally finitely many point
residue classes \(a+A\) in \(\Lambda\). In any proper six-coloring of \(E\)
there is **one** congruent placement where:

* every prescribed template pair has at least three cross complementary
  palette pairs, witnessed by triangles whose vertices are all in the
  placed disk \(B_R\);
* every prescribed point residue class meets **all six labels** inside the
  same placed disk.

The three cross-pair IDs may depend on the chosen template pair. In
particular for fixed \(m\) the lists can include every possible anchor
residue and admissible unit-direction residue: this quotient is finite.
One may also use a finite list of different moduli by replacing \(m\) by a
common multiple coprime to 7, choosing one refining template for each
original class, and applying the conclusion to these narrower constraints.
No bound on \(R\) is obtained here.

**Ambient invariant law.** By the measured finite-window consequence of
the [three-pair theorem, §4](three-complementary-palette-pairs.md#4-arbitrary-proper-transfer-and-robust-finite-windows),
choose a fixed \(L\) such that every weak proper six-coloring of
\(B_L\) realizes three complementary triangle palette pairs within \(B_L\).
In particular a weak proper coloring of \(B_L\) cannot omit one label.
Choose \(R>L+\sqrt3\), and \(C>R\). Assume no algebraic placement satisfies
all required statements within its placed \(B_R\). This is a nonempty
closed ambient constraint space, as success in any one fixed placement
has a finite witness: finitely many representatives of the required
palette pairs and point labels. Average over the full ambient group to
get an invariant \(\mu\) as before. The witness radius refers to placed
vertices, not the extent of a finite graph arising by compactness.

**Bounded distance markers.** For each template \(j\) and possible palette
\(S\), let \(d_{j,S}(\omega)\) be the infimum over all template-\(j\)
triangles of palette \(S\) of the maximum of the three distances of its
vertices from the origin, truncated at \(C\). For each listed point residue
class and label use the analogous infimum of the distances of its points
of that label, also truncated at \(C\). The empty infimum truncates to \(C\).
These are bounded measurable variables, since their candidate sets are
countable. Membership in the open \(B_R\) is certified exactly by
\(d<R\): it means some occurrence has all its vertices there (respectively
one point there). No attainment of the infimum is needed.

An isometry \(z\mapsto b+uz\) in \(H\) preserves every chosen pose template
and point residue class. Whether the Koopman convention moves an occurrence
by this isometry or its inverse, its radius changes by at most \(|b|\);
the inverse has translation part of the same norm. The truncated infimum
therefore changes by at most \(|b|\) uniformly, including the empty case.
Thus on \({\cal F}'={\cal F}_p\vee\sigma(\text{all these distance markers})\)
the bounded generator polynomials, then all \(L^2({\cal F}')\) test vectors,
are continuous under translations \(a_n\in A\) tending to zero and rotations
about any fixed \(x\in\Lambda\) with rotations \(u_n\in U\) tending to 1.
In the latter case \(|b|=|(1-u_n)x|\to0\).
For \({\cal F}_p\) this is its original continuous generator argument;
for the markers it is the stated uniform bound. To pass to \(L^2\)
use finite-coordinate polynomial density and the ambient Koopman isometries.
The argument does **not** require \({\cal F}'\) or the profile of the ball
to be invariant under these isometries.

Consequently the two weighted Bessel arguments give the same single-site
and product pair conditional laws on \({\cal F}'\): test any bounded
\({\cal F}'\)-measurable \(g\), replace its near-identity translate
or rotate by \(g\) at vanishing \(L^2\) cost, and apply Bessel to the
orthogonal residual translates. For the pair test the first site is fixed
by rotation about it and the second points are distinct as before; the
residual single tests kill the mixed \(p,b\) terms by multiplication within
the factor. No conditioned measure is used for Haar orthogonality.

**Local contradiction.** Record the finite profile of present palettes
and labels by checking all markers against \(R\). As each configuration is
assumed to have some failure at the reference placement, there is a
positive atom \(B\) with a fixed deficient template pair or missing
point-residue label. If the selected template pair is deficient, take
\(M_j\) to be the template-\(j\) palette list inside \(B_R\) on this atom.
Test exact template-0 triangles in \(B_L\). Their reflected tips across
their designated bases lie strictly inside \(B_R\), since their distance
from the original tip is \(\sqrt3\). The template-1 approximations used
in §1 can also stay strictly in \(B_R\). The conditional arrays and
the fixed tie rule in §§2–3 apply without change. Real indicator transfer
under \(\mu(\cdot\mid B)\) gives a weak proper six-coloring of \(B_L\) with
all its positive palette poses in \(M_0\cap M_1\), which contains at most
two complementary pairs. This contradicts the choice of \(L\). For pair
properness the ambient selector is proper on all algebraic unit pairs
independently of the template profile. For triangle transfer, only real
triangles wholly in the open \(B_L\) are needed; each is approximated by
template-0 triangles still wholly in this open disk.

If the failure is that label \(i\) is missing in a point residue class
\(a+A\) inside \(B_R\), the conditional single-site law gives
\(T_xp_i=0\) on \(B\) for every \(x\) in that class in \(B_R\).
This class is dense in the disk. Strong continuity of the marginal vector,
also in \(L^2(\mu(\cdot\mid B))\), makes \(T_xp_i=0\) there at every real
site. The fixed ambient least-index maximum selector uses at most five
labels in a weak sample on \(B_L\) under the conditioned law, yet remains
proper by ambient unit-pair properness. Again the choice of \(L\) gives a
contradiction. A single selected atom and a single deficient item suffice;
we do not combine the tie rules for different items.

The point-residue statement by itself also works for any finite collection of
algebraic affine cosets of dense additive groups with **dense common
intersection**. Use only translations from the common intersection for the
marked single-site proof and the original ambient properness of the selector.
No condition about unit steps inside these cosets is needed. For example
\(m\Lambda\) is itself unit-independent whenever \(m\ge2\) is coprime to 7:
if \(z=ms/7^n\) for \(s\in\mathbb Z[\alpha]\), then norm one would require
\(m^2N(s)=7^{2n}\) with integral \(N(s)\), impossible. In particular the
result forces all six labels in every specified independent point residue
class in one bounded arithmetic witness frame. This excludes premises that
each congruent arithmetic stock has some fixed-level point residue missing
a label: the deficient color and residue may both vary with the stock.
It remains a palette result, not a unit-neighbor relation between
arbitrarily chosen residue witnesses.

As before, empty intersection of the ambient compact constraints yields
a finite algebraic graph with designated finite success witnesses for each
fixed finite specification. The radius restriction applies to the chosen
pose and residue witnesses; it is **not** a claim about the full size or
diameter of that graph.
