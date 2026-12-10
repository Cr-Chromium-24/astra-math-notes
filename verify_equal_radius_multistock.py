#!/usr/bin/env python3
"""Exact small replay of the equal-radius 4-color formulas, not the proof."""
from fractions import Fraction
from itertools import combinations, product
from math import isqrt

ZERO = (0, 0)
UNITS = ((1, 0), (0, 1), (-1, 1), (-1, 0), (0, -1), (1, -1))

def add(x, y):
    return x[0]+y[0], x[1]+y[1]

def neg(x):
    return -x[0], -x[1]

def norm(x):
    a, b = x
    return a*a+a*b+b*b

def ell(x):
    return x[0]+2*x[1]

def ringmul(x, y):
    a, b = x
    c, d = y
    return a*c-b*d, a*d+b*c+b*d

def conj(x):
    return x[0]+x[1], -x[1]

def digit(x, n):
    a, b = x
    r = 1
    while n % 2 == 0:
        assert n % 4 == 0
        r *= 2
        n //= 4
    if r == 1:
        return 2*a+b if n % 4 == 1 else a+3*b
    return ell(x) + (ell(x) if n % 4 == 1 else b)//r

def color(xs, ns, twist=None):
    x, *ys = xs
    if twist is not None:
        assert len(ys) == 1
        ys[0] = ringmul(twist, ys[0])
    return (ell(x) + sum(digit(y,n) for y,n in zip(ys,ns))) % 4

def shell(n):
    r = isqrt(2*n)+1   # a^2+b^2 <= 2 Q(a,b)
    return tuple(x for x in product(range(-r,r+1), repeat=2) if norm(x)==n)

def polar_square(parts):
    # Independent real-radical squaring in the basis for sqrt(3),sqrt(11),sqrt(15).
    # Only terms that occur here need multiplication.
    t = [0]*8
    rad = (1, 3, 11, 33, 15, 45, 165, 495)
    for i, (p, a) in enumerate(parts):
        t[0] += a*a*rad[p]
        for q, b in parts[i+1:]:
            t[p^q] += 2*a*b*rad[p&q]
    return t

def geo34(xs):
    # Coordinates of 48*(x0+rho_3*x1+rho_4*x2), real and imaginary.
    (a,b),(c,d),(e,f) = xs
    x,y,z = 2*a+b,2*c+d,2*e+f
    re = polar_square(((0,24*x+20*y+21*z),(3,-4*d),(5,-3*f)))
    im = polar_square(((1,24*b+20*d+21*f),(2,4*y),(4,3*z)))
    return [a+b for a,b in zip(re,im)] == [48*48]+[0]*7

def two_stock_geo(x, y, e, n):
    # For x+e*rho_n*y, use x and ey in the Eisenstein basis. The two terms
    # in the squared norm are rational and a coefficient of sqrt(3*(4n-1)).
    v = ringmul(e, y)
    dot = ringmul(conj(x), v)
    rational = norm(x)+norm(v)+Fraction(2*n-1,n)*Fraction(2*dot[0]+dot[1],2)
    irrational_coeff = -Fraction(1,2*n)*dot[1]
    return rational == 1 and irrational_coeff == 0

def trial():
    tested = 0
    points = tuple(product(range(-4,5), repeat=2))
    for n in (1,3,4,7,9,12,13,16,27,36,48,81,900):
        wn = shell(n)
        assert wn
        for p in points:
            for u in UNITS:
                assert color((ZERO,p),(n,)) != color((ZERO,add(p,u)),(n,))
                tested += 1
            for w in wn:
                assert color((ZERO,p),(n,)) != color((w,add(p,neg(w))),(n,))
                tested += 1
    exact = set()
    for v in product(range(-2,3), repeat=6):
        xs = tuple(zip(v[::2],v[1::2]))
        if geo34(xs):
            exact.add(xs)
    predicted = set()
    for i in range(3):
        for u in UNITS:
            xs = [ZERO]*3
            xs[i] = u
            predicted.add(tuple(xs))
    for i,n in enumerate((3,4),start=1):
        for w in shell(n):
            xs = [w,ZERO,ZERO]
            xs[i] = neg(w)
            predicted.add(tuple(xs))
    assert exact == predicted and len(exact)==30
    for start in ((ZERO,ZERO,ZERO),((-3,4),(-7,-2),(2,-3)),((2,-2),(1,-3),(-3,-3))):
        for delta in exact:
            end = tuple(add(a,b) for a,b in zip(start,delta))
            assert color(start,(3,4)) != color(end,(3,4))
            tested += 1

    # The seven-point Moser spindle lies in the (3,4) group.
    diamond = (ZERO,(1,0),(0,1),(1,1))
    spindle = tuple((p,ZERO,ZERO) for p in diamond) + tuple((ZERO,p,ZERO) for p in diamond[1:])
    edges = [(i,j) for i,j in combinations(range(7),2)
             if geo34(tuple(add(a,neg(b)) for a,b in zip(spindle[i],spindle[j])))]
    assert len(edges)==11
    assert not any(all(c[i] != c[j] for i,j in edges) for c in product(range(3),repeat=7))

    # A genuinely twisted rho_13: e=(3+omega)/(1+3omega) is not a lattice unit.
    y = (1,3)
    h = (3,1)
    n = 13
    assert norm(y)==norm(h)==n
    e = tuple(Fraction(a,n) for a in ringmul(h,conj(y)))
    assert norm(e)==1 and e not in UNITS and ringmul(e,y)==h
    def red(q):
        return q.numerator * pow(q.denominator,-1,4) % 4
    unit, = [u for u in UNITS if tuple(map(red,e)) == tuple(a%4 for a in u)]
    assert unit != (1,0)
    found = set()
    for x in points:
        for yy in points:
            if two_stock_geo(x,yy,e,n):
                found.add((x,yy))
                assert color((ZERO,ZERO),(n,),unit) != color((x,yy),(n,),unit)
                if x != ZERO and yy != ZERO:
                    assert norm(yy)==n and ringmul(e,yy)==neg(x)
    assert len(found)==18
    for start in ((ZERO,ZERO),((-3,4),(-7,-2)),((2,-2),(1,-3))):
        for u in UNITS:
            delta = ringmul(u,neg(h)), ringmul(u,y)
            assert two_stock_geo(*delta,e,n)
            end = tuple(add(a,b) for a,b in zip(start,delta))
            assert color(start,(n,),unit) != color(end,(n,),unit)
            tested += 1
    print(f"PASS: {tested} sample edge inequalities; 30 exact rho_3/rho_4 shifts; "
          "11-edge non-3-colorable Moser spindle; 18 exact twisted rho_13 shifts.")

if __name__ == "__main__":
    trial()
