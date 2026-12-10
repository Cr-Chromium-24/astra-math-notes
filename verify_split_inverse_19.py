#!/usr/bin/env python3
"""Generate an H19 six-color CNF or replay its coloring independently."""
from pathlib import Path
import sys

P=19
K=6

def var(x,y,c):
    return K*(P*x+y)+c+1

def generate():
    us=tuple((x,pow(x,-1,P)) for x in range(1,P))
    edges=tuple((x,y,(x+a)%P,(y+b)%P) for x in range(P)
                for y in range(P) for a,b in us
                if (x,y)<((x+a)%P,(y+b)%P))
    assert len(edges)==3249
    print("p cnf",P*P*K,P*P*16+len(edges)*K+3)
    for x in range(P):
        for y in range(P):
            print(*(var(x,y,c) for c in range(K)),0)
            for c in range(K):
                for d in range(c+1,K):
                    print(-var(x,y,c),-var(x,y,d),0)
    for x,y,u,v in edges:
        for c in range(K):
            print(-var(x,y,c),-var(u,v,c),0)
    pins=((0,0),(1,1),(12,8))
    assert all(((a-x)*(b-y))%P==1 for i,(x,y) in enumerate(pins) for a,b in pins[:i])
    for c,(x,y) in enumerate(pins):
        print(var(x,y,c),0)

def replay(path):
    rows=Path(path).read_text().split()
    assert len(rows)==P and all(len(r)==P and set(r)<=set("012345") for r in rows)
    E=0
    for x in range(P):
        for y in range(P):
            for u in range(x,P):
                for v in range(P):
                    if (x,y)<(u,v) and (x-u)*(y-v)%P==1:
                        assert rows[x][y]!=rows[u][v]
                        E+=1
    assert E==3249
    print("PASS independent pairwise check:",P*P,"vertices,",E,"edges,",len(set(''.join(rows))),"colors")

if __name__=="__main__":
    if sys.argv[1:]:
        replay(sys.argv[1])
    else:
        generate()
