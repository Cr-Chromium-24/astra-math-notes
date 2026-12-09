#!/usr/bin/env python3
"""Exact finite palette completions: no solver or nonstandard dependencies."""

from itertools import combinations, permutations, product

V = tuple(range(1, 7))
TRIPLES = frozenset(combinations(V, 3))


def complement(t):
    return tuple(v for v in V if v not in t)


PAIRS = tuple(sorted((t, complement(t)) for t in TRIPLES if t < complement(t)))
assert len(PAIRS) == 10


def link(F, a, without=None):
    return frozenset(tuple(v for v in t if v != a) for t in F
                     if a in t and without not in t)


def acceptable(F):
    for a in V:
        G = link(F, a)
        if set(v for e in G for v in e) != set(V) - {a}:  # full pair shadow
            return False
        if set.intersection(*(set(e) for e in G)):  # 1+4 bipartition
            return False
    return True


def parse(s):
    return frozenset(tuple(map(int, x)) for x in s.split())


def orbit(F):
    return {frozenset(tuple(sorted(p[v - 1] for v in t)) for t in F)
            for p in permutations(V)}


REPS = (
    ("C5", 12, "123 124 135 146 156 236 245 256 345 346"),
    ("parity", 20, "123 124 134 156 235 236 245 246 345 346"),
    ("star_cut", 90, "124 135 145 156 235 245 256 345 346 456"),
    ("A", 180, "123 124 135 145 156 235 245 256 345 346"),
    ("prism", 120, "123 134 145 156 235 245 246 345 346 356"),
)
survivors = {frozenset(F) for F in product(*PAIRS) if acceptable(F)}
assert len(survivors) == 422
seen = set()
for name, count, word in REPS:
    F = parse(word)
    O = orbit(F)
    assert len(O) == count
    assert not (seen & O)
    assert O <= survivors
    seen.update(O)
    print(name, count)
assert seen == survivors

F = parse(REPS[0][2])
assert all(all(sum(v in e for e in link(F, a)) == 2
               for v in V if v != a) for a in V)

F = parse(REPS[1][2])
B = {2, 3, 4}
assert all(len(B.intersection(t)) % 2 == 0 for t in F)


def after_star_prune(F):
    out = set()
    for a, b in combinations(V, 2):
        G, H = link(F, a, b), link(F, b, a)
        if G and H and not any(
            set.intersection(*(set(e) for e in K)) for K in (G, H)
        ):
            out.add(str(a) + str(b))
    return out


assert after_star_prune(parse(REPS[2][2])) == set("13 16 23 26 45".split())
assert after_star_prune(parse(REPS[3][2])) == set("13 14 16 23 24 26 34 35 45".split())
assert after_star_prune(parse(REPS[4][2])) == set("12 14 16 25 26 34 35 36 45".split())
print("All five exact orbit classifications and residual transition graphs pass.")


def after_alt_prune(F):
    # At a direct a/b transition, take common adjacent marginals in
    # both side laws; disjoint pruned links force all four residual
    # labels to saturate their singleton angular masks.
    return {f"{a}{b}" for a, b in combinations(V, 2)
            if f"{a}{b}" in after_star_prune(F)
            and link(F, a, b) & link(F, b, a)}


assert after_alt_prune(parse(REPS[2][2])) == set("13 16 23 26".split())
assert after_alt_prune(parse(REPS[3][2])) == set("13 14 23 24 34".split())
assert after_alt_prune(parse(REPS[4][2])) == set("12 16 26 34 35 45".split())
print("All final disconnected direct-transition cuts pass.")
