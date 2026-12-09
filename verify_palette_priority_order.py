#!/usr/bin/env python3
"""Exact independent replay of the six-label priority-order lemma."""
from itertools import combinations, permutations, product

V = tuple(range(1, 7))
TRIPLES = tuple(combinations(V, 3))


def other(t):
    return tuple(v for v in V if v not in t)


def matchings(v):
    if not v:
        yield ()
        return
    a, *tail = v
    for b in tail:
        for rest in matchings(tuple(x for x in tail if x != b)):
            yield ((a, b),) + rest


SPLITS = tuple((t, other(t)) for t in TRIPLES if t < other(t))
MATCHINGS = tuple(matchings(V))
assert len(SPLITS) == 10 and len(set(MATCHINGS)) == 15
CROSSED = tuple(tuple(j for j, (t, _) in enumerate(SPLITS)
                      if all(sum(x in t for x in e) == 1 for e in m))
                for m in MATCHINGS)
assert all(len(x) == 4 for x in CROSSED)

BANNED = [{} for _ in MATCHINGS]
ORDERS = tuple(permutations(V))
for j, order in enumerate(ORDERS):
    rank = {v: i for i, v in enumerate(order)}
    for i, m in enumerate(MATCHINGS):
        t = tuple(sorted(min(pair, key=rank.__getitem__) for pair in m))
        BANNED[i][t] = BANNED[i].get(t, 0) | (1 << j)
ALL = (1 << len(ORDERS)) - 1
assert len(ORDERS) == 720
for d in BANNED:
    assert len(d) == 8
    assert all(mask.bit_count() == 90 for mask in d.values())

max_danger = [0] * 11
hard_masks = [0] * 11
hard_profiles = [0] * 11
min_orders = len(ORDERS)
for k in range(11):
    for double in combinations(range(10), k):
        single = tuple(j for j in range(10) if j not in double)
        danger = []
        for i, crossed in enumerate(CROSSED):
            slots = tuple(j for j in crossed if j in single)
            if len(slots) == 1:
                danger.append((i, slots[0]))
        max_danger[k] = max(max_danger[k], len(danger))
        if len(danger) >= 8:
            hard_masks[k] += 1
        # Exact replay even of easy (<8-event) cases, independent of the proof.
        for absent in product(*(SPLITS[j] for j in single)):
            bad = 0
            omit = dict(zip(single, absent))
            if len(danger) >= 8:
                hard_profiles[k] += 1
            for i, j in danger:
                bad |= BANNED[i][omit[j]]
            assert bad != ALL, (k, double, absent)
            min_orders = min(min_orders, (ALL ^ bad).bit_count())
assert max_danger == [0, 0, 0, 1, 2, 5, 8, 9, 8, 6, 0]
assert hard_masks == [0, 0, 0, 0, 0, 0, 15, 60, 45, 0, 0]
assert hard_profiles == [0, 0, 0, 0, 0, 0, 240, 480, 180, 0, 0]
assert min_orders == 264
print("Maximum dangerous matchings by k:", max_danger)
print("Hard doubled-slot choices by k:", hard_masks)
print("Hard completed lists by k:", hard_profiles)
print("All 59,049 completed lists admit a priority order; minimum good orders:", min_orders)

