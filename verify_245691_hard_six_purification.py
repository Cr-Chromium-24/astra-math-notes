#!/usr/bin/env python3
"""Exact local substitution tables for hard-six purification of 245691."""
from itertools import combinations, product
V = "123456"
M = set("123 124 126 134 135 145 146 156 234 235 236 245 256 345 346".split())
key = lambda *x: "".join(sorted(x))
L = {g: {s.replace(g,"") for s in M if g in s} for g in V}
def N(a,b):
    return {c for c in V if key(a,b,c) in M}
def bip(E):
    return any(all(z[int(a)-1] != z[int(b)-1] for a,b in E)
               for z in product((0,1), repeat=6))
O = {a+b for a,b in combinations(V,2) if not bip(L[a]&L[b])}
assert O == set("12 13 15 24 25 34 36 46".split())
U = {a: {a} | {b for b in V if key(a,b) in O} for a in V}
assert all("6" not in U[a] for a in "125")
def repl(g,h,edge,allow0=V,allow1=V):
    a,b=edge
    return {x+y for x,y in product(U[a]&N(g,b)&set(allow0), U[b]&N(g,a)&set(allow1))
            if key(h,x,y) in M}

mirror=dict(zip(V,"214356"))
assert {key(*(mirror[a] for a in p)) for p in M} == M
assert {k: N("6",k) for k in "12345"} == dict(zip("12345", map(set,["245","135","24","13","12"])))
assert N("6","1") & N("6","4") == N("6","3") & N("6","4") == set()
assert N("6","1") & N("6","2") == {"5"}
assert N("6","3") & N("6","5") == {"2"}
assert repl("2","1","36",V,"6") == set()
assert repl("2","1","16",V,"6") == {"56"}
assert repl("3","1","12") == {"54"}
assert repl("3","1","25") == {"45"}
assert repl("3","1","15") == set()
assert repl("4","1","25") == set()
assert repl("4","1","12") == {"32","35"}
assert repl("4","1","15") == {"32","35"}
assert repl("4","3","13") == {"26"}
assert repl("5","3","16",V,"6") == {"26"}
assert repl("5","3","13",V,"36") == {"26"}  # restrict the old-3 slot to no non-6 exit
assert {e for e in L["5"] if "3" in e} == {"13","23","34"}
assert {e for e in L["4"] if "3" in e} == {"13","23","35","36"}
assert {e for e in L["5"] if "1" not in e} <= L["1"]
assert all({e for e in L[g] if "1" not in e}-L["1"] == bad for g,bad in
           [("2",{"36"}),("3",{"25"}),("4",{"25","36"}),("5",set())])
def upper(P,a):
    return {a} | {b for b in U[a] if P.index(b)>P.index(a)}
def K(P,g,h):
    return {a+b for a,b in L[g] if repl(g,h,a+b,upper(P,a),upper(P,b))}
for h in "125":
    assert bip(K(V,"6",h))
for h in "34":
    assert K(V,"6",h) <= L[h]
print("PASS: exact hard-6 opening, 1/3 contractions, and mirror for 245691.")
