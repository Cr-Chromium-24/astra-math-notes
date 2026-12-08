#!/usr/bin/env python3
"""Independent, standard-library replay of the A,2B-equivariant obstruction.
Input: parts-odd-even-equivariant.cert in the same directory. No solver.
"""
from collections import Counter
from fractions import Fraction as Q
from functools import lru_cache
from itertools import combinations, product
from pathlib import Path

S=10**6
A,B=(780412,0),(231291,786705)
SHIFT=(Q(3670769,2),-Q(786705,2))
V=[(-390206,-312632),(158915,-474073),(390206,-312632),
   (390206,312632),(-158915,474073),(-390206,312632)]

def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sides(P):return list(zip(P,P[1:]+P[:1]))
def centre(i,j,l):
    return tuple(i*A[k]+j*B[k]+l*SHIFT[k] for k in (0,1))

def verify_cover():
    assert all(4*dot(p,p)<S*S for p in V)
    assert sum(det(a,b) for a,b in sides(V))==2*det(A,B)
    edges=sides(V)
    assert all(V[(i+3)%6]==tuple(-u for u in p) for i,p in enumerate(V))
    assert all(det(sub(b,a),sub(c,b))>0 for (a,b),(_,c) in zip(edges,edges[1:]+edges[:1]))
    P=[tuple(2*u for u in p) for p in V]
    ed=sides(P)
    for i,j in product(range(-1,2),repeat=2):
        if not(i or j):continue
        q=centre(i,j,0)
        assert any(det(sub(b,a),sub(q,a))<=0 for a,b in ed)
    # Optional check of the original 11-fold labels' unit clearance.
    hits=set()
    for i,j,l in product(range(-5,6),range(-3,4),range(-1,2)):
        if not(i or j or l) or (i+5*j)%11:continue
        q=centre(i,j,l)
        if dot(q,q)>4*S*S:continue
        assert any(det(sub(b,a),sub(q,a))<0 for a,b in ed)
        for a,b in ed:
            e,w=sub(b,a),sub(q,a);t,n=dot(e,w),dot(e,e)
            if t<=0:assert dot(w,w)>S*S
            elif t>=n:assert dot(sub(q,b),sub(q,b))>S*S
            else:assert det(e,w)**2>S*S*n
        hits.add((i,j,l))
    assert hits=={(0,0,-1),(5,-1,-1),(0,0,1),(-5,1,1)}
    print('Exact rational two-layer cover and original same-label clearance checked.')

def positive(a,b):
    if a>=0 and b>=0:return a>0 or b>0
    if a<=0 and b<=0:return False
    return (a*a>3*b*b) if a>0 else (a*a<3*b*b)

@lru_cache(maxsize=None)
def strict_parents(x,y,D,E):
    X=Q(S*(2*x+E*y),2*D)
    Y=0 if E else Q(S*y,D)
    Z=Q(S*y,2*D) if E else 0
    assert abs(Z)<3*S
    Y0=Y+Z*Q(1732051,10**6)
    # sqrt(3) approximation is used ONLY to propose nearby tile indices.
    # Tile half-diameter and |Y-Y0+Z sqrt(3)|<3 ensure j0 +/-1 suffice.
    # All accepted membership predicates use exact Q(sqrt(3)) signs.
    out=[]
    for l in (0,1):
        j0=(Y0-l*SHIFT[1])//B[1]
        selected=[]
        for j in range(j0-1,j0+2):
            i0=(X-j*B[0]-l*SHIFT[0])//A[0]
            for i in range(i0-1,i0+2):
                cx,cy=centre(i,j,l)
                for (a,b),(c,d) in sides(V):
                    JJ=(c-a)*(Y-cy-b)-(d-b)*(X-cx-a)
                    KK=(c-a)*Z
                    if not positive(JJ,KK):break
                else:selected.append((i,j))
        assert len(selected)==1,(x,y,D,E,selected)
        out.extend(selected)
    return tuple(out)

def partitions(seed,groups):
    if seed==4:
        yield tuple(tuple(g) for g in groups)
        return
    for i in range(len(groups)):
        groups[i].append(seed)
        yield from partitions(seed+1,groups)
        groups[i].pop()
    yield from partitions(seed+1,groups+[[seed]])

def choices(g,m,limit):
    for n in range(1,limit+1):
        for d in range(1,n+1):
            if n%d:continue
            a=n//d
            offsets=list(product(range(a),range(d)))
            for b in range(a):
                for Z in product(offsets,repeat=m-1):
                    yield ((g,a,b,d,0,0),)+tuple((g,a,b,d,x,y) for x,y in Z)

def expected():
    exp=set();by=Counter()
    for p in partitions(0,[]):
        def rec(g,rem,data):
            if g==len(p):
                m=tuple(data)
                assert m not in exp
                exp.add(m)
                by[tuple(sorted(map(len,p),reverse=True))]+=1
                return
            for block in choices(g,len(p[g]),rem-(len(p)-g-1)):
                _,a,_,d,_,_=block[0]
                nxt=data[:]
                for i,s in zip(p[g],block):nxt[i]=s
                rec(g+1,rem-a*d,nxt)
        rec(0,6,[None]*4)
    assert by=={(4,):3923,(3,1):4348,(2,2):2439,(2,1,1):1908,(1,1,1,1):83}
    assert len(exp)==12701
    return exp

def residue(x,y,k):
    a,b,d=k;q,r=divmod(y,d)
    return (x-q*b)%a,r

def B_extends(m):
    # B sends a seed of parity r to the other seed in that layer, followed
    # by a coarse (0,r) translation. A Z^2-equivariant color map between
    # two transitive orbits exists exactly with matching kernels and one
    # agreed quotient shift, here checked simultaneously at all four seeds.
    rule={}
    for z,(g,a,b,d,x,y) in enumerate(m):
        h,u,v,w,X,Y=m[z^1]
        if (a,b,d)!=(u,v,w):return False
        step=(h,*residue(X-x,Y-y+(z%2),(a,b,d)))
        if rule.setdefault(g,step)!=step:return False
    return len(set(step[0] for step in rule.values()))==len(rule)

def offered(P,m,s):
    C=[]
    for l,(i,j) in enumerate(P):
        q,r=divmod(j+s,2)
        g,a,b,d,x,y=m[2*l+r]
        C.append((g,*residue(i+x,q+y,(a,b,d))))
    return C

def replay():
    verify_cover()
    E=expected()
    canonical_B=sum(B_extends(m) for m in E)
    assert canonical_B==281
    counts=Counter();points=set();ct=0;longest=0;maxpoints=0;byB=Counter()
    allowed={(7,18,1,0),(7,18,1,1),(25,43,0,0),(91,130,1,0)}
    file=Path(__file__).with_name('parts-odd-even-equivariant.cert')
    for row in file.read_text().splitlines():
        w,p,s,t=row.split(':')
        D,R,L,H=map(int,w.split())
        assert (D,R,L,H) in allowed
        model=tuple(tuple(map(int,v)) for v in zip(*[iter(p.split())]*6))
        E.remove(model)
        byB[B_extends(model)]+=1
        seq=[]
        for ls in (s,t):
            P=[tuple(map(int,v.split(','))) for v in ls.split()]
            assert len(P)>=2
            for x,y,l in P:
                assert l in (0,1) and max(abs(x),abs(y))<=R
                points.add((D,L,H,x,y))
            for (x,y,l),(X,Y,r) in zip(P,P[1:]):
                u,v=X-x,Y-y
                assert u*u+v*v+L*u*v==D*D
                a=offered(strict_parents(x,y,D,L),model,H)
                b=offered(strict_parents(X,Y,D,L),model,H)
                assert a[l]==b[1-r]
            seq.append(P);ct+=len(P)-1;longest=max(longest,len(P)-1)
        p,q=seq
        assert p[-1]==q[0] and q[-1]==p[0] and p[0][:2]==p[-1][:2] and p[0][2]!=p[-1][2]
        maxpoints=max(maxpoints,len({z[:2] for Z in seq for z in Z}))
        counts[D,R,L,H]+=1
    assert not E and byB=={True:281,False:12420}
    print('Exactly 12,701 orbit-HNF models checked; 281 also extend to B, 12,420 do not.')
    print('Chart counts by (denominator,index radius,triangular,B-translation):',dict(sorted(counts.items())))
    print(f'All {ct} unit-distance implications verified; longest path {longest} edges, largest witness {maxpoints} points, {len(points)} distinct chart-point incidences.')

if __name__=='__main__':replay()

