#!/usr/bin/env python3
"""Exact checks for 1+J0(t)-2J0(sqrt(3)*t)>0 and its t>=1 margin."""
from fractions import Fraction as Q
from math import comb, factorial

N = 10
p = [Q(0)] + [
    Q((-1) ** (k + 1) * (2 * 3**k - 1), factorial(k) ** 2)
    for k in range(1, N + 1)
]


def bernstein(c, j):
    """Power coeffs c on x=(j+u)/4 -> Bernstein coeffs on 0<=u<=1."""
    d = len(c) - 1
    a = [
        sum(c[k] * comb(k, ell) * Q(j, 4)**(k-ell) * Q(1, 4)**ell
            for k in range(ell, d+1))
        for ell in range(d+1)
    ]
    return [
        sum(a[ell] * Q(comb(i, ell), comb(d, ell)) for ell in range(i+1))
        for i in range(d+1)
    ]


m_small = min(b for j in range(25) for b in bernstein(p[1:], j))
m_large = min(b for j in range(1, 25) for b in bernstein(p, j))
assert m_small == Q(26142661, 28934010000) > 0
assert m_large == Q(5921663, 1607445000) > Q(1, 300)
# Decreasing tail terms for all k>=4, even at the largest x.
assert Q(25, 4) * Q(17, 5) / 5**2 < 1
# For the t>=5 energy bound: |u'(1)|<=25/384<1/15,
# J0(1)<=49/64, and the monotone energy is <3/4.
assert Q(25, 384) < Q(1, 15)
assert Q(1, 15)**2 + Q(5, 4)*Q(49, 64)**2 < Q(3, 4)
assert Q(13, 10)**4 < 3
assert Q(3, 20)*Q(33, 13)**2 == Q(3267, 3380) < Q(299, 300)**2
print(f"PASS: Bernstein minima {m_small} / {m_large}; tail > 1/300")
