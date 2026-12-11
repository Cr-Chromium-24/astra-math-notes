#!/usr/bin/env python3
"""Exact proof replay of the four B3450/C2541 paths; stdlib only."""
A,B,C=(0,1,2,3),(3,4,5,0),(2,5,4,1)
CUTS=(0,4,16,44,48,56,70)  # epsilon=N/280
PATHS=(
    (0,4, (
        (118,-57,"03","3"),
        (102,-47,"34",""),
        (86,-41,"14",""),
        (70,-35,"12",""),
        (60,-19,"12",""),
        (46,-5,"12",""),
        (30,5,"23",""),
        (14,15,"03","3"),
    )),
    (4,44, (
        (91,-30,"3",""),
        (75,-20,"34",""),
        (59,-14,"14",""),
        (43,-8,"01",""),
        (27,2,"0",""),
    )),
    (44,45, (
        (35,21,"5",""),
        (19,27,"25",""),
        (3,33,"23",""),
        (13,17,"3",""),
    )),
    (45,71, (
        (63,-2,"3",""),
        (47,8,"34",""),
        (31,14,"14",""),
        (15,20,"1",""),
    )),
)

def breaks():
    residues={a+10*r for a in (1,4) for r in range(7)}
    out={0,70}
    for r in residues:
        for n in (4*r,4*(2*r-70)):
            if 0<=n<=70:
                out.add(n)
    return tuple(sorted(out))

def q(x,y):
    return x*x+x*y+y*y

def raw(i,j,N):
    x,y=8*(10*i+1),8*(10*j+3)
    out=set()
    for (a,b),word in zip(((0,0),(560+2*N,0),(280+N,560)),(A,B,C)):
        u,v=(x-a+560)//1120,(y-b+560)//1120
        r,s=x-a-1120*u,y-b-1120*v
        assert abs(r)<560 and abs(s)<560
        h=max(abs(r),abs(s),abs(r+s))
        assert h!=560
        if h<560:
            out.add(word[2*(u%2)+(v%2)])
    return out

def locked_K(i,j,N):
    # Given the proved K g-cycle rule, check its two actual chart indices.
    x,y=8*(10*i+1),8*(10*j+3)
    if (i,j)==(118,-57):
        [x,y]=[560+2*N-x,-y]           # reflected (A,B exchanged)
        x,y=x+16*560,y-8*560           # relative center (-16,8)
    else:
        assert (i,j)==(14,15)
        x,y=x-2*560,y-2*560            # relative center (2,2)
    return x>2*N and y>0 and x+y<280+N

assert breaks()==CUTS
assert all((a+b)%2==0 for a,b in zip(CUTS,CUTS[1:]))
runs=sorted(CUTS+tuple((a+b)//2 for a,b in zip(CUTS,CUTS[1:])))
assert len(runs)==13
for N in runs:
    lo,hi,P=next(m for m in PATHS if m[0]<=N<m[1])
    prev=None
    for k,(i,j,off,inside) in enumerate(P):
        D=raw(i,j,N)
        assert D==set(map(int,off)), (N,k,i,j,D,off)
        if inside:
            assert inside=="3" and locked_K(i,j,N) and 3 in D
            D={3}
        if prev is not None:
            a,b=P[k-1][:2]
            assert q(i-a,j-b)==196
            D.remove(prev)
        if k+1<len(P):
            assert len(D)==1, (N,k,i,j,D)
            prev=next(iter(D))
        else:
            assert not D

def post_gates(B,D):
    out=[set(map(int,d)) for d in D]
    for v in range(4):
        if B[v]==A[v^3]:
            out[v].difference_update((B[v^3],B[v^1]))
            out[v^2].difference_update((A[v],A[v^2]))
    return tuple("".join(map(str,sorted(d))) for d in out)

assert post_gates((3,4,1,5),("0245","0134","0245","1235"))==("","0134","","1235")
assert post_gates((3,2,4,5),("05","14","05","14"))==("0","1","5","4")
assert post_gates((3,4,5,0),("24","15","24","15"))==("2","5","4","1")
print("13 exact parameter checks; four B3450 paths with max eight sites; final gate domains.")
