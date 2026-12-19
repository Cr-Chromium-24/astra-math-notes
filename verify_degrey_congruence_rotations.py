"""Exact mod-11 checks for the congruence rotation coloring."""
from collections import Counter
p = 11
norm = lambda a, b: (a*a + b*b) % p
vals = [18*(1+2*n)**2*pow(n,-1,p)%p for n in range(1,p)]
assert vals == [8,5,8,7,0,1,5,4,7,4]
good = {n for n in range(1,p) if vals[n-1] in (7,8)}
assert good == {1,3,4,9}
hist = Counter(norm(a,b) for a in range(p) for b in range(p))
assert hist == {0:1, **{n:12 for n in range(1,p)}}
assert sum(hist[n] for n in good) == 48
assert all(a not in (0,1,10) and b not in (0,1,10)
           for a in range(p) for b in range(p) if norm(a,b) in (7,8))
print("PASS: 48 rotation residues in the four complete admitted norm classes.")
