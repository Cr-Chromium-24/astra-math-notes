# Parity in the low-site cactus forces 438 different high-degree sites

*AI-assisted working manuscript, independently checked, not peer reviewed.*

In a finite 7-critical unit-distance graph G, put H={vertices of degree ≥7}, L={vertices of degree 6}, h=|H|, l=|L|, c=#components of G[L], e=|E(G[L])|, D=3(l−c)−2e. Write m=|E(G)|. Then
```
2h(h−1) ≥ 7l+15c+3D + 2 Σ_{v∈H} binom(d_H(v),2),
14m ≤ 18h²−11h−114c−20D.
```
In both inequalities h(h−1) wherever present before simplifying may be sharpened to the actual sum, over high pairs, of possible common-neighbor counts (2,1,0 according as pair distance is <2, =2, >2). In particular every finite non-six-colorable unit-distance graph contains **at least 438 different vertices of degree at least seven**, by the [O’Neill–Kirkby–Astra–Fable edge theorem](https://charlesponeill.com/maths-releases/hadwiger-nelson/). This is a structural requirement on a hypothetical obstruction, not a new unconditional lower bound for its total number of vertices or edges and not a proof that it exists.

**Cactus parity.** G has minimum degree six; Gallai’s critical graph theorem ([Kostochka, Stiebitz & Wirth](https://doi.org/10.1016/0012-365X(95)00294-7)) and the impossibility of four pairwise equidistant planar sites make G[L] a forest of bridges and odd cycles glued at vertices. In each component start with one vertex and add its blocks in block-tree order. A bridge adds one vertex and one edge and contributes 1 to D; a cycle of length k adds k−1 vertices and k edges and contributes k−3. Thus D≥0 and the bridge count b≤D. For a site v∈L the parity of its internal degree comes exclusively from incident bridges: each cycle through v contributes two. Let t_v count neighbors of v in H for v anywhere in G. Since t_v=6−d_L(v) at a low site, the number of low vertices with t_v=3 is at most the number of odd-degree low vertices, and hence at most 2b≤2D.

**Counting.** Write B_L=Σ_{v∈L}binom(t_v,2), B_H=Σ_{v∈H}binom(t_v,2). For every integer 0≤t≤6 we have 2binom(t,2) ≥ 5t−8−1_{t=3}: subtracting 5t−8 gives (t−2)(t−4), which is negative only at integer 3. Also Σ_{L} t_v=6l−2e=3l+3c+D. Therefore
```
2B_L ≥ 5(3l+3c+D)−8l−2D = 7l+15c+3D.
```
Every high pair of distinct sites has at most two common unit neighbors, by intersection of its two unit circles, so B_L+B_H≤h(h−1), or the more precise pair-distance sum above. This proves the first claim.

If e_H is the internal high-edge count, then m−e_H=6l−e=(9l+3c+D)/2. The last displayed bound gives
```
14(m−e_H) ≤ 18B_L−114c−20D.
```
And 14e_H−18B_H=Σ_{v∈H}[7t_v−18binom(t_v,2)]≤7h, as the bracket attains its integer maximum at t_v=1. Adding yields the second claim.

**Numerics and scope.** The authors’ November 24, 2026 edge theorem states that any finite unit-distance graph with ≤245,510 edges, for any vertex count, admits six colors. Apply it to an inclusion-minimal non-six-colorable subgraph of the given finite graph; this subgraph is 7-critical and has m≥245,511. Since
```
18·437²−11·437 = 3,432,635 < 3,437,154 = 14·245,511,
18·438²−11·438 = 3,448,374,
```
monotonicity forces h≥438. Those vertices retain at least that degree in the larger graph. The external edge theorem is referenced, not reproved; its authors report Lean verification independent of the additional hypotheses for their vertex-count formalization. The first inequality with the separate n≥10,690 statement yields h≥193, weaker and not needed. No priority claim.

The companion exact integer checker verifies the finite scalar envelope, the decreasing tail of the high-degree penalty, the numerical thresholds, the two algebraic differences, and cactus block/parity identities on synthetic small instances; the general assertion is the analytic proof.

Companions: [integer checks](verify_high_degree_438.js) and [high-site reconstruction](high-site-lateration.md).
