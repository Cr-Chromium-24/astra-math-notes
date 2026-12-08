#!/usr/bin/env python3
"""Small independent signed-basis norm checks, no coordinate data or solver."""
from fractions import Fraction as F
from itertools import combinations,product
from math import prod

class Field:
    def __init__(self,rad):
        self.r=rad;self.n=1<<len(rad)
    def v(self,*term):
        x=[F(0)]*self.n
        for i,c in term:x[i]+=F(c)
        return tuple(x)
    def conj(self,a):
        return tuple((-1)**sum(d<0 and (i>>j)&1 for j,d in enumerate(self.r))*x
                     for i,x in enumerate(a))
    def mul(self,a,b):
        u=[F(0)]*self.n
        for i,x in enumerate(a):
            if not x:continue
            for j,y in enumerate(b):
                if y:
                    u[i^j]+=x*y*prod(d for k,d in enumerate(self.r) if ((i&j)>>k)&1)
        return tuple(u)
    def add(self,a,b):return tuple(x+y for x,y in zip(a,b))
    def sub(self,a,b):return tuple(x-y for x,y in zip(a,b))
    def norm(self,a):return self.mul(a,self.conj(a))
    def check(self,s,lam,mu,A,B,want):
        one=self.v((0,1))
        assert self.norm(lam)==self.norm(mu)==one
        P=[self.mul(lam,a)for a in A]
        Q=[self.add(self.v((0,s)),self.mul(mu,b))for b in B]
        assert len(set(P+Q))==len(P)+len(Q)
        pairs={(i,j)for i,j in product(range(len(P)),range(len(Q)))
                      if self.norm(self.sub(P[i],Q[j]))==one}
        assert pairs==want
        print("Exact distinct-extension crossing fixture:",s,sorted(pairs))

def sharp():
    K=Field((-14,-7,-1))
    lam=K.v((0,F(3,4)),(2,F(1,4)))
    mu=K.v((0,F(3,5)),(4,F(4,5)))
    A=[K.v(),K.v((0,F(3,2)))]+[K.v((0,F(28,27)),(1,F(s*4,27)))for s in (1,-1)]
    B=[K.v(),K.v((0,F(-6,5)))]+[K.v((0,F(-10,27)),(1,F(s*5,27)))for s in (1,-1)]
    K.check(F(1),lam,mu,A,B,{(0,0),(0,1),(1,0),(2,2),(3,3)})

    K=Field((2,41,-3503,-7,-1))
    lam=K.v((0,F(3,4)),(8,F(1,4)))
    mu=K.v((0,F(3,5)),(16,F(4,5)))
    A=[K.v()]+[K.v((0,F(3,5)),(1,F(3*s,5)))for s in (1,-1)]
    A += [K.v((0,F(31,135)),(4,F(s,135)))for s in (1,-1)]
    B=[K.v()]+[K.v((0,F(-12,25)),(2,F(3*s,25)))for s in (1,-1)]
    B += [K.v((0,F(-113,108)),(4,F(s,108)))for s in (1,-1)]
    K.check(F(4,5),lam,mu,A,B,{(0,1),(0,2),(1,0),(2,0),(3,3),(4,4)})

def shared():
    K=Field((-7,))
    one=K.v((0,1))
    z=K.v((0,F(3,4)),(1,F(1,4)))
    z2=K.mul(z,z)
    z3=K.mul(z2,z)
    V=[K.v(),z,K.sub(z,z2),K.add(K.sub(z,z2),z3),K.sub(z3,z2),z3]
    assert len(set(V))==6
    pairs={(i,j)for i,j in combinations(range(6),2)if K.norm(K.sub(V[i],V[j]))==one}
    cyclic={(i,i+1)for i in range(5)}|{(0,5)}
    assert cyclic==pairs
    L=((F(0),z),(F(2,5),z3),(F(-2,3),z2))
    for i,(a,b) in enumerate(V):
        labs=[j for j,(p,(x,y)) in enumerate(L) if (a-p)*y==b*x]
        assert labs==[i//2]
    x,y=F(240,187),F(371,187)
    assert x*x+y*y-F(9,5)*x*y==1
    assert (x-y).denominator%11==0 and (x-y).numerator%11!=0
    print("Shared-extension real six-cycle, unit edges",sorted(pairs),
          "and nonintegral stock difference",x-y)

if __name__=="__main__":
    sharp()
    shared()

