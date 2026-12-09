#!/usr/bin/env python3
"""Exact eleven-tile mixed cluster chains on the rational Parts cover."""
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

P0=prototypes()
P=[P0[f] for f in PAIRS]
R=2*S

def strict(p,Q):
    return all(cross(sub(b,a),sub(p,a))>0 for a,b in edges(Q))

def shadow(p,Q):
    if not any(norm(sub(p,x))>R*R for x in Q):
        return False
    if strict(p,Q):
        return True
    for a,b in edges(Q):
        e=sub(b,a)
        s=max(0,min(1,F(dot(sub(p,a),e),norm(e))))
        if norm(sub(p,add(a,mul(e,s))))<R*R:return True
    return False

def circle_hits(K):
    hits=sum(norm(a)==S*S for a in K)
    for a,b in edges(K):
        e=sub(b,a); m=F(-dot(a,e),norm(e))
        ts=[0]+([m] if 0<m<1 else [])+[1]
        vals=[norm(add(a,mul(e,t)))-S*S for t in ts]
        hits+=sum(x*y<0 for x,y in zip(vals,vals[1:]))
        hits+=sum(z==0 for z in vals[1:-1])
    return hits

# Chart types 0..3 in PAIRS order, normalized offsets 0,-D,-D,-2D.
# Integer points below are in units 1/(2*10^6).
OFF=(0,-1,-1,-2)
DATA={
    'B': (B, ((0,1),(0,3),(2,3)), (0,1,0,1),
          {0:(-780000,-620000),3:(240000,420000)}, [
           (1,0,0,0,(-280000,-760000),(-280000,1240000)),
           (1,1,1,1,(-662582,-2333410),(537418,-733410)),
           (2,0,0,2,(-280000,-280000),(-280000,1720000)),
           (2,1,1,3,(257418,-1813410),(257418,186590))]),
    'A': (A, ((0,2),(0,3),(1,3)), (0,0,1,1),
          {0:(-760000,-600000),3:(360000,160000)}, [
           (1,0,0,0,(-760000,-600000),(1240000,-600000)),
           (1,1,2,2,(-2320824,360000),(-320824,360000)),
           (2,0,0,1,(-440000,-720000),(1560000,-720000)),
           (2,1,2,3,(-1760824,520000),(239176,520000))])
}

def replay_cluster(name):
    d,links,bit,O,W=DATA[name]
    Q=[[mul(v,2)for v in p] for p in P]
    a=(0,1) if name=='B' else (1,0)
    ports=[[]for _ in P]
    for f,g in links:
        delta=OFF[g]-OFF[f]
        X,Y=P[f],[add(p,mul(d,delta))for p in P[g]]
        K=convex(sub(y,x)for x,y in product(X,Y))
        assert circle_hits(K)==2
        lo,hi=support_extrema(X,Y)
        assert norm(lo)<S*S<norm(hi)
        ports[f].append([add(y,mul(d,2*delta))for y in Q[g]])
        ports[g].append([sub(x,mul(d,2*delta))for x in Q[f]])
        assert bit[f]!=bit[g]
    assert [len(S_)for S_ in ports]==[2,1,1,2]
    for f,x in O.items():
        assert strict(x,Q[f]) and all(shadow(x,y)for y in ports[f])
    def active(f,i,x):
        w=sub(x,mul(d,2*(OFF[f]+i)))
        return strict(w,Q[f]) and any(shadow(w,y)for y in ports[f])
    assert {(j,k)for j,k,*_ in W}==set(product((1,2),(0,1)))
    for j,k,f,g,x,y in W:
        assert norm(sub(x,y))==R*R and bit[f]==bit[g]==k
        assert active(f,0,x) and active(g,j,y)
    even=set();odd=[]
    for k in range(3):
        V={add(mul(a,OFF[f]+k),PAIRS[f])for f in range(4)}
        E={mul(a,r)for r in (k-2,k-1,k)}
        U=({(-3,k),(-2,k-1)} if name=='B' else
           {(k-3,0),(k-4,1)})
        assert len(V)==2 and V==U
        even.update(E);odd.append(V)
    assert len(even)==5 and len(set.union(*odd))==6
    print(name+': 11 tiles, 3 connected repeated relations, 2 port overlaps, 4 exact mixed edges.')

def strips():
    base=abs(cross(A,B)); C=sub(B,A)
    kinds=set()
    for i,(x,y) in enumerate(edges(H)):
        d=sub(x,H[(i+4)%6])
        if d not in (A,B,C):continue
        kinds.add(d)
        assert add(x,y)==d
        width=F(abs(cross(d,x)),base)
        e=B if d==A else A
        assert abs(cross(d,e))==base
        offset=F(cross(d,SHIFT),cross(d,e))
        close=abs(offset-round(offset))
        assert width>0 and 2*width>close
        assert norm(d)<S*S
        assert (2*width-close)*base>F(16,100)*S*S
    assert kinds=={A,B,C}
    assert 1-F(79,80)**2<F(16,100)**2
    print('All three parallel lattice directions: positive open stripe overlap.')

if __name__=="__main__":
    replay_cluster('B')
    replay_cluster('A')
    strips()

