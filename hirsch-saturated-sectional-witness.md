# A saturated sectional witness that does not lift

7 December 2026 · AI-assisted mathematical research note · Not peer reviewed

**Abstract.** We exhibit two rational nine-vertex planar-core bases whose complementary placement passes the complete forward and reverse sectional tests, including strict wins against the inactive shadows. Every marked star splits between the two required winners. Nevertheless the full five-prismatoid at this placement has exact width five. Positive-dependence certificates also exclude two ways of lifting these winner tables away from the sections. Thus the saturated sectional test is not sufficient for a geometric closed cycle; the separation persists for independently perturbed rank-two bases in the precise sense below.

## 1. The separation

In the cyclic route under consideration the two four-dimensional bases have marked groups $A,C$ and $B,D$. For each actual facet containing a marked vertex, the outward normal must have its unique opposite winner in the successor group of $A\to B\to C\to D\to A$. At 18 total vertices the strict geometric pattern requires all eight marked stars to *split*: the facets incident to each mark must select both of the two permitted successors [4, §6]. For a rank-two base the marked vertices span a plane. Its sectional test asks whether a restricted opposite normal wins over the **entire** section in that plane, not just over the four marks. The test is saturated when every star splits. These are necessary conditions in this particular cyclic route, not a characterization of width-six prismatoids [2,3].

**Proposition.** There is a rational pair of nine-vertex rank-two merged-cap bases with complementary active planes and 36 strict complete sectional wins in a common relative orientation. All eight stars split, with the cyclic group rule. Neither base has a two-line separator of its four marked sectors. The actual five-prismatoid at the displayed placement has 154 facets and width five. For the two displayed winner tables:

1. With the exact local bases fixed, **no affine placement** realizes either table against all the vertices in its direction, even if the gates are allowed to change.
2. With the source fixed and the four displayed opposite marked images fixed, **no positive projective lifting** of the opposite base realizes the required inactive-vertex comparisons in either direction.

The existence of saturated bidirectional sections and the nonexistence in (1) for those same labeled winner tables persist together in independent open neighborhoods relative to the rank-two stratum. We make no openness assertion about the width, and do not exclude other winner tables for these shapes.

The earlier symmetric angular obstruction and the merged-cap star obstruction with a two-line separator [5,6] have different scope. At each target here, $(1,2)$ and its negative strictly expose marked vertices of *different* groups. Two lines through the origin would put opposite rays in opposite quadrants, which must correspond to the same group under an alternating four-sector separation. Thus this example tests saturation outside that hypothesis.

## 2. Exact bases and placement

Fix $\varepsilon=1/10000$. For each of the two rows below, divide its entries by $10^8$ and read them as $(u_0,\ldots,u_3,v_0,\ldots,v_3,z)$. Write $R$ for the counterclockwise quarter-turn in the planar coordinates $x,y$, and set
$$
q_i=R^i(3/4,1/4)+\varepsilon R^i(u_i+v_i,u_i-v_i),\qquad 0\le i\le3 .
$$
~~~text
first:  35973823  529290 2368529 412885  -100000000 -100000000 -100000000 -100000000 100000000
second: 97360939 1296204  520250 688832   100000000 -100000000 -100000000   67922734 100000000
~~~

The affine functions $g_i=1+b_i x+c_i y$ for $0\le i<4$ vanish on the lines through $(q_1,q_2),(q_2,q_3),(q_3,q_0),(q_0,q_1)$, respectively. Set $g_4=1-sx-ty$ with $s=11/10+\varepsilon z$, $t=7/10$, $h=1/5$. Rescale the five functions by $(1+k_0,1+k_1,1,1,h)$, where
$$
\begin{pmatrix}b_0&b_1\\c_0&c_1\end{pmatrix}\binom{k_0}{k_1}
=\binom{hs-\sum_{i=0}^3b_i}{ht-\sum_{i=0}^3c_i}.
$$
They sum to a positive constant. Use these as planar restrictions of the five barycentric coordinates in the affine hyperplane with that coordinate sum. Take the five inactive coordinate vertices (labels 0–4) and the four marks from $(1,0),(-1,0),(0,1),(0,-1)$ (labels 5–8). Let $a$ be the diagonal intersection in barycentric coordinates and $\beta,\gamma$ the plane directions before recharting. Make the centered perspective change $a+w\mapsto a+w/(1+p\cdot w)$, where $p$ is supported on coordinates 0 and 3 and prescribed by $p\cdot\beta=1/3,\ p\cdot\gamma=-1/3$. The nine denominators are strictly positive. Rescaling the charted plane coordinates by $4/3,2/3$ gives the normalized marks $(1,0),(-2,0),(0,1),(0,-1/2)$.

In each base the exact hull has 18 simplicial facets, exactly one mark in every facet, and strict antipodes. The inactive simplex section has five vertices, four of which survive in the octagonal active section. A nonmarked section vertex must lie in the inactive simplex: its minimal base face cannot contain a mark, since the segment from that mark could then continue through the section vertex inside both the face and the active plane.

Use the following **raw**, unscaled gate columns in the first four barycentric coordinates:
~~~text
F0 = ( 3113544911483, -6148146362340,  3236651197320, -3971371550356)
F1 = ( 8125766487056, -6129297555792,  7473014257302, -3812999062342)
G0 = (-2949630636172,   270149388650,  -760138516533,  2161157325942)
G1 = (-5760800039593,  1250802414016, -1050576407507, 10005000000000)
~~~
Let $U_A,U_B$ be the normalized active direction matrices. In coordinates centered at the two marked diagonal intersections the common relative map is $T=[F\mid U_A][U_B\mid G]^{-1}$. The complementary minors are nonzero and $TU_B=F,\ T^{-1}U_A=G$. The forward and reverse rules preserve and swap the axis-group types, respectively. The exact replay checks every facet's complete sectional win and every split. It finds 18 forward and 17 reverse facets whose chosen mark loses to an original inactive vertex in this raw placement, with exactly one strict inactive loss at each such facet and no ties.

Lift the first base at height $+1$ and the image of the second under this **same raw** $T$ at height $-1$. Exact enumeration of supporting facets and ridge adjacency gives 154 facets and width five. With combined labels 0–8 and 9–17 on the two bases, one shortest path has the following four internal facets:
$$
(0,1,2,5,11),\quad(0,1,5,11,16),\quad(1,5,11,13,16),\quad(1,10,11,13,16).
$$
The width is checked by enumerating all supporting mixed five-vertex sets, deduplicating facets, joining them when their homogeneous intersection rank is four, and running breadth-first search. It is not inferred merely from the failed full-space comparisons.

## 3. Why these winner tables do not lift

**Affine placement with fixed bases and winner table.** For each source facet normal $n_f$, displayed winner $w_f$, and distinct opposite vertex $v$, the required inequality is $n_f L(w_f-v)>0$ in 16 linear entries of the affine placement's linear part $L$. The translation cancels. In each direction 17 such rows have a strictly positive dependence and rank 16. They exclude every affine placement with the given table, regardless of whether it keeps the displayed gate. The two strictly positive cofactor dependences and their ranks persist under small shape perturbations. Meanwhile the original sectional margins and complementarity are strict, so they also persist with the same labels and continuously chosen planar coordinates. This gives the open coexistence stated above.

**Projective lift with the marked images fixed.** The four marks are a projective frame of their plane. Any projective lift preserving their specified images therefore has the prescribed restriction to their three-dimensional homogeneous span, up to scale, and has ten coefficients in its two remaining free homogeneous columns. For an inactive image $X$, write $X_{\rm sp}$ for its spatial coordinates and $X_{\rm den}$ for its denominator. Positivity of $X_{\rm den}$ allows the desired comparison to be written
$$
                 (n_f\cdot w_f)X_{\rm den}-n_f\cdot X_{\rm sp}>0 .
$$
It is affine-linear in those ten coefficients. After adding a positive homogenizing constant, each direction has 12 rows of rank 11 with a strictly positive dependence. This excludes every positive projective target lift with the prescribed active images and fixed source, including all affine supplements of the corresponding gate. The certificate uses positive rescaling of the gate rays for convenience; output dilation preserves feasibility of this one-way lifting problem. The width and raw-placement counts above always use the printed, unscaled gates.

## 4. Replay and limits

[verify_full_saturated_section_pair.py](verify_full_saturated_section_pair.py) checks the two exact local hulls and the complete saturated comparison; use its **--width** option for the exhaustive five-dimensional check. [verify_anisotropic_offplane.py](verify_anisotropic_offplane.py) and [the indexed supports](anisotropic-offplane-certificates.json) reconstruct the off-plane rows and check their positive cofactor vectors and full ranks. These replays use Python 3 and its standard library only. The finite fixture was found with AI-assisted mathematical work and rationalized numerical proposals; the statements use exact integer and rational replay, additionally cross-checked by a separate implementation. This note has not been peer reviewed.

A width-six five-prismatoid with 18 vertices would give a dimension-13 Hirsch counterexample by the strong $d$-step construction [1]. The witness here has width five. Neither a new low-dimensional counterexample nor a general obstruction to all planar-core closed cycles is claimed.

### References

1. F. Santos, [*A counterexample to the Hirsch conjecture*](https://doi.org/10.4007/annals.2012.176.1.7), Annals of Mathematics 176 (2012), 383–412.
2. B. Matschke, F. Santos and C. Weibel, [*The width of five-dimensional prismatoids*](https://doi.org/10.1112/plms/pdu064), Proceedings of the London Mathematical Society 110 (2015), 647–672.
3. V. Venkatesh, [*A counterexample to the Hirsch conjecture in dimension 14*](https://hexagonmath.org/2611.01335v2), preprint, version 2 (2026).
4. [*Vertex and normal-pencil obstructions for a 13-dimensional Hirsch construction*](https://github.com/Cr-Chromium-24/astra-math-notes/blob/9a5633493712c745ac8e4d1fe028d20fdaf0b9b2/hirsch-cyclic-prismatoid-obstructions.md), companion note (2026).
5. [*Active-core spanning and sectional obstructions for 18-vertex cyclic prismatoids*](https://github.com/Cr-Chromium-24/astra-math-notes/blob/61560013941fe20355ed965b4afba49bb4a18667/active-cores-of-18-vertex-cyclic-prismatoids.md), companion note (2026).
6. [*A star-saturation obstruction for merged-cap cyclic prismatoids*](https://github.com/Cr-Chromium-24/astra-math-notes/blob/fd27233616a3381a2b7ff99aead6ebaf7301a933/hirsch-merged-cap-star-saturation.md), companion note (2026).
