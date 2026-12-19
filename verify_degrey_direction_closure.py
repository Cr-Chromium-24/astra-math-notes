import json,hashlib,sys
from pathlib import Path
from fractions import Fraction
from math import isqrt,lcm
from itertools import combinations
b=Path(sys.argv[1]).read_bytes()
assert hashlib.sha256(b).hexdigest()=='f003cda6d2107938a7715dece0aaac26cd42293eed730cd625d71dfb79b2703d'
a=json.loads(b)
f=[3,5,7,11]; D=[1]
for p in f: D+= [x*p for x in D]
pts=[[Fraction(s) for k in ('x','y') for s in row[k]] for row in a['vertices']]
den=lcm(*(x.denominator for p in pts for x in p)); pts=[[int(x*den) for x in p] for p in pts]
# Guaranteed fixed-point prefilter: |sqrt(d)-floor(2^50 sqrt(d))/2^50| <= 2^-50.
T=1<<50; bds=[isqrt(T*T*d) for d in D]; B=max(sum(abs(x) for x in p) for p in pts)*2; Z=T*den
AP=[(sum(p[i]*bds[i] for i in range(16)),sum(p[16+i]*bds[i] for i in range(16))) for p in pts]
All=set(); m=0
for i,(x,y) in enumerate(AP):
 for j,(u,v) in enumerate(AP[:i]):
  X,Y=abs(x-u),abs(y-v)
  if max(0,X-B)**2+max(0,Y-B)**2>Z**2 or (X+B)**2+(Y+B)**2<Z**2:continue
  V=tuple(t-w for t,w in zip(pts[i],pts[j]))
  z=[0]*16
  for p in (V[:16],V[16:]):
   co=[(k,s) for k,s in enumerate(p) if s]
   for k,s in co:
    for h,t in co:z[k^h]+=s*t*D[k&h]
  if z!=[den**2]+[0]*15:continue
  m+=1;All.add(min(V,tuple(-s for s in V)))
assert m==a['m']==7877 and len(pts)==1581
assert len(All)==67
# Sparse exact additive functional applied to numerators of x only.
def f(v): return (2*v[0]+2*v[5]+v[12])%5
assert all(f(v) for v in All)
assert all(v[16]==v[21]==v[28]==0 for v in All)
assert {(a,b) for a in range(5) for b in range(5) if (a*a+b*b)%5==1} == {(0,1),(0,4),(1,0),(4,0)}
u=107548466536712253314457
Q=10**90
b=[isqrt(d*Q*Q) for d in D]
lower=1
for v in All:
    m=(u*sum(v[k]*b[k] for k in range(16))) % (5*Q)
    err=abs(u)*sum(abs(e) for e in v[:16])
    rho=Fraction(min(m,5*Q-m)-err,5*Q)
    lower=min(lower,rho)
assert den==768 and lower>Fraction(1835,10000)
frequency=Fraction(768*u,5)
assert lower-frequency/Fraction(10**28)>Fraction(1,6)
print('PASS: 1581 vertices, 7877 edges, 67 axes; dense rational rotation certificate and robust six stripes at radius 1e-28.')
