#!/usr/bin/env python3
"""Exact finite replay of the 261111 hard-six preparation and reconfiguration."""
from collections import Counter
from itertools import combinations, permutations, product

V = "123456"
T = [''.join(t) for t in combinations(V, 3)]
M = set(T) - {"126", "234", "356", "456"}
L = {a: {t.replace(a, "") for t in M if a in t} for a in V}
def mask(F):
    return sum(1 << T.index(t) for t in F)
def relabel(F, p):
    return {''.join(sorted(p[int(a)-1] for a in t)) for t in F}
def edge(a,b):
    return ''.join(sorted(a+b))
def es(s):
    return set(s.split())
def N(a,b):
    return {e.replace(b, "") for e in L[a] if b in e}
def bip(E):
    return any(all((a in s) != (b in s) for a,b in E)
               for n in range(7) for s in combinations(V,n))

assert mask(M) == min(mask(relabel(M,p)) for p in permutations(V)) == 261111
assert relabel({t for j,t in enumerate(T) if (245691 >> j)&1} | {"356"}, "231546") == M
assert relabel({t for j,t in enumerate(T) if (243583 >> j)&1} | {"456"}, "135264") == M

U = {a: {b for b in V if a == b or not bip(L[a] & L[b])} for a in V}
assert [''.join(sorted(U[a])) for a in V] == ["1256","1234","2345","2345","13456","156"]
def alternatives(b,a,U0):
    return {xy: set(p+q for p in U0[x] & N(b,y) for q in U0[y] & N(b,x)
                    if edge(p,q) in L[a])
            for xy in sorted(L[b]) for x,y in (tuple(xy),)}
def K(b,a,order):
    U0 = {a: {b for b in U[a] if order.index(b) >= order.index(a)} for a in V}
    return {xy for xy,pq in alternatives(b,a,U0).items() if pq}

hard_rows = {
    "1": "23 24 25 34", "2": "13 14 15 23 24 25",
    "3": "13 14 15 23 24 25", "4": "13 14 15 23 24 25",
    "5": "13 14 23 24 34"}
for a, E in hard_rows.items():
    R = K("6",a,"213456")
    assert R == es(E)
    assert bip(R) if a in "234" else R <= L[a]
directed = [
    ("3","1","213456","12 14 25 26 45 46"),
    ("4","1","213456","12 13 25 26 35 36"),
    ("2","5","123456","13 14")]
for b,a,order,E in directed:
    assert K(b,a,order) == es(E) and bip(es(E))
residual_edges = {edge(a,b) for a,b in combinations("12345",2)} - {edge(b,a) for b,a,_,_ in directed}
cliques = {"".join(s) for n in range(1,6) for s in combinations("12345",n)
           if all(edge(a,b) in residual_edges for a,b in combinations(s,2))}
assert {s for s in cliques if not any(set(s)<set(t) for t in cliques)} == {"12","15","234","345"}

U6 = U | {"6": {"6"}}
rows = {
    "21": ("13 14 15 35 36 45 46 56","35 36 45 46 56"),
    "51": ("12 13 14 23 24 34","23 24 34"),
    "32": ("12 14 15 25 26 45 46","14 15 45 46"),
    "42": ("12 13 15 25 26 35 36","13 15 35 36"),
    "43": ("12 13 15 16 25 26 35 36","12 15 16 25 26"),
    "53": ("12 13 14 16 23 24 26","12 14 16 26"),
    "54": ("12 13 14 16 23 24 26","12 13 16 26"),
}
for route,(start,end) in rows.items():
    b,a = route
    F = alternatives(b,a,U6)
    R = {xy for xy,pq in F.items() if pq}
    assert R == es(start)
    fresh6 = False
    if route in {"51","53","54"}:
        compulsory = {"51":{"12":"63 64"}, "53":{"23":"14","24":"14"},
                      "54":{"23":"13","24":"13"}}[route]
        D = es("3 4" if route == "51" else "1")
        for xy,pq in compulsory.items():
            assert F[xy] == es(pq)
            assert all(pair[xy.index("2")] in D for pair in F[xy])
        out = set()
        for xy in R:
            if "2" in xy:
                y = xy.replace("2","")
                out.update(edge(q,y) for q in D & N(b,y))
            if xy not in compulsory:
                out.add(xy)  # Allow an unchanged edge whenever not compulsory.
        R = out
        assert R <= L[b]
    out = set()
    for xy in R:
        if a not in xy:
            out.add(xy)
            continue
        y = xy.replace(a,"")
        options = U6[a] & N(b,y) - {a}
        if route in {"32","42"} and xy == "26":
            preferred = "4" if route == "32" else "3"
            assert F[xy] == {preferred+"6"} and preferred in options
            options = {preferred}
        assert options
        fresh6 |= "6" in options
        out.update(edge(p,y) for p in options)
    assert out == es(end) and out <= L[a]
    assert fresh6 == (route == "21")

assert L["2"] == es("13 14 15 35 36 45 46 56")
block = {"1":"A", "6":"A", "3":"B", "4":"B", "5":"C"}
assert L["2"] == {a+b for a,b in combinations("13456",2) if block[a] != block[b]}
for i,j,E in [("3","1","25 26 45 46"),("4","1","25 26 35 36"),
              ("6","3","14 15 24 25"),("6","4","13 15 23 25")]:
    assert {e for e in L[i] if j not in e} == es(E) and bip(es(E))

W = {''.join(w) for w in product("13456",repeat=6)
     if all(edge(w[j-1],w[j]) in L["2"] for j in range(6))}
assert len(W) == 1216
Q, counts = set(W), Counter()
while Q:
    C = [Q.pop()]
    for w in C:
        for j in range(6):
            for q in "13456":
                v = w[:j]+q+w[j+1:]
                if v not in Q:
                    continue
                if w[j-1] == w[(j+1)%6] == "5" and block[w[j]] != block[q]:
                    continue
                Q.remove(v)
                C.append(v)
    comp = set(C)
    assert all(w[1:]+w[0] not in comp for w in comp)
    counts[len(comp)] += 1
assert counts == Counter({416:2,24:12,16:6})
print("261111: exact hard-six rows and chamber absorptions; 1,216 words; no rotation-compatible component")
