#!/usr/bin/env python3
"""Exact carry bound for the finite M2 symmetry-breaking stencil."""
from itertools import product

ZERO=(0,)*12

def root(a,b):
    a,b=a%7,b%3
    return tuple((int(i==a) if a<6 else -1)*(int(j==b) if b<2 else -1)
                 for j in range(2) for i in range(6))

ONE=root(0,0)
def flat(P):
    ans=[0]*12
    for a,b,c in P:
        z=root(a,b)
        for i in range(12):ans[i]+=c*z[i]
    return tuple(ans)

def a12(x,y):return tuple(a+b for a,b in zip(x,y))
def times(c,x):return tuple(c*a for a in x)

def mul(x,y):
    return flat((i%6+j%6,i//6+j//6,a*b)
                for i,a in enumerate(x) if a for j,b in enumerate(y) if b)

def conj(x):
    return flat((-(i%6), -(i//6), a) for i,a in enumerate(x))

def explicit_steps():
    inv=lambda a: flat((a*(1+2*j),0,j-6) for j in range(7))
    A=inv(1);B=inv(4)
    for a,V in ((1,A),(4,B)):
        assert mul(a12(root(a,0),times(-1,root(-a,0))),V)==times(7,ONE)
    d=a12(mul(A,root(0,1)),times(-1,B))
    e=conj(d)
    assert mul(d,e)==times(49,ONE)
    S={mul(u,times(k,root(a,b))) for u in (mul(e,e),times(7,e),times(49,ONE),times(7,d),mul(d,d))
       for a in range(7) for b in range(3) for k in (+1,-1)}
    assert len(S)==210
    assert all(mul(v,conj(v))==times(49*49,ONE) for v in S)
    return S

one=ONE
A=flat((1+2*j,0,j-6) for j in range(7))
B=flat((4*(1+2*j),0,j-6) for j in range(7))
d=a12(mul(A,root(0,1)),times(-1,B))
e=conj(d)
D=mul(d,d); E=mul(e,e)
pi=a12(one,times(-1,root(1,0))); pi2=mul(pi,pi)
def div49(v):
    assert all(c%49==0 for c in v)
    return tuple(c//49 for c in v)
def raw(v,w):return sum(v[:6])+w*sum(v[6:])
imin=pow(raw(div49(mul(pi2,E)),2)%7,-1,7)
iplu=pow(raw(div49(mul(pi2,D)),4)%7,-1,7)
R={(a,b):a12(times(a,E),times(b,D)) for a,b in product(range(7),repeat=2)}
best=0
for S in explicit_steps():
    u=div49(mul(pi2,S))
    a,b=(raw(u,2)*imin)%7,(raw(u,4)*iplu)%7
    for (x,y),P in R.items():
        V=a12(a12(P,S),times(-1,R[(x+a)%7,(y+b)%7]))
        coords=div49(mul(pi,V))
        best=max(best,max(map(abs,coords)))
assert best==10
print('Exact depth-two carry bound:',best,'finite witness box radius:',best+12)
