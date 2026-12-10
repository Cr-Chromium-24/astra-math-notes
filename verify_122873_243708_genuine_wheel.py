#!/usr/bin/env python3
"""Exact six-wheel compatibility screen; external geometric theorem supplies its scope."""
from collections import Counter
from itertools import combinations, permutations, product

H = "123456"
T = tuple("".join(t) for t in combinations(H, 3))
NAMES = (
    (122873, "2", 180, 794,
     {"33": ("1","456"), "36": ("1","4","5"), "66": ("13","4","5")},
     {1:66,32:6,50:6,118:2}),
    (243708, "3", 360, 668,
     {"44": ("1","2","56"), "46": ("1","2")},
     {1:6,2:12,4:24,6:6,9:12,199:2}),
)
PRIOR = {122751,243703,261103,243583,243519,245739,243695,245687,242687,120831,
         245691,65535,97279,261111,122847,229055,241647}
PERMS = tuple(permutations(H))
def families(m):
    return tuple(p for j,p in enumerate(T) if m>>j&1)
def enc(F):
    return sum(1<<T.index(p) for p in F)
def rename(F,r):
    return {"".join(sorted(r[int(x)-1] for x in p)) for p in F}
def masks(F):
    return {enc(rename(F,p)) for p in PERMS}
def edge(x,y):
    return "".join(sorted(x+y))
def bip(E):
    return any(all((x in C)!=(y in C) for x,y in E)
               for k in range(7) for C in combinations(H,k))

excluded = set().union(*(masks(families(m)) for m in PRIOR))
for m,g,orb,nwords,expected_lists,expected_sizes in NAMES:
    F=families(m)
    orbit=masks(F)
    assert len(F)==14 and len(orbit)==orb and min(orbit)==m
    assert sum("".join(x for x in H if x not in p) in F for p in F)==12
    assert not any(m & B == m for B in excluded)
    L={x:{p.replace(x,"") for p in F if x in p} for x in H}
    res=H.replace(g,"")
    cur={x:{y for y in res if edge(x,y) in L[g]} for x in res}
    def compatible(a,b):
        return (not bip({p for p in L[a] if b not in p}) and
                not bip({p for p in L[b] if a not in p}))
    lists={}
    for x,y in product(res,repeat=2):
        V=cur[x]&cur[y]
        Q=[]
        todo=set(V)
        while todo:
            C=[todo.pop()]
            for a in C:
                for b in tuple(todo):
                    if compatible(a,b):
                        todo.remove(b)
                        C.append(b)
            Q.append("".join(sorted(C)))
        lists[edge(x,y)]=tuple(sorted(Q))
    assert {k:v for k,v in lists.items() if len(v)>1}==expected_lists

    unseen={"".join(w) for w in product(res,repeat=6)
            if all(edge(w[i],w[(i+1)%6]) in L[g] for i in range(6))}
    assert len(unseen)==nwords
    sizes=Counter()
    while unseen:
        Q=[unseen.pop()]
        for w in Q:
            for i in range(6):
                S=next(B for B in lists[edge(w[i-1],w[(i+1)%6])] if w[i] in B)
                for b in S:
                    v=w[:i]+b+w[i+1:]
                    if v in unseen:
                        unseen.remove(v)
                        Q.append(v)
        C=set(Q)
        assert all(w[1:]+w[0] not in C for w in C)
        sizes[len(C)]+=1
    assert sizes==expected_sizes
    print(m,g,nwords,sum(sizes.values()),sorted(sizes.items()))
