#!/usr/bin/env python3
"""Exact standalone replay; no discovery table, SAT solver or float required."""
from itertools import combinations
import json
from pathlib import Path

S, DX, DY, W, D = 10**6, -549121, 786705, 780412, 5
H = ((-390206,-312632),(158915,-474073),(390206,-312632),
     (390206,312632),(-158915,474073),(-390206,312632))

def sign_positive(a,b,num,den):
    """Sign of a + b sqrt(num / den), on positive den, nonnegative num."""
    if not b or not num: return a>0
    if not a: return b>0
    if a>0 and b>0: return True
    if a<0 and b<0: return False
    if a>0: return a*a*den>b*b*num
    return b*b*num>a*a*den

def parent_ok(z, tile):
    x,y,u,v,num,den = z
    k,n = tile
    x-=D*(2*k*W+n*DX)
    y-=D*n*DY
    for (a,b),(c,f) in zip(H,H[1:]+H[:1]):
        const=(c-a)*(y-2*D*b)-(f-b)*(x-2*D*a)
        root=(c-a)*v-(f-b)*u
        if not sign_positive(const,root,num,den): return False
    return True

def check_geometry(points,links):
    for x,y,U,V in points.values():
        assert V[1]%2==1 and U[1]%2==0
        z=(2*S*x,2*S*y,0,0,0,1)
        assert parent_ok(z,U) and parent_ok(z,V)
    for i,j,side,*middle in links.values():
        assert i<j
        x,y,_,_=points[i]; X,Y,_,_=points[j]
        a,b=X-x,Y-y
        n=a*a+b*b
        if side==0:
            assert n==D*D and not middle
            continue
        assert side in (-1,1) and 0<n<4*D*D and len(middle)==2
        U,V=middle
        assert U[1]%2==0 and V[1]%2==1
        # Midpoint plus/minus a perpendicular to the endpoint displacement.
        # Its two unit equations follow by squaring the orthogonal components:
        # n/(4 D²) + n/(4 D²) * ((4 D² - n)/n) = 1.
        z=S*(x+X),S*(y+Y),-side*S*b,side*S*a,4*D*D-n,n
        assert parent_ok(z,U) and parent_ok(z,V)

def canon(seq):
    names={}
    return tuple(names.setdefault(a,len(names)) for a in seq)

def groups(K):
    d,r,e=K
    def idx(i,j,l):
        q,v=divmod(j,e)
        return (i-r*q)%d+d*v+4*l
    res=[(s%d,(s%4)//d,s//4) for s in range(8)]
    A=tuple(idx(i+1,j,l) for i,j,l in res)
    B=tuple(idx(i,j+1,l) for i,j,l in res)
    sh=tuple(idx(i+5*l,j-l,1-l) for i,j,l in res)
    inv=tuple(idx(-i-5*l,-j+l,l) for i,j,l in res)
    gen=(A,B,sh,inv)
    for p in gen: assert set(p)==set(range(8))
    G={tuple(range(8))}
    todo=list(G)
    while todo:
        g=todo.pop()
        for p in gen:
            h=tuple(g[a] for a in p)
            if h not in G:
                G.add(h)
                todo.append(h)
    assert len(G)==16
    return G,A,idx

def partitions_exact_six():
    sites=set(range(8)); P=set()
    def inject(blocks):
        color=list(range(8))
        for B in blocks:
            q=min(B)
            for b in B: color[b]=q
        P.add(canon(color))
    for a,b,c in combinations(range(8),3):
        inject(((a,b,c),))
    for a,b,c,d in combinations(range(8),4):
        for z in (b,c,d):
            inject(((a,z),tuple({b,c,d}-{z})))
    assert len(P)==56+210 and all(len(set(p))==6 for p in P)
    return P

def step_ok(points, links, label, p, q, edge):
    i,j,side,*middle=links[edge]
    x,s=divmod(p,2);y,t=divmod(q,2)
    assert {x,y}=={i,j} and x!=y
    numerator=label(points[x][2+s])
    forbidden=label(points[y][2+(1-t)])
    if not side:
        assert numerator==forbidden
    else:
        # Both bridge offers are blocked under the source literal and
        # the complement of the target literal. No selector at its
        # private strict intermediate can satisfy that conjunction.
        assert all(label(t) in (numerator,forbidden) for t in middle)

def main():
    raw=json.loads(Path(__file__).with_name('parts-index-four-periods.cert.json').read_text())
    points={int(i):z for i,z in raw['locations'].items()}
    links={int(i):z for i,z in raw['links'].items()}
    check_geometry(points,links)
    cuts=partitions_exact_six()
    expected={(d,r,4//d) for d in (1,2,4) for r in range(d)}
    num=total=noA=0
    maximum=0
    for batch in raw['classes']:
        K=tuple(batch['K'])
        expected.remove(K)
        assert not batch['failed']
        group,A,idx=groups(K)
        def rename(L,g): return canon(L[a] for a in g)
        reps={min(rename(L,g) for g in group) for L in cuts}
        rest=set(reps)
        nA=sum(rename(L,A)!=L for L in reps)
        for name, paths in batch['reps']:
            L=tuple(map(int,name))
            rest.remove(L)
            assert len(paths)==2 and all(paths)
            def label(tile):
                k,n=tile
                l=n%2; j=(n+l)//2
                i=k-j-2*l
                return L[idx(i,j,l)]
            u=paths[0][0][0]
            assert paths[0][-1][1]==(u^1) and paths[1][0][0]==(u^1) and paths[1][-1][1]==u
            for P in paths:
                assert all(a[1]==b[0] for a,b in zip(P,P[1:]))
                for p,q,e in P: step_ok(points,links,label,p,q,e)
                total+=len(P)
                maximum=max(maximum,len(P))
            num+=1
        assert not rest
        print(f'{K}: {len(reps)} representatives, {nA} not A-rename-equivariant')
        noA+=nA
    assert not expected
    assert (num,noA,len(points),len(links))==(201,159,118,444)
    print(f'PASS: {num} exact compact contradictions; {total} implications, max path {maximum}; '
          f'{len(points)} rational endpoints and {len(links)} exact links.')

if __name__=='__main__':
    main()
