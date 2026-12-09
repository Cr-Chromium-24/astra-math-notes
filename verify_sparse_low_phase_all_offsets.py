"""Exact scalar bounds for sparse-low-phase-all-offsets.md (no search)."""
from fractions import Fraction as Q
from math import isqrt
def q(s): return Q(str(s))
def read(*s):return tuple(map(q,s))
def root(x):
    n=10**14
    k=isqrt(x.numerator*n*n//x.denominator)
    return Q(k,n),Q(k+1,n)
W,r,l,S,L=read("1.8434",".0057",".0138",".8717",".9217")
def f(y):
    assert 0 <= y <= q(".5")
    return S+q(".4")*min(y,q(".5")-y)
def st(offset,dx,dy):
    u,v=dx/2,dy/2
    H0,H1=root(1/(u*u+v*v)-1)
    a1,a2=sorted((u+offset*v*H0,u+offset*v*H1))
    b1,b2=sorted((v-offset*u*H0,v-offset*u*H1))
    return a1,a2,b1,b2
# Section 1: direct exact lens.
d0,d1,t1=read(".8717",".9217",".13")
assert q(".874")**2<1-(t1/d0)**2-d1*d1/4
assert q(".901")**2>1-d0*d0/4
assert q(".30")<d0/2-t1*q(".901")/d0 and d1/2<q(".461")
assert q(".874")<q(".966")-t1/2 and q(".901")+t1/2<=q(".966")
assert q(".309")==q(".874")-t1/2-q(".5") and q(".901")-q(".5")==q(".401")
assert d0-q(".461")>q(".410") and d1-q(".30")<q(".622")
# Section 2: unit offsets for labelled period T.
al,ah,bl,bh=st(-1,W,q(".75"))
a0,a1,b0,b1=read(".8843089",".8843090",".4669022",".4669023")
assert a0<al<ah<a1 and b0<bl<bh<b1
c0,c1,e0,e1=W-a1,W-a0,q(".75")-b1,q(".75")-b0
assert q(".001")>max(f(b0+q(".001"))-a0,q(".000631"))
assert min(f(b0+q(".001")-q(".13")),f(b1+q(".001")-q(".003")))>q(".8857")
assert c1-q(".001")<f(e1-q(".001"))
assert max(f(e0+q(".002")),f(e1+q(".129")))<q(".95767")
assert q(".84")-q(".001")+a0>q("1.72")
assert L-q(".001")+a1<W-q(".037")
assert a1-q(".001")<f(b1-q(".001"))
assert c0+q(".001")>f(e0+q(".001"))
assert c0+q(".001")-L>q(".038") and c1+q(".001")-q(".84")<q(".121")
assert q("1.30")<a0+q(".84")/2
assert q(".423")<a0-L/2<c1-q(".84")/2<q(".540")
# Section 3: true twist at the inner seam.
al,ah,bl,bh=st(+1,W,q("-.25"))
a0,a1,b0,b1=read(".8723509",".8723510",".4888801",".4888802")
assert a0<al<ah<a1 and b0<-bh<-bl<b1
assert q(".008")/r+q(".003")/l<2 and q(".0011")/r+q(".0035")/l<1
assert q(".004")/r+q(".0005")/l<1
u0,u1=q(".4995")-b1,q(".4995")-b0
assert f(u1)-a0<q(".003598")
assert f(u0-q(".003"))-a1>q(".00239")
assert a0+q(".004")-q(".8729")==q(".0034509")
assert q(".0034509")/r+(u0-q(".003"))/l>1
print("PASS: exact low-band scalar bounds, no phase sampling.")

