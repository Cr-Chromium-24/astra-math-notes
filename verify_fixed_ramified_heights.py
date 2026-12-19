"""Replay the F5 residue conditions for the split, fixed-orientation readout."""
from collections import Counter
from itertools import product
def C(s0, r1, five_r0=0, five_r2=0, five_s2=0):
    return (s0 - 2*r1 + five_r0 + five_r2 + five_s2) % 5
hues = Counter()
for a, b in product(range(5), repeat=2):
    if a == b == 0:
        continue
    N = (a*a-2*b*b)%5
    assert N
    hues[C(a*pow(N,-1,5), b)] += 1
assert hues == {j: 6 for j in range(1,5)}
for u in range(1,5):
    assert C(0,0,u,0,0) == C(0,0,0,u,0) == C(0,0,0,0,u) == u
print('Verified all 24 old residues and the four nonzero leading digits for each new clause.')
