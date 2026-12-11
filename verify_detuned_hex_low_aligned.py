#!/usr/bin/env python3
"""Exact replay of the cap-corner arithmetic and primary-word census."""
from itertools import permutations

A=(0,1,2,3)
e,f,g=2,1,3

# Coordinates divided by 8, represented by (constant, coefficient of t).
P=(( (0,-8),(8,-8) ), ( (0,-8),(8,0) ),
   ( (8,-16),(0,0) ), ( (8,-16),(0,8) ))
p=((0,-7),(8,1))

def signed(stock,i,j,k):
    xy=P[k]
    if stock=="B":
        xy=((16-xy[0][0],-16-xy[0][1]),(-xy[1][0],-xy[1][1]))
    (a,b),(c,d)=xy
    x,y,z,w=a+16*i-p[0][0],b-p[0][1],c+16*j-p[1][0],d-p[1][1]
    return (x*x+x*z+z*z-256,2*x*y+x*w+y*z+2*z*w,y*y+y*w+w*w)

for S,i,j,n,h,L,H in (
    ("A",1,0,0,2,(0,-176,91),(192,-368,91)),
    ("A",-1,1,0,1,(0,-128,91),(0,0,3)),
    ("B",-1,0,0,1,(0,-208,43),(0,48,3)),
    ("B",0,0,0,1,(0,-128,43),(0,0,3)),
    ("B",0,1,3,0,(-64,-48,67),(0,80,43)),
):
    assert signed(S,i,j,n)==L and signed(S,i,j,h)==H

def normalized(B):
    representative=B
    for s in A:
        T=tuple((B[v^s]^s if B[v^s]<4 else B[v^s]) for v in A)
        representative=min(representative,T,tuple(9-h if h>=4 else h for h in T))
    return representative

words=[B for B in permutations(range(6),4)
       if max(B)>=4 and all(B[v]!=(v^f) for v in A) and B==normalized(B)]
tag=lambda B:"".join(map(str,B))
aligned=[tag(B) for B in words if sum(B[v]==v for v in A)>=2]
assert len(words)==26
assert aligned==["0124","0145","0243","0324","0425","0453"]

def corner_lists(B):
    D=[set(range(6))-{A[v^g],B[v^e]} for v in A]
    for w in A:
        if B[w]==A[w]:
            D[w^g].difference_update(B+(A[w^f],))
            D[w^e].difference_update(A+(B[w^f],))
    return D

def Cword(D):
    return tuple("".join(map(str,sorted(d))) for d in D)
assert {tag(B):Cword(corner_lists(B)) for B in words if tag(B) in aligned}=={
    "0124":("5","5","5","5"),
    "0145":("0125","0134","",""),
    "0243":("15","5","45","5"),
    "0324":("5","15","45","5"),
    "0425":("4","1","5","3"),
    "0453":("1","4","5","2"),
}

def closed_cycles(own,other,delta):
    answer=set()
    for v in A:
        w=v
        for _ in A:
            label=other[w^delta]
            if label not in own:
                break
            w=own.index(label)
            if w==v:
                answer.add(v)
                break
    return answer

B=(3,2,1,4)
D=corner_lists(B)
for own,other,delta,gain,ind in (
    (A,B,e,0,{2,3}),(A,B,0,e,{1,2}),
    (B,A,e,f,{0,1}),(B,A,0,g,{1,2}),
):
    assert closed_cycles(own,other,delta)==ind
    for v in ind:
        D[v^gain].discard(own[v])
assert Cword(D)==("045","05","045","45")
print("5 exact corner straddles; 26 primary words; 6 aligned cases; 3214 cycle table.")
