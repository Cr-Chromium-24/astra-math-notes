#!/usr/bin/env python3
from itertools import combinations
from collections import defaultdict
U = set("123456")
P = set("123 124 134 135 146 156 234 236 245 246 256 345 346 356 456".split())
def word(t): return ''.join(sorted(t))
def N(a,b): return {next(iter(set(t)-{a,b})) for t in P if a in t and b in t}
def L(a): return {word(set(t)-{a}) for t in P if a in t}
def bip(E):
    c={}
    for v in U:
        if v in c: continue
        c[v]=0
        todo=[v]
        for x in todo:
            for e in E:
                if x not in e: continue
                y=next(z for z in e if z!=x)
                if y not in c:
                    c[y] = 1-c[x]; todo.append(y)
                elif c[y]==c[x]: return False
    return True
overlap = {word(ab) for ab in combinations(U,2) if not bip(L(ab[0]) & L(ab[1]))}
assert overlap==set('16 23 25 35 36 45 46'.split())
comp=lambda t:word(U-set(t))
assert len({min(t,comp(t)) for t in P})==10
assert sum(comp(t) in P for t in P)==10
def candidates(a, priority, g, b):
    return {i for i in N(g,b) if (i==a or word((a,i)) in overlap)
            and priority.index(i)>=priority.index(a)}
first="356142".replace(" ","")
# Explicit order 3<5<6<1<4<2, all six present.
assert N('2','3')&N('2','4')==set("16")
assert bip(L('1')-{'23'}) and bip(L('1')-{'24'})
assert L('1')-L('6')=={'46','56'}
for a,b in ('23','24','46','56'):
    if (a,b) in [('2','3'),('2','4')]:
        assert candidates(a, first,'1',b)=={a} and candidates(b,first,'1',a)=={b}
    else:
        assert candidates(b,first,'1',a)=={b}
assert N('1','2')==set("34")
assert N('1','3')&N('1','4')==set("2")
second="156342"
assert bip({ab for ab in L('3') if '4' not in ab})
assert bip(L('4')-set("16 23 25 35".split()))
C={"16":("1","36"),"23":("2","3"),"25":("2","35"),"35":("23","25")}
for edge,(left,right) in C.items():
    a,b=edge
    assert candidates(a,second,'4',b)==set(left)
    assert candidates(b,second,'4',a)==set(right)
    assert all(word((r,s,'3')) not in P for r in left for s in right)
assert {e for e in L('1') if '2' not in e}==set("34 35 46 56".split())
print("PASS: five-pair late-guard list, priority/opening tables, and retained virtual-bit cycle.")

