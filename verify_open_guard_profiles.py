#!/usr/bin/env python3
"""Exact finite table replay for the open guard criterion. Python stdlib only."""
from itertools import combinations, permutations

V = tuple("123456")
PAIRS = tuple(combinations(V, 2))
TRIPLES = tuple("".join(t) for t in combinations(V, 3))
PROFILE_TEXT = (
    "123 124 125 126 134 136 234 235 236 246 256 346 356 456",
    "123 124 125 126 134 135 136 234 235 236 256 346 356 456",
    "123 124 125 134 136 146 234 236 246 256 345 346 356 456",
    "123 124 125 134 135 136 146 234 236 256 345 346 356 456",
    "123 124 125 126 134 136 146 156 234 236 246 256 356 456",
)
DATA = (
    ("P1", "123 124 125 126 134 145 146 156 234 235 236 245 246 345", "6", "123456", 720),
    ("P2", "123 124 125 126 136 145 146 156 234 236 245 246 256 345", "3", "124536", 720),
    ("P3", "123 124 134 135 136 145 146 156 234 235 245 256 345 346", "6", "123456", 360),
    ("P4", "123 124 134 135 136 146 156 234 235 236 245 256 345 346", "5", "213456", 360),
    ("P5", "123 124 125 126 134 135 136 146 156 234 235 236 245 345", "6", "123456", 180),
    ("Q5a", "123 124 125 126 135 136 145 146 156 235 236 245 246 256 345", "3", "124356", 180),
    ("Q5b", "123 124 134 135 136 145 146 156 234 235 236 245 256 345 346", "6", "123456", 720),
    ("Q6", "123 124 134 135 136 145 146 156 234 235 236 245 246 256 345 346", "5", "123465", 90),
)

def bipartite(edges):
    return any(all((a in part) != (b in part) for a, b in edges)
               for mask in range(64)
               for part in ({v for j, v in enumerate(V) if (mask >> j) & 1},))

def components(vertices, edges):
    groups = [{v} for v in vertices]
    for a, b in edges:
        A = next(K for K in groups if a in K)
        B = next(K for K in groups if b in K)
        if A is not B:
            groups.remove(A)
            groups.remove(B)
            groups.append(A | B)
    return groups

def orbit(F):
    return {frozenset("".join(sorted(t.translate(str.maketrans("123456", "".join(p)))))
                      for t in F) for p in permutations(V)}

def replay(name, ls, g, order, size):
    F = frozenset(ls.split())
    assert set(order) == set(V) and len(order) == 6
    assert all(t in TRIPLES for t in F)
    assert all(t in F or "".join(v for v in V if v not in t) in F for t in TRIPLES)
    orb = orbit(F)
    assert len(orb) == size
    if name.startswith("P"):
        assert frozenset(PROFILE_TEXT[int(name[1:])-1].split()) in orb

    def N(a, b):
        return {c for c in V if "".join(sorted((a, b, c))) in F}
    L = {a: {(u,v) for u,v in PAIRS if a in N(u,v)} for a in V}
    def common(a,b):
        return L[a] & L[b]
    fit = {r: set() for r in V if r != g}
    for a, b in sorted(L[g]):
        def allowed(x, y):
            return {z for z in N(g, y) if order.index(z) >= order.index(x)
                    and (z == x or not bipartite(common(x, z)))}
        for a1 in allowed(a,b):
            for b1 in allowed(b,a):
                for r in fit.keys() & N(a1,b1):
                    fit[r].add((a,b))

    reasons = {}
    for r, K in fit.items():
        if bipartite(K):
            reasons[r] = "bipartite"
        else:
            earlier = [h for h in order[:order.index(g)] if K <= L[h]]
            assert earlier, (name,g,r,K)
            reasons[r] = "priority:" + earlier[0]

    other = set(V)-{g}
    retained = set()
    for a,b in combinations(sorted(other),2):
        C = common(a,b)
        star = any(all(v in e for e in C) for v in V)
        if not star and any(g in e for e in C):
            retained.add((a,b))
    parts = components(other,retained)
    assert all(bipartite({e for e in L[g] if set(e) <= part}) for part in parts)
    print(name, "k =", len(F)-10, "orbit", size, "g =", g, "order", order,
          "parts", "/".join(sorted("".join(sorted(K)) for K in parts)), reasons)

if __name__ == "__main__":
    for data in DATA:
        replay(*data)
    print("PASS: all eight finite opening-and-cut certificates")
