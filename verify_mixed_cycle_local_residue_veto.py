#!/usr/bin/env python3
"""Exact small-prime replay; not a calculation of a graph chromatic number."""
from fractions import Fraction

D=1271
def N(n):
    return (1+5*n)**2 + D*(31+n%2)**2
def prime(n):
    return n>1 and all(n%d for d in range(2,n) if d*d<=n)
assert (-D)%8 == 1   # -D square in Q_2 by the odd-unit criterion.
tau={3:1,5:2,11:4,17:2,29:11,53:1,59:26,79:25,89:8}
eis={7:2,13:6,19:4,31:11,37:16,43:13,61:27,67:8,73:17,97:26}
assert all(r%p and (r*r+D)%p==0 for p,r in tau.items())
assert all(r%p and (r*r+3)%p==0 for p,r in eis.items())
real={23:(N(0),17), 41:(Fraction(N(8),3*D),6), 47:(N(0),43),
      71:(N(1),39), 83:(N(3),71), 101:(N(0),39)}
for p,(d,r) in real.items():
    d=Fraction(d)
    assert d.denominator%p and d.numerator%p
    assert d.numerator*pow(d.denominator,-1,p)%p==r
    assert pow(r,(p-1)//2,p)==p-1
assert len(set(tau)|set(eis)|set(real))==len(tau)+len(eis)+len(real)
assert set(tau)|set(eis)|set(real)|{2}=={p for p in range(2,102) if prime(p)}
assert 103**2-98*103+1>0
print("PASS: all 26 rational primes through 101 excluded; minimum stable q ≥ 103.")
