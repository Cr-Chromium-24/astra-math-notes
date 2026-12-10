#!/usr/bin/env python3
"""Exact Gaussian-lattice norm census for repeated-class Eisenstein stocks."""
from functools import lru_cache
from itertools import product
from math import gcd, prod

def factor(n):
    out = {}
    p = 2
    while p*p <= n:
        while n % p == 0:
            out[p] = out.get(p,0)+1
            n //= p
        p += 1
    if n > 1:
        out[n] = 1
    return out

def value(f):
    return prod(p**e for p,e in f)

@lru_cache(None)
def roots_power(D,p,e):
    q = 1
    roots = (0,)
    for _ in range(e):
        qq = p*q
        roots = tuple(r+j*q for r in roots for j in range(p)
                      if ((r+j*q)**2+D)%qq==0)
        q = qq
    return roots

def roots_crt(D,f):
    roots = (0,)
    M = 1
    for p,e in f:
        q = p**e
        invM = pow(M,-1,q)
        roots = tuple(a+M*((b-a)*invM%q)
                      for b in roots_power(D,p,e) for a in roots)
        M *= q
    return roots

def shortest(D,n,r):
    def ip(a,b):
        return a[0]*b[0]+D*a[1]*b[1]
    a,b = (n,0),(r,1)
    while True:
        A,B = ip(a,a),ip(b,b)
        if A>B:
            a,b = b,a
            continue
        h = ip(a,b)
        if 2*abs(h)<=A:
            return A,a
        j = (2*h+A)//(2*A)
        b = b[0]-j*a[0],b[1]-j*a[1]

@lru_cache(None)
def representations(D,f):
    # All signed integer (x,y) with x^2+D*y^2=value(f).
    out = set()
    for es in product(*(range(e//2+1) for _,e in f)):
        g = prod(p**z for (p,e),z in zip(f,es))
        h = tuple((p,e-2*z) for (p,e),z in zip(f,es) if e>2*z)
        n = value(h)
        for r in roots_crt(D,h):
            q,(x,y) = shortest(D,n,r)
            if q==n and gcd(x,y)==1:
                out.update(((g*x,g*y),(-g*x,-g*y)))
    assert all(x*x+D*y*y==value(f) for x,y in out)
    return out

def multiplied(f,p,e):
    f=dict(f)
    f[p]=f.get(p,0)+e
    return tuple(sorted(f.items()))

def e_shell(f):
    out=set()
    for x,y in representations(3,multiplied(f,2,2)):
        if (x-y)%2:
            continue
        a,b=(x-y)//2,y
        if gcd(a,b)==1 and (a>0 or a==0 and b>0):
            out.add((a,b))
    return out

def census(N,M,c):
    assert 4*M-1==c*c*(4*N-1)
    A = M-(1+c*(2*N-1))//2
    B = c*N
    L = M
    C = gcd(gcd(A,B),L)
    A,B,L = A//C,B//C,L//C
    G = gcd(B,L)
    H = L//G
    J = A*pow(B//G,-1,H)%H
    assert gcd(A,G)==1
    D = 4*N-1
    f = tuple(sorted(factor(N*L*L).items()))
    steps=set()
    templates=[]
    for es in product(*(range((min(e,1) if p==3 else e if p%3==1 else 0)+1)
                         for p,e in f)):
        nf = tuple((p,z) for (p,e),z in zip(f,es) if z)
        vs = e_shell(nf)
        if not vs:
            continue
        tf = multiplied(((p,e-z) for (p,e),z in zip(f,es) if e>z),2,2)
        for x,u in representations(D,tf):
            if (u+x)%2:
                continue
            t = (u+x)//2
            s = u-t
            y,R = divmod(s,G)
            if R:
                continue
            a,R = divmod(t-J*y,H)
            if R or u<0 or (u==0 and t<0):
                continue
            assert value(nf)*(N*(t+s)**2-t*s)==N*L*L
            templates.append((a,y,value(nf),len(vs)))
            for b,d in vs:
                q = (a*b,a*d,y*b,y*d)
                steps.update((q,tuple(-z for z in q)))
    return (A,B,L),(H,J,G),tuple(sorted(templates)),steps

def dot(a,b):
    return sum(u*v for u,v in zip(a,b))

def sample():
    for N,M,c,count in [(12,576,7,54),(48,3868,9,54),
                         (300,67444,15,120),(900,475968,23,252)]:
        P,Q,T,E=census(N,M,c)
        assert len(E)==count
        print((N,M),P,Q,len(E))
    P,Q,T,E=census(15600,47189244,55)
    assert P==(15443757,286000,15729748) and Q==(3932437,1685334,4)
    assert len(E)==324 and len(T)==18
    print((15600,47189244),P,Q,len(E),len(T))
    print(T)
    A,B,L=P
    H,J,G=Q
    def red(s,w,q):
        a,b,c,d=s
        return (H*(a+b*w)+(J+G*q)*(c+d*w))*pow(L,-1,19)%19
    image={(red(s,12,12),red(s,8,8)) for s in E}
    assert image=={(t,pow(t,-1,19)) for t in range(1,19)}
    print("all 18 nonzero H19 unit-step images occur")
    for p in [2,3,4,5,6,7]:
        good=[v for v in product(range(p),repeat=4) if all(dot(v,e)%p for e in E)]
        print("cyclic",p,len(good))

if __name__=="__main__":
    sample()
