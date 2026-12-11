#!/usr/bin/env python3
"""Replay the four static B2405/C5341 unit motifs. Python stdlib only."""

A, B, C = (0,1,2,3), (2,4,0,5), (5,3,4,1)
CUTS = (0,4,16,44,48,56,70)  # epsilon = N/280
MOTIFS = (
    (16, ((17,0,"02"),(1,6,"25"),(-13,20,"15"),(3,14,"14"),
          (19,8,"34"),(29,-8,"34"),(45,-18,"34"),(31,-4,"03"),(15,6,"04")),
     ((0,1),(1,2),(2,3),(3,4),(4,5),(5,6),(6,7),(7,8),(5,8)),
     (2,5,1,4,3,4,3,0), True),
    (44, ((-35,35,"4"),(-25,19,"34"),(-9,13,"35"),(7,7,"5")),
     ((0,1),(1,2),(2,3)), (4,3,5), False),
    (56, ((-41,48,"1"),(-25,42,"14"),(-9,36,"34"),(1,20,"3")),
     ((0,1),(1,2),(2,3)), (1,4,3), False),
    (70, ((15,20,"1"),(31,14,"14"),(21,8,"4")),
     ((0,1),(1,2)), (1,4), False),
)

def possible_breaks():
    # Express x or x+y mod 1 with denominator 70; epsilon with denominator 280.
    residues = {a+10*r for a in (1,4) for r in range(7)}
    out = {0,70}
    for r in residues:
        if 0 <= 4*r <= 70:
            out.add(4*r)
        if 0 <= 4*(2*r-70) <= 70:
            out.add(4*(2*r-70))
    return tuple(sorted(out))

def q(x,y):
    return x*x+x*y+y*y

def raw(i,j,N):
    # Fine-coordinate denominator 560, so epsilon has numerator 2N.
    x, y = 8*(10*i+1), 8*(10*j+3)
    ret = set()
    for (a,b), colors in zip(((0,0),(560+2*N,0),(280+N,560)), (A,B,C)):
        u, v = (x-a+560)//1120, (y-b+560)//1120
        r, s = x-a-1120*u, y-b-1120*v
        assert abs(r)<560 and abs(s)<560, (i,j,N,a,b)
        z = max(abs(r),abs(s),abs(r+s))
        assert z != 560, (i,j,N,a,b)
        if z < 560:
            ret.add(colors[2*(u%2)+(v%2)])
    return ret

assert possible_breaks() == CUTS
runs = sorted(CUTS + tuple((a+b)//2 for a,b in zip(CUTS,CUTS[1:])))
assert all((a+b)%2==0 for a,b in zip(CUTS,CUTS[1:]))
assert len(runs)==13
for N in runs:
    upper, sites, edges, forced, has_seed = next(m for m in MOTIFS if N<=m[0])
    L=[]
    for i,j,expected in sites:
        colors=raw(i,j,N)
        assert colors==set(map(int,expected)), (N,i,j,colors,expected)
        L.append(colors)
    if has_seed:
        i,j,_=sites[0]
        a,b=8*(10*i+1)-1120,8*(10*j+3)
        assert b>0 and a>2*N and a+b<280+N and L[0]=={0,2}
        L[0]={2}  # The proven K+(2,0) rigidity, not a discretionary assignment.
    for a,b in edges:
        assert 0<=a<b<len(sites)
        x,y=sites[a][:2]
        u,v=sites[b][:2]
        assert q(x-u,y-v)==196
    for i,h in enumerate(forced):
        assert L[i]=={h}
        for a,b in edges:
            if a==i:
                assert h in L[b]
                L[b].remove(h)
    assert len(forced)+1==len(L) and L[-1]==set()
print("13 parameter checks passed; four actual motifs; maximum nine sites.")
