#!/usr/bin/env python3
from fractions import Fraction as F
from math import isqrt,lcm
from itertools import product
from collections import Counter

def prime(p):
    return p>1 and all(p%d for d in range(2,isqrt(p)+1))
PLOW=[p for p in range(3,103,4) if prime(p)]
assert PLOW==[3,7,11,19,23,31,43,47,59,67,71,79,83]
def poly(M): return (15*M*M-4)*(M*M+4)
def admissible(M):
    if M%2!=1: return False
    return all(pow(poly(M)%p,(p-1)//2,p)==p-1 for p in PLOW)
good=[M for M in range(1,210904,2) if admissible(M)]
assert good[0]==26061 and next(m for m in good if m%77==0)==210903
assert all(m%3==0 for m in good)
cases=[(26061,[9043,1126577],[5,5,809,33581],276767797518875519),
       (210903,[1063,10559,59443],[181,829,296437],29677156628345781982103)]
for M,fa,fb,d_expected in cases:
    D=poly(M); ca=Counter(fa+fb); d=1;h=1
    a=1;b=1
    for p in fa: assert prime(p);a*=p
    for p in fb: assert prime(p);b*=p
    assert a==15*M*M-4 and b==M*M+4
    for p,e in ca.items(): h*=p**(e//2);d*=p**(e%2)
    assert D==h*h*d and d==d_expected and d%8==7
    assert all(pow(d%p,(p-1)//2,p)==p-1 for p in PLOW)
    print("field",M,D,d,h)
assert 100*103 < 104**2

# Opposite-depth graph exact Fourier check, independent generator enumeration.
for m in range(1,6):
    n=1<<m;S=[]
    for dx in range(1,n):
        alow=(dx & -dx).bit_length()-1
        for dy in range(1,n):
            if alow==dy.bit_length()-1: S.append(dx+n*dy)
    assert len(S)==m*(1<<(m-1))
    # Walsh-Hadamard eigenvalues, not analytic interval formula.
    A=[0]*(n*n)
    for g in S:A[g]=1
    k=1
    while k<len(A):
        for j in range(0,len(A),2*k):
            for i in range(j,j+k):
                x,y=A[i],A[i+k];A[i],A[i+k]=x+y,x-y
        k*=2
    assert A[0]==len(S) and min(A)==-(1 if m==1 else (1<<m))
    # Explicit pairing coloring of every difference (linearity).
    for g in S:
        x=g%n;y=g//n
        c=0
        for j in range(m//2): c|=(((x>>(2*j))^(y>>(2*j+1)))&1)<<j
        if m%2:c|=((x>>(m-1))&1)<<(m//2)
        assert c!=0
    print("B",m,len(S),min(A))
assert F(2**6,F(1,4)+F(1,8))==F(512,3)
assert F(1024,170)>6

# Osmulating curve independent rational evaluation and point counts.
def P(x):return 15+14*x*x-x**4
def T(D,x,y):
    a=(28*x-4*x**3)/(2*D*y)
    b=(14-6*x*x-D*a*a)/(2*D*y)
    h=-(2*D*a*b+4*x)/(D*b*b+1)
    return x+h,y+a*h+b*h*h
M=210903;D=poly(M);x,y=F(2,M),F(1,M*M)
assert D*y*y==P(x)
for it in range(2):
    X,Y=T(D,x,y)
    assert D*Y*Y==P(X)
    z=x*x;N=105-45*z-21*z*z+z**3
    assert X/x==1-4*P(x)*((7-z)*N+P(x)**2)/(P(x)**3+N*N)
    x,y=X,Y
    print("T",it+1,len(str(x.numerator)),len(str(x.denominator)))
# Direct rational extremal estimates.
pl,pu=F(15),F(1515,100)
nl,nu=F(1045,10),F(105)
bl,bu=F(699,100),F(7)
lo=4*pl*(bl*nl+pl*pl)/(pu**3+nu*nu)
hi=4*pu*(bu*nu+pu*pu)/(pl**3+nl*nl)
assert F(39,10)<lo<hi<F(41,10)
assert F(2,M)*F(31,10)**8 < F(81,1000)
print("ratio bounds",lo,hi)
for p in (7,11):
    assert M%p==0 and D%p==(-16)%p
    tab=[sum((y*y-(x**4-14*x*x-15))%p==0 for y in range(p)) for x in range(p)]
    assert sum(tab)==6
    # roots of x^2 - 15 and x^2 + 1 distinct in algebraic closure;
    assert p not in (2,3,5)
    print("curve reduce",p,tab,"#=8 (two infinity points)")

# Independent exact word ball using basis order (1,i,sqrtD,i*sqrtD).
M=26061;D=poly(M);K=M*M+4
def mul(a,b):
    r=[F(0)]*4
    for i in range(4):
        for j in range(4):
            r[i^j]+=a[i]*b[j]*(-1 if i&j&1 else 1)*(D if i&j&2 else 1)
    return tuple(r)
def conjugate(a):return tuple(t*(-1 if i&1 else 1) for i,t in enumerate(a))
def sig(a):return tuple(t*(-1 if i&2 else 1) for i,t in enumerate(a))
u=(F(-1,4),F(1,2*M),F(-1,2*M*K),F(-1,4*K));v=sig(u)
one=(F(1),F(0),F(0),F(0));i=(F(0),F(1),F(0),F(0))
assert mul(u,conjugate(u))==mul(v,conjugate(v))==one
U=[conjugate(u),one,u];V=[conjugate(v),one,v];I=[one,i,mul(i,i),mul(i,mul(i,i))]
S0=set(mul(mul(a,b),c) for a,b,c in product(U,V,I))
assert len(S0)==36
assert all(mul(s,conjugate(s))==one for s in S0)
den=lcm(*(x.denominator for s in S0 for x in s));assert den==3690237301700581800
S={tuple(int(x*den) for x in s) for s in S0}
zero=(0,0,0,0)
A=sorted({zero}|S|{tuple(x+y for x,y in zip(a,b)) for a,b in product(S,S)})
assert len(A)==685
def unit(d):
    a,b,c,e=d
    return a*a+b*b+D*(c*c+e*e)==den*den and a*c+b*e==0
adj=[set() for _ in A];total=extra=0
for j,b in enumerate(A):
    for k,a in enumerate(A[:j]):
        d=tuple(bi-ai for bi,ai in zip(b,a))
        if unit(d):
            total+=1;extra+=d not in S
            adj[j].add(k);adj[k].add(j)
assert (total,extra)==(1404,48)
# Independent true 3-color witness via greedy saturation; no backtracking.
colors={}
while len(colors)<len(A):
    masks={j:{colors[k] for k in adj[j] if k in colors} for j in range(len(A)) if j not in colors}
    j=max(masks,key=lambda j:(len(masks[j]),len(adj[j]),-j))
    c=next((i for i in range(3) if i not in masks[j]),None)
    if c is None:
        # Tie changed vs author (different basis ordering). Try a fresh deterministic permutation.
        break
    colors[j]=c
if len(colors)<len(A):
    import random
    for seed in range(20):
        order=list(range(len(A)));random.Random(seed).shuffle(order);rank={v:k for k,v in enumerate(order)}
        colors={}
        while len(colors)<len(A):
            masks={j:{colors[k] for k in adj[j] if k in colors} for j in range(len(A)) if j not in colors}
            j=max(masks,key=lambda j:(len(masks[j]),len(adj[j]),-rank[j]))
            c=next((i for i in range(3) if i not in masks[j]),None)
            if c is None:break
            colors[j]=c
        if len(colors)==len(A):break
assert len(colors)==685
assert all(colors[a]!=colors[b] for a in range(len(A)) for b in adj[a])
print("Word ball",len(A),total,extra,den,Counter(colors.values()))
print("PASS independently generated all exact checks.")
