"""Exact reconstruction of Parts' 11:2 cell contact quotient.

The integer row table in parts_rooted_law.py is checked from geometry.
Units: ordinary x; vertical coordinate divided by h.  Exact field Q(r),
r=sqrt((1/4-(u-w/2)^2)/(1/4-(w/2)^2)); metric x^2+h^2*y^2.
"""
from fractions import Fraction as F
from itertools import product
from functools import total_ordering

w, u = F(780412,10**6), F(231291,10**6)
a,b = w/2,u-w/2
hh,vv = F(1,4)-a*a, F(1,4)-b*b
D=vv/hh

@total_ordering
class Q:
    __slots__=('a','b')
    def __init__(self,a=0,b=0): self.a=F(a); self.b=F(b)
    def __add__(x,y):
        if not isinstance(y,Q):y=Q(y)
        return Q(x.a+y.a,x.b+y.b)
    __radd__=__add__
    def __neg__(x):return Q(-x.a,-x.b)
    def __sub__(x,y):return x+-y
    def __rsub__(x,y):return -x+y
    def __mul__(x,y):
        if not isinstance(y,Q):y=Q(y)
        return Q(x.a*y.a+x.b*y.b*D,x.a*y.b+x.b*y.a)
    __rmul__=__mul__
    def __truediv__(x,y):
        if not isinstance(y,Q):y=Q(y)
        d=y.a*y.a-D*y.b*y.b
        assert d
        return x*Q(y.a/d,-y.b/d)
    def sign(x):
        if x.a==0:return (x.b>0)-(x.b<0)
        sa=(x.a>0)-(x.a<0)
        if x.b==0 or (x.b>0)-(x.b<0)==sa:return sa
        c=x.a*x.a-D*x.b*x.b
        return sa*((c>0)-(c<0))
    def __eq__(x,y):return (x-y).sign()==0
    def __lt__(x,y):return (x-y).sign()<0

A=Q(a);B=Q(b);R=Q(0,1);Z=Q();O=Q(1)
H=[(A,O),(B,R),(-A,O),(-A,-O),(-B,-R),(A,-O)]
def add(P,Q):return (P[0]+Q[0], P[1]+Q[1])
def sub(P,Q):return (P[0]-Q[0], P[1]-Q[1])
def mul(P,t):return (P[0]*t, P[1]*t)
def det(P,Q):return P[0]*Q[1]-P[1]*Q[0]
def dot(P,Q):return P[0]*Q[0]+hh*P[1]*Q[1]
def norm2(P):return dot(P,P)
def cyc(P):return zip(P,P[1:]+P[:1])
def shift(P,t):return [add(a,t) for a in P]
def M(i,j):return Q(i*w+j*u), (O+R)*j
def area2(P):return sum((det(a,b) for a,b in cyc(P)),Q())
def clip(P,a,b):
    cp=[]; d=sub(b,a)
    for x,y in cyc(P):
        p,q=det(d,sub(x,a)),det(d,sub(y,a))
        if p>=0:cp.append(x)
        if p.sign()*q.sign()<0:cp.append(add(x,mul(sub(y,x),p/(p-q))))
    return cp
def inter(P,Q):
    for a,b in cyc(Q):
        P=clip(P,a,b)
        if not P:break
    return P

def distance_below(P,Q):
    if inter(P,Q):return True
    for A,B in ((P,Q),(Q,P)):
        for p in A:
            for a,b in cyc(B):
                d,v=sub(b,a),sub(p,a)
                if norm2(v)<1: return True
                norm=norm2(d); t=dot(v,d)
                if 0<t<norm and (norm2(v)-1)*norm<t*t:return True
    return False
def distance_above(P,Q):
    return any(norm2(sub(p,q))>1 for p in P for q in Q)

def run():
    # Finite bounds proving that the geometry checks below omit no shifts.
    assert hh*Q(1,1)*Q(1,1) > F(49,100) # row step h+v > 0.7
    assert vv < F(1,4)
    assert 2*w-u>w                     # base-layer tiling
    assert F(3,2)*w-u/2>w              # candidate intersection cell offsets
    assert 4*w-2*u>2                   # maximum separation of contact translations
    assert 0<w/2<F(1,2) and -w/2<u-w/2<w/2 and vv>hh>0
    assert all(norm2(p)==F(1,4) for p in H)
    assert area2(H)==2*w*(O+R)
    for i,j in product(range(-1,2),repeat=2):
        if i or j:assert area2(inter(H,shift(H,M(i,j))))==0
    # Area and disjoint interiors prove coverage, since translates form a
    # locally finite family of closed sets and area(H)=covolume.
    cells={}
    for i,j in product((-3,-2),(0,1)):
        C=inter(H,shift(H,M(F(i)+F(5,2),F(j)-F(1,2))))
        assert area2(C)>0
        cells[(i+5*j)%11]=C
    assert sum((area2(C) for C in cells.values()),Q())==area2(H)
    assert sorted(cells)==[2,3,8,9]
    D={(a,b):set() for a,b in product(sorted(cells),repeat=2)}
    for i,j in product(range(-3,4),range(-2,3)):
        m=M(i,j)
        if norm2(m)>4:continue # both cells contained in radius-1/2 discs at their base centers
        c=(i+5*j)%11
        for a,b in product(sorted(cells),repeat=2):
            C=shift(cells[b],m)
            if distance_above(cells[a],C) and distance_below(cells[a],C):
                D[a,b].add(c)
    return [[sorted(D[a,b]) for b in sorted(cells)] for a in sorted(cells)]

if __name__=='__main__':
    T=run()
    print(T)
    print('Exact number of oriented contact orbits:',sum(len(d) for r in T for d in r))

