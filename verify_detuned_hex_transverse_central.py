#!/usr/bin/env python3
"""Independent exact arithmetic replay; no polygon finder or solver."""
from fractions import Fraction as F
from itertools import permutations, product

LO, HI = F(7, 10), F(1)

def q(v):
    x, y = v
    return x*x+x*y+y*y

def sub(a,b): return (a[0]-b[0],a[1]-b[1])
def add(a,b): return (a[0]+b[0],a[1]+b[1])
def parity(i,j): return 2*(i%2)+(j%2)

def regions(e):
    a=(1+e)/2
    p=((a-1,a),(a-1,1),(e,0),(e,a-e))
    bb=tuple(sub((1+e,0),v) for v in p)
    return dict(P=p,B=bb,L=((0,1),(e,1),(e,1-e)),
                R=((1,1),(1+e,1),(1,1+e)))

def eqquad(fn,coeff):
    a,b,c=map(F,coeff)
    for x in (F(-1),F(0),F(1)):
        assert fn(x)==a*x*x+b*x+c

near1=(F(3,4),F(3,2),F(-9,4))
far1=(F(3,4),3,F(-3,4))
cap_checks=(
    ("L",(0,-2),(0,0),near1,(1,2),far1),
    ("L",(-2,0),(0,0),near1,(3,0),far1),
    ("L",(-2,2),(1,0),(F(1,4),F(1,2),F(-3,4)),
                  (0,0),(F(3,4),F(-3,2),F(3,4))),
    ("B",(0,2),(3,3),(1,0,-1),(0,0),(1,-4,3)),
)
for H,shift,ne,poly_ne,fa,poly_fa in cap_checks:
    for (i,j),poly in ((ne,poly_ne),(fa,poly_fa)):
        def signed(e):
            W=regions(e)
            return q(sub(add(W[H][j],shift),W["P"][i]))-4
        eqquad(signed,poly)

# These are actual tile IDs, not hue labels. Also check excluded sites
# have one separating hex inequality strictly outside at both endpoints.
p=(F(5,16),F(1,16)); qpt=add(p,(0,2)); r=add(p,(2,0))
probes=(p,qpt,r)

def vals(e,z,stock,i,j):
    a=(1+e)/2
    c=add(((0,0),(1+e,0),(a,1))[stock],(2*i,2*j))
    u,v=sub(z,c)
    return (u,-u,v,-v,u+v,-u-v)

def episode(z):
    found=[]
    for stock,i,j in product(range(3),range(-2,3),range(-2,3)):
        h0,h1=vals(LO,z,stock,i,j),vals(HI,z,stock,i,j)
        if any(a>1 and b>1 for a,b in zip(h0,h1)): continue
        assert max(*h0,*h1)<1
        found.append((stock,i,j))
    return tuple(found)

raw=list(map(episode,probes))
assert raw==[((0,0,0),(1,-1,0)),((0,0,1),(1,-1,1)),
             ((0,1,0),(1,0,0))]
assert q(sub(qpt,p))==4

NF=(1024,-5376,3260)
FF=(1024,2368,-2052)
MF=(1024,-4800,1532)
GF=(768,-3648,2940)
# target index, prototype, shift, actual singleton tile (stock,i,j),
# near vertex and coefficients, far vertex and coefficients.
donors=(
    (1,"R",(0,2),(2,0,1),0,(0,0,-2052),1,FF),
    (1,"L",(-2,4),(2,-1,2),2,NF,0,(0,0,3260)),
    (2,"R",(2,0),(2,1,0),0,(0,0,-2052),1,FF),
    (2,"L",(0,2),(2,0,1),2,NF,0,(0,0,3260)),
    (1,"P",(-2,2),(0,-1,1),2,MF,0,GF),
    (0,"L",(-2,2),(2,-1,1),2,NF,0,(0,0,3260)),
)

def signall(poly,negative):
    a,b,c=map(F,poly)
    xs=[LO,HI]
    if a and LO< -b/(2*a)< HI: xs.append(-b/(2*a))
    assert all((a*x*x+b*x+c)*(-1 if negative else 1)>0 for x in xs)

for t,H,shift,_,i,PN,j,PF in donors:
    for v,coeff,negative in ((i,PN,True),(j,PF,False)):
        def pol(e):
            return 1024*(q(sub(add(regions(e)[H][v],shift),probes[t]))-4)
        eqquad(pol,coeff)
        signall(coeff,negative)

# Find, purely combinatorially, all possible normalized two-shared rows.
A=(0,1,2,3); U=set(range(6))
rows=set()
for B in permutations(range(6),4):
    S={h for h in A if h in B}
    if len(S)!=2 or any(B[v^1]==v for v in range(4)): continue
    T={v for v in range(4) if B[v] in S}
    if {v^1 for v in T}!=set(A)-S: continue
    C=tuple(B[v^1] if v in S else v for v in range(4))
    rows.add((B,C))
assert len(rows)==24

# Select the representative with S={0,g} and first B-exclusive entry 4.
reps=set()
for B,C in rows:
    S={h for h in A if h in B}
    for t in S:
        b=tuple((h^t if h<4 else h) for h in (B[v^t] for v in range(4)))
        c=tuple((h^t if h<4 else h) for h in (C[v^t] for v in range(4)))
        if next(h for h in b if h>=4)==5:
            b=tuple((9-h if h>=4 else h) for h in b)
            c=tuple((9-h if h>=4 else h) for h in c)
        reps.add(("".join(map(str,b)),"".join(map(str,c))))
expected={
    ("0425","4153"),("2405","4153"),("4501","5423"),
    ("4510","5423"),("0453","4125"),("3450","4125"),
}
assert reps==expected

for B,C in reps:
    W=(A,tuple(map(int,B)),tuple(map(int,C)))
    hue=lambda tile: W[tile[0]][parity(*tile[1:])]
    options=[{hue(tile) for tile in R} for R in raw]
    for k,_,_,tile,*_ in donors:
        options[k].discard(hue(tile))
    if B=="3450": assert options[0]==options[1]=={0}
    else: assert any(not R for R in options)
print("Exact replay: 4 gain straddles, 3 strict probes, 6 donor pairs; 24 rows / 6 reps, all excluded.")
