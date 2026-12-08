#!/usr/bin/env python3
"""Verify a 363-site residue palette for three full doubly coupled field layers."""
from itertools import combinations,product

# Index first by layer, then y, then x; row strings are ordered that way.
ROWS = (
    "05303052135",
    "51434524304",
    "32345212452",
    "23052430541",
    "30241205212",
    "45123450530",
    "51230541201",
    "13145023050",
    "21304214541",
    "13042320123",
    "30521404014",

    "13042143042",
    "20321250131",
    "45214505015",
    "52123024130",
    "13504312543",
    "21452123451",
    "30301214312",
    "45412450121",
    "50130302313",
    "32505015450",
    "21434230501",

    "21431201301",
    "35042145412",
    "04121030523",
    "45214543205",
    "21035121354",
    "12340212045",
    "25053123423",
    "04521304512",
    "35412050125",
    "51234141304",
    "12340513435",
)
Q=11
A=((0,0),(1,0),(6,8))              # 0, 1, eta
PORTS=((0,(0,0)),(0,(10,5)),(1,(0,0)),(1,(1,5)))

def ix(k,x,y):
    return 121*k+11*(y%Q)+x%Q

def audit():
    c=tuple(map(int,"".join(ROWS)))
    assert len(ROWS)==33 and all(len(r)==11 for r in ROWS)
    assert len(c)==363 and set(c)==set(range(6))
    edges=set()
    # Verify every intra-layer residue edge via squared norm.
    v=list(product(range(Q),repeat=2))
    for k in range(3):
        for (x,y),(a,b) in combinations(v,2):
            if ((x-a)**2+(y-b)**2)%Q==1:
                edges.add(tuple(sorted((ix(k,x,y),ix(k,a,b)))))
    assert len(edges)==3*726
    # Both cross branches, for each of the three ordered pairs k<l.
    for k,l in combinations(range(3),2):
        d=(A[l][0]-A[k][0],A[l][1]-A[k][1])
        assert (d[0]**2+d[1]**2)%Q==1
        for x,y in v:
            edges.add((ix(k,x,y),ix(l,x,y)))
            edges.add((ix(k,x,y),ix(l,x-7*d[0],y-7*d[1])))
    assert len(edges)==2904
    assert all(c[u]!=c[v] for u,v in edges)
    assert tuple(c[ix(k,*p)]for k,p in PORTS)==(0,0,1,1)
    print("All",len(edges),"residue edges proper, both designated pairs equal.")

if __name__=="__main__":audit()

