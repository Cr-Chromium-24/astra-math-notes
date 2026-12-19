"""Check the exact numerical constants from Pritikin's heptagon."""
from fractions import Fraction as Q
from itertools import combinations

m, b = Q(249557, 100000), Q(6811, 500000)
A = 2*b*b/m
lo, hi = Q(2688469755251, 10**12), Q(2688469755252, 10**12)
assert lo*lo < 1 + m*m < hi*hi
def shifted(k):
    return (lo-k-b)/m, (hi-k-b)/m

c, d = shifted(Q(1,2)), shifted(Q(1,4))
assert c[0] + d[0] > 1
v = [((b/m, b/m), 0), ((0, 0), b), ((0, 0), Q(1,2)-b),
     ((b/m, b/m), Q(1,2)), (c, Q(1,2)), (d, Q(1,4)), (c, 0)]
for ((xl,xh),y), ((zl,zh),w) in combinations(v, 2):
    assert max(abs(xl-zh), abs(xh-zl))**2 + (y-w)**2 < 1

def compare(j):
    return 4*(1+m*m) - (4*b*b*j + Q(3,4) + 2*b)**2

assert compare(6197) > 0 > compare(6198)
for R, k in [(Q(11,500),10), (Q(7,100),103), (Q(11,50),1022)]:
    assert 0 < R < Q(1,4)-b
    assert k < Q(333,106)*R*R/A < Q(355,113)*R*R/A < k+1
    print(f"R={R}: component threshold {k+1}")
print("21 diameter checks and the exact 6197-site threshold passed.")
