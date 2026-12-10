#!/usr/bin/env python3
"""Finite data for the exclusion of palette orbit 245687; not the analytic proof."""
from itertools import combinations, permutations, product

T = tuple(''.join(map(str, t)) for t in combinations(range(1, 7), 3))
M = "123 124 125 134 135 145 146 156 234 235 236 245 256 345 346".split()
MASK = {t: 1 << i for i, t in enumerate(T)}
def complement(t):
    return ''.join(c for c in "123456" if c not in t)
double = [t for t in M if t < complement(t) and complement(t) in M]
assert double == "125 134 145 146 156".split()
orbit = {sum(MASK[''.join(sorted(map(lambda i: p[int(i)-1], t)))] for t in M)
         for p in permutations("123456")}
assert min(orbit) == 245687 and len(orbit) == 72
assert all(c not in orbit for c in (122751, 243703, 243583, 245739, 243695))

cycle = (1, 4, 3, 2, 5)
L6 = {frozenset(map(int, t[:2])) for t in M if t.endswith('6')}
assert L6 == {frozenset((cycle[i], cycle[(i+1)%5])) for i in range(5)}
assert len([t for t in M if not t.endswith('6')]) == 10
words = [w for w in product(cycle, repeat=6)
         if all(frozenset((w[j], w[(j+1)%6])) in L6 for j in range(6))]
assert len(words) == 100
for h in cycle:
    path = (cycle + cycle)[cycle.index(h)+1:cycle.index(h)+5]
    bit = {a: k%2 for k,a in enumerate(path)}
    opposite_count = 0
    for w in words:
        sites = [j for j in range(6) if w[j] == h]
        assert all((j+1)%6 not in sites and (j+3)%6 not in sites for j in sites)
        opposite = [j for j in sites if w[(j-1)%6] != w[(j+1)%6]]
        assert len(opposite)%2 == 0
        if opposite:
            opposite_count += 1
            assert (opposite[1]-opposite[0])%6 in (2, 4)
        else:
            assert len({(bit[a]+j)%2 for j,a in enumerate(w) if a != h}) == 1
            assert 6-len(sites) >= 3
    assert opposite_count == 24

# The six rim direction vectors in coordinates 2x, 2y/sqrt(3).
W = ((2,0),(1,1),(-1,1),(-2,0),(-1,-1),(1,-1))
for (x,y),(s,t),(u,v) in combinations(W, 3):
    assert (s-x)*(v-y)-(t-y)*(u-x) != 0
print("PASS: orbit 72; five complementary pairs; 100 ring words; 24 opposite per label; all 20 triples of active fields span.")

