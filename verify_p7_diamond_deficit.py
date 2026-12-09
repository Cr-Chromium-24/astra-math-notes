#!/usr/bin/env python3
"""Exact scalar Bessel and local-profile replay for P7 diamond deficit."""
from fractions import Fraction as Q
from itertools import combinations, product
from math import factorial

C = Q(2492, 5000)
S = 1 - C
BOUND = Q(1993, 4000)


def partial(x, kmax):
    term = Q(1)
    total = term
    for k in range(1, kmax + 1):
        term = -term * x / (k * k)
        total += term
    return total


def bessel_certificate():
    assert -Q(3, 4) + S/4 + Q(9, 64)*4 < 0
    E1 = Q(25, 384)**2 + Q(5, 4)*Q(49, 64)**2
    assert E1 < Q(43, 50)**2
    assert Q(77, 100)**4 > Q(1, 3)
    assert Q(223, 100)**2 < 5
    assert Q(43, 50)*(Q(77, 100)+S)/Q(223, 100) < C
    # Node argument is J0(sqrt(3)t), or J0(t), t=i/40.
    for i in range(80, 201):
        x = Q(i*i, 6400)
        assert 3*x <= Q(75, 4)
        assert partial(3*x, 24) - S*partial(x, 25) <= BOUND
    interpolation = ((3+S)/2) / (8*40**2)
    assert BOUND + interpolation < C
    assert Q(2, 5)+Q(3, 5)*C == Q(4369, 6250)
    print("121 exact Bessel nodes, interpolation and both tails passed")


def profile_checks():
    labels = "123456"
    profile = set("123 124 125 126 134 136 145 156 234 235 246 256 356 456".split())
    macro = lambda a: (int(a)-1)//2
    bit = lambda a: (int(a)-1)%2
    key = lambda p: "".join(sorted(p))
    for tri in combinations(labels,3):
        G = sorted(map(macro,tri))
        expected = ((sum(map(bit,tri))%2 == 1) if G == [0,1,2]
                    else len(set(G)) == 2 and G != [1,1,2])
        assert (key(tri) in profile) == expected
    # Derived conditional tip tests on a single exact diamond.
    for a,b in combinations(labels,2):
        L = [t for t in labels if key((a,b,t)) in profile]
        if macro(a) != macro(b):
            assert len({macro(t) for t in L}) == len(L)
        if (a,b) == ("3","4"):
            assert set(L) == set("12")
        if set("56") <= set(L):
            assert (a,b) == ("1","2")
    # Flank impossibility: two opposite T tips at hinge 34.
    for x,t_plus,t_minus,v_plus,v_minus in product(
        "34","12","12","56","56"
    ):
        if t_plus == t_minus:
            continue
        if key((x,t_plus,v_plus)) in profile and key((x,t_minus,v_minus)) in profile:
            assert v_plus != v_minus
            assert not any(key((x,d,v_plus)) in profile and
                           key((x,d,v_minus)) in profile for d in labels)
    print("P7 coarse/XOR, diamond tip tests and flank parity passed")


if __name__ == "__main__":
    profile_checks()
    bessel_certificate()
