#!/usr/bin/env python3
"""Pure-integer replay for the two detuned-transverse shadow probes.

Place alongside verify_detuned_hex_low_aligned.py, then run this file.
"""
from verify_detuned_hex_low_aligned import (
    A, e, f, g, words, tag, aligned, corner_lists, Cword, closed_cycles,
)

def polynomial(S,i,j,k,scale,P):
    xy=(((0,-1),(1,-1)),((0,-1),(1,0)),
        ((1,-2),(0,0)),((1,-2),(0,1)))[k]
    (a,b),(c,d)=xy
    if S=="B":
        a,b,c,d=2-a,-2-b,-c,-d
    (x0,x1),(y0,y1)=P
    x,u=(a+2*i)*scale-x0,b*scale-x1
    y,v=(c+2*j)*scale-y0,d*scale-y1
    return (x*x+x*y+y*y-4*scale**2,2*x*u+x*v+y*u+2*y*v,u*u+u*v+v*v)

for S,i,j,k,l,L,H in (
    ("A",1,0,0,3,(0,-176,67),(192,-328,91)),
    ("A",-1,1,0,1,(0,-80,67),(0,48,3)),
    ("A",0,1,0,1,(0,-256,67),(0,0,3)),
    ("B",-1,0,0,1,(0,-256,67),(0,0,3)),
    ("B",0,1,1,0,(0,-48,3),(0,80,67)),
):
    P=((0,-6),(8,-1))
    assert polynomial(S,i,j,k,8,P)==L and polynomial(S,i,j,l,8,P)==H
for i,j,k,l,L,H in (
    (-1,1,2,1,(-23356,26400,40000),(12444,23200,10000)),
    (0,1,0,1,(6044,-59400,30000),(6044,-16800,10000)),
):
    P=((30,0),(72,0))
    assert polynomial("A",i,j,k,100,P)==L and polynomial("A",i,j,l,100,P)==H

def lists(B):
    D=corner_lists(B)
    for own,other,delta,gain in ((A,B,e,0),(A,B,0,e),(B,A,e,f),(B,A,0,g)):
        for v in closed_cycles(own,other,delta):
            D[v^gain].discard(own[v])
    for w in A:
        if B[w^e]==A[w]:
            D[w].difference_update(A+(B[w^f],))
            D[w^g].difference_update(B+(A[w^g],))
        if B[w]==A[w^g]:
            D[w].discard(A[w^f])
            D[w^e].discard(B[w^e])
    return D

table="""
0214 45 35 45 35
0241 0125 45 5 35
0245 0125 134 45 3
0314 25 0135 45 5
0341 25 45 5 5
0345 12 0134 45 -
0415 245 0134 5 23
0451 0124 45 - 23
2304 5 5 5 5
2314 5 05 5 45
2345 1 0 4 5
2405 5 3 4 1
2410 45 35 45 35
2415 045 03 4 1235
2450 0124 3 45 135
2451 0124 - - 1235
3214 045 5 045 5
3245 05 14 05 14
3415 0245 0134 0245 1235
3450 24 15 24 15
"""
expected={}
for line in table.strip().splitlines():
    w,*values=line.split()
    expected[w]=tuple(s.replace("-","") for s in values)
assert {tag(B):Cword(lists(B)) for B in words if tag(B) not in aligned}==expected

def veto(D):
    singles=[next(iter(s)) for s in D if len(s)==1]
    return not all(D) or len(set(singles))<len(singles) or len(set.union(*D))<=3

assert [tag(B) for B in words if tag(B) not in aligned and veto(lists(B))]==[
    "0214","0341","0345","0451","2304","2314","2410","2451","3214",
]
print("7 exact further straddles; 20 remaining table rows; 9 domain vetoes incl. previous 3214.")
