#!/usr/bin/env python3
"""Generate and check the 54-site finite nonstar-wheel scaffold."""
import argparse
from itertools import combinations
import json

ZERO = (0, 0, 0, 0)
A = ((1, 0, 0, 0), (0, 0, 1, 0))
B = ((0, 1, 0, 0), (0, 0, 0, 1))


def add(*vectors):
    return tuple(map(sum, zip(*vectors)))


def neg(v):
    return tuple(-x for x in v)


def minus(v, w):
    return add(v, neg(w))


def pair(v, w):
    return tuple(sorted((v, w)))


def unit(v, w):
    m, n, p, q = minus(v, w)
    A0, B0, C0, D0 = 12*m - 6*n + 10*p - 5*q, -q, 6*n + 5*q, 2*p-q
    return (
        A0*A0 + 33*B0*B0 + 3*C0*C0 + 11*D0*D0 == 144
        and A0*B0 + C0*D0 == 0
    )


def color(v):
    m, n, p, q = v
    return (m+q) % 2, (n+p+q) % 2


def make():
    U_b = minus(B[0], B[1])
    U_ab = minus(add(A[0], B[0]), add(A[1], B[1]))
    bases = ((ZERO, U_b), (ZERO, U_b, U_ab))
    vertices, used, wheels, probes = set(), set(), [], {}
    for l, stocks in enumerate(bases):
        a, b = A[l], B[l]
        c = neg(add(a, b))
        rim = [a, neg(c), b, neg(a), c, neg(b)]
        for j, x in enumerate(stocks):
            for h in (x, add(x, a), add(x, a, b)):
                ring = [add(h, u) for u in rim]
                wheels.append([h] + ring)
                vertices.update([h] + ring)
                used.update(pair(h, v) for v in ring)
                used.update(pair(ring[i], ring[(i+1) % 6]) for i in range(6))
            probes[l, j] = [
                (minus(x, b), add(x, a, b)),
                (x, add(x, a, a, b)),
                (add(x, b), add(x, a)),
            ]

    # (orientation-0 cluster, orientation-1 cluster, probe, common endpoint)
    matches = [(0, 0, 1, 0), (0, 1, 2, 0), (0, 2, 0, 1),
               (1, 0, 0, 0), (1, 1, 1, 0), (1, 2, 2, 1)]
    matched_events = set()
    hinges = []
    for j, k, i, shared in matches:
        ids = ((0, j, i), (1, k, i))
        assert not (set(ids) & matched_events)
        matched_events.update(ids)
        pp, qq = probes[0, j][i], probes[1, k][i]
        assert pp[shared] == qq[shared]
        hinge = pair(pp[1-shared], qq[1-shared])
        assert set(hinge) <= vertices and unit(*hinge)
        used.add(hinge)
        hinges.append(hinge)
    assert all(set(e) <= vertices for xs in probes.values() for e in xs)
    assert all(unit(*e) for e in used)
    vertices = sorted(vertices)
    induced = {pair(v, w) for v, w in combinations(vertices, 2) if unit(v, w)}
    assert used <= induced
    assert all(color(v) != color(w) for v, w in induced)
    assert len(bases[0]) + len(bases[1]) == 5
    assert len(matched_events) == 12 and 15 - len(matches) == 9 < 10
    counts = {"sites": len(vertices), "used_unit_edges": len(used),
              "induced_unit_edges": len(induced), "named_wheels": len(wheels),
              "distinct_hubs": len({w[0] for w in wheels})}
    assert counts == {"sites": 54, "used_unit_edges": 126,
                      "induced_unit_edges": 161, "named_wheels": 15,
                      "distinct_hubs": 11}
    return counts, vertices, used, induced, wheels, hinges


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--emit", action="store_true")
    args = parser.parse_args()
    counts, vertices, used, induced, wheels, hinges = make()
    if not args.emit:
        print("PASS", json.dumps(counts, sort_keys=True))
        return
    ids = {v: i for i, v in enumerate(vertices)}
    indexed = lambda pairs: sorted(tuple(sorted((ids[v], ids[w]))) for v, w in pairs)
    print(json.dumps({
        "basis": ["1", "(-1+i*sqrt(3))/2", "(5+i*sqrt(11))/6",
                  "((5+i*sqrt(11))/6)*((-1+i*sqrt(3))/2)"],
        "counts": counts, "vertices": vertices, "used_unit_edges": indexed(used),
        "induced_unit_edges": indexed(induced), "hinge_edges": indexed(hinges),
        "wheels_hub_then_cyclic_rim": [[ids[v] for v in w] for w in wheels],
        "proper_four_coloring": [color(v) for v in vertices],
    }, separators=(",", ":")))


if __name__ == "__main__":
    main()
