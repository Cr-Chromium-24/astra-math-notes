#!/usr/bin/env python3
"""Independent exact replay of the geometric translation-equivariant exclusions.
Uses no C++ engine or SAT solver; verifies every model by two implication paths.
"""
from pathlib import Path
from fractions import Fraction as Q
from functools import lru_cache
from collections import Counter
from itertools import product
from parts_twist_geometry import A,B,V,SHIFT,S,verify_cover

def positive(a,b):
    if a>=0 and b>=0:return a>0 or b>0
    if a<=0 and b<=0:return False
    return (a*a>3*b*b) if a>0 else (a*a<3*b*b)

@lru_cache(maxsize=None)
def strict_parents(x,y,D,E):
    p=Q(S*(2*x+E*y),2*D)
    q=0 if E else Q(y*S,D)
    k=Q(y*S,2*D) if E else 0
    app=q+k*Q(1732051,10**6)
    assert abs(k)<3*S
    out=[]
    for l in (0,1):
        j0=(app-l*SHIFT[1])//B[1]
        selected=[]
        for j in range(j0-1,j0+2):
            i0=(p-j*B[0]-l*SHIFT[0])//A[0]
            for i in range(i0-1,i0+2):
                cx=i*A[0]+j*B[0]+l*SHIFT[0]
                cy=j*B[1]+l*SHIFT[1]
                for (a,b),(c,d) in zip(V,V[1:]+V[:1]):
                    J=(c-a)*(q-cy-b)-(d-b)*(p-cx-a)
                    K=(c-a)*k
                    if not positive(J,K):break
                else:selected.append((i,j))
        assert len(selected)==1,(x,y,D,E,selected)
        out.extend(selected)
    return tuple(out)

def hnf(n):
    for d in range(1,n+1):
        if n%d==0:
            a=n//d
            for b in range(a):yield (a,b,d)
def expected():
    ss=set();dd=set()
    for n in range(1,7):
        for k in hnf(n):
            a,b,d=k
            for x,y in product(range(a),range(d)):ss.add((1,*k,*k,x,y))
            for m in range(1,7-n):
                for l in hnf(m):dd.add((0,*k,*l,0,0))
    assert (len(ss),len(dd))==(149,132)
    return ss|dd
def residue(p,k):
    i,j=p;a,b,d=k
    q,y=divmod(j,d)
    return ((i-q*b)%a,y)
def offered(par,m):
    same,*rest=m
    k,l=rest[:3],rest[3:6]
    dx,dy=rest[6:]
    x,y=par
    if same:return ((0,*residue(x,k)),(0,*residue((y[0]+dx,y[1]+dy),k)))
    return ((0,*residue(x,k)),(1,*residue(y,l)))

def replay():
    verify_cover()
    F=Path(__file__).with_name('parts-geometric-equivariant.cert')
    exp=expected()
    cnt=Counter();allpts=set();longest=0;most=0;ct=0
    for row in F.read_text().splitlines():
        info,t,c0,c1=row.split(':')
        D,R,E=map(int,info.split())
        assert (D,R,E) in {(7,18,1),(13,24,0),(25,43,0)}
        m=tuple(map(int,t.split()))
        exp.remove(m)
        pi=[]
        for p in (c0,c1):
            path=[tuple(map(int,f.split(','))) for f in p.split()]
            assert len(path)>=2
            for a,b,l in path:
                assert max(abs(a),abs(b))<=R and l in (0,1)
                allpts.add((D,E,a,b))
            for (a,b,l),(c,d,r) in zip(path,path[1:]):
                i,j=c-a,d-b
                assert i*i+j*j+E*i*j==D*D
                p=offered(strict_parents(a,b,D,E),m)
                q=offered(strict_parents(c,d,D,E),m)
                assert p[l]==q[1-r], (m,(a,b,l),(c,d,r),p,q)
            pi.append(path);ct+=len(path)-1;longest=max(longest,len(path)-1)
        p,q=pi
        assert p[-1]==q[0] and q[-1]==p[0]
        assert p[-1][:2]==p[0][:2] and p[-1][2]!=p[0][2]
        most=max(most,len({t[:2] for ls in pi for t in ls}))
        cnt[D,R,E]+=1
    assert not exp
    print('Every one of the 281 HNF/offset models has a valid exact two-path contradiction.')
    print('Chart counts:',dict(sorted(cnt.items())))
    print(f'{ct} exact implications; longest path {longest} edges; largest witness {most} points; {len(allpts)} distinct chart-point incidences.')
if __name__=='__main__':replay()

