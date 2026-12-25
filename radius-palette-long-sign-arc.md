# Excluding long constant-sign arcs in a six-cycle of common exclusion continua

This complements the [fixed-four-hue union radius obstruction](radius-palette-four-union-barrier.md) by using local two-color rigidity on ordinary open neighborhoods. No extraction of a six-cycle for an arbitrary hypothetical six-coloring, or general exclusion of all such cycles, is claimed.

## 1. Statement

Retain the maximal trace palettes, spatial density cores, and common exclusion continua setup of OpenAI, *The Euclidean plane is not five-colorable*, September 23, 2026, particularly sections palettes.tex, interfaces.tex and angular.tex at https://github.com/openai/math/tree/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections. Their extraction of a cycle and final angular contradiction are for five hues. We assume six hues and the specific geometric input below; we do not import the five-hue cycle extraction into six hues.

Suppose in a weak measurable proper six-coloring there are six compact connected continua K_j with common point x, cyclic indices j modulo 6 labeling the edge between hues j and j+1. Each has approach points q_{j,n}=x+r_{j,n} w_{j,n}, r_{j,n}>0 tending to 0, with unit w_{j,n}->v_j. Assume the closed essential spatial supports of both endpoint hues of edge j are absent from its open straddling region
    Delta(K_j)={z:min_{q in K_j}|z-q|<1<max_{q in K_j}|z-q|}.
For unit direction e not perpendicular to any v_j, give each edge sign sign(e dot v_j). Let kappa=pi/3 and gamma=2 arcsin(1/(2 sqrt(3)))=arccos(5/6).

**Intermediate radius-transfer theorem (sharpened below in Section 5).** No open angular interval J on which all six edge signs are constant can have length > kappa+2 gamma (approximately 2.21857 radians, 127.11 degrees). If this interval has length > kappa, its only possible sign word is a consecutive run of three positive signs and a consecutive run of three negative signs.

Intermediate corollary. Such an extracted six-cycle is impossible if three consecutive edge rays all lie within angular epsilon of some unit direction and the other three within epsilon of its antipode, with epsilon<pi/3-gamma (approximately 0.46151 radians, 26.44 degrees). This is a strict neighborhood of the antipodal collinear split case, rather than just that degenerate configuration.

## 2. The two-color local rigidity lemma used twice

We state the elementary local even-path argument explicitly. This is the geometric mechanism of OpenAI's angular-binary-local lemma, generalized first to arbitrary circle radius for the case of open neighborhoods. All claims are about a.e. coloring and density-core exact unit edges.

If U,V are open subsets of the plane each using only the same fixed pair of hues A up to a planar null set, and p in U has a unit-distance neighbor q in V, then some open ball about p contained in U is monochromatic up to a null set. Indeed choose two nonparallel unit directions v_1,v_2 with p+v_j in V, possible since V is open and q on the unit circle about p. On a sufficiently small ball about p, all starting points z, and all sufficiently small displacements h, write h=t_1 Jv_1+t_2 Jv_2 (J the positive quarter-turn). For each move from z' to z'+t Jv, the intermediate point
    z' + (t/2) Jv + sqrt(1-t^2/4) v
is at unit distance from both endpoints and remains in V by smallness. Move endpoints stay in U. Thus the full displacement is a four-edge even path alternating between U and V. For fixed h all path vertices are translations of the starting z, so almost every z has every vertex typical and within the prescribed pair of hues (null sets removed by translation invariance). Typical unit edges properly alternate in the pair, yielding equality of colors at z,z+h. The maps are jointly measurable in z,h, so Fubini gives the equality for almost all such pairs. Restrict to a smaller ball where any difference h is permissible; change variables (z,h)->(z,z+h), and choose a typical first point by Fubini. Almost every point of this ball has its hue, as claimed. If p belongs to a connected open region of U in which every point has such a local even-path construction, overlapping monochromatic neighborhoods and connectedness imply essential constancy on that entire region.

We also need a one-sided version at two points p=x+e and q=x+R e on the same radius-one circle, R the kappa rotation. Suppose that on angular neighborhoods of e and R e, nonempty open polar product strips approaching radius one from either side each use only pair A. Sides may differ. Call them U,V; their boundary points are p,q but not necessarily in the strips. There exist two nonparallel unit directions v_1,v_2 with p+v_j strictly in V: rotate coordinates so x=0,p=1, and solve
    |r e^{i theta}-1|^2-1 = r^2-2r cos(theta)=0.
At r=1,theta=kappa the derivative in theta is sqrt(3)!=0, so points with radius r slightly on whichever prescribed side are possible inside V. Openness of V supplies a positive arc of such directions. Now choose a smaller connected polar strip U' subset U, still approaching p from radius one at an angular neighborhood of e, close enough to p that z+v_j in V for every z in U'. The open-neighborhood lemma applies at every z in U', so U' is monochromatic a.e. Choose typical radial samplings tending to one from the side of U' and use polar Fubini to obtain in the maximal unit-radius palette a fixed label from A on a whole angular neighborhood of e, almost everywhere. This is the original OpenAI one-sided local mechanism. Applying in reverse, using R^{-1} and q as base point, gives the corresponding constancy at R e.

## 3. Long sign arcs

For a direction in J, denote by O the set of hues not excluded by positive edges, and I the set not excluded by negative edges. These are constant on J. The one-sided strip argument in OpenAI angular-strips lemma applies verbatim: a positive sign means |x+e-q_{j,n}|<1 for some n by expanding squared distance at r_{j,n}->0, and points in a nearby slightly outer strip have distance >1 to x and <1 to this q_{j,n}. They belong to Delta(K_j), so both endpoint hues are absent. Negative signs give the analogous inner strip. Intersect finitely many neighborhoods to obtain an angular neighborhood with an outer strip restricted to O and inner strip restricted to I. Typical sampling radii tending to one from each side, with polar Fubini and weak-* trace compactness, imply that each unit-radius maximal palette P(e) meets both O and I almost everywhere on J. Neither set is empty because a nonempty open strip cannot be devoid of all colors.

A hue belongs to O precisely when the two incident edge signs are negative, and to I precisely when both are positive. In particular I and O are disjoint since all six hues are on the cycle. If either set is a singleton and |J|>kappa, choose a positive-measure subinterval of directions with both e and R e in J. Both palettes would contain that same singleton, contrary to the exact palette R-step disjointness (OpenAI Corollary palettes-sixty-degree). Therefore |J|>kappa requires both sets of size >=2.

A cyclic nonconstant six-sign word has an even number c of sign changes. The number of constant-sign incident pairs is 6-c, and equals |I|+|O|. Since both sign types occur and both sets size >=2, we obtain c=2 and |I|=|O|=2. Hence there is exactly one run of each sign, each of length 3 (a run of length r contributes r-1 internal vertices). This proves the second assertion, without an enumeration.

Fix now such a split interval J, length > kappa+2 gamma, represented by an open real angular interval of that length (if longer than a semicircle, select a subinterval still exceeding the threshold; kappa+2gamma<pi). Write A=I,B=O, two disjoint hue pairs, C the two remaining hues. For every base angle theta with theta and theta+kappa in J, both of the corresponding radius-one inner strips use pair A and both outer strips use pair B. Apply the one-sided local rigidity lemma in Section 2 for A and B at these two angles. It gives a fixed A-label and fixed B-label in the maximal palette a.e. on an angular neighborhood of theta, and also a fixed A-label and fixed B-label on a neighborhood of theta+kappa. Shrink these neighborhoods so that they match after rotation for some open subinterval. Their corresponding A-labels must differ, and their B-labels must differ, by exact R-step disjointness of the maximal palettes on a full-measure set of that subinterval. Thus across the two neighborhoods the two selected payloads are complementary within A union B.

Consider their sum at the base angles:
    p = x+e^{i theta}+e^{i(theta+kappa)}
      = x+sqrt(3) e^{i(theta+kappa/2)}.
The two unit directions are nonparallel, and the map from the two independent nearby angular coordinates to x+e+v is a local diffeomorphism with nonzero sin(kappa) Jacobian. By OpenAI palette-transfer (or its density form), for almost every nearby pair of angles, their sum excludes all four fixed hues A union B, since the first palette contains one pair of them and the second its complementary pair on the respective independent angular neighborhoods. Change of variables therefore gives an actual open planar neighborhood of p which uses only fixed C almost everywhere. The argument does not merely impose a condition on the exact radius-sqrt(3) trace; it works on a two-dimensional open image because the selected palette labels were made locally constant separately.

In angular variables on radius sqrt(3), this is true at every theta' in the open real interval
    J' = {theta+kappa/2: theta,theta+kappa in J}.
Its length is |J|-kappa>2 gamma. At each theta' such that theta',theta'+gamma both in J', the two radius-sqrt(3) points are at distance 1, and both have open C-restricted neighborhoods. Apply the open-neighborhood local rigidity lemma (Section 2) to obtain a monochromatic open ball about the first point, up to null sets. In particular its hue is a genuine density-one hue, locally constant along the angular arc of all theta' with theta',theta'+gamma in J'. This arc is connected and has length |J'|-gamma>gamma. The hue is locally constant everywhere on that arc, so one fixed hue throughout. There exist two angles theta',theta'+gamma both in this very arc, and their points are at distance one, contradicting properness of density-one points.

This proves the claimed length bound. Unlike the previous global radius-palette theorem based on irrationality of gamma, this local long-arc argument needs only an actual self-step on the target radius (irrationality is unnecessary), precisely because the palette restrictions have been upgraded to open region color restrictions and local binary rigidity.

For the corollary, take e in the interval of angles of distance less than pi/2-epsilon from the axis direction. All three rays clustered near that direction have positive sign and all three near the antipode have negative sign. This interval has length pi-2epsilon>kappa+2 gamma when epsilon<pi/3-gamma, contradicting the theorem.

## 4. Scope

This is a geometric restriction on hypothetical common-exclusion six-cycles, including strongly clustered configurations with noncollinear rays. Six-cycle ray configurations with shorter sign arcs remain open. The proof neither supplies a six-coloring nor derives a six-cycle from a general six-coloring. In particular local finiteness of cyclic transition centers and full-cycle extraction, which are hard steps of the known five-color proof, have not been generalized here.

## 5. Sharpening the long sign-arc bound to 120 degrees

The earlier radius-sqrt(3) proof of kappa+2gamma threshold is correct but a direct application of its source-strip rigidity gives the stronger bound below. Retain the radius-palette fixed-four-union theorem separately, where this local overlapping-interval argument does not apply.

Use the exact six-cycle common-exclusion continuum hypotheses of Section 1 above; no general six-color extraction assumed. Put kappa=pi/3.

**Sharper theorem.** Every open angular interval J with constant signs of the six limiting directions has length <=2kappa. If |J|>kappa its sign word must be consecutive runs of three positive and three negative signs. In particular three consecutive edge rays within epsilon<pi/6 of an axis direction and the other three within epsilon of its antipode are impossible.

Proof. Inside/outside allowed sets I,O are disjoint, fixed on J, and each is met by the maximal unit-radius palette almost everywhere. Neither empty. If |J|>kappa, then the unit-radius consecutive-step disjointness excludes either being singleton by overlap of J,J-kappa. The counts of same-sign incident pairs on the six-cycle sum to 6 minus the even positive number of sign changes. Hence both sets have exactly two labels, and the signs are 3+3 consecutive runs as explained in the earlier note.

Let A=I (one fixed hue pair). Consider the nonempty angular interval I_0={theta:theta,theta+kappa in J}, length |J|-kappa. At every theta in I_0 the inner strips near directions theta,theta+kappa use only A. The fully proved one-sided local binary rigidity lemma from Section 2 above yields a fixed member of A in the unit-radius palette on some angular neighborhood of theta, and likewise near theta+kappa. Since every unit-radius palette on both angular intervals meets A, consecutive-step disjointness makes its A-intersection a singleton a.e. In particular the selected A-hue is locally essentially constant on connected I_0 and hence essentially one hue on I_0 (overlapping open angular neighborhoods have positive measure; their local essential constants must agree, and a countable subcover disposes of null exceptions). Consecutive-step disjointness forces the other member of A almost everywhere on I_0+kappa.

If |J|>2kappa, then |I_0|>kappa, so I_0 and I_0+kappa have a positive-length intersection. They cannot have opposite essential A-values there. Contradiction. This already proves the sharper bound, without passing to radius sqrt(3). One can restrict to a subinterval of length between 2kappa and pi if necessary to avoid angular-wrap ambiguity.

For the clustering condition the common fixed-sign angular interval has length at least pi-2epsilon>2kappa when epsilon<pi/6. Contradiction.

No general six-cycle exclusion or whole-plane non-six-colorability is asserted.

*AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.*
