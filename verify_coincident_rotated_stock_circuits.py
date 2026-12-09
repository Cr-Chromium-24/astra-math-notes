#!/usr/bin/env python3
"""No search; exact norm, distinct-ray, and induced cycle checks."""
from itertools import combinations

data = [
    (15, 4,
     [(10,-5),(11,-4),(12,-3),(13,-4),(14,-5)],
     [(10,15),(0,19),(3,15),(8,15),(5,21)]),
    (119, 108,
     [(-20,-15),(25,-6),(70,-15),(115,-24),(160,-33),
      (205,-24),(250,-33),(295,-42),(340,-51),(385,-42),
      (430,-33),(475,-24),(520,-15),(412,-15),(304,-15),
      (196,-15),(88,-15)],
     [(85,105),(17,60),(15,170),(112,213),(99,335),(168,215),
      (245,261),(300,329),(102,595),(105,539),(21,550),
      (155,448),(105,485),(217,293),(119,270),(30,239),(67,143)]),
    (1271, 36,
     [(1+5*n,31+n%2) for n in range(37)]
     + [(1+36*l,31) for l in (4,3,2,1)], None),
]

for d,b,p,reps in data:
    N = len(p)
    norms = [x*x+d*y*y for x,y in p]
    assert all(z > 0 for z in norms)
    if reps:
        assert len(reps)==N
        assert norms==[s*s+s*t+t*t for s,t in reps]
    else:
        assert [x for x in norms if x%31==0] == [31**2*(1+d)]
        assert (1+d)%31
        assert (-d)%8 == 1
        for prime in (3,5,11):
            assert any((x*x+d)%prime==0 for x in range(1,prime))
    for i,j in combinations(range(N),2):
        x,y = p[i]
        z,w = p[j]
        assert x*w-y*z != 0, (d,i,j)
        assert ((x-z)**2+d*(y-w)**2 == b*b) == (j-i in (1,N-1)), (d,i,j)
    print(f"PASS D={d} induced C{N}, {N} distinct rays")
