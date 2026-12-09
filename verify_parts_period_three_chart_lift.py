#!/usr/bin/env python3
"""Standalone sparse proof that certain true Parts charts cannot all have constant six-colors."""
from fractions import Fraction as F
import json
from pathlib import Path

S=10**6
A=(780412,0); d=(F(-549121,2),F(786705,2))
H=((-390206,-312632),(158915,-474073),(390206,-312632),
   (390206,312632),(-158915,474073),(-390206,312632))
Q=Path(__file__).resolve().with_name("parts-period-three-mixed-chart-lift.cert.json")

def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,s):return tuple(s*x for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(a):return dot(a,a)
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def edges(a):return zip(a,a[1:]+a[:1])

def hull(x):
    points=sorted(set(x))
    if len(points)<2:return points
    def chain(xs):
        q=[]
        for x in xs:
            while len(q)>1 and det(sub(q[-1],q[-2]),sub(x,q[-1]))<=0:q.pop()
            q.append(x)
        return q[:-1]
    return chain(points)+chain(reversed(points))

def clip(P,x,y):
    v=sub(y,x); R=[]
    for p,q in edges(P):
        a,b=(det(v,sub(z,x)) for z in (p,q))
        if a>=0:R.append(p)
        if a*b<0:R.append(add(p,mul(sub(q,p),F(a,a-b))))
    return R

def inside(P,x):
    return all(det(sub(b,a),sub(x,a))>0 for a,b in edges(P))

def tile_chart(b):
    u=add(d,mul(A,b))
    hu=tuple(add(v,u) for v in H)
    assert inside(H,mul(u,F(1,2))) and inside(hu,mul(u,F(1,2)))
    P=list(H)
    for a,z in edges(hu):P=clip(P,a,z)
    P=hull(P)
    assert len(P)>=3
    return P

def center(X):
    n,k,b=X;return add(mul(d,n),mul(A,k))

def label_shift(X,m):
    n,k,b=X;return (n,k+3*m,b)

def unit_contact(K,X,Y):
    u=sub(center(Y),center(X))
    D=hull(add(u,sub(b,a)) for a in K[X[2]] for b in K[Y[2]])
    assert len(D)>2 and max(map(norm,D))>S*S
    if all(det(a,b)>=0 for a,b in edges(D)):lo=0
    else:
        distances=[]
        for a,b in edges(D):
            w=sub(b,a); p=max(F(0),min(F(1),F(-dot(a,w),norm(w))))
            distances.append(norm(add(a,mul(w,p))))
        lo=min(distances)
    assert lo<S*S

def tree_check(T,N,E):
    assign={}; used_nodes=set();used_edges=set()
    def rec(node,num):
        i,bans,children=node
        assert 0<=i<N and i not in assign
        used_nodes.add(i)
        C={};child={int(c):t for c,t in children.items()}
        for c,j in bans:
            edge=tuple(sorted((i,j)))
            assert edge in E and c not in C and assign[j]==c and 0<=c<num
            used_edges.add(edge);C[c]=j
        assert set(child)==set(range(min(num+1,6)))-set(C)
        count=1
        for c,t in child.items():
            assign[i]=c
            count+=rec(t,max(num,c+1))
            del assign[i]
        return count
    count=rec(T,0)
    assert used_edges==E
    return count,used_nodes

def check(R,types,K,quotient):
    V=list(map(tuple,R["vertices"]))
    E=set()
    for a,b,G in R["links"]:
        assert 0<=a<b<len(V) and (a,b) not in E
        E.add((a,b))
        i,j,m=G[:3]
        assert 0<=i<=j<len(types)
        X=types[i];Y=label_shift(types[j],m)
        if quotient:
            assert len(G)==3 and (a,b)==(i,j)
        else:
            assert len(G)==4
            p=G[3]
            assert {label_shift(X,p),label_shift(Y,p)}=={V[a],V[b]}
        unit_contact(K,X,Y)
    nodes,U=tree_check(R["proof"],len(V),E)
    parents={(k,n) for i in U for n,k,b in (V[i],)}|{(k+b,n+1) for i in U for n,k,b in (V[i],)}
    footprint=tuple((min(v),max(v)) for v in zip(*parents))
    return len(E),nodes,len(U),footprint

def main():
    R=json.loads(Q.read_text()); T=[(n,k,b) for n in range(5) for k in range(3) for b in range(2)]
    K=[tile_chart(0),tile_chart(1)]
    assert tuple(map(tuple,R["quotient"]["vertices"]))==tuple(T)
    q=check(R["quotient"],T,K,True)
    assert q[:3]==(61,15,15)
    print("Quotient check:",q)
    assert len(R["lifts"])==1
    V=[(n,k,b) for n in range(5) for k in range(4) for b in range(2)]
    assert R["lifts"][0]["width"]==4 and tuple(map(tuple,R["lifts"][0]["vertices"]))==tuple(V)
    r=check(R["lifts"][0],T,K,False)
    assert r==(145,71,25,((0,3),(0,5)))
    print("Actual, nonperiodic chart check:",r)

if __name__=="__main__": main()

