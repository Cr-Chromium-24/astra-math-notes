#!/usr/bin/env python3
"""A six-label all-activated-SAT, full-UNSAT Parts pattern, exact replay."""
from itertools import product
from verify_parts_same_palette_ports import (
    A, B, S, PAIRS, T, prototypes, support_extrema,
    add, sub, mul, norm, parents
)
from verify_parts_mixed_wheel import PARENTS as WHEEL_PARENTS

# Each point is (1000,3000)/(2*10^6) plus (h,k)/5.
# Remaining entries: original even-anchor coordinates, prototype.
DATA=[
 ((0,0),(0,0),(-3,1)),
 ((-4,3),(-1,1),(-3,0)),
 ((-8,6),(-3,2),(-2,0)),
 ((-5,2),(-1,0),(-3,1)),
 ((-1,-1),(0,0),(-3,0)),
 ((-4,-3),(-1,-1),(-2,1)),
 ((1,-3),(1,-1),(-3,1)),
 ((1,2),(0,1),(-2,0)),
 ((-2,-2),(0,-1),(-3,1)),
 ((2,-5),(1,-1),(-3,0)),
 ((3,-4),(1,-1),(-2,0))
]
PATHS=[
 ((0,0),(1,0),(2,0),(3,1),(4,1),(1,1),(0,1)),
 ((0,1),(5,1),(6,1),(7,1),(8,1),(9,1),(4,1),(10,1),(0,0))
]

def label(t):
    i,j,l=t
    return (i+4*j)%6

def geometry():
    P=prototypes()
    assert 3*B[1]>2*S and 3*A[0]>2*S and 3*A[0]-B[0]>2*S
    assert (3*A[0]-2*B[0])**2+(2*B[1])**2>4*S*S
    repeat=[]; even=[];total=0
    rel={f:label((f[0],f[1],1))for f in PAIRS}
    assert tuple(rel.values())==(3,4,1,2)
    for f,g,i,j in product(PAIRS,PAIRS,range(-2,3),range(-2,3)):
        d=T(i,j)
        if norm(d)>=4*S*S:continue
        lo,hi=support_extrema(P[f],[add(p,d)for p in P[g]])
        if not norm(lo)<S*S<norm(hi):continue
        total+=1
        u=label((i,j,0)); v=(u+rel[g])%6
        if {u,v}=={0,rel[f]}:repeat.append((f,g,i,j))
        if u==0:even.append((f,g,i,j))
    assert total==136
    assert sorted(repeat)==[
       ((-3,0),(-3,0),-1,1),((-3,0),(-3,0),1,-1),
       ((-2,0),(-2,1),0,-2),((-2,0),(-2,1),0,1),
       ((-2,1),(-2,0),0,-1),((-2,1),(-2,0),0,2)]
    assert sorted(even)==[((-3,1),(-2,0),-2,2),((-2,0),(-3,1),2,-2)]
    assert all(label((*d,0))!=0 for d in ((1,0),(0,1),(1,-1)))
    print('136 exact chart relations; no singleton; all mixed activated edges proper by taking even.')

def obstruction():
    T0=[];X=[]
    for g,(i,j),f in DATA:
        x=add((1000,3000),mul(g,2*S//5))
        assert parents(x,i,j,f)
        X.append(x)
        T0.append(((i,j,0),(i+f[0],j+f[1],1)))
    assert len(set(X))==11 and len({t for pair in T0 for t in pair})==16
    J=set()
    for s,W in enumerate(PATHS):
        assert W[0]==(0,s) and W[-1]==(0,1-s)
        for (i,a),(j,b) in zip(W,W[1:]):
            assert norm(sub(X[i],X[j]))==4*S*S
            t,u=T0[i][a],T0[j][1-b]
            assert label(t)==label(u)
            J.add(tuple(sorted((t,u))))
    assert len(J)==10
    G={}
    for t,u in J:
        G.setdefault(t,set()).add(u)
        G.setdefault(u,set()).add(t)
    groups=[]
    while G:
        t=next(iter(G)); C={t}; todo=[t]
        while todo:
            t=todo.pop()
            for u in G.pop(t)-C:
                C.add(u);todo.append(u)
        groups.append(C)
    assert sorted(map(len,groups))==[2,2,2,3,3,4]
    assert all(len({label(t) for t in C})==1 for C in groups)
    assert set.union(*groups)=={t for pair in T0 for t in pair}
    print('Full strict selection UNSAT: two finite rational implication paths, 16 tiles/10 equalities.')

def wheel_checks():
    # Scope: the one already audited strict wheel, not all rigid wheels.
    E=[(0,i)for i in range(1,7)]+[(i,1+i%6)for i in range(1,7)]
    def shift(t):
        i,j,l=t
        return i+5*l,j-l,1-l
    def invert(t):
        i,j,l=t
        return -i-5*l,-j+l,l
    for c,d in product((0,1),repeat=2):
        R=[tuple(label(invert(t) if d else t)
                 for t in (shift(a) if c else a for a in pair))
           for pair in WHEEL_PARENTS]
        assert any(all(z[i]!=z[j]for i,j in E)for z in product(*R))
    print('Previously audited wheel feasibility survives both layer orders and inversion.')

if __name__=='__main__':
    geometry()
    obstruction()
    wheel_checks()

