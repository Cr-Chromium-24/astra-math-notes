#!/usr/bin/env python3
"""All maximal 6-label palette completions with 0..10 complementary pairs."""

from itertools import combinations, product

V = tuple(1 << i for i in range(6))
ALL = sum(V)
TRIPLES = tuple(sum(t) for t in combinations(V, 3))
COMPLEMENTS = tuple((t, ALL ^ t) for t in TRIPLES if t < (ALL ^ t))
OPTIONS = tuple(((t,), (u,), (t, u)) for t, u in COMPLEMENTS)
assert len(OPTIONS) == 10


def flood(edges, vertices):
    if not vertices:
        return True
    seen = vertices & -vertices
    while True:
        before = seen
        for edge in edges:
            if edge & seen and edge & vertices == edge:
                seen |= edge
        if before == seen:
            return seen == vertices


def not_bipartite(edges, vertices):
    sides = {vertices & -vertices: 0}  # called only on connected nonempty graph
    todo = list(sides)
    while todo:
        b = todo.pop()
        for edge in edges:
            if not edge & b:
                continue
            c = edge ^ b
            if c not in sides:
                sides[c] = 1 - sides[b]
                todo.append(c)
            elif sides[c] == sides[b]:
                return True
    return False


def residual(links):
    edges = []
    for i, j in combinations(range(6), 2):
        a, b = V[i], V[j]
        # Every edge common to these two links necessarily misses both a,b.
        common = links[i] & links[j]
        intersection = ALL
        for edge in common:
            intersection &= edge
        if not intersection:
            edges.append(a | b)
    return edges


def masks(edges):
    return tuple(sorted(edges))


def face_digits(face):
    return "".join(str(i + 1) for i, v in enumerate(V) if v & face)


def parse(line):
    return frozenset(sum(V[int(c) - 1] for c in word) for word in line.split())


def orbit(faces):
    from itertools import permutations
    return {frozenset(sum(p[i] for i, v in enumerate(V) if face & v)
                       for face in faces) for p in permutations(V)}


def contributions():
    eligible = [0] * 11
    connected = [0] * 11
    min_degree_2 = [0] * 11
    two_connected = [0] * 11
    three_residuals = set()

    for choices in product(*OPTIONS):
        k = sum(len(x) == 2 for x in choices)
        faces = frozenset(t for ai in choices for t in ai)
        links = [{t ^ a for t in faces if t & a} for a in V]
        if not all(flood(link, ALL ^ a) and not_bipartite(link, ALL ^ a)
                   for a, link in zip(V, links)):
            continue
        eligible[k] += 1
        edges = residual(links)
        if not flood(edges, ALL):
            continue
        connected[k] += 1
        if k == 3:
            three_residuals.add(faces)
        if not all(sum(bool(edge & a) for edge in edges) >= 2 for a in V):
            continue
        min_degree_2[k] += 1
        if all(flood(edges, ALL ^ a) for a in V):
            two_connected[k] += 1

    return eligible, connected, min_degree_2, two_connected, three_residuals


REPS = (
    (120, "123 125 126 134 136 234 235 236 246 256 346 356 456"),
    (360, "123 124 125 126 134 135 136 234 235 236 256 346 456"),
    (120, "123 125 126 134 136 145 234 235 246 256 346 356 456"),
)

eligible, connected, min_deg, two_con, k3 = contributions()
assert eligible[:6] == [12, 120, 720, 5220, 9030, 7164]
assert connected[:4] == [0, 0, 0, 600]
assert min_deg[:6] == [0, 0, 0, 0, 3960, 6444]
assert two_con[:4] == [0, 0, 0, 0]
seen = set()
for size, line in REPS:
    faces = parse(line)
    O = orbit(faces)
    assert len(O) == size and O <= k3 and not O & seen
    seen.update(O)
    links = [{t ^ a for t in faces if t & a} for a in V]
    edges = residual(links)
    degrees = {a: sum(bool(edge & a) for edge in edges) for a in V}
    assert sorted(degrees.values()) == [1, 1, 1, 3, 3, 3]
    core = sum(a for a in V if degrees[a] == 3)
    leaves = ALL ^ core
    assert sum(edge & core == edge for edge in edges) == 3
    assert sum(edge & leaves == edge for edge in edges) == 0
    assert all(sum(bool(edge & a and edge & leaves) for edge in edges) == 1
               for a in V if a & core)
    print("k=3 orbit", size, "core", face_digits(core),
          "residual edges", " ".join(map(face_digits, masks(edges))))
assert seen == k3

print("k, connected odd links, connected residual, min degree two, two-connected")
for k, counts in enumerate(zip(eligible, connected, min_deg, two_con)):
    print(k, *counts)
