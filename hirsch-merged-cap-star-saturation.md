# A star-saturation obstruction for merged-cap cyclic prismatoids

7 December 2026 · AI-assisted mathematical research note · Not peer reviewed

**Abstract.** We give an exact obstruction for an open family of planar merged-cap bases in the 18-vertex closed cyclic route to a dimension-13 Hirsch counterexample. If two lines separate the four marked normal sectors of the target section, then at most one of the four source stars can split between its two permitted winners. A strict 18-vertex closed cycle needs all its stars to split. Separately, an explicit pair inside our exclusion passes all 36 tests of the earlier, unsaturated bidirectional sectional relaxation. Thus the new obstruction does not follow from failure of that relaxation.

## 1. Setting and result

Consider two convex four-dimensional bases in common horizontal coordinates. An outward normal to a facet of one base **selects** the unique maximizing vertex on the other, when there is one. In the strict closed cyclic route, the selected groups are $A,C$ on the first base and $B,D$ on the second, and every actual facet containing a member of a selected group must select a vertex of the next group in $A\to B\to C\to D\to A$. Facets containing no selected vertex are unrestricted. This is a particular reduced-incidence pattern, not a necessary pattern for every width-six prismatoid [2,3].

At 18 total vertices there are nine vertices per base and two per selected group [4]. The **star** of a selected vertex consists of all actual facets incident to it. A star **splits** when these facets select both vertices of the successor group. In a realizable strict closed cycle at this count all eight stars must split [4, §6]. Briefly, repeatedly taking the image under the successor relation gives a closed subsystem still meeting all four groups. The same lower bound of two vertices per group applied to that subsystem means none of the eight selected vertices can disappear. Thus every selected vertex $a$ is the strict winner for some actual opposite facet normal $n$. If the entire star of $a$ selected one vertex $b$, every nonzero vector in the normal cone of $a$ would belong to the interior of the opposite normal cone at $b$, since the facet normals generate the cone of $a$. This would put $n$ in the interior of the normal cone of a vertex of its own base, which is impossible for an actual facet normal. This is the previously known saturation requirement; it does not assume simple vertices or simplicial facets.

For a planar active core, intersect the base with the affine plane containing its four selected vertices. The **sectional test** compares each controlled facet's covector, restricted to the opposite plane, against this entire section, including its inactive shadow. The **unsaturated** test asks for a unique winner in the prescribed group, but does not ask that both allowed winners occur in the star. The **saturated** test asks for both.

**Theorem.** There is an explicit noncentral merged-cap source $P_*$ and a neighborhood $\mathcal U$ of it, open relative to rank-two active-core realizations, with the following property. Let $P$ be any source in $\mathcal U$ and let $Q$ be any planar-core target with alternating marked groups for which two distinct lines through the origin in the sectional normal plane put the four closed marked sectors, with zero omitted, in four distinct **open** quadrants. No linear restriction of source facet normals to the target plane can pass the sectional test and split more than one source star. Only the merged apex can split. Thus no such pair realizes the strict 18-vertex closed cycle.

**Separate existence statement.** The explicit $P_*$ and a merged target $Q_0$ satisfy the two-line hypothesis and pass the **unsaturated** bidirectional sectional test with complementary planes. The documented gates have no split stars. Strict inequalities and complementarity of the active planes make this existence statement persist on some open product around $(P_*,Q_0)$, independently of the universal quantifier over eligible $Q$ in the theorem. The two-line hypothesis itself is open at $Q_0$; in particular nearby targets need not be centrally symmetric.

Both displayed bases have 18 simplicial facets, no all-inactive facet, and a marked apex violating two simplex coordinates. This is a different cap profile from the 17-facet fourfold templates behind the earlier strict angular-gap obstruction and its distinct-gap neighborhoods [5, Theorem 3]. Moreover the explicit pair here passes the very unsaturated test that the earlier obstruction rules out on its domain. No conclusion is claimed here about targets without a two-line separator, other incidence patterns, or the minimum dimension of a Hirsch counterexample.

## 2. Two signs and an exact chamber test

Write $n_i$ for the outward normal of source facet $i$. Here every facet has exactly one marked source vertex. Let $\mathcal M$ be the family of all masks
$$
             M(v)=\{i:n_i(v)>0\},\qquad n_i(v)\ne0\text{ for every }i,
$$
and let $g$ be the mask of facets of the second source group.

The four marked sectors are ordered alternately by group around the target's *oriented* normal circle. Consequently the two separator lines can be oriented by linear factors $\ell_1,\ell_2$ so that equal signs identify one group and unequal signs the other. Within either group the first sign distinguishes its two vertices. If $F$ is a linear map from the target plane direction space into the source space, then $\ell_j(F^*n)=n(v_j)$ for source vectors $v_j$. A successful gate therefore gives two masks $M,M'\in\mathcal M$ with
$$
                          M'=M\mathbin{\triangle}g .
$$
Exchanging the allowed groups complements $g$ and does not change the test, since $\mathcal M$ is closed under complementation. A source star can split only if $M$ is nonconstant on its facet indices. This sign test is necessary, not asserted sufficient for a gate.

The exact calculation has the following output. A “compatible mask” is a possible first mask in the displayed equation; the last column records the split sets of those masks, not necessarily of realizable gates.

| Source | Strict normal masks | Compatible masks | Mask split sets |
|---|---:|---:|---|
| Original marked quadrilateral $Q_0$ | 1,494 | 8 | $\varnothing,\{5\}$ |
| Unequal-radius source $P_*$ | 1,516 | 8 | $\varnothing,\{5\}$ |

Here is why the exact enumeration is exhaustive. A strict sign chamber in a spanning central arrangement has full-dimensional pointed closure. Any extreme ray of the closure is determined by a set of $d-1$ independent tight hyperplanes. Enumerate such subsets and both orientations of their null rays. For a ray $z$, the signs of forms nonzero at $z$ are fixed near $z$. The forms vanishing at $z$ give an arrangement of rank $d-1$ in the quotient by $z$; its sign masks can be enumerated recursively. Each of those masks lifts by a sufficiently small perturbation of $z$. Conversely, perturbing $z$ toward any point inside a given chamber gives its mask in this procedure. In dimension one the two masks are immediate. All operations are exact.

## 3. Coordinates and why the obstruction is open

Use the five inactive vertices $98281684944900\,e_i$ in five barycentric coordinates. All points are in the affine hyperplane with that coordinate sum. In order $+x,-x,+y,-y$, the four marked points of $Q_0$, with labels 5 through 8, are:

~~~text
 62161105300371   45252976100400  -13178646539500    4467337810000   -421087726371
-14160251786571    5028108455600   57852024639500   40206040290000   9355763346371
  4800085351380   65114004500020   40206040290000  -13178646539500   1340201343000
 43200768162420  -14832919944020    4467337810000   57852024639500   7594474277000
~~~

Let $a_0$ be their common diagonal midpoint and let $b_0,c_0$ be the half-differences on the two diagonals. Define $P_*$ by adding the shifts below and replacing the marks by $a+b,a-rb,a+c,a-sc$:
$$
\begin{aligned}
 a-a_0&=(3,-4,21,-11,-9),&
 b-b_0&=(-7,-12,-19,19,19),\\
 c-c_0&=(15,15,4,12,-46),&
 r&=1000000000009/1000000000000,\qquad
 s=250000000001/250000000000 .
\end{aligned}
$$
The inequalities $r,s\ne1$ make the source quadrilateral noncentral. The checker verifies the hull, the strict antipodes and the two target lines $x+y=0,\ x-y=0$ in the target normal coordinates induced by $b_0,c_0$.
The section is the convex hull of its four marks and the inactive simplex section: if a nonmarked section vertex lay in the relative interior of a face containing a mark, the line from that mark could continue past the section vertex within both the face and the active plane. The verified gates, in the first four barycentric coordinates, are
$$
F=\begin{pmatrix}961743&477577\\493214&-1000000\\-892859&-446828\\-444936&895340\end{pmatrix},\qquad
G=\begin{pmatrix}483701&961743\\-1000000&499553\\-452487&-892878\\895336&-450631\end{pmatrix}.
$$
Here $F$ maps the target active directions into the source four-space, and $G$ maps the source active directions into the target four-space. They specify a single relative affine orientation: if $U_P,U_Q$ are the two natural active basis matrices, its linear part is $[F\mid U_P][U_Q\mid G]^{-1}$.

For openness of the source result, every nearby rank-two marked configuration in the same strictly supported profile is parameterized by $a,b,c,r,s$ as above, after affinely normalizing its inactive simplex. For a facet through a mark $p$ omitting inactive labels $i,j$, ordered with $\lambda_i(p)<0<\lambda_j(p)$, outward coefficients in $u_k=-d\lambda_k$ are $\lambda_j(p)$ at $i$, $-\lambda_i(p)$ at $j$, and zero elsewhere. These covectors satisfy $\sum_k u_k=0$. Thus a maximal $4\times4$ normal minor vanishes exactly when the determinant of its four coefficient rows appended with an all-ones row vanishes.

The checker expands the 111 minors vanishing at $P_*$ as sparse polynomials in the full parameterization, allowing independent unequal radii. All 111 vanish identically. The other 2,949 minors are nonzero and keep their signs locally. The chamber masks depend only on these signs and zeros: a strict signed system fails precisely when its signed normals have a nonzero nonnegative dependence. Any support-minimal such dependence is a circuit. Extend a circuit with one member removed to a basis; Cramer's rule gives its coefficient signs from the maximal minors. Hence the sign test and its split-set bound persist throughout $\mathcal U$, without any lower bound on the size of a projected covector.

## 4. Reproduction and scope

Run [verify_merged_star_split.py](verify_merged_star_split.py) with Python 3 and its standard library. It reconstructs the two exact hulls, checks strict antipodes and the target sectors, verifies the two explicit complementary gate matrices and all 36 unsaturated wins, enumerates the sign chambers, and checks the polynomial identities. No numerical solver, cutoff or external file is used. A separate implementation checked the chamber counts by positive circuits rather than quotient recursion. The work was developed with AI research agents and has not been peer reviewed.

Santos's strong $d$-step construction would turn a width-six five-prismatoid with 18 vertices into a dimension-13 counterexample [1]. This note neither constructs such a prismatoid nor excludes all ways to obtain one.

### References

1. F. Santos, [*A counterexample to the Hirsch conjecture*](https://doi.org/10.4007/annals.2012.176.1.7), Annals of Mathematics 176 (2012), 383–412.
2. B. Matschke, F. Santos and C. Weibel, [*The width of five-dimensional prismatoids*](https://doi.org/10.1112/plms/pdu064), Proceedings of the London Mathematical Society 110 (2015), 647–672.
3. V. Venkatesh, [*A counterexample to the Hirsch conjecture in dimension 14*](https://hexagonmath.org/2611.01335v2), preprint, version 2 (2026).
4. [*Vertex and normal-pencil obstructions for a 13-dimensional Hirsch construction*](https://github.com/Cr-Chromium-24/astra-math-notes/blob/9a5633493712c745ac8e4d1fe028d20fdaf0b9b2/hirsch-cyclic-prismatoid-obstructions.md), companion note (2026).
5. [*Active-core spanning and sectional obstructions for 18-vertex cyclic prismatoids*](https://github.com/Cr-Chromium-24/astra-math-notes/blob/61560013941fe20355ed965b4afba49bb4a18667/active-cores-of-18-vertex-cyclic-prismatoids.md), companion note (2026).
