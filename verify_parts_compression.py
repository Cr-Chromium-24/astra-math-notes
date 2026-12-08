#!/usr/bin/env python3
"""Independent arithmetic checker, no geometry or 2SAT solver dependency."""
from fractions import Fraction as Q
from itertools import combinations
from pathlib import Path
from functools import lru_cache

S = 10**6
A, B = (780412, 0), (231291, 786705)
SHIFT = (Q(18353845,10), -Q(786705,2))
K = -158915
V = [(-390206,-312632),(-K,-474073),(390206,-312632),
     (390206,312632),(K,474073),(-390206,312632)]

def cross(a,b): return a[0]*b[1]-a[1]*b[0]
def sub(a,b): return a[0]-b[0],a[1]-b[1]
def ip(a,b): return a[0]*b[0]+a[1]*b[1]
def verify_cover():
    # Two opposite copies of each vertex, strictly inside radius 1/2.
    assert all(4*ip(u,u)<S*S for u in V)
    assert sum(cross(u,V[(i+1)%6]) for i,u in enumerate(V))==2*cross(A,B)
    assert all(V[(i+3)%6]==(-u[0],-u[1]) for i,u in enumerate(V))
    assert all(cross(sub(V[(i+1)%6],u),sub(V[(i+2)%6],V[(i+1)%6]))>0 for i,u in enumerate(V))
    vv=[(2*x,2*y) for x,y in V]; sides=list(zip(vv,vv[1:]+vv[:1]))
    def centre(i,j,l): return i*A[0]+j*B[0]+l*SHIFT[0], j*B[1]+l*SHIFT[1]
    # A lens of two interiors can occur only for a displacement <1;
    # its vertical component then implies |j|<=1 and horizontal |i|<=1.
    for i in range(-1,2):
        for j in range(-1,2):
            if i or j:
                z=centre(i,j,0)
                assert any(cross(sub(b,a),sub(z,a))<=0 for a,b in sides)
    # If |translate|>2, radius .5 already separates the two tiles by >1.
    # Otherwise |j|<=3 and |i|<=5 from the vertical/horizontal components.
    near=[]
    for i in range(-5,6):
        for j in range(-3,4):
            if (i+5*j)%11==0:
                for l in (-1,0,1):
                    if not(i or j or l): continue
                    z=centre(i,j,l)
                    if ip(z,z)>4*S*S: continue
                    assert any(cross(sub(b,a),sub(z,a))<0 for a,b in sides)
                    for a,b in sides:
                        w,e=sub(z,a),sub(b,a); p,ee=ip(w,e),ip(e,e)
                        if p<=0: assert ip(w,w)>S*S
                        elif p>=ee: assert ip(sub(z,b),sub(z,b))>S*S
                        else: assert cross(e,w)**2>S*S*ee
                    near.append((i,j,l))
    assert set(near)=={(0,0,-1),(5,-1,-1),(-5,1,1),(0,0,1)}
    print('Exact two-layer cover: disjoint interiors, determinant area, strict same-label clearance.',flush=True)

def matchings(xs):
    if not xs:
        yield ()
        return
    a, *rest = xs
    for i,b in enumerate(rest):
        for M in matchings(rest[:i]+rest[i+1:]):
            yield ((a,b),)+M

def orbitkey(M):
    flip = tuple(sorted(tuple(sorted(((-a)%11,(-b)%11))) for a,b in M))
    return min(M,flip)

def azsgn(a,b):
    """Sign of a+b sqrt(3), without approximating sqrt(3)."""
    if a == 0: return (b > 0)-(b < 0)
    if a < 0: return -azsgn(-a,-b)
    if b >= 0: return 1
    return (a*a > 3*b*b)-(a*a < 3*b*b)

@lru_cache(maxsize=None)
def labels(x,y,D,eisenstein):
    if eisenstein: px,py,qy = Q((2*x+y)*S,2*D),0,Q(y*S,2*D)
    else: px,py,qy = Q(x*S,D),Q(y*S,D),0
    out = []
    for layer in range(2):
        hits=[]
        # Candidate enumeration only: this approximation is <3 coordinate units
        # off at all witness heights. Membership below uses certified signs.
        ay = py+qy*Q(1732051,10**6)-layer*SHIFT[1]
        assert abs(qy)<3*S
        j0 = ay//B[1]
        for j in range(j0-1,j0+2):
            i0 = (px-j*B[0]-layer*SHIFT[0])//A[0]
            for i in range(i0-1,i0+2):
                cx = i*A[0]+j*B[0]+layer*SHIFT[0]
                cy = j*B[1]+layer*SHIFT[1]
                if abs(px-cx) >= S/2: continue
                if azsgn(py-cy+S/2,qy)<=0 or azsgn(py-cy-S/2,qy)>=0: continue
                for k in range(6):
                    u,v=V[k]; U,T=V[(k+1)%6]
                    a=(U-u)*(py-cy-v)-(T-v)*(px-cx-u)
                    b=(U-u)*qy
                    if azsgn(a,b)<=0:break
                else:hits.append((i+5*j)%11)
        assert len(hits)==1, (x,y,D,eisenstein,layer,hits)
        out.extend(hits)
    assert len(set(out))==2
    return set(out)

def canonical(A):
    def reroot(r,f):
        ren={}
        return tuple(ren.setdefault(A[(r+f*i)%11], len(ren)) for i in range(11))
    return min(reroot(r,f) for r in range(11) for f in (-1,1))

def roots(s,k):
    n=len(s)
    if k+(11-n)<6: return
    if n==11:
        if k==6: yield s
        return
    for i in range(min(k+1,6)):
        yield from roots(s+(i,),max(k,i+1))

def all_orbits():
    unseen=set(roots((),0)); print('Exactly-six partitions:',len(unseen),flush=True)
    out=set()
    while unseen:
        A=next(iter(unseen)); group=set()
        for r in range(11):
            for f in (-1,1):
                ren={}
                group.add(tuple(ren.setdefault(A[(r+f*i)%11],len(ren)) for i in range(11)))
        out.add(min(group)); unseen.difference_update(group)
    return out

def replay(path):
    seen=set();use={};steps=0;longest=0;least=None;most=0;largest_n=0
    for line in path.read_text().splitlines():
        param,m,*chains=line.split(':')
        D,E=map(int,param.split()); assert (D,E) in [(13,0),(7,1),(25,0)]
        M=tuple(tuple(map(int,e.split('-'))) for e in m.split())
        rep=list(range(11))
        for a,b in M:
            assert 0<=a<b<11
            rep=[rep[a] if x==rep[b] else x for x in rep]
        assert len(set(rep))==6
        assert set(M)=={(a,b) for a,b in combinations(range(11),2) if rep[a]==rep[b]}
        C=canonical(rep); assert C not in seen
        seen.add(C); use[D,E]=use.get((D,E),0)+1
        pathlist=[]
        assert len(chains)==2
        for chain in chains:
            arr=[tuple(map(int,v.split(','))) for v in chain.split()]; assert len(arr)>=2
            for x,y,a in arr: assert a in labels(x,y,D,E)
            for (x,y,a),(X,Y,b) in zip(arr,arr[1:]):
                i,j=X-x,Y-y; assert i*i+j*j+(i*j if E else 0)==D*D
                c,=labels(X,Y,D,E)-{b}
                assert rep[a]==rep[c]
            pathlist.append(arr)
            steps+=len(arr)-1; longest=max(longest,len(arr)-1)
        X,Y,a=pathlist[0][0];U,V,b=pathlist[0][-1]
        assert (X,Y)==(U,V) and (X,Y,b)==pathlist[1][0] and (X,Y,a)==pathlist[1][-1] and a!=b
        n=len({(x,y) for arr in pathlist for x,y,a in arr})
        nsteps=sum(len(arr)-1 for arr in pathlist); most=max(most,nsteps);largest_n=max(largest_n,n)
        if least is None or (n,nsteps)<least[:2]: least=(n,nsteps,line)
    print(f'{len(seen)} orbits checked; stages={use}; {steps} total constraints; longest chain {longest};',flush=True)
    print(f'max witness: up to {largest_n} points or {most} edges. Shortest witness: {least}',flush=True)
    return seen

P=Path(__file__).resolve().parent
verify_cover()
E=replay(P/'parts_all.cert')
assert E==all_orbits()
print(f'All {len(E)} exactly-six compression orbits independently excluded.')

