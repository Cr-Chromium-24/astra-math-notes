#!/usr/bin/env python3
"""Finite rational/virtual-edge generator for the exact rational Parts cover.

Input to geometry() is an explicit finite list of rational point pairs.
Each yielded entry identifies actual parent tiles; there is no SAT search.
For fixed tile labels, incompatible() emits pairs of Boolean choices
that may not be selected together. The exact polygon data and arithmetic are included below.
"""
from fractions import Fraction as Q
from itertools import combinations, product
from math import isqrt
from dataclasses import dataclass

S=10**6
A=(Q(780412,S),Q(0))
d=(Q(231291-780412,2*S), Q(786705,2*S))
vertices=[(-390206,-312632),(158915,-474073),(390206,-312632),(390206,312632),(-158915,474073),(-390206,312632)]
H=[tuple(Q(z,S) for z in p) for p in vertices]
E=list(zip(H,H[1:]+H[:1]))

def sqsign(a,b,m):
    if a>=0 and b>=0:
        return int(a>0 or b>0)
    if a<=0 and b<=0:
        return -1
    q=a*a-b*b*m
    return ((q>0)-(q<0)) * (1 if a>0 else -1)

@dataclass(frozen=True)
class Pt:
    x: Q
    y: Q
    u: Q=Q(0)
    v: Q=Q(0)
    m: Q=Q(0)

def inside(p,k,n):
    dx=p.x-k*A[0]-n*d[0];dy=p.y-n*d[1]
    return all(sqsign((U-a)*(dy-b)-(V-b)*(dx-a),(U-a)*p.v-(V-b)*p.u,p.m)>0
               for (a,b),(U,V) in E)



X=max(abs(x) for x,y in H)
Y=max(abs(y) for x,y in H)

def strict_parents(p):
    bound=isqrt(p.m.numerator//p.m.denominator)+1
    lo=(p.y-bound*abs(p.v)-Y)//d[1]
    hi=(p.y+bound*abs(p.v)+Y)//d[1]
    out={}
    for n in range(lo,hi+1):
        x=p.x-n*d[0]
        l=(x-bound*abs(p.u)-X)//A[0]
        r=(x+bound*abs(p.u)+X)//A[0]
        for k in range(l,r+1):
            if inside(p,k,n):
                assert n%2 not in out
                out[n%2]=(k,n)
    return (out[0],out[1]) if len(out)==2 else None

def bridges(r,s):
    u,v=s[0]-r[0],s[1]-r[1]
    z=u*u+v*v
    if not 0<z<4:
        return ()
    p,q=(r[0]+s[0])/2,(r[1]+s[1])/2
    t=1/z-Q(1,4)
    return Pt(p,q,-v,u,t),Pt(p,q,v,-u,t)

def geometry(points):
    P=[tuple(Q(x) for x in p) for p in points]
    assert len(set(P))==len(P)
    parents=[strict_parents(Pt(*p)) for p in P]
    for i,j in combinations(range(len(P)),2):
        a,b=parents[i],parents[j]
        if a is None or b is None:
            continue
        r,s=P[i],P[j]
        if sum((u-v)**2 for u,v in zip(r,s))==1:
            yield i,j,a,b,None
        for p in bridges(r,s):
            mid=strict_parents(p)
            if mid is not None:
                yield i,j,a,b,mid

def incompatible(points, label):
    for i,j,A,B,C in geometry(points):
        for l,m in product((0,1),repeat=2):
            a,b=label(A[l]),label(B[m])
            if (a==b if C is None else all(label(p) in (a,b) for p in C)):
                yield (i,l),(j,m)

def replay():
    p=(Q(0),Q(1,25))
    q=(d[0],p[1]+d[1])
    tables=list(geometry([p,q]))
    assert len(tables)==2
    assert {t[-1] for t in tables}=={((-1,0),(-2,-1)),((2,2),(2,3))}
    label=lambda T:T[1]%2
    # Endpoints at distance |d|<1: bridges alone enforce equal selected colors.
    assert set(incompatible([p,q],label))=={((0,0),(1,1)),((0,1),(1,0))}
    # Endpoints at unit distance: original edge forbids equal choices and
    # a strict equilateral bridge forbids unequal choices, in this two-label test.
    assert set(incompatible([p,(Q(1),p[1])],label))=={
        ((0,l),(1,m)) for l,m in product((0,1),repeat=2)}
    # Degenerate endpoint lengths do not generate bridge clauses.
    assert bridges(p,p)==() and bridges(p,(Q(2),p[1]))==()
    print('Exact rational bridge generation passes the Parts equality and triangle checks.')

if __name__=='__main__':
    replay()

