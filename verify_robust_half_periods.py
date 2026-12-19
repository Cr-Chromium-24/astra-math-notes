"""Exact verification of the nine-by-nine robust torus lookup and 36-step example."""
from fractions import Fraction as F
from math import isqrt
from itertools import product
rows = """121231212
054545454
131031313
024242402
531535353
424042412
031535353
424241412
050505053""".split()
P = list(product(range(9), repeat=2))
offsets = {(a,b) for a,b in product(range(-2,3),repeat=2)
           if abs(a)==1 or abs(b)==1}
assert len(offsets)==16 and all(rows[y][x]!=rows[(y+b)%9][(x+a)%9]
                              for x,y in P for a,b in offsets)
def safe(a,b):
    return all(rows[y][x]!=rows[(y+2*b)%9][(x+2*a)%9] for x,y in P)
cells={(a,b) for a,b in P if all(safe(a+i,b+j) for i,j in product(range(2),repeat=2))}
assert cells=={(4,0),(0,4),(4,4),(8,4),(4,8)}
# p^2+pq+q^2 >= 3 max{p^2,q^2}/4 gives |p|,|q|<=8.
D=[(p,q) for p,q in product(range(-8,9),repeat=2) if p*p+p*q+q*q==49]
assert len(D)==18 and all(p%2 or q%2 for p,q in D)
den=10**12
t=isqrt(33*den**2)
assert t*t < 33*den**2 < (t+1)**2
for root in (F(t,den), F(t+1,den)):
    Y=root/9
    X=F(5,6)-Y/2
    assert all(abs(1515*z-k)<F(14,10000) for z,k in
               [(X,779),(-Y,-967),(Y,967),(X+Y,1746)])
assert (779*1746+967*967)%2
assert 10605**2<3*6200**2 and F(112,10000)+F(6200,150000)<F(1,18)
print("PASS: 81 cells, 1296 directed checks, exactly 5 safe open squares; 36 oriented shifts at radius 1/150000.")
