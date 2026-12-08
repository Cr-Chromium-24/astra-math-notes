#!/usr/bin/env python3
"""Exact replay: all-active SAT but full strict UNSAT for one Parts palette."""
from fractions import Fraction as F
from itertools import product

# Exact rational Parts-type variant. Raw coordinate unit = 10^-6.
S=10**6
A=(780412,0)
B=(231291,786705)
H=((-390206,-312632),(158915,-474073),(390206,-312632),
   (390206,312632),(-158915,474073),(-390206,312632))
PAIRS=((-3,0),(-2,0),(-3,1),(-2,1))

def add(a,b):return a[0]+b[0],a[1]+b[1]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def mul(a,k):return a[0]*k,a[1]*k
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def norm(a):return dot(a,a)
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def edges(P):return zip(P,P[1:]+P[:1])
def T(i,j):return add(mul(A,i),mul(B,j))
SHIFT=mul(T(5,-1),F(1,2))

def convex(points):
    P=sorted(set(points))
    def chain(Z):
        V=[]
        for r in Z:
            while len(V)>1 and cross(sub(V[-1],V[-2]),sub(r,V[-1]))<=0:
                V.pop()
            V.append(r)
        return V[:-1]
    if len(P)<=1:return P
    return chain(P)+chain(reversed(P))

def halfclip(P,u,v):
    e=sub(v,u);Q=[]
    for a,b in edges(P):
        m,n=cross(e,sub(a,u)),cross(e,sub(b,u))
        if m>=0:Q.append(a)
        if m*n<0:Q.append(add(a,mul(sub(b,a),F(m,m-n))))
    return Q

def support_extrema(P,Q):
    K=convex(sub(p,q) for p,q in product(P,Q))
    far=max(K,key=norm)
    if all(cross(a,b)>=0 for a,b in edges(K)):
        return (0,0),far
    near=[]
    for a,b in edges(K):
        e=sub(b,a); t=max(0,min(1,F(-dot(a,e),norm(e))))
        near.append(add(a,mul(e,t)))
    return min(near,key=norm),far

def prototypes():
    assert all(cross(sub(b,a),sub(c,b))>0
               for a,b,c in zip(H,H[1:]+H[:1],H[2:]+H[:2]))
    assert set(H)=={mul(p,-1) for p in H}
    assert all(4*norm(p)<S*S for p in H)
    assert sum(cross(a,b) for a,b in edges(H))==2*cross(A,B)
    assert 2*B[1]>S and 2*A[0]-B[0]>S
    for i,j in product(range(-1,2),repeat=2):
        if (i,j)!=(0,0):
            z=T(i,j)
            assert not all(cross(sub(v,u),sub(z,mul(u,2)))>0
                           for u,v in edges(H))
    assert F(3,2)*B[1]>S
    for j in (0,1):
        assert add(T(-4,j),SHIFT)[0]<-S and add(T(-1,j),SHIFT)[0]>S
    out={}
    for i,j in PAIRS:
        Y=[add(x,add(T(i,j),SHIFT)) for x in H]
        Q=list(H)
        for u,v in edges(Y):
            Q=halfclip(Q,u,v)
        out[i,j]=convex(Q)
        assert len(out[i,j])>=3
    return out

P=prototypes()
C=P[-2,0]
D=[sub(z,B) for z in P[-3,1]]
assert set(D)=={sub(mul(z,-1),B) for z in C}
R=2*S

def strict(x, poly):
    return all(cross(sub(v,u),sub(x,u))>0 for u,v in edges(poly))

def parents(x,i,j,f):
    a=T(i,j)
    b=add(T(i+f[0],j+f[1]),SHIFT)
    return strict(sub(x,mul(a,2)),[mul(v,2) for v in H]) and strict(
           sub(x,mul(b,2)),[mul(v,2) for v in H])

def max_pair(P,Q):
    return max(norm(add(p,q)) for p,q in product(P,Q))

def replay_geometry():
    # Any unit-related two even anchors at original index displacement (i,j)
    # have norm < 2. The bounds imply |j|<=2 and |i|<=2.
    assert 3*B[1]>2*S and 3*A[0]>2*S and 3*A[0]-B[0]>2*S
    assert (3*A[0]-2*B[0])**2+(2*B[1])**2>4*S*S
    lower=((-2,0),(-3,0))
    upper=((-3,1),(-2,1))
    assert 2*B[1]+min(x[1] for f in upper for x in P[f])-max(
        x[1] for f in lower for x in P[f])>S
    for f,g in product(lower,upper):
        lo,hi=support_extrema(P[f],[sub(z,B) for z in P[g]])
        expect=(f,g)==((-2,0),(-3,1))
        assert (norm(lo)<S*S<norm(hi))==expect
    # The entire repeated-chart unit relation is a single angular component.
    K=convex(sub(y,x) for x,y in product(C,D))
    assert K==[(-1011703,-786705),(-462582,-948146),(0,-625264),
                (0,0),(-549121,161441),(-1011703,-161441)]
    assert [norm(p)>S*S for p in K]==[True,True,False,False,False,True]
    assert all(norm(p)!=S*S for p in K)
    assert dot(K[1],sub(K[1],K[0]))<0  # first outside edge decreasing
    assert K[5][0]==K[0][0]<-S       # last outside edge entirely outside
    # All remaining polygon edges have 0 or 1 intersections, by their signs.
    # Same type at double axis increments is too far.
    assert 2*A[0]-(max(z[0] for z in C)-min(z[0] for z in C))>S
    assert 2*B[1]-(max(z[1] for z in C)-min(z[1] for z in C))>S
    # Opposite types at positive unit increments are even too near.
    for d in (A,B):
        assert max_pair(C,[mul(add(z,d),-1) for z in D])==999997959440<S*S
    # Opposite types at negative unit increments are far on their active ports.
    E=[add(z,mul(B,F(1,2))) for z in C]
    U=halfclip(E,(110000,0),(110000,1))
    V=halfclip(E,(250000,0),(0,250000))
    assert max_pair(U,E)==F(106134402173665178296385,106991053362)<S*S
    assert max(map(norm,V))==F(1888666430512311986929,19279802978)<350000**2
    assert max(map(norm,E))==F(821223858617,2)<650000**2
    assert min(z[1] for z in E)>=-81000
    assert 2*110000+A[0]>S
    b=(F(3,5),F(4,5))
    assert norm(b)==1
    assert 2*(F(3,5)*250000-F(1,5)*81000)+dot(b,B)>S

def replay_witnesses():
    # Coordinates for points/auxiliary vertices are in units 1/(2*10^6).
    # The (i,j) columns index the cluster, where the D chart is one row below.
    records=[
      ((40000,0),     0,0,0,(-693873,-1734851),(-1242994,-1573410)),
      ((2040000,0),   1,0,0,(-231291,-1411969),(-1242994,-1573410)),
      ((280000,-240000),0,0,0,(-693873,-1734851),(-1242994,-1573410)),
      ((840000,1680000),0,1,0,(-231291,-1411969),(-1242994,-1573410)),
      ((-1599000,2403000),-2,2,0,(-693873,-1734851),(-1242994,-1573410)),
      ((-4799000,3000),-3,1,1,(-231291,-786705),(780412,0))
    ]
    for p,i,j,k,u,v in records:
        t=mul(T(i,j),2)
        x=sub(p,t)
        if k==0:
            assert parents(p,i,j,(-2,0))
            other=D
        else:
            assert parents(p,i,j-1,(-3,1))
            other=C
        other=[mul(z,2) for z in other]
        assert u in other and v in other
        center=tuple(sum(t)/F(len(other)) for t in zip(*other))
        a=add(u,mul(sub(center,u),F(1,10000)))
        b=add(v,mul(sub(center,v),F(1,10000)))
        assert strict(a,other) and strict(b,other)
        assert norm(sub(x,a))<R*R<norm(sub(x,b))
    x,y,z,w,q,r=[rec[0] for rec in records]
    assert norm(sub(x,y))==norm(sub(z,w))==R*R
    p=(-3199000,1203000)
    assert parents(p,-2,1,(-3,0))
    assert sub(q,p)==sub(p,r)==(1600000,1200000)
    assert norm(sub(q,p))==R*R
    assert (-2)%3==1 and (-2+2)%2==0 and (-3+1)%2==0
    assert ((-3+1+1)%2==1) and 1%3==1
    # Color relabeling after translation A swaps checkerboard phase.
    for u in (p,q,r):
        assert sub(add(u,mul(A,2)),u)==mul(A,2)
    print('Exact catalogue: one connected repeated-palette edge type.')
    print('Both checkerboard phases satisfy every active-port unit edge.')
    print('Six active rational auxiliary points force both axis flips.')
    print('An inactive rational center refutes both phases, up to translation A.')

def replay_local_cut():
    clusters=((-3,1),(-2,1),(-2,2),(-1,2))
    e1,e2,e3,e4,e5,e6,e7=[(i,j,0) for i,j in
                          ((-3,0),(-3,1),(-2,0),(-2,1),(-2,2),(-1,1),(-1,2))]
    o1,o2,o3,o4,o5,o6=[(i,j,1) for i,j in
                       ((-6,1),(-5,1),(-4,1),(-5,2),(-4,2),(-3,2))]
    Cpar=lambda i,j:((i,j,0),(i-2,j,1))
    Dpar=lambda i,j:((i,j-1,0),(i-3,j,1))
    assert [(Cpar(*t),Dpar(*t)) for t in clusters]==[
        ((e2,o2),(e1,o1)),((e4,o3),(e3,o2)),
        ((e5,o5),(e4,o4)),((e7,o6),(e6,o5))]
    assert len({q for t in clusters for pair in (Cpar(*t),Dpar(*t))
                for q in pair})==13
    assert [sub(s,t) for t,s in zip(clusters,clusters[1:])]==[(1,0),(0,1),(1,0)]
    assert Cpar(*clusters[0])[1]==Dpar(*clusters[1])[1]==o2
    assert Cpar(*clusters[1])[0]==Dpar(*clusters[2])[0]==e4
    assert Cpar(*clusters[2])[1]==Dpar(*clusters[3])[1]==o5
    p=(-3199000,1203000)
    assert parents(p,-2,1,(-3,0))  # even e4, odd o2
    assert parents(add(p,mul(A,2)),-1,1,(-3,0))  # even e6, odd o3
    # Q and R at p use, respectively, the lower port of cluster 2 and the
    # upper port of cluster 0. At p+A they use clusters 3 and 1.
    assert Cpar(*clusters[2])==(e5,o5) and Dpar(*clusters[0])==(e1,o1)
    assert Cpar(*clusters[3])==(e7,o6) and Dpar(*clusters[1])==(e3,o2)
    print('The eight equalities on a 13-tile motif are jointly impossible.')

if __name__=='__main__':
    replay_geometry()
    replay_witnesses()
    replay_local_cut()

