#!/usr/bin/env python3
"""Exact checks for central-third marked groups and projected-height subtests.
Python 3, standard library; run with assertions enabled. No files or network.
Only the HNF check is the finite step in the general two-mark theorem.
"""
from fractions import Fraction as Q
from itertools import combinations_with_replacement
from math import factorial, gcd

def central(x, n):
    return n <= 3 * (x % n) <= 2 * n

def two_marks(limit=114):
    # Let s be the order of the SECOND generator y; let r be the order
    # of x modulo <y>. Then r*x = c*y for a unique 0 <= c < s.
    # This enumerates every marked rank-two quotient once.
    total = retained = failed = noncyclic = doubles = 0
    special = []
    for n in range(1, limit + 1):
        for s in range(1, n + 1):
            if n % s:
                continue
            r = n // s
            for c in range(s):
                total += 1
                def zero(a, b):
                    q, rem = divmod(a, r)
                    return rem == 0 and (b + q*c) % s == 0
                if zero(1, 0) or zero(0, 1):
                    continue
                retained += 1
                nc = gcd(gcd(r, c), s) > 1
                noncyclic += nc
                # Independently test ALL characters via order-n roots of unity:
                # solve both presentation relations directly, not by a lift formula.
                roots = [(u, v) for v in range(0, n, r) for u in range(n)
                         if (r*u - c*v) % n == 0]
                assert len(roots) == n
                hit = any(central(u, n) and central(v, n) for u, v in roots)
                db = n % 3 != 0 and any(zero(a,b) for a,b in
                                         [(2,1),(2,-1),(1,2),(1,-2)])
                ex = n == 13 and (zero(5,1) or zero(5,-1))
                assert hit == (not db and not ex), (n, r, s, c)
                assert not (nc and not hit)
                failed += not hit
                doubles += db
                if ex: special.append((r,s,c))
    assert (retained, failed, doubles, len(special)) == (10526,294,292,2)
    print("HNF total / nonzero marks / noncyclic / fail / doubling / other:",
          total, retained, noncyclic, failed, doubles, len(special))
    print("Order-13 exceptions (r,s,c):", special)

def constant_checks():
    # Rigorous cosine bounds using 3.14 < pi < 22/7 and alternating series.
    # Arguments lie between 0 and 1 (cos is decreasing there).
    def lo(t):
        u = Q(22,7)*t
        return sum((-1)**i * u**(2*i)/factorial(2*i) for i in range(4))
    def hi(t):
        u = Q(314,100)*t
        return sum((-1)**i * u**(2*i)/factorial(2*i) for i in range(3))
    assert lo(Q(1,4)) + lo(Q(1,5)) > Q(3,2)
    assert 2 * lo(Q(1,11)) > 1 + hi(Q(2,15))

def height_checks():
    # Closed endpoints and at most one zero in the three-speed construction.
    cnt = 0
    for h in combinations_with_replacement(range(1,37), 3):
        ds = []
        for z in h:
            v = 0
            while z % 3 == 0:
                v += 1
                z //= 3
            ds.append(v)
        v0, v1, _ = sorted(ds)
        m = 3**(v1 + 1)
        js = [1] if v0 == v1 else range(1, m, 3)
        assert any(sum((j*z)%m == 0 for z in h) <= 1 and
                   all((j*z)%m == 0 or central(j*z, m) for z in h)
                   for j in js)
        cnt += 1
    print("Three-speed positive triples (heights <=36):", cnt)
    # Independent direct search on the coloop-grid baseline. Signs and
    # exchange of A,B preserve all tests, so positive A<=B suffice here.
    height_cases = misses = 0
    for t in range(1,25):
        M = 3*t
        for a,b in combinations_with_replacement(range(1,31), 2):
            m = M // gcd(gcd(M,a), b)
            hit = any(central(a*u,M) and central(b*u,M) for u in range(M))
            z = a%M == 0 or b%M == 0
            db = m%3 != 0 and any(k%M == 0 for k in
                                   [a+2*b,a-2*b,2*a+b,2*a-b])
            ex = m == 13 and ((b+5*a)%M == 0 or (b-5*a)%M == 0)
            assert hit == (not z and not db and not ex)
            if not hit and 2*a != b and 2*b != a:
                assert 9*t <= 13*max(a,b)
            height_cases += 1
            misses += not hit
    print("Coloop-grid triples (|A|,|B|<=30, 0<|t|<=24) / misses:",
          height_cases, misses)

if __name__ == "__main__":
    constant_checks()
    two_marks()
    height_checks()

