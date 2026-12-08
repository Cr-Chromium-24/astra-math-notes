#!/usr/bin/env python3
"""Exact D7 certificates for arbitrary horizontal rows, disjoint 3+3 case.

Verify with python3 -B verify_parts_arbitrary_disjoint_rows.py.
Requires only the standard library and parts-arbitrary-disjoint-rows.cert.
The final application also uses the previously proved A,2B theorem.
"""
from fractions import Fraction as Q
from functools import lru_cache
from itertools import combinations, product
from pathlib import Path

S=10**6
A=(780412,0)
B=(231291,786705)
d=tuple(Q(b-a,2) for a,b in zip(A,B))
P=[(-390206,-312632),(158915,-474073),(390206,-312632),
   (390206,312632),(-158915,474073),(-390206,312632)]
E=list(zip(P,P[1:]+P[:1]))


def sub(a,b):
    return tuple(x-y for x,y in zip(a,b))


def det(a,b):
    return a[0]*b[1]-a[1]*b[0]


def positive(a,b):
    if a>=0 and b>=0:
        return a>0 or b>0
    if a<=0 and b<=0:
        return False
    return (a*a>3*b*b) if a>0 else (a*a<3*b*b)


def exact_two_layer_cover():
    assert all(4*(x*x+y*y)<S*S for x,y in P)
    assert all(P[k+3]==(-x,-y) for k,(x,y) in enumerate(P[:3]))
    assert all(det(sub(b,a),sub(c,b))>0 for (a,b),(_,c) in zip(E,E[1:]+E[:1]))
    assert sum(det(a,b) for a,b in E)==2*det(A,B)
    # Two overlapping open tiles must have center difference inside 2H,
    # hence inside the open unit disk. Coordinate bounds imply |i|,|j|<=1.
    for i,j in product(range(-1,2),repeat=2):
        if not(i or j):
            continue
        v=(i*A[0]+j*B[0],j*B[1])
        assert any(det(sub(b,a),sub(v,tuple(2*z for z in a)))<=0 for a,b in E)
    # Convex, closed, lattice periodic, disjoint interiors and exact area.


@lru_cache(maxsize=None)
def strict_parents(x,y,n):
    x0=Q(S*(2*x+y),14)
    sy=Q(S*y,14)
    parents={}
    # We need only demonstrate the claimed two strict memberships.
    # The already checked disjointness guarantees there is no alternative.
    for r in range(n):
        lo=(x0-r*d[0])//A[0]
        for k in range(lo-1,lo+2):
            X,Y=k*A[0]+r*d[0],r*d[1]
            if all(positive((u-a)*(-Y-b)-(v-b)*(x0-X-a),(u-a)*sy)
                   for (a,b),(u,v) in E):
                assert (r%2) not in parents
                parents[r%2]=(k,r)
    assert set(parents)=={0,1},(x,y,n)
    return parents[0],parents[1]


def offer(q,n,w):
    phase=[0,0]
    for e in w:
        phase.append((phase[-2]+int(e))%3)
    assert len(phase)==n
    return tuple((r%2,(k+phase[r])%3) for k,r in strict_parents(*q,n))


def edge(p,q):
    u,v=sub(p,q)
    return u*u+u*v+v*v==49


def replay():
    exact_two_layer_cover()
    excluded=set()
    maxpoints=implications=0
    last=None
    lines=Path(__file__).with_name('parts-arbitrary-disjoint-rows.cert').read_text().splitlines()
    for line in lines:
        word,p,q=line.split(':')
        n,w,D,L,h,k=word.split()
        n=int(n)
        assert (D,L,h,k)==('7','1','0','0')
        assert n in (5,7) and len(w)==n-2 and set(w)<=set('012')
        assert (n,w) not in excluded
        excluded.add((n,w))
        P,Q_=[tuple(tuple(map(int,v.split(','))) for v in row.split()) for row in (p,q)]
        assert P[0]==Q_[-1] and P[-1]==Q_[0]
        assert P[0][:2]==P[-1][:2] and P[0][2]==1-P[-1][2]
        for path in (P,Q_):
            assert len(path)>1 and all(l in (0,1) for _,_,l in path)
            for a,b in zip(path,path[1:]):
                assert edge(a[:2],b[:2])
                assert offer(a[:2],n,w)[a[2]]==offer(b[:2],n,w)[1-b[2]]
            implications+=len(path)-1
        vertices=sorted({v[:2] for path in (P,Q_) for v in path})
        maxpoints=max(maxpoints,len(vertices))
        if n==7:
            assert w=='22122' and last is None
            last=vertices

    remaining={''.join(w) for w in product('012',repeat=3)}-{w for n,w in excluded if n==5}
    assert remaining=={'010','210','211','221','012','112','212','122'}
    while True:
        head={w[:2] for w in remaining}
        tail={w[1:] for w in remaining}
        new={w for w in remaining if w[:2] in tail and w[1:] in head}
        if new==remaining:
            break
        remaining=new
    assert remaining=={'112','122','221','211','212'}
    # If 212 occurs, 221 and 122 are its unique predecessor and successor.
    assert {w for w in remaining if w[1:]=='21'}=={'221'}
    assert {w for w in remaining if w[:2]=='12'}=={'122'}
    assert (7,'22122') in excluded
    remaining.remove('212')
    assert remaining=={'112','122','221','211'}
    assert all(int(w[2])==(-int(w[0]))%3 for w in remaining)

    # Inclusion minimality of the single shortcut gadget in its induced
    # graph: each one-point deletion has a selector, which remains valid
    # after further deletions. No claim of globally minimum cardinality.
    assert last is not None and len(last)==13
    ns=len(last)
    C=[offer(v,7,'22122') for v in last]
    ed=[(i,j) for i,j in combinations(range(ns),2) if edge(last[i],last[j])]
    for removed in range(ns):
        active=[(i,j) for i,j in ed if removed not in (i,j)]
        assert any(all(C[i][(x>>i)&1]!=C[j][(x>>j)&1] for i,j in active)
                   for x in range(1<<ns)),removed
    print(f'{len(excluded)} forbidden words replayed; {implications} exact unit implications; '
          f'at most {maxpoints} points per witness.')
    print('The 13-point shortcut gadget is point-deletion minimal; all arbitrary words '
          'satisfy e_(n+2) = -e_n, hence a_(n+4) = a_n.')


if __name__=='__main__':
    replay()

