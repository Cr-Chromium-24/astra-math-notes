# Exact parabolic returns remove a purely two-slot soft tangent

AI-assisted research note, not peer reviewed. This uses the curvature of the displacement circle, rather than the first-order characteristic-plane bound. It removes isolated two-slot softness for any nonantipodal pair, not the remaining case of three or more soft slots.

## 1. Statement

Let \(a:\mathbb R^2\to\{0,1\}\) be measurable and \(M\subset\mathbb R^2\) measurable. Fix a baseline hexagon \(p_j=u_{t_0+j\pi/3}\) on the unit circle, with \(u_t=(\cos t,\sin t)\). Assume the parity
\[
                  \bigoplus_{j=0}^5 a(x+u_{t+j\pi/3})=0
\tag{1}
\]
holds for product-a.e. \((x,t)\) with \(x\in M\), or just in the root/angle patch used below. In the no-equal-roof problem this follows from the six-slot counting identity in the [fractional-mate note](equal-roofs-fractional-mate.md). No BV or continuity is assumed.

Select two distinct nonantipodal indices \(A,B\). For prescribed binary values \(q_j\) of the four other slots and a spatial center \(x_0\), write
\[
 {\mathcal E}(r)=
 |B(x_0,10r)\setminus M|
 +\sum_{j\notin\{A,B\}}
     |\{y\in B(x_0+p_j,10r):a(y)\ne q_j\}|.
\tag{2}
\]
There are constants \(r_0,\epsilon_0,C>0\), independent of all the measurable data, such that if \(0<r<r_0\) and \({\mathcal E}(r)\le\epsilon_0r^2\), then there are \(q_A,q_B\in\{0,1\}\) with
\[
       \bigoplus_{j=0}^5 q_j=0,\qquad
       |\{y\in B(x_0+p_i,r/2):a(y)\ne q_i\}|\le C{\mathcal E}(r)
                  \quad (i=A,B).
\tag{3}
\]
It suffices that (1) holds on \(B(x_0,10r)\cap M\) at angles \(|t-t_0|<r/4\). The constants can be taken uniformly in rotation and the pair of distinct nonantipodal indices.

Thus a sequence of almost full-density marked root disks can never have exactly two nonantipodal spatial slots genuinely mixed, while the other four are asymptotically hard in their full-radius spatial balls. In particular it rejects the exact first-order adjacent-swap stripe model as a true tangent with four locally hard mates. It does not assert that an arbitrary no-equal-roof coloring has such a two-slot tangent.

There is also an exact two-site statement without the other four slots. If a fixed relation
\[
      a(x+u_{t+i\pi/3})\ \oplus\ a(x+u_{t+j\pi/3})=b
\tag{4}
\]
holds at product-a.e. root and angle on \(M\times I\), for distinct nonantipodal \(i,j\) and a connected open angular interval \(I\), then for a.e. \(x\in M\) each of these two angular flags is constant a.e. on \(I\). Its value may depend on the root. This applies in particular if an angular patch of marked poses really uses only two isolated adjacent-swap words, not merely if the words jointly have high probability on some subsequence of pose boxes.

## 2. Four curved returns

Set \(D=p_B-p_A\), \(d=|D|>0\), \(n=D/d\), \(v=Jn\), where \(J\) is the positive quarter-turn. The components below are in the orthonormal \((n,v)\) system. For \(0<r<r_0\) define
\[
 C_r(\theta)=\left(d\,\frac{\cos(r\theta)-1}{r^2},
                  d\,\frac{\sin(r\theta)}r\right).
\tag{5}
\]
This has its smooth \(\mathcal C^2\) continuation at \(r=0\) given by \((-d\theta^2/2,d\theta)\). For a chord of the same length as \(D\), rotated through \(r\theta\), (5) gives its normal/tangential increments relative to \(D\) in units \(r^2,r\).

Take two disjoint short intervals \(J_-\), \(J_+\) about \(-1/8,+1/8\), each inside \((-1/4,1/4)\), and let \(\theta_0\in J_-\), \(\theta_2\in J_+\) be independent controls. If \(\Delta\in\mathbb R^2\) is sufficiently small, solve
\[
 C_r(\theta_1)+C_r(\theta_3)
              =C_r(\theta_0)+C_r(\theta_2)-\Delta
\tag{6}
\]
for \(\theta_1,\theta_3\) near \(\theta_0,\theta_2\). This is a uniform \(\mathcal C^1\) inverse function calculation: at \(r=0\), the columns \((-d\theta_1,d)\), \((-d\theta_3,d)\) have determinant \(d^2(\theta_3-\theta_1)\ne0\); compactness of smaller disjoint control intervals gives common neighborhoods. At \(\Delta=0\) the chosen inverse returns exactly \((\theta_1,\theta_3)=(\theta_0,\theta_2)\). Shrinking the fixed \(\Delta\) neighborhood if necessary gives all \(|\theta_i|<1/4\), bounded derivatives, and
\[
               \partial_{\theta_0}\theta_1>1/2,\qquad
               \partial_{\theta_2}\theta_3>1/2
\tag{7}
\]
uniformly. At \(r=0\) the same statements are interpreted using the continued \(C_0\); exact chords are used only for \(r>0\).

Choose a fixed small \(\eta>0\) such that differences in \([-2\eta,2\eta]^2\) belong to this \(\Delta\) neighborhood. Sample independently \(Y,Y'\) uniformly in a rectangle \(Q\) of half widths \(\eta r^2,\eta r\) in the \(n,v\) axes, with any center in \(B(x_0+p_A,r)\). Put \(\Delta=((Y'-Y)\cdot n/r^2,(Y'-Y)\cdot v/r)\). Also sample the independent free angles uniformly in \(J_-,J_+\). With \(D_i=R_{r\theta_i}D\), walk
\[
      Y\ \longrightarrow\ Y+D_0\ \longrightarrow\ Y+D_0-D_1\
       \longrightarrow\ Y+D_0-D_1+D_2\ \longrightarrow\ Y'.
\tag{8}
\]
Equation (6) gives the final endpoint exactly. The \(A\)-side endpoint of the \(i\)-th chord in (8) is
\[
        U_0=Y,\quad U_1=U_2=Y+D_0-D_1,\quad U_3=Y'.
\tag{9}
\]
Thus chord \(i\) is between \(U_i\) and \(U_i+D_i\), read forwards or backwards. Its hexagon root is \(X_i=U_i-R_{r\theta_i}p_A\), and its slot \(j\) is \(Z_{ij}=U_i+R_{r\theta_i}(p_j-p_A)\). All roots are in \(B(x_0,10r)\), and each \(Z_{ij}\) in \(B(x_0+p_j,10r)\), by the bound \(|\theta_i|<1/4\), \(|D|\le2\), and the bounds on \(Y,Y'\) and the four chord perturbations. The rotation angle for (1) is \(t_0+r\theta_i\).

## 3. Work in spatial \(r^2\)-density despite thin pose strips

Use normalized \(Y\) coordinates \(Y=Y_c+r^2\xi n+r\tau v\). Changing from the four independent endpoint coordinates to \((\xi,\tau,\Delta_n,\Delta_v)\) has determinant 1 and leaves a bounded joint density on a fixed bounded box. Subsequently hold \((\xi,\Delta_n,\Delta_v)\) and one free angle fixed; no renormalization by the size of a conditional intersection is needed.

For chord \(0\) vary the control \(\alpha=\theta_0\), for chord \(1\) also vary \(\theta_0\), for chord \(2\) vary \(\theta_2\), and for chord \(3\) also vary \(\theta_2\). In each case \(\partial_\alpha\theta_i\ge1/2\), by (7) for the two solved angles, and by direct differentiation for the other two. In (9), at fixed \(\Delta\), the normal component of any free-angle derivative of \(U_i\) is \(O(r^2)\): this is obvious for \(Y,Y'\), and follows from \(D_i\cdot n=d\cos(r\theta_i)\) for the differences of chords. The tangent-coordinate derivative in \(\tau\) is exactly \(rv\) for all \(U_i\). In particular
\[
\begin{split}
    \partial_\alpha(n\cdot X_i)
       &=-r\, n\cdot J R_{r\theta_i}p_A\,\partial_\alpha\theta_i+O(r^2),\\
    \partial_\alpha(n\cdot Z_{ij})
       &= r\, n\cdot J R_{r\theta_i}(p_j-p_A)\,\partial_\alpha\theta_i+O(r^2).
\end{split}
\tag{10}
\]
The leading coefficient in the first line is nonzero: on the unit circle \(n\cdot Jp_A=0\) would put \(p_A\) parallel to \(p_B-p_A\), forcing the selected distinct points antipodal. In the second line the leading coefficient is nonzero for all \(j\notin\{A,B\}\): the line \(n\cdot J(p-p_A)=0\) meets the circle at exactly \(p_A,p_B\). By (10) and small \(r\), each spatial map \((\tau,\alpha)\mapsto X_i\) or \(Z_{ij}\) has Jacobian at least \(c r^2\) in absolute value, uniformly in the held coordinates. It is injective on its full parameter box: its normal coordinate is strictly monotone in \(\alpha\), independent of \(\tau\), and then the tangent coordinate is affine with slope \(r\) in \(\tau\). This applies to arbitrary measurable restrictions of that box as well. The area formula and bounded remaining parameter intervals give
\[
 \mathbb P(X_i\in S)\le C|S|/r^2,\qquad
 \mathbb P(Z_{ij}\in S)\le C|S|/r^2\quad(j\notin\{A,B\}).
\tag{11}
\]
These are spatial root/site bounds. They do not assert a uniform \(r^{-3}\) density for the joint root/angle poses on the thin strip.

For the latter poses only nonsingularity is required. At fixed \(\Delta\) and the other free angle, use \((\xi,\tau,\alpha)\) as inputs to \((X_i,t_0+r\theta_i)\). Since \(\theta_i\) depends on the free angles and \(\Delta\) only, the Jacobian has absolute value \(r^4\partial_\alpha\theta_i>0\); the two spatial derivatives are \(r^2n,rv\). Thus the preimage of every pose-null exception is null, separately for each of the four chords. This argument also covers all prescribed fixed-angle patch assumptions by the strict bound on \(|\theta_i|\).

## 4. Purity on full spatial disks and the isolated-mode corollary

By (11), the probability of a failed mark root or failed comparison at a prescribed hard spatial slot anywhere on (8) is at most \(C{\mathcal E}(r)/r^2\). At every remaining chord (1) yields \(a(U_i)\oplus a(U_i+D_i)=b\), where \(b=\bigoplus_{j\notin\{A,B\}}q_j\) is the same at all four comparisons. Traversing the four gives \(a(Y)=a(Y')\). Consequently every such parabolic rectangle \(Q\) has minority fraction at most \(C{\mathcal E}(r)/r^2\), uniformly in its center. Indeed if a fraction \(m\) has value 1, the independent endpoint disagreement is \(2m(1-m)\), which bounds the minority fraction below it.

If \({\mathcal E}(r)/r^2\) is sufficiently small, any two strip centers whose normal and tangential coordinate separations are less than one half the corresponding half widths must have the same majority value: their overlap exceeds half the strip area, while the sum of their minority areas is less than half. Such shifts chain any two centers in the ball \(B(x_0+p_A,r)\) by partitioning a segment into finitely many small steps. Let \(q_A\) be the common majority. Integrate the minority-area bound over all centers in this ball. Every point in the concentric radius \(r/2\) ball lies in the full translate's worth of strips (the translate is contained in the radius \(r\) ball of centers for small fixed \(\eta\)). Fubini gives the claimed \(C{\mathcal E}(r)\) bound on that smaller ball. Interchange \(A,B\) for the other bound. Finally use (1) on a small fixed fraction of the radius-\(r\) root ball and angle window of length a fixed fraction of \(r\). Those poses put the selected slots in their radius-\(r/2\) balls. The mass of any flag mismatch or mark failure there is \(O(r{\mathcal E}(r))\), by translating at fixed angle; the full pose patch has mass \(\asymp r^3\). With small enough \(\epsilon_0\), a good pose exists and has the six prescribed values. It proves the parity in (3).

For (4) repeat the four-chord proof with no ancillary flags and with the fixed \(b\) directly. The bound on each full radius-\(r/2\) slot ball now uses only \(|B(x,10r)\setminus M|\), and is \(o(r^2)\) for every Lebesgue density-one \(x\in M\), uniformly over \(\theta\) in each compact connected subinterval of \(I\) (choose all comparison angles inside \(I\)). For each sufficiently small \(r\) the majority is the same at all angles in that subinterval: along a continuous angular path, successive radius-\(r/2\) balls with centers displaced by at most \(r/8\) have a fixed positive overlap fraction. For a.e. \(x\in M\), a.e. \(t\) has \(x+u_{t+i\pi/3}\) an \(a\)-density point, by Fubini and translation at fixed angle. At such angles the ball majorities converge to the value of \(a\). The common angular majority at each \(r\) therefore makes these density values equal a.e. Exhaust \(I\) by overlapping subintervals and handle the second slot identically. No angular differentiability of \(a\), no boundary assignments, and no aperture outside \(I\) are used.

## 5. Limits of the method

The hypersurface of perturbed chord displacements has curvature, so the two separated \(O(r)\) rotated pivots give access to an \(r^2\) normal scale. Access is enough because root and ancillary errors are pulled back at the full two-dimensional spatial scale in (10)–(11). Without four approximately hard ancillary spatial sites, a bad-mode set stated only as \(o(r^3)\) in joint root/angle space could concentrate on the thin charts (which have \(r^4\) Jacobian). Also, when \(A,B\) are antipodal, \(n\cdot Jp_A=0\), and the root estimate (11) fails; the present proof makes no such assertion. A future global proof must force an appropriate isolated mode, control the other modes, or supply a different exact argument.

## 6. Four hard macro slots force the other two macros hard

Use the no-equal-roof macro alphabet \(0,1,2\), with 0 the omitted hue \(h\) and 1,2 the two residual bipartition sides. At a.e. marked hexad the word has zero or two nonadjacent zeros; its remaining entries alternate in their cyclic order. The word classification used below is proved in the appendix.

In the parabolic lemma's setting, suppose the four known spatial sites have nearly fixed **three-state macro** values on their full \(10r\) disks. Define \(E(r)\) by (2) there, but with error measured for those three-state values, not just the zero flags. Assume \(E(r)/r^2\) is small. If the remaining two sites are nonantipodal, apply the parabolic lemma to the zero flags, so all six zero positions are fixed with \(O(E(r))\) spatial area errors in their smaller disks. At a pose with these values and the other four macro values as prescribed, one retained hard nonzero entry determines all remaining bits by their cyclic alternation. There must be such an entry: at most two sites have macro value 0, and four sites were recorded. Thus at most one admissible word agrees with all these tests. If the two unrecorded sites are antipodal, use instead the Hamming-distance-two classification: already at most one admissible word agrees with the other four macro values, because the only possible two-position changes have adjacent positions.

Here existence of the compatible word and the return from pose control to actual spatial hardness need only the ordinary broad chart. Sample \(|x-x_0|<r/8,\ |t-t_0|<r/32\), using Lebesgue measure on poses. The bad mark or recorded-site mass, including the parabolic zero flag errors when needed, is \(O(rE(r))\), by fixed-angle translation. There is a legal pose with all tests whenever \(E(r)/r^2\) is small. On every good pose the word is the unique compatible one. At each angle in that window the translated root ball contains the entire \(r/16\) disk about the nominal spatial point \(x_0+p_j\), for each \(j\). Thus integrating the wrong macro flag in those common disks over all the angles gives spatial wrong area \(O(E(r))\) for every slot. This is a dichotomy only when four local spatial macro disks are already known to be hard; it does not establish that such disks occur at an arbitrary angular transition.

## 7. Four-soft first-order model with two simultaneous swaps

There is a genuine four-soft limitation to the first-order characteristic argument. Use the four allowed words
\[
                   012012,\quad102012,\quad012102,\quad102102,
\]
obtained from \(012012\) by independently exchanging the entries in slots \(0,1\) and slots \(3,4\). All four are legal opposite-only words. Let \(p_j=u_{j\pi/3}\), \(n=p_1-p_0\), and \(\gamma=n\cdot Jp_0=n\cdot Jp_1\ne0\). Since \(p_3=-p_0,\ p_4=-p_1\), the equal projection for slots 3,4 is \(-\gamma\). In the first-order pose coordinates \(X_j=W+T Jp_j\), use arbitrary Boolean functions \(\varphi_+,\varphi_-\), deciding the first swap by \(\varphi_+(n\cdot X_j)=\varphi_+(n\cdot W+\gamma T)\) on slots \(0,1\), and the second by \(\varphi_-(n\cdot X_j)=\varphi_-(n\cdot W-\gamma T)\) on slots \(3,4\). Both arguments can vary independently on a pose box; slots 2 and 5 are hard. Choosing either steps or rapidly oscillating stripes therefore gives a truly four-soft first-order instance. Every baseline-adjacent linearized comparison across the two variable pairs separately retains equal projected coordinates in that pair; comparisons with other, hard slots are also proper since the hard value is 2, and there is no adjacency between distinct variable pairs. Thus adding linearized unit comparison propriety does not force that only a single pair is soft.

This model is not an exact finite-scale solution. If its insulating identities (one zero in each chosen adjacent pair) held exactly on a marked angular product patch in the nonlinear problem, the isolated two-site parabolic theorem would apply to both pairs. The issue is forcing such a product patch or controlling deviations from the two pair identities, not just observing that the four words are compatible at first order.

## 8. Antipodal spatial-density obstruction

For antipodal selected slots, \(n\) is radial at each site, so the leading root normal derivative in (10) of the parabolic proof vanishes exactly. Root points on those curved returns generally range in rectangles of normal width \(r^2\) and tangential width \(r\), rather than sampling spatial density at full \(r^2\) area scale. Ordinary disk density does not control those rectangles at a specified orientation.

For example, in the \((n,v)\) coordinates, delete the cusp \(H=\{(\xi,\tau):|\xi|\le\tau^2,\ |\tau|<1\}\) from the plane, and add the origin back to the mark. For \(r<1\), the missing planar disk area is at most \(4r^3/3\), so the origin is a density-one marked point. Yet the rectangle \([-r^2,r^2]\times[-r,r]\) misses exactly \(4r^3/3\) marked area, one third of its area, at every scale. Thus an estimate against missing disk area \(o(r^2)\) cannot substitute for the missing-strip condition in an antipodal-only *binary* flag argument. The macro result in §6 avoids this entirely by exact combinatorics. No general obstruction to antipodal arcs, nor any six-coloring extending this cusp, is claimed.

## Appendix: the twenty macro words

Use three macro values \(0,1,2\), with 0 the omitted hue and \(1,2\) the two residual bipartition sides. The hypothesis of no equal-bit \(gh\) roofs allows exactly 20 cyclic six-words: two alternating words with no zeros; and, for each of the nine nonadjacent pairs of zero positions, the two alternating assignments of residual values around the remaining four slots. No three-zero word works, since traversing the residual positions would then make three flips. Same macro adjacency is forbidden.

The only Hamming-distance-two pairs of distinct allowed words exchange a 0 with an adjacent residual value. Both zero-free words are isolated in this distance graph: a two-position replacement inserting zeros into an alternating six-word leaves equal residual values at each new zero's two neighbors, and the two zero-free words differ at all positions. If two words have identical zero positions but differ, all four residual values differ. Otherwise Hamming distance two moves one zero from \(j\) to \(k\) and retains the other. If \(j,k\) are nonadjacent, both arcs between them still contain at least one common residual position (for shorter distance two, its sole interior position is adjacent to both and cannot be the common zero). Between common residual sites on opposite arcs the count parity of residual steps changes when the moved zero switches from one endpoint to the other. Alternation would change one of the retained values, contradiction. For adjacent \(j,k\), moving the zero past the single exchanged residual preserves their cyclic ordering, so exactly one adjacent swap is possible for each word and ordered local choice where the common zero is nonadjacent to both. There are 24 undirected word pairs: six adjacent position pairs, two locations of the common zero nonadjacent to both, and two choices of cyclic alternating residual assignment.

The [short exact replay](verify_plane6_curvature_resonance.py) checks the finite word classification independently.
