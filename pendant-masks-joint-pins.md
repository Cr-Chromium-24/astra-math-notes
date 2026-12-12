# Guard pins and the final single-leaf witness in 98047

Use the [minimal guard preparation](98047-minimal-closed-guard-saturation-and-rolling-arcs.md), [joint leaf minimum](98047-doubly-minimal-no-common-leaf-shadow.md), and [alternate leaf overlap vetoes](98047-alternate-leaf-witness-core-overlap-veto.md) in the same sample. The allowed pairs with hue 6 are $12,13,23,24,15$; all ten non-6 rainbow palettes are allowed. These are statements in a chosen representative, not regularity assumptions on the original coloring.

## 1. Joint pins

Let $O_i$ be the genuine opens, $F_i=\overline{O_i}$, and use $F_{ijk}=F_i\cap F_j\cap F_k$, likewise for other strings. Let $S^1$ be the unit circle at the origin. A **joint pin** at $p\in F_6$ is a pair $(a,b)$ obtained as limits of unit vectors $a_m,b_m$ at the **same** genuine roots $x_m\in O_6$ tending to $p$, with
$$
                    x_m+a_m\in O_4,\qquad x_m+b_m\in O_5 .
$$
The pin relation is closed by diagonal selection, and every $p\in F_6$ has at least one such pair by minimal-guard saturation. Call the pin coincident if $a=b$, opposite if $a=-b$. In either case the directions are ordered by their leaf labels.

## 2. Normal directions on an arc

If the tip is supported in a hue present throughout an open arc, the pin direction at an interior point must be normal: any nonnormal direction would give strict transverse brackets of unit distance along that arc, contradicting genuine-to-closed noncontact by perturbation. In particular, on a circular arc in the common support of both leaves, the two directions of a joint pin at an interior point are either equal or opposite.

## 3. Distinct roof hues, mask 98047

Use $U=O_6+S^1$. The cited doubly minimal overlap results give
$$
                 U\cap(F_{45}\cup F_{15}\cup F_{24})=\varnothing .
$$
Also $U$ misses $F_6$. Suppose $y=p+a$ is a coincident tip. Then $y\in F_{45}$. The short arcs of $S(x_m,1)$ joining $x_m+a_m$ and $x_m+b_m$ lie inside $U$ and shrink to $y$.

If $y\notin F_3\cup F_{12}$, then it misses $F_3$ and also at least one of $F_1,F_2$. The same exclusions hold along all sufficiently late arcs. If $F_1$ is absent, the remaining closed cover of each arc consists of $F_4$ and $F_2\cup F_5$, disjoint in $U$. If $F_2$ is absent, it consists of $F_5$ and $F_1\cup F_4$, again disjoint. Both contradict the two endpoint hues and connectedness. Thus all coincident tips lie in
$$
                             Y=F_{345}\cup F_{1245}.
$$
For $345$ the common residual link on $126$ has at most the edge $12$, and for $1245$ only two labels remain. The [common-star theorem](common-star-no-genuine-support-continuum.md) excludes a nondegenerate compact continuum in either summand. On each compact disk the two summands are compact totally disconnected sets, and so is their union: a nondegenerate compact continuum covered by them would have a relatively open piece in one, hence a nondegenerate compact subcontinuum there by boundary bumping. This proves the required local assertion.

Indeed for any $y\in Y$ intersect $Y$ with a compact disk centered at $y$. The compact totally disconnected intersection has a relatively clopen neighborhood of $y$ strictly inside that disk. It is also clopen in $Y$; arbitrarily small such sets separate distinct points.

## 4. A final single-leaf minimum and its witnesses

After the minima already taken, minimize one more closed admission $P_4$ for the single leaf 4, keeping all earlier admissions fixed. The limits and the dense-open preparation work exactly as for the guard: all surviving unary admissions are closed, the weak-limit selector takes 6 only at deterministic 6 marginal and otherwise a supported non6 label, and all non6 rainbow faces are legal. Dense opening with closed lists followed by fixed-closure purification respects them. The earlier minimality comparisons are still available, since when testing an earlier minimum they may forget any later admissions. In particular the tip restriction and the earlier simultaneous witnesses hold in this one sample.

Every genuine 4 ball now contains a genuine site with a genuine unit neighbor of hue 5 or 6. Otherwise shrink to a subball of diameter less than one and change its 4 sites to 5. Its open unit shadow misses the indicated genuine labels and thus also their closed essential supports. No changed face has 6. Properness and all non6 faces are preserved almost everywhere. The guard admission and any earlier union-of-leaves admission survive, while the 4 admission loses a genuine open ball, impossible.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
