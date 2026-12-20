# Rich suppliers strengthen the three-low-component fork

Use the hypotheses and same notation of [Two shared spare hues across three low components](three-low-two-spares.md). Namely G is finite marked-unit 7-critical on distinct Euclidean sites, H its induced high core, and exactly three nonempty low components. A rich low in C has internal degree d≤2, equivalently at least four marked high pins; let R(C) count them. The previous theorem independently proves: if χ(H)≤4 then every pin-pair graph F_C has cover ≤26, so every low component has ≤1,944 sites and ≤9,073 marked incident edges. The stronger result here is as follows:

**Theorem.** If χ(H)≤4, every low component supplied by some DIFFERENT component A with R(A)≥8 has pin-pair cover ≤22, hence ≤1,380 low sites and ≤6,441 marked incident edges. A component with R≤7 has at most 29 low sites and 137 incident edges, regardless of χ(H). Consequently, for exactly three low components, either χ(H)≥5 or e(H)≥226188 and h≥6310. Moreover if at least one component has R≤7, the high vertex floor strengthens to **6442**, exceeding the two-component numerical floor of 6392 but under the different assumption χ(H)≤4 (rather than χ(H)≤5). The all-rich case yields only 6310, not 6392. No actual unit-distance obstruction is produced.

**Pin construction.** Fix a rich low x of A and select four distinct marked high neighbors, lying on its unit circle. The unit graph of these four has maximum degree two (directions ±π/3) and is triangle-free (unit equilateral triangles have circumradius 1/√3). Its complement therefore has a two-edge matching. Indeed if a graph on four sites has edges but no two disjoint edges, all edges share an endpoint or form one triangle. In the first case its complement contains a triangle on the three other sites; in the second case the fourth site has degree three in the complement. The no-edge case would make the unit graph complete. Thus select disjoint pin pairs e₁,e₂ on the four high sites, each pair geometrically nonunit. For each of the six unordered pairs of the selected sites, at most one OTHER low can see both because the two unit circles intersect in at most two sites and x is already one. With ≥8 rich lows there is a second rich low y seeing at most one of the four sites. At least three of y's pins lie outside, and some distinct pair of these three is nonunit by the circumradius argument. This gives e₃ disjoint from e₁,e₂. Pin pairs are nonadjacent in H as required even when geometric unit pairs may be unmarked.

**Cover computation.** In the proof of the previous theorem, choose this A as the first supplier, and choose any three-matching f₁,f₂,f₃ from the other supplier B. Let S consist of high sites with marked H-neighbors in two distinct e_i. For the unordered pair (e₁,e₂) there are four endpoint choices; each chosen pair of endpoints already has x as a LOW common unit neighbor, so there is at most ONE high common unit neighbor for it. For each of the other two unordered pairs of e_i there are four endpoint choices with at most two high common unit neighbors apiece. Thus |S|≤4+8+8=20. Everything else in the previous theorem is unchanged: if A,B have a compatible pair union, that ≤4-site union covers the target; otherwise every f_j meets S, and if one f_j is disjoint from at least two e_i the selected two f pairs add at most two sites outside S. In the alternate six-cycle case their whole support belongs to S via the alternating triangles. So the target cover is ≤22. Applying the prior degree budget B=22·21=462 gives |C|≤3B−6=1380 and M_C≤14B−27=6441.

For R≤7, if C is not singleton, d_v≥1 everywhere (connected); hence A_0=Σ_{d_v≤2}(3−d_v)≤2R. The same degree budget gives n≤R+2A_0−6≤29 and D≤A_0−3≤11. Since M_C=(9n+3+D)/2≤137.5 is integral, M_C≤137. Singleton n=1, M_C=6 also satisfies. This light bound is unrelated to compatible pairs and applies without a high coloring. In the following table a heavy component means R≥8. If at least two are heavy, every target has a distinct heavy supplier, but keep the stronger bound of 137 for any light component. If exactly one is heavy, that one uses the previous M≤9073. For none use 137 everywhere.

| Heavy count | Upper bound on total low incident edges | Lower bound on high edges | Lower bound on high vertices |
| --- | ---: | ---: | ---: |
| 3 | 19323 | 226188 | 6310 |
| 2 | 13019 | 232492 | 6442 |
| 1 | 9347 | 236164 | 6518 |
| 0 | 411 | 245100 | 6702 |

As before these last two columns use the external [finite exact-unit edge threshold](https://charlesponeill.com/maths-releases/hadwiger-nelson/) m≥245511 and [Ágoston–Pálvölgyi](https://arxiv.org/abs/2006.06285), e(H)≤1.94 h^(4/3). Exact replay:
```python
B=22*21
assert 3*B-6==1380 and 14*B-27==6441
cases=[(3*6441,226188,6310),(2*6441+137,232492,6442),
       (9073+2*137,236164,6518),(3*137,245100,6702)]
for m,e,h in cases:
    assert e==245511-m
    assert 97**3*(h-1)**4 < (50*e)**3 <= 97**3*h**4
```
No six-chromatic high-only conclusion is claimed for c=3 at χ(H)=5, unlike the 6392 two-component fork. The two theorems are not interchangeable.

AI-assisted working manuscript, independently checked, not peer reviewed.
