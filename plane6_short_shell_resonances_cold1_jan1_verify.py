#!/usr/bin/env python3
"""Independent replay for the four-row shell note. Python 3, standard library.
Coordinates and character values all use integer residues. The optional cosine
checks are rational certificates, not floating-point feasibility tests. No data
files are needed. These checks test marked groups only, not unit-vector geometry.
"""
from fractions import Fraction as F
from itertools import combinations, product
from collections import Counter

def cosine_certificates():
    # 333/106 < pi < 22/7. Each Taylor polynomial used is decreasing on [0, 1.1].
    plo, phi = F(333,106), F(22,7)
    def lower(n):
        u=(phi/(n+2))**2
        return 1-u/2+u**2/24-u**3/720
    for degrees,den,w in [((5,5,4,4),6,19),((14,)*4,15,57),((3,4,4),6,12),
                           ((2,3),6,6),((9,9),15,19)]:
        u=(2*plo/den)**2
        bound=F(1,2) if den==6 else 1-u/2+u*u/24
        gap=sum(map(lower,degrees))-len(degrees)+1-bound
        assert gap>0 and 1+sum(degrees)==w
        print('minorant', degrees, 'l1 <=', w, 'gap >', (10**6*gap)//1, '/ 1000000')

def inside(n,m): # closed middle third, with n/m read modulo one
    return m <= 3*(n%m) <= 2*m

def live_center(m):
    return [k for k in range(m) if k%3 and inside(k,m)]

def one_generator():
    T=Counter()
    for m in range(9,343,9):
        live=live_center(m)
        for a in range(m):
            if not a%3: continue
            # both residue classes, no assumption on gcd(a,m)
            hit=any(inside(a*k,m) for k in live)
            pend={a%m, (-a)%m}
            doubling=(2%m in pend or 1%m in {(2*t)%m for t in pend})
            shifts={s*(m//3)+u for s,u in product((-1,1),repeat=2)}
            shifted=a in {t%m for t in shifts}
            assert hit == (not (doubling or shifted)), (m,a)
            T.update(total=1,miss=int(not hit),doubling=int(doubling),
                     shifted=int(shifted),overlap=int(doubling and shifted))
    assert dict(T)==dict(total=4446,miss=262,doubling=114,shifted=152,overlap=4)
    print('inside', dict(T))

def outside():
    def extension_hits(m,k,e,a):
        y=(a*k)%m
        return any(inside(y+j*m,e*m) for j in range(e))
    miss=tests=0
    for m in range(9,721,9):
        live=live_center(m)
        for a in range(m):
            if not a%3: continue
            hit=any(extension_hits(m,k,2,a) for k in live)
            tests+=1; miss+=not hit
            assert hit==(a not in (1,m-1)), (m,a)
    assert (tests,miss)==(19440,160)
    print('outside e=2',tests,miss)
    tests=0
    for m in range(9,217,9):
        for e in range(3,9):
            for a in range(m):
                assert extension_hits(m,m//3+1,e,a)
                tests+=1
    print('outside 3 <= e <= 8',tests,'all hit even at fixed k')

def marked_groups():
    H=Counter(); m=9
    for a,b,c,d in product(range(3),repeat=4):
        rows=[(1,0),(0,1),(1+3*a,1+3*b),(1+3*c,-1+3*d)]
        triangle=False
        for ijk in combinations(rows,3):
            for u,v in product((-1,1),repeat=2):
                if all((ijk[0][j]+u*ijk[1][j]+v*ijk[2][j])%m==0 for j in (0,1)):
                    triangle=True
        hit=any((s%3 or t%3) and all(inside(s*x+t*y,m) for x,y in rows)
                for s,t in product(range(m),repeat=2))
        H[triangle,hit]+=1
    assert dict(H)=={(False,False):3,(True,False):30,(False,True):48}
    print('lifts (triangle,hit)',sorted(H.items()))
    for m,n in ((9,72),(27,648),(81,5832),(243,52488)):
        live=hits=0
        for s,t in product(range(m),repeat=2):
            if s%3==t%3==0: continue
            vals=(s,t,-s-t,s-t+(m//3)*(s+t))
            live+=1
            hits+=all(k%m==0 or inside(k,m) for k in vals)
        assert (live,hits)==(n,0)
        print('nonphysical family',m,live,hits)

if __name__=='__main__':
    cosine_certificates()
    one_generator()
    outside()
    marked_groups()

