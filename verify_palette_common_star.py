#!/usr/bin/env python3
"""Exact common-link-star screen for maximal lists with k complementary pairs."""
from itertools import combinations, product
from math import comb

LABELS = frozenset(range(1, 7))
TRIPLES = tuple(frozenset(t) for t in combinations(sorted(LABELS), 3))
PAIRS = tuple((T, LABELS - T) for T in TRIPLES
              if tuple(sorted(T)) < tuple(sorted(LABELS - T)))
assert len(PAIRS) == 10
assert {T for pair in PAIRS for T in pair} == set(TRIPLES)


def star(edges):
    return not edges or bool(set.intersection(*(set(e) for e in edges)))


def link(F, a):
    return frozenset(T - {a} for T in F if a in T)


def connected(edges):
    reached = {1}
    for _ in range(5):
        reached |= {v for e in edges if e & reached for v in e}
    return reached == LABELS


def screen(k):
    counts = [0, 0, 0]
    for double_indices in combinations(range(10), k):
        double_indices = frozenset(double_indices)
        both = frozenset(T for i in double_indices for T in PAIRS[i])
        single = tuple(pair for i, pair in enumerate(PAIRS)
                       if i not in double_indices)
        for choices in product(*single):
            F = both | frozenset(choices)
            counts[0] += 1
            links = {a: link(F, a) for a in LABELS}
            if any(set().union(*edges) != LABELS - {a} or star(edges)
                   for a, edges in links.items()):
                continue
            counts[1] += 1
            residual = []
            for a, b in combinations(sorted(LABELS), 2):
                common = links[a] & links[b]
                assert all(a not in e and b not in e for e in common)
                # Intersection already equals intersection of pruned links.
                if not star(common):
                    residual.append(frozenset((a, b)))
            if connected(residual):
                counts[2] += 1
    assert counts[0] == comb(10, k) * 2 ** (10 - k)
    return tuple(counts)


EXPECTED = ((1024, 422, 0), (5120, 2840, 0),
            (11520, 8100, 0), (15360, 12900, 4200))
for k, expected in enumerate(EXPECTED):
    result = screen(k)
    assert result == expected, (k, result, expected)
    print(k, *result)
print("No completed profile with k <= 2 passes the common-link-star screen.")

