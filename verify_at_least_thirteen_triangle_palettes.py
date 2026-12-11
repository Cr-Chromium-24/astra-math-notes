#!/usr/bin/env python3
"""Exact <=12 triangle-palette replay. Python standard library only."""
from itertools import combinations, permutations, product
from functools import lru_cache
from collections import Counter

V=tuple(range(6))
E=tuple(combinations(V,2))
T=tuple(combinations(V,3))
eidx={e:1<<i for i,e in enumerate(E)}
tidx={t:1<<i for i,t in enumerate(T)}
ALL=(1<<6)-1
P=tuple(sum(1<<i for i in e) for e in E)
tri_end=tuple(sum(1<<i for i in t) for t in T)
assert all(tri_end[i]^tri_end[19-i]==ALL for i in range(10))
link=tuple(tuple((i,eidx[tuple(j for j in t if j!=i)]) for i in t) for t in T)
triangle_graph=tuple(sum(eidx[e] for e in combinations(t,2)) for t in T)
cuts=tuple(sum(1<<j for j,e in enumerate(P) if (s&e).bit_count()==1) for s in range(64))
inc=tuple(sum(1<<j for j,e in enumerate(E) if i in e) for i in V)
omitted_triangle=tuple(tuple(t for t,u in zip(triangle_graph,tri_end) if not (u>>i&1)) for i in V)
all_perms=tuple(permutations(V))

@lru_cache(None)
def bip(m):
    return any(not (m&~s) for s in cuts)

@lru_cache(None)
def star(m):
    return any(not (m&~s) for s in inc)

@lru_cache(None)
def conn(m,v):
    v0=v&-v
    while True:
        u=v0
        for j,e in enumerate(P):
            if (m>>j)&1 and e&v0:
                v0|=e&v
        if u==v0:
            return v0==v

def make_links(f):
    L=[0]*6
    for i,l in enumerate(link):
        if f>>i&1:
            for v,e in l:
                L[v]|=e
    return L

def epairs(m):
    return [E[j] for j in range(15) if (m>>j)&1]

def edge(a,b):
    return eidx[tuple(sorted((a,b)))]

def support(L,full):
    required={}
    R=0
    for j,(a,b) in enumerate(E):
        J=L[a]&L[b]
        if star(J) or bip(L[a]&~inc[b]) or bip(L[b]&~inc[a]):
            continue
        R|=1<<j
        if J.bit_count()==2:   # Not a star, so exactly two disjoint edges.
            (u,v),(w,z)=epairs(J)
            required[j]=edge(u,w)|edge(u,z)|edge(v,w)|edge(v,z)
    while full:
        S=R
        for j,H in required.items():
            if H&~R:
                S&=~(1<<j)
        if S==R:
            break
        R=S
    return R

def canonical(m):
    M=[t for i,t in enumerate(T) if m>>i&1]
    return min(sum(tidx[tuple(sorted(p[i] for i in t))] for t in M) for p in all_perms)

def run():
    nmax=12
    totals=Counter()
    early=Counter()
    late=Counter()
    live=Counter()
    surviving=[]
    for k in range(5,nmax//2+1):
        for ds in combinations(range(10),k):
            d=sum((1<<i)|(1<<(19-i)) for i in ds)
            rest=sorted(set(range(10))-set(ds))
            for h in range(nmax-2*k+1):
                for S in combinations(rest,h):
                    for sides in product((0,1),repeat=h):
                        f=d+sum(1<<(i if not z else 19-i) for i,z in zip(S,sides))
                        key=f.bit_count(),k
                        totals[key]+=1
                        L=make_links(f)
                        if not all(conn(l,ALL^(1<<i)) and any(l&t==t for t in triangle_graph)
                                   for i,l in enumerate(L)):
                            continue
                        if not all(sum(any(l&t==t for t in omitted_triangle[g])
                                       for i,l in enumerate(L) if i!=g)>=2 for g in V):
                            continue
                        early[key]+=1
                        R0=support(L,False)
                        if not all(conn(R0,ALL^(1<<i)) for i in V):
                            continue
                        late[key]+=1
                        R=support(L,True)
                        if not all(conn(R,ALL^(1<<i)) for i in V):
                            continue
                        live[key]+=1
                        surviving.append(f)
    return totals,early,late,live,Counter(canonical(f) for f in surviving)

if __name__=="__main__":
    totals,rooted,initial,final,canonicals=run()
    assert totals=={(10,5):252,(11,5):2520,(12,5):10080,(12,6):210}
    assert rooted=={(12,5):1800,(12,6):195}
    assert initial=={(12,6):195}
    assert final=={(12,6):15}
    assert canonicals=={241500:15}
    mate_pairs={(0,5),(1,4),(2,3)}
    assert sum(tidx[t] for t in T if any(set(e)<=set(t) for e in mate_pairs))==241500
    print("PASS: 13062 inputs -> 1995 rooted -> 195 support -> 15 matching; only 241500")
