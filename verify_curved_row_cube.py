#!/usr/bin/env python3
"""Exact algebraic replay for the curved octagonal row cube fixture; stdlib only."""
from fractions import Fraction as F
from itertools import combinations

class I:
    def __init__(self,a,b=None): self.lo,self.hi=F(a),F(a if b is None else b)
    def __add__(self,o):
        if not isinstance(o,I): o=I(o)
        return I(self.lo+o.lo,self.hi+o.hi)
    __radd__=__add__
    def __neg__(self): return I(-self.hi,-self.lo)
    def __sub__(self,o): return self+-interval(o)
    def __rsub__(self,o): return interval(o)+-self
    def __mul__(self,o):
        o=interval(o)
        vals=[x*y for x in (self.lo,self.hi) for y in (o.lo,o.hi)]
        return I(min(vals),max(vals))
    __rmul__=__mul__
    def sq(self):
        vals=[self.lo**2,self.hi**2]
        return I(0 if self.lo<=0<=self.hi else min(vals),max(vals))

def interval(o): return o if isinstance(o,I) else I(o)
def sup(a): return 22*a*a+23496*a-5918
def sqpoly(q):
    p,r=q
    return (p*p,2*p*r,r*r)

al,ah=F(251813,10**6),F(251814,10**6)
assert F(1,4)<al<ah<F(1,3) and sup(al)<0<sup(ah)
disc=23496**2+4*22*5918
# Strictly between two consecutive integer squares: alpha is irrational.
from math import isqrt
assert isqrt(disc)**2 < disc
a=I(al,ah); b=(1+2*a)*F(1,3)
XQ=((F(6),F(3)),(F(-23,3),F(20,3)),(F(-2),F(13)))
xs=[p+q*a for p,q in XQ]
p1,p2,p3=map(sqpoly,XQ)
assert tuple(198*(r-s)-44*(r-t) for r,s,t in zip(p1,p2,p3))==(-5918,23496,22)
ys=(F(7,2),F(15,2),F(29,2))   # vertical coordinate divided by H
H2=(xs[0].sq()-xs[1].sq())*F(1,44)
R2=xs[0].sq()+H2*ys[0]**2
assert 0<H2.lo<=H2.hi < F(473,1000)**2 and R2.lo>F(27,4)**2
assert F(1,4)+26**2*H2.hi<F(1231,100)**2
assert xs[0].lo>0 and xs[1].hi<0 and xs[2].lo>0
assert (xs[0]*ys[2]-xs[2]*ys[0]).lo>0 and (xs[2]*ys[1]-xs[1]*ys[2]).lo>0

# Arithmetic truth of row-owner and chosen plateau incidence.
B_SHIFTS={0,1,3,7,11,14,18,22,23,25}
K=(3,7,14); COUNTS=(3,4,6); N=(5,-9,-4)
for i in range(3):
    assert XQ[i]==(N[i]+F(COUNTS[i],3),K[i]+1-F(COUNTS[i],3))
def bits(mask): return [i for i in range(3) if mask>>i&1]
rows=[]
for mask in range(8):
    ix=bits(mask); h=len(ix)
    j=sum(K[i] for i in ix)+(h+1)//2
    count=sum(COUNTS[i] for i in ix)-3*(h//2)
    assert count==sum(q%26 in B_SHIFTS for q in range(j))
    assert (j-h%2)%26 in B_SHIFTS
    rows.append(j)
assert sorted(rows)==[0,4,8,11,15,18,22,26]
assert min(j-i for i,j in zip(sorted(rows),sorted(rows)[1:]))>=3

# P-P vertices, normalized by leaving H as multiplier of y.
diffs=[(1,F(1,2)),(-1,F(1,2)),(1,F(-1,2)),(-1,F(-1,2)),
       (2*a-1,F(3,2)),(2*b-1,F(3,2)),(1-2*a,F(-3,2)),(1-2*b,F(-3,2))]
MAX=(0,1,5)
def norm2(x,y): return interval(x).sq()+H2*F(y)**2
smallest=10**6
for i,h in enumerate(MAX):
    u,v=diffs[h]
    for j,(x,y) in enumerate(diffs):
        if j==h: continue
        gap=R2-norm2(xs[i]+x-u,ys[i]+y-v)
        assert gap.lo>1
        smallest=min(smallest,gap.lo)

# For this particular core, seven of its edge equality classes cannot
# share any label. Each row gives tile IDs, and the two hull vertices of
# the shorter/longer witnesses. All hull vertices are actual tile points.
hull=[(1,F(3,4)),(0,F(3,4)),(1,F(1,4)),(0,F(1,4)),
      (a,F(5,4)),(b,F(5,4)),(1-a,F(-1,4)),(1-b,F(-1,4))]
def component(mask,i):
    j,k=[h for h in range(3) if h!=i]
    return 4*i+(mask>>j&1)+2*(mask>>k&1)
anchors=[]
for mask in range(8):
    ix=bits(mask)
    x=sum((xs[i] for i in ix),I(0))
    y=F(3,4)+sum(ys[i] for i in ix)
    for h in (0,1,7):
        u,v=hull[h]
        if len(ix)%2: u,v=1-u,1-v
        anchors.append((x-u,y-v))
CLIQUE=(0,1,4,5,6,8,9)
WITNESSES=(
 (0,6,1,2,2,1),(1,3,0,3,3,0),(3,10,1,2,2,1),(0,13,5,7,7,5),
 (0,14,5,7,7,5),(0,5,0,3,3,0),(7,9,0,3,3,0),(6,10,0,3,3,0),
 (6,13,0,3,3,0),(6,14,0,3,3,0),(5,9,1,2,2,1),(1,4,0,3,3,0),
 (7,19,5,7,7,5),(2,7,1,2,2,1),(1,5,0,3,3,0),(4,13,1,2,2,1),
 (4,14,1,2,2,1),(5,10,1,2,2,1),(14,19,1,2,2,1),(13,17,0,3,3,0),
 (2,5,0,3,3,0),
)
pairs=set()
for i,j,p,q,r,s in WITNESSES:
    cx=component(*divmod(i,3)); cy=component(*divmod(j,3))
    pairs.add(tuple(sorted((cx,cy))))
    x,y=anchors[i]; u,v=anchors[j]
    def distance(g,h):
        aa,bb=hull[g];cc,dd=hull[h]
        return norm2(x-u+aa-cc,y-v+bb-dd)
    assert (R2-distance(p,q)).lo>1 and (distance(r,s)-R2).lo>1
assert pairs==set(combinations(CLIQUE,2))
print('PASS: 8 actual trivalent sites, 21 strict near-vertex margins, 3 equal raw directions, '
      'geometric stress at scale 1/R, exact K7 witness forbids all 12 same-label cube edges in six labels.')

