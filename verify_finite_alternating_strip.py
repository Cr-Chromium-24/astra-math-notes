#!/usr/bin/env python3
"""Exact template generator/check for the finite alternating-strip graph.

Default: check the proof templates and print small counts.
--emit: also emit JSON of the actual used vertices and edges (to stdout only).
No optimizer, floating arithmetic, or all-pairs distance scan.
"""
import argparse
import json
from fractions import Fraction
from itertools import pairwise
from math import isqrt

ROWS = (0, 1, 2, 4, 8, 15, 16)
TESTS = (2, 4, 8, 12, 15, 16)
N = 240

# A vertex (m,k,b) is (m/360, sqrt(3)+3/40+
#     sigma(k)*sqrt(576-k*k)/24 - b*sqrt(719)/360).
# sigma(0)=0, sigma(1,2,4,8)=-1 and sigma(15,16)=1.
def sigma(k):
    return 0 if k == 0 else (-1 if k < 15 else 1)


def in_grid(v):
    m, k, b = v
    assert k in ROWS and b in (0, 1)
    if b:
        return -541 <= m <= 1021 and (m & 1) != (k & 1)
    return ((-900 <= m <= 1380 and (m-k) % 2 == 0)
            or (m % 15 == 0 and -12 <= m//15 <= 512
                and (m//15-k) % 2 == 0))


def unit_edge(p, q):
    """Only three algebraic edge templates are needed."""
    x, i, b = p
    y, j, c = q
    dx = abs(x-y)
    if (i, b) == (j, c):
        return dx == 360
    if i == j and b != c:
        # Dy = +/- sqrt(719)/360.
        return dx == 359 and dx*dx + 719 == 360**2
    if b == c and (i == 0) != (j == 0):
        # Dy = +/- sqrt(576-k*k)/24.
        k = i or j
        return dx == 15*k and dx*dx + 225*(576-k*k) == 360**2
    return False


def check_rows():
    # Strict inequalities in the manuscript; the other margins use 2*s>1.
    assert 866**2 < 750_000 < 867**2
    assert 9*942**2 < 8*1000**2 and 867+75 == 942
    assert 39*1000**2 < 64*781**2 and 781+75 < 866
    assert 719 < 27**2 and Fraction(27, 360) == Fraction(3, 40)
    # Certify distinctness of all 14 physical heights, using disjoint rational
    # enclosures for the vertical numerators relative to the common origin y.
    scale = 10**6
    e = isqrt(719*scale**2)
    intervals = []
    for k in ROWS:
        a = isqrt((576-k*k)*scale**2)
        if sigma(k) < 0:
            lo, hi = -15*(a+1), -15*a
        elif sigma(k) > 0:
            lo, hi = 15*a, 15*(a+1)
        else:
            lo = hi = 0
        intervals += [(lo, hi), (lo-e-1, hi-e)]
    assert all(u[1] < v[0] for u, v in pairwise(sorted(intervals)))


def check_arithmetic():
    tests = {k: (-1, 1) for k in TESTS}
    tests[12] = (1, 2)
    assert all(N % k == 0 for k in TESTS)
    points = {Fraction(-1), Fraction(1)}
    for k, bounds in tests.items():
        for a in bounds:
            for q in range(-6, 7):
                x = Fraction(a+3*q, k)
                if -1 <= x <= 1:
                    points.add(x)
    ends = sorted(points)
    cells = ends + [(a+b)/2 for a, b in pairwise(ends)]

    def allowed(x, omit=None):
        return all(k == omit or any(lo+3*q <= k*x <= hi+3*q
                                    for q in range(-6, 7))
                   for k, (lo, hi) in tests.items())

    assert {x for x in cells if allowed(x, omit=15)} == {
        Fraction(1, 8), Fraction(-1, 8)}
    assert not any(allowed(x) for x in cells)


def emit_template():
    vertices, edges, used_prisms = set(), set(), set()
    loops = {}
    for k in TESTS:
        loop = [(15*j, j % 2, 0) for j in range(2*k+1)]
        if k != 12:
            loop.append((15*k, k, 0))
        loops[k] = loop + [(0, 0, 0)]

    def edge(p, q):
        assert in_grid(p) and in_grid(q), (p, q)
        assert unit_edge(p, q), (p, q)
        vertices.update((p, q))
        edges.add(tuple(sorted((p, q))))

    def move(k, u, v):
        # u and v are (horizontal numerator, downward shift bit).
        key = k, u, v
        if key in used_prisms:
            return
        used_prisms.add(key)
        a = [(x+u[0], i, u[1]) for x, i, _ in loops[k]]
        b = [(x+v[0], i, v[1]) for x, i, _ in loops[k]]
        for path in (a, b):
            for p, q in pairwise(path):
                edge(p, q)
        for p, q in zip(a[:-1], b[:-1]):
            edge(p, q)

    for k in TESTS:
        # All starts of the k-block partition, in units of 1/360.
        for n in range(0, N, k):
            t = 30*n
            m = (t+180)//360
            r = t-360*m
            assert -180 <= r < 180 and r % 2 == 0 and m >= 0
            if t == 0:
                for p, q in pairwise(loops[k]):
                    edge(p, q)
            sign = -1 if r < 0 else 1
            for ell in range(0, abs(r), 2):
                x = sign*ell
                shifts = [(x, 0), (x+sign*360, 0), (x+sign*720, 0),
                          (x+sign*361, 1), (x+sign*2, 0)]
                for u, v in pairwise(shifts):
                    move(k, u, v)
            for j in range(m):
                move(k, (r+360*j, 0), (r+360*(j+1), 0))

    for n in range(N):
        p, q, r = (30*n, 0, 0), (30*n+15, 1, 0), (30*(n+1), 0, 0)
        edge(p, q)
        edge(q, r)
    counts = {"vertices": len(vertices), "edges": len(edges),
              "prism_moves": len(used_prisms)}
    assert counts == {"vertices": 6751, "edges": 17246, "prism_moves": 2938}
    return counts, vertices, edges


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--emit", action="store_true", help="emit used graph as JSON")
    args = parser.parse_args()
    check_rows()
    check_arithmetic()
    counts, vertices, edges = emit_template()
    if not args.emit:
        print("PASS", json.dumps(counts, sort_keys=True))
        return
    vertices = sorted(vertices)
    index = {p: i for i, p in enumerate(vertices)}
    print(json.dumps({
        "counts": counts,
        "vertex_rule": "[m,k,b]: x=m/360, y=sqrt(3)+3/40+sigma[k]*sqrt(576-k*k)/24-b*sqrt(719)/360",
        "sigma": {k: sigma(k) for k in ROWS},
        "vertices": vertices,
        "edges": sorted(tuple(sorted((index[p], index[q]))) for p, q in edges),
    }, separators=(",", ":")))


if __name__ == "__main__":
    main()
