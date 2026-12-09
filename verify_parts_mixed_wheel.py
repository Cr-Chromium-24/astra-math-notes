#!/usr/bin/env python3
"""Verify the strict mixed-wheel cut and independence from the earlier local atlases."""
from fractions import Fraction as F
from itertools import combinations, product
from verify_parts_same_palette_ports import (
    S, A, B, H, SHIFT, PAIRS, add, cross, sub, mul, T, edges, prototypes
)

def sign(x,y):
    """Sign of x+y*sqrt(3), exact over rational coefficients."""
    if x==0:return (y>0)-(y<0)
    if y==0 or x*y>0:return (x>0)-(x<0)
    r=x*x-3*y*y
    return ((r>0)-(r<0))*((x>0)-(x<0))

def parent(p,t):
    # p = (rational x, rational y constant, coefficient of sqrt(3)),
    # in ordinary coordinates, t = (original i,j,actual layer).
    x,y,z=p
    i,j,l=t
    a,b=add(T(i,j),mul(SHIFT,l))
    for v,w in edges(H):
        e=sub(w,v)
        if sign(cross(e,(S*x-a-v[0],S*y-b-v[1])), e[0]*S*z)<=0:
            return False
    return True

def unit(p,q):
    x,y,z=sub(p[:2],q[:2])+(p[2]-q[2],)
    return x*x+y*y+3*z*z==1 and 2*y*z==0

Z=(F(0),F(1,25),F(0))
HALF=F(1,2)
RIM=[(1,0,0),(HALF,0,HALF),(-HALF,0,HALF),
     (-1,0,0),(-HALF,0,-HALF),(HALF,0,-HALF)]
W=[Z]+[tuple(a+b for a,b in zip(Z,u)) for u in RIM]
PARENTS=[
    ((0,0,0),(-3,1,1)), ((1,0,0),(-1,0,1)),
    ((0,1,0),(-2,2,1)), ((-1,1,0),(-4,2,1)),
    ((-1,0,0),(-4,1,1)), ((0,-1,0),(-3,-1,1)),
    ((1,-1,0),(-1,-1,1))
]
LISTS=[(0,1),(0,2),(2,3),(0,3),(1,2),(2,3),(1,3)]
BITS=(0,0,0,0,1,0,1)

def test_wheel():
    M={(i,j,l) for pair in PARENTS for i,j,l in pair}
    assert len(M)==14
    assert all(parent(p,t) for p,pair in zip(W,PARENTS) for t in pair)
    E={ij for ij in combinations(range(7),2) if unit(W[ij[0]],W[ij[1]])}
    assert E=={(0,i) for i in range(1,7)}|{(i,i+1)for i in range(1,6)}|{(1,6)}
    assert all(set(LISTS[i])!=set(LISTS[j]) for i,j in E)
    def sat(V,D):
        return any(all(z[i]!=z[j] for i,j in D if i in V and j in V)
                   for z in product(*LISTS))
    assert not sat(set(range(7)),E)
    assert all(sat(set(range(7))-{i},E)for i in range(7))
    F={ij for ij in E if set(LISTS[ij[0]])&set(LISTS[ij[1]])}
    assert len(F)==8 and all(sat(set(range(7)),F-{e})for e in F)
    print('Wheel: 7 strict points, 14 distinct actual parents, all 12 unit edges exact.')
    return M

def gauge(t):
    i,j,l=t
    return ((4,0),(5,1))[l][(i+j)%2]

def test_completion(M):
    override={t:LISTS[v][l^BITS[v]]
              for v,pair in enumerate(PARENTS) for l,t in enumerate(pair)}
    def col(t):
        return override[t] if t in override else gauge(t)
    # All physical opposite-layer overlaps incident to a changed tile.
    touched=set()
    for i,j,l in M:
        for a,b in PAIRS:
            touched.add(((i,j,0),(i+a,j+b,1)) if l==0 else
                        ((i-a,j-b,0),(i,j,1)))
    assert len(touched)==44 and all(col(p)!=col(q)for p,q in touched)
    # Both layer orders of the 13-tile no-good. For every untouched shift
    # the baseline alternates across every proposed equality, so it suffices
    # to check the finite list of shifts containing at least one override.
    C=((-3,1),(-2,1),(-2,2),(-1,2))
    G=[e for i,j in C for e in [((i,j,0),(i,j-1,0)),((i-2,j,1),(i-3,j,1))]]
    def sw(t):
        i,j,l=t
        return i+5*l,j-l,1-l
    tests=0
    for pat in (G,[(sw(p),sw(q))for p,q in G]):
        shifts={(i-a,j-b)for i,j,l in M for p,q in pat for a,b,h in (p,q) if l==h}
        tests+=len(shifts)
        def tr(t,a,b):
            i,j,l=t
            return i+a,j+b,l
        for a,b in shifts:
            assert not all(col(tr(p,a,b))==col(tr(q,a,b))for p,q in pat)
    assert tests==59
    # This completion does fail repeated-palette ports: a remote strict triangle
    # offers {4,5} throughout.
    d=mul(T(10,0),F(1,S))
    tri=[(d[0],F(2,5),0),(d[0]+1,F(2,5),0),(d[0]+HALF,F(2,5),HALF)]
    ids=[((10,0,0),(7,1,1)),((11,1,0),(9,1,1)),((10,2,0),(8,2,1))]
    assert all(parent(p,t)for p,U in zip(tri,ids)for t in U)
    assert all(unit(p,q)for p,q in combinations(tri,2))
    assert all(tuple(map(col,U))==(4,5)for U in ids)
    print('Completion: no singleton chart; all 59 touched orientations/translates of the 13-tile clause pass.')
    print('Scope: it fails equal-palette ports on a remote strict triangle.')

def test_fifteen_label_completion(M):
    """All same-list ports and all mixed edges among their endpoints pass."""
    from verify_parts_same_palette_ports import norm, support_extrema
    base_names=lambda t:4+(t[0]+5*t[1])%11
    changed={t:LISTS[v][l^BITS[v]]
             for v,pair in enumerate(PARENTS) for l,t in enumerate(pair)}
    def old(t):
        return changed[t] if t in changed else base_names(t)
    # The background's 11 labels really are unit-free, even across layers,
    # and are disjoint from the four special wheel labels.
    assert 3*B[1]>2*S and 3*A[0]-B[0]>2*S
    assert (3*A[0]-2*B[0])**2+(2*B[1])**2>4*S*S
    near1=[(i,j)for i,j in product(range(-2,3),repeat=2)if (i,j)!=(0,0)
           and (i+5*j)%11==0 and norm(T(i,j))<4*S*S]
    assert near1==[]
    assert F(7,2)*B[1]>2*S
    assert add(T(-6,3),SHIFT)[0]<-2*S and add(T(1,-2),SHIFT)[0]>2*S
    near2=[(i,j)for i,j in product(range(-5,1),range(-2,4))
           if (i+5*j)%11==0 and norm(add(T(i,j),SHIFT))<4*S*S]
    assert near2==[(-5,1),(0,0)]
    for i,j in near2:
        t=add(T(i,j),SHIFT)
        small,_=support_extrema(H,[add(v,t)for v in H])
        assert norm(small)>S*S
    all_marked=sorted((t,(t[0]+i,t[1]+j,1),(i,j))for t in M if t[2]==0
                      for i,j in PAIRS if (t[0]+i,t[1]+j,1) in M)
    assert len(all_marked)==12
    Q=prototypes()
    seen=[]
    for i,j in combinations(range(len(all_marked)),2):
        X,Y=all_marked[i],all_marked[j]
        v=T(Y[0][0]-X[0][0],Y[0][1]-X[0][1])
        a,b=support_extrema(Q[X[2]],[add(p,v)for p in Q[Y[2]]])
        if norm(a)<S*S<norm(b):seen.append((i,j))
    names=[tuple(map(old,x[:2]))for x in all_marked]
    assert all(a!=b for a,b in names)
    assert len(seen)==25
    eq=[(i,j)for i,j in seen if set(names[i])==set(names[j])]
    assert eq==[(0,7),(2,6)]
    choice={0:0,2:0,6:1,7:1}
    full=[(i,j)for i,j in seen if i in choice and j in choice]
    assert full==[(0,6),(0,7),(2,6),(2,7)]
    assert all(names[i][choice[i]]!=names[j][choice[j]]for i,j in full)
    G=[e for i,j in ((-3,1),(-2,1),(-2,2),(-1,2))
       for e in [((i,j,0),(i,j-1,0)),((i-2,j,1),(i-3,j,1))]]
    def sw(t):
        i,j,l=t;return i+5*l,j-l,1-l
    ct=0
    for pat in (G,[(sw(p),sw(q))for p,q in G]):
        shifts={(i-a,j-b)for i,j,l in M for p,q in pat for a,b,h in (p,q) if l==h}
        ct+=len(shifts)
        for a,b in shifts:
            assert not all(old((x+a,y+b,l))==old((u+a,v+b,k))
                           for (x,y,l),(u,v,k) in pat)
    assert ct==59
    print('Fifteen-label completion: old local clauses and every mixed edge among activated ports pass.')

if __name__=="__main__":
    assert tuple(prototypes())==PAIRS
    M=test_wheel()
    test_completion(M)
    test_fifteen_label_completion(M)

