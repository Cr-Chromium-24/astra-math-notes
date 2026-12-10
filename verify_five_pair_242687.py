#!/usr/bin/env python3
"""Exact palette classification for the omitted-hue corollary; not the geometric proof."""
from itertools import combinations, permutations
from collections import Counter

rest = tuple(range(2, 7))
triples = tuple(combinations(rest, 3))
index = {t: i for i, t in enumerate(triples)}
def family(m):
    return tuple(t for i, t in enumerate(triples) if m >> i & 1)
def admissible(m):
    # A graph on at most four vertices is bipartite iff it has no triangle.
    seen = set(family(m))
    for g in rest:
        for a, b, c in combinations(set(rest) - {g}, 3):
            if all(tuple(sorted((g, x, y))) in seen for x, y in ((a,b),(b,c),(c,a))):
                return False
    return True
def orbit(m):
    out = set()
    for q in permutations(rest):
        out.add(sum(1 << index[tuple(sorted(q[x-2] for x in t))] for t in family(m)))
    return out

good = {m for m in range(1 << len(triples)) if admissible(m)}
maximal = {m for m in good if all((m | 1 << j) == m or (m | 1 << j) not in good
                                 for j in range(len(triples)))}
assert set.union(*(orbit(m) for m in (30,116,236))) == maximal
assert {m:(len(family(m)),len(orbit(m))) for m in (30,116,236)} == {
    30:(4,15), 116:(4,10), 236:(5,12)}
cycle = (2,5,4,3,6)
assert set(family(236)) == {tuple(sorted(cycle[(i+j)%5] for j in range(3))) for i in range(5)}
# Add all triangles containing 1, then check the masks and complementary pairs.
T = tuple(combinations(range(1,7),3))
index6 = {t:i for i,t in enumerate(T)}
for m in (30,116,236):
    M = set(family(m)) | {t for t in T if 1 in t}
    assert sum(t < tuple(x for x in range(1,7) if x not in t)
               and tuple(x for x in range(1,7) if x not in t) in M for t in M) == len(family(m))
    if m == 236:
        canonical = min(sum(1 << index6[tuple(sorted(p[x-1] for x in t))] for t in M)
                        for p in permutations(range(1,7)))
        assert canonical == 242687
print("PASS: maximal residual orbits (4,15), (4,10), (5,12); five-triple guard profile mask 242687.")

