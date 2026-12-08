# An exact, locally non-detunable residual core at eight triple junctions

Research note developed and independently checked with OpenAI GPT-6.2 Astra Ultra; not peer reviewed. There is a finite **proper pointwise** six-coloring of a union of 24 congruent, centrally symmetric convex hexagonal tiles with eight trichromatic triple sites. Its closed tile products have exactly 12 unit contacts, forming a positive signed comparison stress on a cube. Each site has one force per incident label and the palettes of adjacent sites intersect in exactly one label. The 24 tiles do **not** cover the complement of their union. The example tests purely local geometric arguments on a residual stress; it is not a plane tiling or a proposed six-coloring of the plane.

Moreover the signed cube has no sufficiently small detuning into its prescribed strict signs, even allowing arbitrary nearby replacements of its eight vertices and a nearby \(C^1\) norm. This is a restriction on repairs preserving one distinguished triple point per site and the prescribed signs for the corresponding products, not a claim about any classification of global tilings or repairs changing the incidences.

## 1. Coordinates, tiles, and palettes

Let
\[
v_1=(1,0),\quad v_2=(3/5,4/5),\quad v_3=(-5/13,12/13),
\qquad 14v_1-15v_2+13v_3=0.
\]
Put \(u_1=v_1,u_2=-v_2,u_3=v_3\), \(\epsilon=10^{-4}\), and
\[
P=\epsilon\operatorname{conv}\{\pm v_1,\pm v_2,\pm v_3\}.
\]
For \(b=(b_1,b_2,b_3)\in\{0,1\}^3\), set \(x_b=\sum_i b_i v_i\), \(\lambda_b=(-1)^{b_1+b_2+b_3}\). The three tiles at \(x_b\) are
\[
T_{b,i}=(x_b+\lambda_b\epsilon u_i)+P,\qquad i=1,2,3.
\]
Their relative corners at that point are \(-\lambda_b\epsilon u_i\). Label \(T_{b,i}\) by \((i,\sum_{j\ne i}b_j\pmod2)\), using six labels in total.

The cyclic hull vertices, before scaling, are \((c_0,\ldots,c_5)=(v_1,v_2,v_3,-v_1,-v_2,-v_3)\); all six are distinct, strictly convex, and satisfy \(c_{k+3}=-c_k\). The three relative corners at a site use one alternating class of this list. With oriented side vectors \(E_k=c_{k+1}-c_k\) (cyclic indices), \(E_{k+3}=-E_k\). The inward corner cone at \(c_k\) is the closed counterclockwise sector from \(E_k\) to \(-E_{k-1}=E_{k+2}\), of aperture less than \(\pi\). Thus the three sectors for one alternating class have pairwise disjoint interiors and exactly fill all directions around their common point. Corresponding bounding rays are actual sides on both neighboring tiles with a common positive-length initial segment. Each translated tile lies in its corner cone and equals that cone locally at the corner. This proves nonoverlap of the three interiors and actual trivalent neighborhood coverage at each site.

For distinct sites the Euclidean difference is \(\sum_i k_i v_i\), \(k_i\in\{-1,0,1\}\). A one-coordinate difference has length 1. For at least two nonzero coordinates, its squared length times \(4225=65^2\) is
\[
(65k_1+39k_2-25k_3)^2+(52k_2+60k_3)^2.
\]
Up to simultaneous reversal of signs, the complete table is

| Coefficients | Squared numerator in order of signs |
|---|---|
| \((1,\pm1,0)\) | 13520, 3380 |
| \((1,0,\pm1)\) | 5200, 11700 |
| \((0,1,\pm1)\) | 12740, 4160 |
| \((1,\pm1,\pm1)\), order \(++,+-,-+,--\) | 18785, 16705, 65, 15145 |

The sites are distinct, with intersite distances at least \(1/\sqrt{65}>4\epsilon\), and every tile at \(x_b\) lies within \(2\epsilon\) of that site. Thus different stars' tiles are disjoint, even as closed sets. For noncube pairs the absolute deviation from unit is at least \(65/[4225(3+1)]=1/260>4\epsilon\), since all lengths are at most 3 and their squared numerators differ from 4225 by at least 65. Consequently no pair of points, of any labels, in two noncube stars is unit.

## 2. All twelve contacts and a proper pointwise tie assignment

At cube neighbors \(b,b+e_i\) with \(b_i=0\), the palettes intersect exactly in the direction-\(i\) label: the parity of the other two coordinates remains the same for \(i\), and flips for every other direction. Thus only the two \(i\)-tiles' product needs checking. Write \(u_i=\eta_i v_i\), where \(\eta=(1,-1,1)\). The anchor displacement is
\[
t=(1-2\lambda_b\eta_i\epsilon)v_i.
\]
The set of closed vector differences is exactly \(t+P-P=t+2P\).

* If \(\lambda_b\eta_i=1\), each displacement vertex is \((1-2\epsilon)v_i+2\epsilon r\) with \(r\) among the six unit hull vertices before scaling. This is a strict convex combination of two unit points, hence strictly inside the unit disk except at \(r=v_i\). The whole product is near, with exactly one unit displacement \(v_i\).
* If \(\lambda_b\eta_i=-1\), each displacement has projection on \(v_i\) at least \(1+2\epsilon-2\epsilon=1\), with equality only at the displacement vertex for \(r=-v_i\). The whole product is far, again with exactly one unit displacement \(v_i\).

The unit realization in either product is its prescribed endpoints \((x_b,x_{b+e_i})\): the relative difference is \(\pm2\epsilon v_i\), which by the unique projection extrema requires the relative endpoints to be \(\mp\epsilon v_i,\pm\epsilon v_i\), respectively. There is no other closed same-label unit pair. Within a star all pairs are at distance less than one. In particular every designated comparison is strict for the original open tile products.

Now color the full closed union pointwise. Interior labels are as given. At a site's common corner choose the label of the outgoing edge on the directed cube Hamiltonian cycle
\[
000\to100\to110\to010\to011\to111\to101\to001\to000 .
\]
On all other boundary points select any one of their incident tile labels. An equal-label unit pair can only be a cube edge with both endpoints assigned that edge's common label. Such an edge would have to be chosen at both endpoints as their outgoing edge, impossible on this directed cycle. This proves actual six-colorability of the partial domain, including its boundaries. It does not remove the unit contacts in the **closed tile products** and does not purport to do so.

## 3. The comparison annihilator

Orient edges in the positive coordinate directions. Write \(\sigma_e=-1\) for near and \(+1\) for far; for the edge from \(b\) in direction \(i\), \(\sigma_e=-\lambda_b\eta_i\). Put \(w_1=14,w_2=15,w_3=13\) on each corresponding edge, each strictly positive. The signed inward force contributed at site \(b\) from its incidence in direction \(i\) is \(\lambda_b u_i\), whether the edge is entering or leaving in the fixed orientation. Hence weighted vector equilibrium follows from \(\sum_iw_i u_i=0\). In each direction there are four edges, two near and two far, because the other two bits have even parity for two choices and odd for two. Thus the signed projective direction mass is zero on each of the three lines. These two facts give a positive annihilator for all comparison derivatives \(\ell_e=\sigma_e[v_i\cdot(U(x_{b+e_i})-U(x_b))-h(v_i)]\).

It is even the unique normalized positive stress on the closed-contact set. At each site the three nonparallel force vectors span a unique one-dimensional linear dependence, fixing their weights up to a factor; the shared edge weights propagate the factor around the connected cube.

## 4. Robust nonlinear signed rigidity of this local cube

Let \(p_b\) be sufficiently near \(x_b\), and \(N\) be a norm sufficiently \(C^1\)-close to the Euclidean norm in neighborhoods of \(v_1,v_2,v_3\). Write \(a_i(b)=p_{b+e_i}-p_b\) for \(b_i=0\), and
\[
G=\max_{i,b:b_i=0}|N(a_i(b))-1|.
\]
We prove that the 12 weak inequalities \(\sigma_e(N(a_i(b))-1)\ge0\) are impossible unless \(G=0\). By taking neighborhoods and perturbations small enough, assume \(\|\nabla N(z)-v_i\|\le\xi=10^{-3}\) throughout a convex neighborhood of \(v_i\) containing all its \(a_i(b)\) and the normalized representative \(q_i=a_i(0)/N(a_i(0))\). This holds by \(C^1\) closeness and continuity of the Euclidean gradient at the three unit vectors. We may also assume \(|a_i(0)|\le2\), \(N(a_i(0))\ge1/2\).

For any coordinate square in directions \(i,j\), based at \(b_i=b_j=0\), the opposite-edge defect
\[
d=a_i(b+e_j)-a_i(b)=a_j(b+e_i)-a_j(b)
\]
is the same for both directions by the square identity in point differences. On the segment between the two direction-\(i\) edge vectors, the fundamental theorem of calculus gives
\[
|v_i\cdot d|\le |N(a_i(b+e_j))-N(a_i(b))|+\xi|d|
\le2G+\xi|d|,
\]
and analogously for \(j\). Here \(c=\min_{i\ne j}|\det(v_i,v_j)|=4/5\). The elementary inverse row-matrix estimate gives
\[
|d|\le (|v_i\cdot d|+|v_j\cdot d|)/c
\le (4G+2\xi|d|)/c.
\]
Since \(2\xi\le c/2\), we have \(|d|\le8G/c=10G\). Any one of the four direction-\(i\) edges is joined to the representative direction-\(i\) edge by changing its other bits at most twice, so \(|a_i(b)-a_i(0)|\le20G\). Homogeneity gives \(N(q_i)=1\) and \(|a_i(0)-q_i|\le4G\), hence \(|a_i(b)-q_i|\le24G\).

Integrating the gradient again gives
\[
N(a_i(b))-1=v_i\cdot(a_i(b)-q_i)+R_e,\qquad |R_e|\le24\xi G.
\]
The weighted signed sum of the linear terms is **exactly zero**: the terms in the \(p_b\) cancel by force equilibrium, and the \(q_i\) terms cancel by equal near/far mass in each direction. The weighted signed sum of the actual norm differences thus has absolute value \(\le24\xi\cdot168G<13G\) if \(G>0\), since \(\sum_e w_e=168\) and this \(\xi\) is fixed. If all prescribed signs are weakly satisfied, that sum is at least \(13G\) from one edge attaining \(G\) and the nonnegative other terms. Thus \(G=0\). In that case all square defects vanish as well, so \(p_b=p_0+\sum_i b_i a_i(0)\) is genuinely a nearby unit parallelepiped projection in the plane, with all 12 equalities.

This excludes a small repair that replaces each triple by one nearby point still in the three original corresponding signed pieces and strictly separates their old near/far comparisons. It does not automatically constrain a surgery that breaks particular original-to-new component identifications at a site, or a cover-the-plane construction or obstruction. No claim is made about remote vertex placements or norms.

## Context

[The residual-stress theorem](residual-trivalent-stress.md) explains why these local cores are relevant to common-hull tilings. This example does not satisfy that theorem’s whole-plane tiling hypothesis.
