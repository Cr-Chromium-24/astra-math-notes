"""Exact rational checks for a sparse-hole proper stock and a reciprocal overlap port."""
from fractions import Fraction as Q
from itertools import combinations

def v(x, y): return (Q(str(x)),Q(str(y)))
def add(a, b): return (a[0]+b[0],a[1]+b[1])
def sub(a, b): return (a[0]-b[0],a[1]-b[1])
def dot(a, b): return a[0]*b[0]+a[1]*b[1]
def sq(a, b): c=sub(a,b);return dot(c,c)

x=Q(9217,10000); z=Q(1,20); H=Q(1,2); W=2*x
r=Q(57,10000); l=Q(138,10000)
P=((0,l),(r,0),(x-z,0),(x+z,H/2),(x-z,H),(r,H),(0,H-l))

dmax=max(sq(a,b) for a,b in combinations(P,2))
assert dmax==Q(99999133,10**8) < 1
n=v(".25",".1"); T=(W,Q(3,4))
gap=dot(n,T)+min(dot(n,a) for a in P)-max(dot(n,a) for a in P)
assert gap==Q(269305,10**6) and gap>0 and gap**2>dot(n,n)
hole_fraction=r*l/(x*H)
assert hole_fraction < Q(171,10**6)

def inner(x,y):
    return 0<x<x0-z+8*z*min(y,H-y) and 0<y<H and l*x+r*y>l*r and l*x+r*(H-y)>l*r

x0=x
def A(p,i,j):
    return inner(p[0]-i*W,p[1]-Q(3,4)*i-H*j)
def B(p,i,j):
    return inner(W-(p[0]-i*W),p[1]-Q(3,4)*i-H*j+H/2)
def hole(p):
    return abs(p[0])/r+abs(p[1])/l<1

t=v(".4",".18")
Unear=v(".39",".16")
Ufar=v(".0005",".014")
U2near=add(v(".02",".10"),T)
U2far=add(v(".397",".17"),T)
for p in (Unear,Ufar):
    assert A(p,0,0) and B(sub(p,t),-1,1)
for p in (U2near,U2far):
    assert A(p,1,0) and B(sub(p,t),0,1)

p=t
q=v(".00513","0")
v0=add(p,(Q(63,65),Q(16,65)))
vm=v("1.24",".36")
vf=add(q,(Q(24,25),Q(7,25)))
assert A(p,0,0) and hole(sub(p,t))
assert B(sub(q,t),-1,1) and hole(q)
assert sq(p,v0)==sq(vf,q)==1
for b in (v0,vm,vf):
    assert B(b,0,1) and A(sub(b,t),0,0)
for j in range(2):
    assert max(Unear[j],Ufar[j]) < vf[j] < vm[j] < v0[j] < min(U2near[j],U2far[j])
assert sq(U2near,vm)<1<sq(U2far,v0)
assert sq(Unear,vm)<1<sq(Ufar,vf)
print("Exact heptagon diameter²", dmax, ", supporting clearance", gap, ", hole fraction", hole_fraction)
print("Strict chart memberships and monotone reciprocal-segment endpoints verified.")

