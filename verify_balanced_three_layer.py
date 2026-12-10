"""Exact arithmetic checks for the balanced unequal sparse stock note."""
from fractions import Fraction as Q
from itertools import combinations

P=[tuple(map(Q,z.split(","))) for z in (
    "0,.0138", ".0057,0", ".8717,0", ".9717,.25",
    ".8717,.5", ".0057,.5", "0,.4862")]
d2=Q(".99999133")
sqdist=lambda p,q:sum((a-b)**2 for a,b in zip(p,q))
pairs=[(i,j,sqdist(P[i],P[j])) for i,j in combinations(range(7),2)]
assert max(v for _,_,v in pairs)==d2
assert [(i,j) for i,j,v in pairs if v==d2]==[(0,3),(3,6)]

W,w=Q("1.8434"),Q(".9717")
assert 2*w-W==Q(".1")
assert (W-w)**2+Q(".75")**2<4
assert Q(".1")*5*W>Q(".75")**2
assert d2>Q(".99999566")**2 and Q(".5")**2<d2

c,d,t=Q(".999999"),Q(".000001"),Q(".4999985")
squares=(c*c,(c/2-d)**2+3*t*t,(c/2+d)**2+3*t*t)
assert squares==tuple(map(Q,(".999998000001",".999994000009",".999996000007")))
assert len(set(squares))==3 and all(d2<v<1 for v in squares)


# Same-hue adjacent geometric supports; no floating point.
n=(Q(".25"),Q(".1"))
v=[sum(a*b for a,b in zip(n,p)) for p in P]
gap=n[0]*W+n[1]*Q(".75")+min(v)-max(v)
assert gap==Q(".269305") and gap**2>sum(c*c for c in n)
r=Q(".0057")
sx=Q(".39")
assert 3*r < sx < W/2
eta=w/W
assert eta < Q(".528") and (1-eta)**2>Q(1,6) and 3*(W-w)>W
# Full frozen line coverage of the residue sx by the possible pair sums.
assert 2*w < sx+W < 2*W
assert 0 < sx < 2*(W-w)
assert w < sx+W < 2*W-w
assert w < (sx+2*W)/3 < W-r
assert w < (sx+W+r)/2 < W-r
a,b=(sx/W+1)/3,(sx/W+2)/3
assert 0 < a-Q(".06") < a+Q(".06") < 1-eta
assert eta < b-Q(".2") < b+Q(".2") < 1
assert 3*(Q(".03")+Q(".1"))>Q(1,3)
print("Exact stock, scale interval comparisons, coefficients and period-obstruction margins pass.")
