#!/usr/bin/env python3
"""Independent arithmetic checker, no geometry or 2SAT solver dependency."""
from fractions import Fraction as Q

S = 10**6
A, B = (780412, 0), (231291, 786705)
SHIFT = (Q(18353845,10), -Q(786705,2))
K = -158915
V = [(-390206,-312632),(-K,-474073),(390206,-312632),
     (390206,312632),(K,474073),(-390206,312632)]

def cross(a,b): return a[0]*b[1]-a[1]*b[0]
def sub(a,b): return a[0]-b[0],a[1]-b[1]
def ip(a,b): return a[0]*b[0]+a[1]*b[1]
def verify_cover():
    # Two opposite copies of each vertex, strictly inside radius 1/2.
    assert all(4*ip(u,u)<S*S for u in V)
    assert sum(cross(u,V[(i+1)%6]) for i,u in enumerate(V))==2*cross(A,B)
    assert all(V[(i+3)%6]==(-u[0],-u[1]) for i,u in enumerate(V))
    assert all(cross(sub(V[(i+1)%6],u),sub(V[(i+2)%6],V[(i+1)%6]))>0 for i,u in enumerate(V))
    vv=[(2*x,2*y) for x,y in V]; sides=list(zip(vv,vv[1:]+vv[:1]))
    def centre(i,j,l): return i*A[0]+j*B[0]+l*SHIFT[0], j*B[1]+l*SHIFT[1]
    # A lens of two interiors can occur only for a displacement <1;
    # its vertical component then implies |j|<=1 and horizontal |i|<=1.
    for i in range(-1,2):
        for j in range(-1,2):
            if i or j:
                z=centre(i,j,0)
                assert any(cross(sub(b,a),sub(z,a))<=0 for a,b in sides)
    # If |translate|>2, radius .5 already separates the two tiles by >1.
    # Otherwise |j|<=3 and |i|<=5 from the vertical/horizontal components.
    near=[]
    for i in range(-5,6):
        for j in range(-3,4):
            if (i+5*j)%11==0:
                for l in (-1,0,1):
                    if not(i or j or l): continue
                    z=centre(i,j,l)
                    if ip(z,z)>4*S*S: continue
                    assert any(cross(sub(b,a),sub(z,a))<0 for a,b in sides)
                    for a,b in sides:
                        w,e=sub(z,a),sub(b,a); p,ee=ip(w,e),ip(e,e)
                        if p<=0: assert ip(w,w)>S*S
                        elif p>=ee: assert ip(sub(z,b),sub(z,b))>S*S
                        else: assert cross(e,w)**2>S*S*ee
                    near.append((i,j,l))
    assert set(near)=={(0,0,-1),(5,-1,-1),(-5,1,1),(0,0,1)}
    print('Exact two-layer cover: disjoint interiors, determinant area, strict same-label clearance.',flush=True)
