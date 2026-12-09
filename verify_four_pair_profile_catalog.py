#!/usr/bin/env python3
"""Classify the completed four-pair survivors of guarded transition cuts."""
from itertools import combinations, product
from verify_guarded_palette_cuts import V, ALL, OPTIONS, flood, not_bipartite, residual, orbit, parse

# Order matches P1 through P7 in the companion note.
REPS = ('123 124 125 126 134 136 234 235 236 246 256 346 356 456', '123 124 125 126 134 135 136 234 235 236 256 346 356 456', '123 124 125 134 136 146 234 236 246 256 345 346 356 456', '123 124 125 134 135 136 146 234 236 256 345 346 356 456', '123 124 125 126 134 136 146 156 234 236 246 256 356 456', '123 124 125 126 134 135 136 146 156 234 236 256 356 456', '123 124 125 126 134 136 145 156 234 235 246 256 356 456')
SIZES = (720, 720, 360, 360, 180, 360, 180)

def main():
    good = set()
    for doubled in combinations(range(10), 4):
        D = set(doubled)
        for choices in product(*(row[2:] if i in D else row[:2]
                                 for i, row in enumerate(OPTIONS))):
            faces = frozenset(t for group in choices for t in group)
            links = [{t ^ a for t in faces if t & a} for a in V]
            if not all(flood(link, ALL ^ a) and not_bipartite(link, ALL ^ a)
                       for a, link in zip(V, links)):
                continue
            edges = residual(links)
            if flood(edges, ALL) and all(flood(edges, ALL ^ a) for a in V):
                good.add(faces)
    covered = set()
    for rep, size in zip(REPS, SIZES):
        O = orbit(parse(rep))
        assert len(O) == size and not covered & O
        covered.update(O)
    assert covered == good and len(good) == 2880
    for rep in REPS[:2]:
        faces = parse(rep)
        a,b = V[3],V[1]
        L = {t ^ a for t in faces if t & a and not t & b}
        assert L == {parse_edge for parse_edge in (V[0]|V[2], V[2]|V[5], V[4]|V[5])}
        links = [{t ^ u for t in faces if t & u} for u in V]
        assert {edge for edge in residual(links) if edge & b} == {b|a, b|V[2]}
    print("PASS: seven k=4 orbits, all 2880 survivors, P1/P2 pruned link and degree")

if __name__ == "__main__":
    main()
