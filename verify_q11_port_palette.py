#!/usr/bin/env python3
"""Audit the independently generated q=11 palette and transfer it to Heule510."""
import json
from collections import Counter
from itertools import product, combinations
from pathlib import Path
import sys

Q = 11
F = tuple(product(range(Q), repeat=2))
def sq(p):
    return (p[0]**2+p[1]**2)%Q
def sub(p,q):
    return tuple(a-b for a,b in zip(p,q))
def ix(p):
    return p[0]%Q + Q*(p[1]%Q)
def conj(p):
    return p[0], -p[1]
def mul(p,q):
    x,y=p
    a,b=q
    return ((x*a-y*b)%Q,(x*b+y*a)%Q)

ROWS = (
    "02034020134",
    "13203142413",
    "31420314021",
    "13202143402",
    "20134201314",
    "42313420131",
    "20231341413",
    "14020132020",
    "31402314201",
    "23034041420",
    "40313402342",
)
PALETTE=tuple(map(int,"".join(ROWS)))
def audit():
    assert len(PALETTE)==Q*Q and set(PALETTE)==set(range(5))
    M={}
    unit_count=0
    for a,b in combinations(F,2):
        d=sq(sub(a,b))
        eq=PALETTE[ix(a)]==PALETTE[ix(b)]
        if d==1:
            assert not eq
            unit_count+=1
        if eq:
            M.setdefault(d,(a,b))
    assert set(M)==set(range(2,11))
    assert PALETTE[ix((0,0))]==PALETTE[ix((2,0))]
    assert unit_count==726
    return M

def heule_colour():
    old=Path(__file__).resolve().parents[2]/"unit-distance-six"/"construction"
    sys.path.insert(0,str(old))
    from parts510_radial import load, norm
    points,D=load()
    I=pow(D,-1,Q)
    # sqrt(-3) -> 5*i, sqrt(5) -> 4, sqrt(-11) -> 0.
    r=[(x*I%Q,y*I%Q) for x,y in
       [(a+4*c,5*b+20*d) for a,b,c,d,*_ in points]]
    L=[PALETTE[ix(v)] for v in r]
    count=0
    W=(1,3,5,15,11,33,55,165)
    for u,v in combinations(range(len(points)),2):
        d=sub(points[u],points[v])
        if sum(w*x*x for w,x in zip(W,d))!=D*D:
            continue
        if norm(d)!=(D*D,0,0,0,0,0,0,0):
            continue
        assert sq(sub(r[u],r[v]))==1 and L[u]!=L[v]
        count+=1
    assert count==2504
    return L

if __name__=="__main__":
    M=audit()
    print("Norm-one edges:",726,"monochromatic norm representatives:",M)
    if "--heule" in sys.argv:
        C=heule_colour()
        if "--labels" in sys.argv:
            print("".join(map(str,C)))
        else:
            print("Heule510 5-colour class sizes:",dict(sorted(Counter(C).items())))

