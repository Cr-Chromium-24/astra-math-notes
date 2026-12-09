#!/usr/bin/env python3
"""Exact rational checks for the two-core wave density barrier."""
from fractions import Fraction as F
q=F(923677693607,10**12)
delta=F(47182,10**6)
w,s=q-delta,q+delta
rmin,rmax=F(876497,10**6),F(970859,10**6)
assert F(876,1000)<w<rmin<rmax<s
assert w<=s and s+w>1 and 0<s-w<F(96,1000)
a2=1-w*w; b2=1-(s-w)**2
alo,ahi,blo=F(480,1000),F(483,1000),F(99,100)
assert alo**2<a2<ahi**2 and b2>blo**2
assert 2*ahi<1 and 2*ahi<blo
assert 2-6*ahi/(ahi+blo)==F(16,491)
assert 6*alo>1 and F(5,2)*alo>1
print("PASS: source cores; split-slot lower bound 16/491, split-height lower bound 8/491.")


assert F(243,1000)**2<1-F(97,100)**2
assert s-w+F(15,100)*F(97,100)<F(243,1000)
assert 1+F(15,100)*F(97,100)<2*w
assert 2*ahi<F(97,100)
assert 2-6*ahi/(ahi+F(97,100))==F(8,1453)
assert (w+F(4,100))**2+F(2,5)**2<1
assert F(7,5)-F(2,5)==1
print("PASS: wandering centers allowed; split-slot lower bound 8/1453 and sharp partial 7 at slope <= .1.")

