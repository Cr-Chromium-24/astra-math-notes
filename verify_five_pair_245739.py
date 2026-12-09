#!/usr/bin/env python3
"""Exact finite checks for two-supporting-disk exclusion of mask 245739.

This checks the palette algebra, not the analytic opening/geometry proofs.
Run with any Python 3; only itertools from the standard library is used.
"""
from itertools import combinations, permutations, product

M = set("123 124 126 135 136 145 146 156 234 235 236 245 256 345 346".split())
NAMES = "123456"
ORDER = "123465"
LEX = tuple("".join(t) for t in combinations(NAMES, 3))
BIT = {t: 1 << i for i, t in enumerate(LEX)}


def tri(*a):
    return "".join(sorted(a))


def edges(s):
    return set(s.split())


def link(g):
    return {t.replace(g, "") for t in M if g in t}


def common(g, h):
    return link(g) & link(h)


def co_degree(g, a):
    return {t.replace(a, "") for t in link(g) if a in t}


def bipartite(graph):
    for bits in product(range(2), repeat=6):
        if all(bits[int(a) - 1] != bits[int(b) - 1] for a, b in graph):
            return True
    return False


def must_equal(observed, expected, name):
    assert observed == expected, (name, observed, expected)


overlap = {a+b for a, b in combinations(NAMES, 2)
           if not bipartite(common(a, b))}
must_equal(overlap, edges("12 13 25 26 34 36 46 56"), "overlap")
for k, want in {
    "12": "35 36 45 56", "15": "23 24 26", "35": "16 24 26"
}.items():
    must_equal(common(*k), edges(want), k)
assert all("2" in e for e in common("1", "5"))

# Reanchoring restricts the witness endpoints to these sets.
def peripheral(g, a, b):
    return {c for c in co_degree(g, b) if c == a or
            ORDER.index(c) > ORDER.index(a) and tri(c, a) in overlap}


def replacements(g, k, a, b):
    return {c+d for c, d in product(peripheral(g, a, b), peripheral(g, b, a))
            if tri(k, c, d) in M}


def retained(g, k):
    return {a+b for a, b in link(g) if replacements(g, k, a, b)}


rows = {
    "51": "13 14 16 23 24 26", "52": "13 14 16 34",
    "53": "13 14 16 23 24 26", "54": "13 14 16 23", "56": "13 14 23 34",
    "41": "12 15 16 23 35 36", "42": "12 15 16 23 35 36",
    "43": "12 15 16 25", "45": "12 16 23", "46": "12 15 16 23 25",
    "31": "16 24 26 45 46", "32": "12 16 24 45 46",
    "34": "12 15 16 25 26", "35": "12 16 24 26", "36": "12 15 16 25 26",
    "21": "14 16 34 35 36 45 56", "23": "13 14 16 35 45",
    "24": "13 14 16 34 35 36", "25": "13 14 16 34", "26": "13 14 34",
    "15": "23 24 26",
}
for k, want in rows.items():
    must_equal(retained(*k), edges(want), "K"+k)
for k in ("51", "53", "54", "41", "42", "45", "32", "23", "15"):
    assert bipartite(retained(*k)), k
for k in ("52", "56", "43"):
    assert ORDER.index(k[1]) < ORDER.index(k[0])
    assert retained(*k) <= link(k[1]), k
assert "35" not in retained("4", "6")
assert not edges("15 25") & retained("3", "1")
assert all("45" not in retained("3", k) for k in "456")
assert all("45" not in retained("2", k) for k in "456")
assert "13" not in retained("2", "1")
assert "15" not in overlap and "35" not in overlap

must_equal(co_degree("5", "3"), set("124"), "53 roofs")
must_equal(co_degree("4", "2"), set("135"), "42 roofs")
must_equal({e for e in link("5") if "3" not in e}, edges("14 16 24 26"), "pruned 53")
must_equal({e for e in link("4") if "2" not in e}, edges("15 16 35 36"), "pruned 42")
must_equal(peripheral("3", "1", "2"), {"1"}, "123 at 1")
must_equal(peripheral("3", "2", "1"), set("256"), "123 at 2")
must_equal(peripheral("3", "2", "4"), set("256"), "234 at 2")
must_equal(peripheral("3", "4", "2"), set("46"), "234 at 4")
must_equal(replacements("3", "5", "1", "2"), {"16"}, "123 re-root")
must_equal(replacements("3", "5", "2", "4"), {"24", "26"}, "234 re-root")
before = {"3"+a+b for a, b in retained("3", "5")}
after = {"136", "234", "346", "236"}
must_equal({tri(*t) for t in before}, edges("123 136 234 236"), "old ghost 3-link")
assert after <= M and tri("3", "6", "6") not in M
must_equal({t.replace("3", "") for t in after if "6" not in t}, {"24"},
           "new pruned ghost link")

# Enumerate exactly ordered cyclic 6-walks of L5 (fixed slot indices).
cycles = [w for w in product("12346", repeat=6)
          if all(tri(w[j], w[(j+1) % 6]) in link("5") for j in range(6))]


def opposite(w, j, h):
    return w[j] == h and ((w[(j-1) % 6] in "12") != (w[(j+1) % 6] in "12"))


def antipodal(w, h):
    return any(opposite(w, j, h) and opposite(w, j+3, h) for j in range(3))


bad3 = {w for w in cycles if antipodal(w, "3")}
bad4 = {w for w in cycles if antipodal(w, "4")}
must_equal((len(cycles), len(bad3), len(bad4), len(bad3 | bad4)),
           (650, 24, 24, 24), "six-word counts")
for w in cycles:
    diffs = [j for j in range(6) if opposite(w, j, "3")]
    assert len(diffs) % 2 == 0
    if diffs and w not in bad3:
        assert any((a-b) % 6 in (2, 4) for a, b in combinations(diffs, 2))

# Canonical mask: lexicographic triples are listed from the least-significant bit.
orbit = {sum(BIT[tri(*(p[int(j)-1] for j in t))] for t in M)
         for p in permutations(NAMES)}
must_equal((min(orbit), len(orbit)), (245739, 360), "canonical mask and label orbit")
comps = {tuple(sorted((t, "".join(a for a in NAMES if a not in t)))) for t in M
         if "".join(a for a in NAMES if a not in t) in M}
must_equal(comps, {("126","345"), ("136","245"), ("145","236"),
                   ("146","235"), ("156","234")}, "complementary pairs")
assert not orbit & {122751, 243703, 243583}

print("PASS palette openings and switch; 650 ordered hexads, 24 antipodal exclusions;")
print("     canonical 245739, 360 labeled profiles, 5 complementary pairs.")
