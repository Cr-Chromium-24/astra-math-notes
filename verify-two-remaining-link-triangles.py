#!/usr/bin/env python3
"""Replay the omitted-root pencil and two exact transition cuts."""
from collections import Counter
from itertools import combinations, permutations

labels = tuple(range(1, 7))
others = labels[1:]
keys = tuple(combinations(labels, 3))
res_keys = tuple(combinations(others, 2))
masks = {t: 1 << j for j, t in enumerate(keys)}
guard_faces = {t for t in keys if 1 in t}
pair_keys = tuple(combinations(labels, 2))
perms = tuple(permutations(labels))
cache = {}

def canon(face):
    old = sum(masks[t] for t in face)
    if old not in cache:
        orbit = {
            sum(masks[tuple(sorted(p[i-1] for i in t))] for t in face)
            for p in perms
        }
        for m in orbit:
            cache[m] = min(orbit)
    return cache[old]

def faces(edges):
    return guard_faces | {
        tuple(v for v in others if v not in e) for e in edges
    }

def exceptional(edges):
    return {a for a in others if any(
        sum(b in e and a not in e for e in edges) >= 3
        for b in others if a != b)}

count = Counter()
nonmaximal = 0
for mask in range(1 << len(res_keys)):
    if mask.bit_count() < 5:
        continue
    e = {p for j, p in enumerate(res_keys) if mask & (1 << j)}
    x = exceptional(e)
    if len(x) > 1:
        continue
    if any(len(exceptional(e | {p})) <= 1 for p in res_keys if p not in e):
        nonmaximal += 1
        assert len(e) == 5 and len(x) == 1
        a, = x
        assert all(a not in p for p in e)  # double wildcard subprofile
    else:
        count[(canon(faces(e)), len(x), len(e))] += 1
assert nonmaximal == 30
assert count == {(242687, 0, 5): 12, (65535, 1, 6): 5,
                 (97279, 1, 5): 60, (120831, 1, 5): 60}

def common_and_r(face):
    links = {g: {tuple(i for i in t if i != g) for t in face if g in t}
             for g in labels}
    common = {(a,b): links[a] & links[b] for a,b in pair_keys}
    reserve = {p for p, v in common.items()
               if not any(all(g in e for e in v) for g in labels)}
    return common, reserve

wildcard = {t for t in keys if 1 in t or 2 in t}
w, r = common_and_r(wildcard)
assert canon(wildcard) == 65535
assert r == {(1,2)} | set(combinations((3,4,5,6), 2))
for g in (1,2):
    for a in (3,4,5,6):
        assert w[g,a] == {
            tuple(sorted((3-g, b))) for b in (3,4,5,6) if b != a}

leaf = faces({(3,5), (4,5), (5,6), (2,3), (2,4)})
assert canon(leaf) == 97279
assert sum(masks[t] for t in leaf) == 808959
_, r = common_and_r(leaf)
assert r == {(1,2),(1,3),(1,4),(1,6),(2,5),(3,4),(3,6),(4,6)}
assert all(1 in e or set(e) <= {2,5} or set(e) <= {3,4,6} for e in r)

tail = faces({(3,5), (4,5), (5,6), (3,4), (2,6)})
assert canon(tail) == 120831
assert sum(masks[t] for t in tail) == 120831
print("PASS", dict(sorted(count.items())),
      "and both exact prohibited common-link cuts")

