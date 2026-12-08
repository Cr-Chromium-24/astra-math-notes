#!/usr/bin/env python3
"""Exact, solver-free replay for arbitrary A-equivariant labels, every S6 type.

Needs parts-arbitrary-s6-rows-exact.cert, the preceding mixed/disjoint
checkers and certificates, and the independently audited A,2B verifier.
All implementations use only Python's standard library.
"""
from collections import defaultdict
from functools import lru_cache
from itertools import permutations
from pathlib import Path
import verify_parts_arbitrary_mixed_rows as mixed
import verify_parts_odd_even_equivariant as parity

ALPH='012345'
DIRECT={'21111':4,'2211':5,'222':5,'3111':4,'321':5,'411':5,'42':6,'51':6,'6':7}
CHARTS=mixed.CHARTS|{(91,1,0,0)}

@lru_cache(maxsize=None)
def perm(cycle_type):
    out=[]
    start=0
    for length in map(int,cycle_type):
        out.extend(range(start+1,start+length))
        out.append(start)
        start+=length
    assert sorted(out)==list(range(6))
    return tuple(out)

@lru_cache(maxsize=None)
def orbits(cycle_type):
    s=perm(cycle_type)
    C=[]
    for a in range(6):
        orbit={a}
        b=s[a]
        while b not in orbit:
            orbit.add(b);b=s[b]
        C.append(frozenset(orbit))
    return tuple(C)

@lru_cache(maxsize=None)
def centralizer(cycle_type):
    s=perm(cycle_type)
    return [p for p in permutations(range(6)) if all(p[s[i]]==s[p[i]] for i in range(6))]

@lru_cache(maxsize=None)
def normal(cycle_type,w):
    return min(''.join(ALPH[p[int(c)]] for c in w) for p in centralizer(cycle_type))

def strippable(cycle_type,w):
    C=orbits(cycle_type)
    return all(len(set.union(set(),*(C[int(c)] for c in w[j:j+k])))>=lower
               for k,lower in ((2,3),(4,4)) for j in range(len(w)-k+1))

def canonical_core(cycle_type,W):
    while True:
        arcs={w:(normal(cycle_type,w[:-1]),normal(cycle_type,w[1:])) for w in W}
        outgoing={a for a,b in arcs.values()}
        incoming={b for a,b in arcs.values()}
        new={w for w,(a,b) in arcs.items() if a in incoming and b in outgoing}
        if new==W:
            return W
        W=new

def color(chart,t,w,x,y,l):
    k,r=mixed.parent(chart,len(w),x,y)[l]
    c=int(w[r])
    p=perm(t)
    for _ in range(k%len(orbits(t)[c])):
        c=p[c]
    return c

def verify_direct():
    deaths=defaultdict(set)
    f=Path(__file__).with_name('parts-arbitrary-s6-rows-exact.cert')
    total=0
    maxpts=0
    for line in f.read_text().splitlines():
        header,left,right=line.split(':')
        t,w,*X=header.split()
        chart=tuple(map(int,X))
        n=len(w)
        assert t in DIRECT and 1<=n<=DIRECT[t] and chart in CHARTS
        assert set(w)<=set(ALPH) and w==normal(t,w) and w not in deaths[t,n]
        deaths[t,n].add(w)
        D,L,_,_=chart
        P,Q=[tuple(tuple(map(int,v.split(','))) for v in raw.split())
             for raw in (left,right)]
        assert min(len(P),len(Q))>=2
        assert P[0]==Q[-1] and P[-1]==Q[0] and P[0][:2]==P[-1][:2] and P[0][2]==1-P[-1][2]
        maxpts=max(maxpts,len({z[:2] for path in (P,Q) for z in path}))
        for path in (P,Q):
            assert all(l in (0,1) for _,_,l in path)
            for (x,y,l),(a,b,m) in zip(path,path[1:]):
                u,v=a-x,b-y
                assert u*u+L*u*v+v*v==D*D
                assert color(chart,t,w,x,y,l)==color(chart,t,w,a,b,1-m)
            total+=len(path)-1

    for t,limit in DIRECT.items():
        W={''}
        checked=set()
        for n in range(1,limit+1):
            candidates={normal(t,w+c) for w in W for c in ALPH}
            candidates={w for w in candidates if normal(t,w[1:]) in W and strippable(t,w)}
            assert deaths[t,n]<=candidates,(t,n,deaths[t,n]-candidates)
            forbid=deaths[t,n]
            checked.update(forbid)
            W=canonical_core(t,candidates-forbid)
            print(f'{t} n={n}: {len(candidates)} candidates, {len(forbid)} implications records, {len(W)} core.')
        assert W==({'02140','02430'} if t=='222' else set()),(t,W)
        if t=='222':
            assert all(w[4]==w[0] for w in W)
        print(f'{t}: {len(checked)} certified words; '+('period four' if W else 'empty')+'.')
    print(f'{sum(map(len,deaths.values()))} new exact path records; {total} unit implications; '
          f'{maxpts} points per largest witness.')


if __name__=='__main__':
    mixed.replay()  # Includes the disjoint certificate and exact cover.
    parity.replay() # Exact contradiction for all A,2B-equivariant labels.
    verify_direct()
    print('All eleven horizontal permutation types excluded.')

