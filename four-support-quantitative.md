# Quantitative suppression of four-or-more support hues in angular six-color ground states

*AI-assisted working manuscript, independently cross-checked on 24 December 2026; not peer reviewed.*

## Main result

Use the previously reviewed angular-energy ground-state formulation. A measurable fuzzy six-color field f=(f_1,...,f_6) takes values in the simplex. Write S(x)={i:f_i(x)>0} (any Borel representative, null exceptions harmless). A ground state cannot reduce oriented equal-color angular energy by a bounded measurable change. Two earlier established facts are used:

(a) For each i, mixed support points carrying i have zero product-measure unit incidence with one another. Thus for almost every unit pair (x,x+u), if both support palettes have size at least two, they are disjoint.

(b) For every ground state, the starting-point angular badness averaged over an axis-parallel square of side L tends, uniformly in the square's center, to the optimal periodic badness p*_6 as L→∞. This is the uniform sliding-window theorem for ground states.

We also use the exact two-unit-circle finite odd-walk theorem (reviewed and published): for two distinct unit circles with center distance d≤1+sqrt(3), their union contains an actual finite odd cycle of length N(d), where
    N(d) ≤ 4 ceil(4*pi/(3d))+5  if 0<d<sqrt(3)−1,
    N(d) = 3                     if sqrt(3)−1≤d≤sqrt(3)+1.
The triangle is explicit in the second case. Only the existence and the displayed upper bound are used, not any measurable angular separation argument.

**Theorem.** Let f be any such six-color ground state whose positive coordinates are bounded below by beta>0 almost everywhere. Let
    H={x:|S(x)|≥4},  alpha_L(q)=|H∩Q_L(q)|/L²,
where Q_L(q) is the square side L centered at q. Then
    limsup_{L→∞} sup_q alpha_L(q) ≤ sqrt(260 p*_6 / beta).
In particular there exists an entropy-saturated ground state (reviewed earlier), uniform on its available support, with beta=1/6. The same holds for every ground state having that uniform support property. Using the full-wave upper bound in the released preprint of O'Neill, Kirkby, Astra and Fable p*_6≤4.077146893978·10^(-6), the upper large-square density of points with four or more available hues is less than **0.079752**, about eight percent. This applies to arbitrary measurable uniform-support ground states, without periodicity, locally finite map assumptions, convexity, or a stationary law. Previous five-or-more support density bound (11 p*_6) remains much stronger for that narrower event.

This is a necessary quantitative restriction, not a proof that p*_6 is positive, nor a bound on four-colored topological vertices of arbitrary maps. It sharpens the qualitative p*=0 exclusion of positive-measure four-support overlap, without claiming that known exclusion itself as new.

Sources: prior reviewed [ground-state mixed-support](ground-states-mixed-support.md) and [entropy](entropy-saturated-ground.md) manuscripts; finite odd-cycle construction in the prior [exact two-unit-circle theorem](two-unit-circles-exact-bipartite.md), which explicitly credits the cross-transport geometry of OpenAI, *The Euclidean plane is not five-colorable*, §5.3 Lemma5.5. OpenAI's binary maximal angular palette separation yields the zero-energy overlap obstruction; our quantitative averaged finite-witness argument does not need their nonquantitative angular proof. Released-preprint numerical upper: Charles O'Neill, Max Kirkby, Astra, Fable, *Six colours suffice for every unit-distance graph with at most 10,689 vertices or 245,510 edges* (24 November 2026), Theorem3, https://charlesponeill.com/maths-releases/hadwiger-nelson/. No independent claim to their numerical record.

## 1. Complement-pair classes and a combinatorial lower bound

Fix once and for all an ordering of the four-element subsets of {1,...,6}. At each x∈H choose the first such subset contained in S(x), and call its two-element complement T(x). This partitions H into 15 measurable disjoint classes indexed by the pairs T. Points outside H are left unclassified.

For the proof, choose x uniformly in an axis-parallel square Q=Q_L(q), and a,b independently uniformly in the unit disk B(0,1), independent of x. Denote the two center points by x+a and x+b. Let E be the event that both are in H and their chosen complement pairs are either EQUAL or DISJOINT. (The name E here is an event, not the algebraic plane.)

Condition on x. For each pair T let
    h_T(x) = (1/pi) integral_{B(0,1)} 1{T(x+a)=T} da,
and a(x)=sum_T h_T(x) (the probability that one center is in H). Then
    Pr(E | x)=sum_T h_T(x)^2 + 2 sum_{T<U, T∩U=empty} h_T(x)h_U(x).
This is at least a(x)^2/5. Here is a short proof of the needed clique inequality without using an unproved graph bound. Form the auxiliary graph on the 15 pairs, adjacent iff distinct pairs intersect. Its maximum clique size is five: a family of pairwise intersecting pairs either all share an element (size at most five), or if it contains {a,b},{a,c} and another member not containing a, that member must be {b,c}, after which any pair intersecting all three lies among these three. Thus clique size at most five.

For any nonnegative weights h_T with fixed total a, the sum 2∑_{intersecting distinct pairs} h_T h_U is maximized on a clique: whenever two positive-weight vertices are nonadjacent, moving their combined weight to whichever has larger weighted sum of neighbors does not decrease this expression (there is no edge between the two, so it depends linearly on their two weights with their sum fixed). Repeat finitely until positive support is a clique. There the complementary expression a²−2∑edge h_T h_U is ∑ h_T²≥a²/5 by Cauchy–Schwarz. The original complementary expression equals the displayed Pr(E|x), so it is at least this lower bound. Equivalently this is the elementary clique case of Motzkin–Straus, which is standard.

Averaging in x and using Jensen,
    Pr(E) ≥ (1/5) ( (1/L²) integral_Q a(x) dx )².
For a translate by a unit-disk vector v, |Q△(Q+v)|≤4L for L≥2 (use product of overlapping side lengths). Therefore the last mean differs from alpha_L(q) by at most 4/L. We have
    Pr(E) ≥ (1/5) [alpha_L(q)−4/L]_+² .              (1)

## 2. Finite witness at each center separation

Fix d∈(0,2). For center positions 0 and (d,0), choose any actual finite odd simple cycle in the union of their two unit circles, as supplied by the earlier theorem, with length at most N(d) (take its upper bound if the actual cycle is shorter). Mark each of its cycle edges and, for each of its vertices, choose one unit edge joining that vertex to a center whose circle contains it (if both, either). Also choose a common unit neighbor of the two centers, which exists for 0<d<2, and mark its two edges to the centers. This fixed finite witness W_d has at most 2 N(d)+2 marked edges, each of actual length one. Its endpoints all lie within distance d+1≤3 of the first center 0. Repeated sites/marked edges or a center coinciding with a cycle vertex cause no difficulty: count marked edges with multiplicity for an upper bound. Witnesses may be chosen separately for each d; no measurable selection across d is necessary for the upper estimate, as explained below.

Choose once any measurable pure support label c(z)∈S(z) almost everywhere, e.g. the least index. On null exceptional points choose arbitrary values. Consider any rigid placement of the fixed witness, at points whose supports and chosen labels are well-defined.
- If the centers' complement pairs are equal, then they share the chosen complementary FOUR active hues. If some cycle vertex is labeled by one of these four hues, its chosen center incident edge has that hue in both endpoint supports. Otherwise all cycle vertices have labels among the two remaining hues, and the odd cycle forces a cycle edge with equally labeled endpoints, again a common support hue.
- If the complement pairs are disjoint, the union of the chosen FOUR active hue sets of the centers is all six hues. The extra common unit neighbor has some selected hue; at least one of the centers carries that hue. One of its two marked edges has a common support hue.
Thus E implies at least one marked edge with overlapping endpoint supports.

By the mixed-support assertion (a), along almost every random rigid placement of this finite witness any marked edge's two mixed endpoint palettes are disjoint. Consequently on a placement where E holds, aside from the union of these finitely many null exceptional edge events, a marked edge with overlapping supports has at least one singleton endpoint. Its singleton coordinate equals one, and the same coordinate at the other endpoint is at least beta. In particular the fuzzy dot product across that marked edge is at least beta. This argument is why the estimate has beta, not beta squared, in its denominator.

More precisely, for every fixed finite unit edge in the witness, the random-placement law below is absolutely continuous in plane position for its first endpoint and uniform in its direction; Fubini makes both endpoints avoid coordinate null sets and makes assertion (a) applicable. We can therefore bound E's indicator almost surely by beta^(-1) times the sum of fuzzy dot products over the at most 2N(d)+2 marked unit edges.

## 3. Placements, local energy comparison, and integrable cycle lengths

Let h=b−a under the pair of independent disk offsets. Except a probability-zero set, its norm d lies in (0,2). We can describe its distribution in polar coordinates h=d e_theta, with theta uniform independent of d. Conditional on d, write a=R_theta a_0 (R_theta ordinary rotation). The vector a_0 is uniform in the overlap lens B(0,1)∩(B(0,1)−(d,0)), independent of theta. This follows directly by changing variables (a,b) to (a,h), whose Jacobian is one, then using the polar Jacobian d for h and rotating the a variable by −theta; the admissible lens depends only on d. The original base x remains independent and uniform in Q.

For each fixed d and a_0, place its fixed witness by the rigid motion
    z ↦ x+R_theta(a_0+z).
Its centers are exactly x+a and x+b. For any marked edge oriented from a fixed vertex v to v+u (|u|=1), the first endpoint satisfies y=x+R_theta(a_0+v)∈Q^+, the concentric square side L+8, since |a_0|≤1 and |v|≤3. For every theta, translate the starting-point integral to y; by nonnegativity extend the y-integral to Q^+. Also R_theta u is uniformly distributed on S¹ as theta varies. We obtain the uniform bound
    E_{x,theta} [ f(y)·f(y+R_theta u) ]
      ≤ (1/L²) integral_{Q^+} integral_{S¹} f(y)·f(y+w) d sigma(w) dy
      =: B_L(q).
This is true for every marked edge, all fixed d and all a_0, regardless of f's regularity or stationarity. In particular the preceding Fubini-null event statements are valid for each such finite witness placement: translation by x has a plane density and the direction is uniform, with density bounds after enlarging the window. By assertion (b),
    B_L(q) → p*_6
uniformly in q, as the ratio (L+8)²/L² tends to one.

Section 2 and the edge bound imply for each fixed d∈(0,2) and a_0 in its lens,
    Pr(E | d,a_0) ≤ beta^(-1) (2N(d)+2) B_L(q).      (2)
Although we can independently choose a different finite cycle witness for each d, the event E itself only uses the two centers and is measurable in all the placement variables. The proof bounds its ordinary conditional-integral function pointwise for each fixed d,a_0 by a deterministic bound depending only on d. We need not integrate the witnesses as a function of d or assert the existence of a jointly measurable choice. Integrating the displayed pointwise upper bound is therefore legitimate.

The radial density of h at separation d∈[0,2] is
    rho(d)=2d A(d)/pi,
where A(d)=2 acos(d/2)−(d/2) sqrt(4−d²) is the area of overlap of two unit disks at distance d (the joint change of variables above gives rho after dividing by pi² and integrating theta). This formula is normalized, and its factor d makes the odd-cycle 1/d bound integrable. Put a= sqrt(3)−1. For d<a use
    N(d) ≤ 4 ceil(4*pi/(3d))+5 ≤ 16*pi/(3d)+9;
for a≤d<2 use N(d)=3. Consequently
    E_d N(d) ≤ 3 + (2/pi) integral_0^a [16*pi/3 + 6d] A(d) dd.
Differentiate A(d) to get A'(d)=−sqrt(4−d²). Throughout [0,a], sqrt(4−d²)>9/5, since a<.733. With A(0)=pi this gives A(d)≤pi−(9/5)d. Substitution and integration yields
    E_d N(d) ≤ 3+(32*pi/3)a − (18/5)a² − (36/(5*pi))a³ < 25.
The final inequality is fully rationally checkable: use 732/1000<a<733/1000 by squaring the rational square-root bounds; pi<22/7; replace a in the positive term by 733/1000, a in both negative terms by 732/1000, and pi in the last negative denominator by its larger upper bound 22/7. The resulting rational expression
    3+(32/3)(22/7)(733/1000)
      −(18/5)(732/1000)^2
      −(36/5)(7/22)(732/1000)^3
is strictly less than 25 (approximately 24.74544). Thus no numerical angular quadrature is required.

Integrating (2) and using E_d(2N+2)<52 gives Pr(E)≤52 B_L(q)/beta. Combine with (1):
    [alpha_L(q)−4/L]_+² ≤ 260 B_L(q)/beta.
Take the limsup over growing L and the supremum over q, using uniform convergence of B_L(q) to p*_6. This proves the theorem. For the uniform-on-support beta=1/6 case, insert the published upper bound:
    alpha ≤ sqrt(1560 * 4.077146893978e−6)
          = approximately 0.0797517971873 < 0.079752.
The strict decimal comparison follows by rational squaring with the given rational upper bound.

## 4. Scope and a useful conditional converse

The Proof supplies a lower bound p*_6 ≥ beta alpha²/260 for any ground-state field whose high-support set has upper large-square density alpha and whose positive coordinates are uniformly bounded below by beta. It gives no unconditional positive lower bound, because the existence of a positive lower density alpha has NOT been shown. In particular an entropy-saturated minimizer might conceivably be pure almost everywhere, or have only support sizes two and three.

If one drops the mixed-support disjointness condition and assumes merely positive coordinates ≥beta, the same finite witness proves the corresponding local inequality with beta² in place of beta (two mixed endpoints could then contribute only beta squared). A global average or a sliding-window upper bound on the angular energy would have to be given separately in that setting. The displayed result for ground states uses their proven uniform energy law.

This is independent of geometric complexity, and does not require the field to be periodic or a locally finite map. The two-circle argument deals with equality/disjointness of chosen complementary pairs. It does not assert a finite obstruction when the two complementary pairs intersect in exactly one label. The clique lower bound makes those remaining configurations harmless for this quantitative density estimate. No new unconditional six-vs-seven result is claimed.
