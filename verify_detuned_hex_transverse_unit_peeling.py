#!/usr/bin/env python3
"""Exact parameter atlas and lifted unit-list contradiction replay."""
from collections import deque
from fractions import Fraction as F
from math import lcm

D, M, Q0 = 13, 52, 130
LO, HI = F(23, 100), F(9, 20)
rows = (("0425","4153"),("2405","4153"),("4501","5423"),
        ("4510","5423"),("0453","4125"),("3450","4125"))

def cuts():
    out={LO, HI}
    for m in range(M):
        a=F(10*m+1,Q0)
        ab=F(10*m+4,Q0)
        for x in (a%2,ab%2,(2*a+1)%4,(2*ab-1)%4):
            if LO<x<HI:
                out.add(x)
    return sorted(out)

p=cuts()
assert p == [F(x) for x in (
    "23/100","31/130","16/65","17/65","19/65","41/130",
    "22/65","51/130","2/5","27/65","29/65","9/20")]
runs=p+[(a+b)/2 for a,b in zip(p,p[1:])]
assert len(runs)==23

steps=[(u,v) for u in range(-31,32) for v in range(-31,32)
       if u*u+u*v+v*v==4*D*D]
assert len(steps)==18
neigh=tuple(tuple(((i+u)%M)+M*((j+v)%M) for u,v in steps)
            for j in range(M) for i in range(M))

def strict_lists(e):
    S=lcm(Q0,2*e.denominator)
    E=e*S
    assert E.denominator==1
    E=int(E)
    c=((0,0),(S+E,0),((S+E)//2,S))
    assert 2*c[2][0]==S+E
    out=[]
    for j in range(M):
        Y=(10*j+3)*(S//Q0)
        for i in range(M):
            X=(10*i+1)*(S//Q0)
            tags=[]
            for r,(u,v) in enumerate(c):
                i0=(X-u+S)//(2*S)
                j0=(Y-v+S)//(2*S)
                a,b=X-u-2*S*i0,Y-v-2*S*j0
                h=max(abs(a),abs(b),abs(a+b))
                # Coordinate ties are discarded even if the other coordinate
                # would exclude every tile of that stock.
                if h==S or abs(a)==S or abs(b)==S:
                    tags=None
                    break
                if h<S:
                    tags.append((r,2*(i0%2)+(j0%2)))
            assert tags is None or tags
            out.append(tags)
    return out

def contradiction(L,B,C):
    W=tuple(tuple(int(v) for v in row) for row in ("0123",B,C))
    R=[0]*len(L)
    for i,tags in enumerate(L):
        if tags is None:
            continue
        for stock,parity in tags:
            R[i]|=1<<W[stock][parity]
    queue=deque(i for i,r in enumerate(R) if r and not (r&(r-1)))
    done=[False]*len(L)
    while queue:
        i=queue.popleft()
        if done[i]: continue
        done[i]=True
        h=R[i]
        assert h and not (h&(h-1))
        for j in neigh[i]:
            r=R[j]
            if r&h:
                r^=h
                if r==0: return True
                R[j]=r
                if not (r&(r-1)):
                    queue.append(j)
    return False

for e in runs:
    L=strict_lists(e)
    for B,C in rows:
        assert contradiction(L,B,C), (e,B,C)
print(len(p),"cut values,",len(p)-1,"open cells,",len(rows)*len(runs),
      "exact empty-list derivations")
