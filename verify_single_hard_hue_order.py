#!/usr/bin/env python3
"""Exact five-hue tie-order lemma behind single-hue hard selection."""
from collections import Counter
from itertools import combinations, permutations

V = tuple(range(1, 6))
E = tuple(combinations(V, 2))
T = tuple(combinations(V, 3))
P = tuple(permutations(V))

def bit(f):
    return 1 << T.index(tuple(sorted(f)))

clauses = []
for a in V:
    r = tuple(x for x in V if x != a)
    for d in r[1:]:
        B = (r[0], d)
        C = tuple(x for x in r if x not in B)
        for b in B:
            b1 = next(x for x in B if x != b)
            for c in C:
                c1 = next(x for x in C if x != c)
                clauses.append((bit((a,b,c)),
                                bit((a,b1,c)) | bit((a,b,c1)),
                                b,b1,c,c1))
assert len(clauses) == 60

def fails(F, clause):
    forbidden, must_be_present, *_ = clause
    return (F & forbidden) == 0 and (F & must_be_present) == must_be_present

def bad_order(p, clause):
    _, _, b,b1,c,c1 = clause
    return p.index(b) < p.index(b1) and p.index(c) < p.index(c1)

def complement_is_cycle(F):
    complements = [e for e in E if F & bit(set(V) - set(e))]
    return len(complements) == 5 and all(sum(v in e for e in complements)==2 for v in V)

def replay():
    bad = []
    count = Counter()
    for F in range(1 << len(T)):
        active = [z for z in clauses if fails(F,z)]
        if any(all(not bad_order(p,z) for z in active) for p in P):
            count[F.bit_count()] += 1
        else:
            bad.append(F)
    assert bad == [F for F in range(1 << len(T)) if complement_is_cycle(F)]
    assert len(bad) == 12 and sum(count.values()) == 1012
    print("1024 residual lists: 1012 admit a safe order;", len(bad),
          "exceptions are exactly the complementary 5-cycles")
    print("Exceptional masks (local five-label lex convention):", *bad)

if __name__ == "__main__":
    replay()
