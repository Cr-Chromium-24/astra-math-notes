#!/usr/bin/env python3
"""Exact label checks for full m243695 exclusion (standard library only)."""
from itertools import combinations, permutations, product

V = "123456"
M = set("123 124 125 126 135 136 145 146 156 234 236 245 256 345 346".split())
T = tuple("".join(t) for t in combinations(V, 3))
L = {g: {t.replace(g, "") for t in M if g in t} for g in V}
N = {(g,a): {e.replace(a, "") for e in L[g] if a in e} for g in V for a in V}


def sorted_name(*x):
    return "".join(sorted(x))


def bip(G):
    return any(all(bits[int(a)-1] != bits[int(b)-1] for a,b in G)
               for bits in product((0,1), repeat=6))


overlap = {a+b for a,b in combinations(V,2) if not bip(L[a]&L[b])}
assert overlap == set("13 14 25 26 35 46 56".split())


def upper(order, a):
    return {a}|{t for t in V if order.index(t)>order.index(a)
                and sorted_name(a,t) in overlap}


def replace(order, g, k, a, b):
    A = upper(order,a)&N[g,b]
    B = upper(order,b)&N[g,a]
    return {c+d for c,d in product(A,B) if sorted_name(k,c,d) in M}


def retained(order,g,k):
    return {e for e in L[g] if replace(order,g,k,*e)}


assert retained("315264","2","1")==set("13 15 34 36 45 56".split())
assert {e for e in L["2"] if "1" not in e}==set("34 36 45 56".split())
for k,row,omit,prune,reps in (
    ("3","13 14 15 16 34 45","4","13 15 16",
     {"14":"16","34":"54","45":"45"}),
    ("4","13 14 15 16 34 36","3","14 15 16",
     {"13":"15","34":"36","36":"36"}),
):
    K = retained(V,"2",k)
    assert K==set(row.split())
    assert {e for e in K if omit not in e}==set(prune.split())
    for e,w in reps.items():
        assert replace(V,"2",k,*e)=={w}

# Joint marked-opening row in the initial representative:
for g,mark in (("4","36"),("5","24")):
    for k in set(V)-{g}:
        K=retained("315264",g,k)
        assert (mark not in K or bip(K) or
                any(K<=L[j] for j in "315264"[: "315264".index(g)]))
assert retained("315264","3","2")==set("12 15 16 45".split())
assert bip(retained("315264","3","2"))
for e,w in {"35":"36","25":"65","45":"45","56":"54 56"}.items():
    assert replace("315264","1","2",*e)==set(w.split())

# First switch (old1 -> 4) and following actual3 -> 1 candidate at central mark.
assert upper("315264","1")=={"1","4"}
assert L["3"]==set("12 15 16 24 26 45 46".split())
after = {sorted_name(*e.replace("1","4")) for e in L["3"]}
assert after==set("24 26 45 46".split()) and after<=L["1"]

# The shared common link at a non-open h2 mate and at its soft6 roof.
assert L["2"]&L["5"] == set("13 14 16 34".split())
assert L["2"]&L["6"] == set("13 14 15 34".split())
assert N["2","3"]&N["5","3"] == N["2","3"]&N["6","3"] == {"1","4"}
assert "1" not in {a for a in V if sorted_name(a,"6") in overlap}
assert L["4"]&L["6"] == set("12 15 23 25".split())
assert N["4","3"]&N["6","3"] == {"2"}
assert N["3","2"] == set("146")
assert {e for e in L["3"] if "2" not in e}==set("15 16 45 46".split())

# Canonical mask, minimum from earlier certified orbits, and mandatory marker.
orb={sum(1<<T.index(sorted_name(*(p[int(a)-1] for a in t))) for t in M)
     for p in permutations(V)}
assert min(orb)==243695 and len(orb)==360
assert not orb&{122751,243583,243703,245739}
assert {"125","346"}<=M
assert sum("".join(a for a in V if a not in t) in M for t in M)==10
print("PASS: 243695 opening, universal directed orthogonalities, switch, and soft mate links.")
