#!/usr/bin/env python3
"""Exact static replay for low B0241, with arbitrary C parity 0 (never offered)."""
A,B,C=(0,1,2,3),(0,2,4,1),(None,4,5,3)
CUTS=(0,4,16,44,48,56,70)  # epsilon=N/280
MOTIFS = (
    (16, (
        (-49,68,"2","2",()),
        (-91,82,"4","4",()),
        (-87,104,"1","1",()),
        (-65,78,"23","3",(0,)),
        (-75,76,"34","3",(1,)),
        (-97,98,"13","3",(2,)),
        (-91,108,"34","4",(5,)),
        (-75,72,"234","2",(1,3)),
        (-69,82,"23","3",(7,)),
        (-75,98,"234","2",(6,8)),
        (-65,82,"234","4",(4,9)),
        (-49,72,"234","2",(3,10)),
        (-39,56,"24","4",(11,)),
        (-23,46,"24","2",(12,)),
        (-13,30,"24","4",(13,)),
        (3,20,"24","2",(14,)),
        (13,4,"2","",(15,)),
    )),
    (56, (
        (-35,53,"4","4",()),
        (-35,49,"3","3",()),
        (-19,43,"234","2",(0,1)),
        (-9,27,"24","4",(2,)),
        (7,21,"4","",(3,)),
    )),
    (70, (
        (-7,22,"3","3",()),
        (49,22,"3","3",()),
        (49,26,"4","4",()),
        (65,16,"234","2",(1,2)),
        (71,0,"02","0",(3,)),
        (61,-6,"04","4",(4,)),
        (45,0,"24","2",(5,)),
        (39,16,"234","4",(1,6)),
        (23,26,"04","0",(7,)),
        (9,26,"02","2",(8,)),
        (9,12,"23","",(0,9)),
    )),
)

def raw(i,j,N):
    # Fine-coordinate denominator 560, epsilon numerator 2N.
    x,y=8*(10*i+1),8*(10*j+3)
    out=set()
    for (a,b),colors in zip(((0,0),(560+2*N,0),(280+N,560)),(A,B,C)):
        u,v=(x-a+560)//1120,(y-b+560)//1120
        r,s=x-a-1120*u,y-b-1120*v
        assert abs(r)<560 and abs(s)<560, (i,j,N,a,b)
        w=max(abs(r),abs(s),abs(r+s))
        assert w!=560, (i,j,N,a,b)
        if w<560:
            h=colors[2*(u%2)+(v%2)]
            assert h is not None, (i,j,N,u,v,"variable C parity zero")
            out.add(h)
    return out

def possible_breaks():
    residues = {a+10*r for a in (1,4) for r in range(7)}
    out={0,70}
    for r in residues:
        for n in (4*r,4*(2*r-70)):
            if 0<=n<=70:
                out.add(n)
    return tuple(sorted(out))

def q(x,y):
    return x*x+x*y+y*y

assert possible_breaks()==CUTS
assert all((a+b)%2==0 for a,b in zip(CUTS,CUTS[1:]))
runs=sorted(CUTS+tuple((a+b)//2 for a,b in zip(CUTS,CUTS[1:])))
assert len(runs)==13
for N in runs:
    U,V=next(m for m in MOTIFS if N<=m[0])
    out=[]
    for k,(i,j,g,h,pre) in enumerate(V):
        raw_list=raw(i,j,N)
        assert raw_list==set(map(int,g)), (N,k,i,j,raw_list,g)
        for a in pre:
            assert a<k and len(out[a])==1
            x,y=V[a][:2]
            assert q(i-x,j-y)==196
            raw_list.remove(next(iter(out[a])))
        assert raw_list==set(map(int,h))
        out.append(raw_list)
    assert all(len(x)==1 for x in out[:-1])
    assert not out[-1]
print("13 exact parameter checks; 17-, 5-, 11-site motifs; no variable C parity-zero offer.")
