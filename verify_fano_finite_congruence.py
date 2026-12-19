"""Exhaust the two-column condition in fano-hex-congruence-textures.md."""
from itertools import product, combinations_with_replacement
M = [sorted({((k+d)%7)%6 for d in (0,1,3)}) for k in range(7)]
assert M == [[0,1,3],[1,2,4],[2,3,5],[0,3,4],[0,4,5],[0,1,5],[0,2]]
def masks(s):
    out = [0]*6
    for i,c in enumerate(s):
        out[c] |= 1 << i
    return tuple(out)
S = [masks(s) for s in product(*M)]
n = 0
for s,t in combinations_with_replacement(S,2):
    assert any(i and j and (i!=j or i&(i-1)) for i,j in zip(s,t))
    n += 1
assert len(S)==1458 and n==1063611
print(f'PASS: {len(S)} columns; {n} unordered pairs including loops; no compatible pair.')
