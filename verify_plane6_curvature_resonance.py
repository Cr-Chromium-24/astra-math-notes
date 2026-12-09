"""Exact small checks for the macro-word and cyclic coverage proofs."""
from fractions import Fraction as Q
from itertools import combinations, product

def legal(w):
    if any(w[i] == w[(i+1) % 6] == 0 for i in range(6)):
        return False
    residual = [v for v in w if v]
    return bool(residual) and all(x != y for x, y in zip(residual, residual[1:] + residual[:1]))

words = [w for w in product(range(3), repeat=6) if legal(w)]
assert len(words) == 20
swaps = []
for u, v in combinations(words, 2):
    diff = [i for i in range(6) if u[i] != v[i]]
    if len(diff) <= 2:
        assert len(diff) == 2
        i, j = diff
        assert (j-i) % 6 in (1, 5)
        assert u[i] == v[j] and u[j] == v[i] and 0 in (u[i], u[j])
        swaps.append((u, v))
assert len(swaps) == 24
assert all(tuple(map(int,w)) in words for w in ('012012','102012','012102','102102'))
print('PASS: 20 macro words, exactly 24 adjacent two-position swaps, four-soft word set valid.')

W, rx, ry = Q('1.8434'), Q('.0057'), Q('.0138')
assert W / (2*rx) + Q('0.25') / ry == Q(707223,3933) < 180
assert W / (500*rx) + Q('1.25') / (500*ry) == Q(9217,14250)+Q(25,138) < 1
K, D0, B = 512, 9217, 24528
assert 48*(K-1) == B and Q(250,K) < Q(1,2)
assert Q(22,7)**2 / (32**2*6) < Q(1,K)
assert 1-Q(96,K) > Q(1,2)
assert Q(1,64*K) == Q(1,2**15)
assert Q(1,2**96) < Q(1,2**93) < Q(1,2**90)
assert 432 * D0**2 * B**2 < 10**20
print('PASS: strict covering radius and finite Fourier-screen constants.')
