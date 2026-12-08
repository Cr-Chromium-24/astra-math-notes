"""Verify the finite arithmetic in the internal three-site color-law note."""
from fractions import Fraction as Q
from itertools import product
from collections import defaultdict

# Sparse polynomials in A,B
I=[{(0,0):Q(2,5)}, {(1,0):Q(1)}, {(0,1):Q(1)},
   {(0,1):Q(-2,3)}, {(1,0):Q(-1,4)}]
ws={1:5,2:4,4:3,5:2,8:1}
W={(u,v):ws[u*u+v*v] for u,v in product(range(-2,3),repeat=2) if u*u+v*v in ws}
norm=sum(a*a for a in W.values())
assert norm==236
P=defaultdict(Q)
for (x,y),wx in W.items():
    for (u,v),wu in W.items():
        for (i,j),c in I[abs(x-u)].items():
            for (r,s),e in I[abs(y-v)].items():
                P[i+r,j+s]+=wx*wu*c*e
assert dict(P)=={(2,0):Q(2337,4),(1,1):Q(1588,3),(1,0):Q(1354,5),
                 (0,2):Q(1096,9),(0,1):Q(1688,15),(0,0):Q(944,25)}
lb=sum(c*Q(3,10)**i*Q(9,100)**j for (i,j),c in P.items())
assert Q(11,5)**2<5<Q(9,4)**2
assert (5+Q(11,5))/8>(Q(3,10)*Q(22,7))**2
assert (5-Q(9,4))/8>(2*Q(9,100)*Q(22,7))**2
assert lb==Q(1969889,10000)>Q(5,6)*norm
print("Exact inner-energy lower bound:",lb)
print("Required threshold:",Q(5,6)*norm)
print("Certified excess:",lb-Q(5,6)*norm)
