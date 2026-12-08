#!/usr/bin/env python3
"""Replay the mixed 3+3 arbitrary-row obstruction without the discovery solver.

Requires Python standard library, this certificate, and the separate disjoint
row checker and certificate. Its final contradiction uses the A,2B theorem.
"""
from collections import Counter
from fractions import Fraction as Q
from functools import lru_cache
from itertools import product
from pathlib import Path
import verify_parts_arbitrary_disjoint_rows as disjoint

# Exact coordinate and base hexagon constants, from the audited previous proof.
S,A,d,edges=disjoint.S,disjoint.A,disjoint.d,disjoint.E
CHARTS={(7,1,0,0),(7,1,132466,-74123),(25,0,0,0)}

@lru_cache(maxsize=None)
def normal(w):
    # Independently enumerate the 18-element centralizer of (012)(345).
    return min(''.join(str(3*((int(c)//3)^swap)+(int(c)%3+shift[int(c)//3])%3)
                       for c in w)
               for swap in (0,1) for shift in product(range(3),repeat=2))

@lru_cache(maxsize=None)
def parent(chart,n,x,y):
    D,L,T,U=chart
    X=Q((2*x+L*y)*S,2*D)+T
    Y=U if L else Q(y*S,D)+U
    Z=Q(y*S,2*D) if L else 0
    res={}
    for r in range(n):
        k0=(X-r*d[0])//A[0]
        for k in range(k0-1,k0+2):
            a,b=k*A[0]+r*d[0],r*d[1]
            if all(disjoint.positive((u-v)*(Y-b-w)-(z-w)*(X-a-v),(u-v)*Z)
                   for (v,w),(u,z) in edges):
                assert (r%2) not in res
                res[r%2]=k,r
    assert set(res)=={0,1},(chart,n,x,y)
    return res[0],res[1]

def color(chart,w,x,y,l):
    k,r=parent(chart,len(w),x,y)[l]
    o,p=divmod(int(w[r]),3)
    return 3*o+(p+k)%3

def mixed(w):
    return any(int(a)//3==int(b)//3 for a,b in zip(w,w[1:]))

def allowed_four_rows(w):
    return all(len({int(t)//3 for t in w[i:i+4]})==2 for i in range(len(w)-3))

def biinfinite_core(W):
    while True:
        pre={normal(w[:-1]) for w in W}
        post={normal(w[1:]) for w in W}
        B={w for w in W if normal(w[:-1]) in post and normal(w[1:]) in pre}
        if B==W:
            return W
        W=B

def replay():
    disjoint.replay()
    deaths={n:set() for n in range(1,9)}
    stats=Counter()
    maxpoints=implications=0
    f=Path(__file__).with_name('parts-arbitrary-mixed-rows.cert')
    for line in f.read_text().splitlines():
        model,left,right=line.split(':')
        w,*c=model.split()
        chart=tuple(map(int,c))
        assert chart in CHARTS and set(w)<=set('012345') and normal(w)==w
        n=len(w)
        assert 5<=n<=8 and w not in deaths[n]
        deaths[n].add(w);stats[n,chart]+=1
        D,L,_,_=chart
        P=[tuple(tuple(map(int,v.split(','))) for v in raw.split()) for raw in (left,right)]
        assert len(P[0])>1 and len(P[1])>1
        p,q=P
        assert p[0]==q[-1] and p[-1]==q[0]
        assert p[0][:2]==p[-1][:2] and p[0][2]==1-p[-1][2]
        maxpoints=max(maxpoints,len({z[:2] for path in P for z in path}))
        for path in P:
            assert all(l in (0,1) for _,_,l in path)
            for (x,y,l),(u,v,m) in zip(path,path[1:]):
                a,b=u-x,v-y
                assert a*a+L*a*b+b*b==D*D
                assert color(chart,w,x,y,l)==color(chart,w,u,v,1-m)
            implications+=len(path)-1

    W={''}
    report=[]
    for n in range(1,9):
        # Any real length-n word has canonical prefix/suffix in the
        # previous necessary set. Extend every representative by every color.
        choices={normal(w+c) for w in W for c in '012345'}
        tests={w for w in choices if normal(w[1:]) in W and allowed_four_rows(w)}
        assert deaths[n]<=tests
        out=tests-deaths[n]
        W=biinfinite_core(out)
        report.append((len(tests),len(deaths[n]),len(out),len(W),sum(map(mixed,W))))
    assert report==[(1,0,1,1,0),(4,0,4,4,3),(18,0,18,18,15),(63,0,63,63,54),
                    (351,115,236,137,132),(457,372,85,8,2),
                    (9,1,8,6,2),(6,1,5,4,0)]
    assert W=={'03140314','03150315','03240324','03250325'}
    assert not any(map(mixed,W))
    print(f'{sum(map(len,deaths.values()))} mixed-search forbidden blocks replayed; '
          f'{implications} exact unit implications; {maxpoints} points per largest witness.')
    for j,(a,b,c,d,e) in enumerate(report,1):
        print(f'{j} rows: {a} tested, {b} forbidden, {c} pass, {d} core, {e} mixed core')
    print('All eight-row windows alternate the two horizontal color orbits.')


if __name__=='__main__':
    replay()

