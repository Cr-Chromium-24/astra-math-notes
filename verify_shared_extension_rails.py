#!/usr/bin/env python3
"""Exact arithmetic audit of four-stock mixed-place C8 and the q11 phase data."""
from fractions import Fraction as Q
from itertools import combinations

Z = Q(0), Q(0)
A = Q(-9,10), Q(1,10)
B = Q(-15,23), Q(4,23)
U = Q(3,22), Q(5,22)
V = Q(3,22), Q(-5,22)

def add(x, y):
    return x[0]+y[0], x[1]+y[1]

def mulq(r, x):
    return r*x[0], r*x[1]

def mul(x,y):
    return x[0]*y[0]-19*x[1]*y[1], x[0]*y[1]+x[1]*y[0]

def neg(x):
    return mulq(-1, x)

def conj(x):
    return x[0], -x[1]

def sub(x,y):
    return add(x,neg(y))

def norm(x):
    return x[0]**2+19*x[1]**2

def inv(x):
    return mulq(1/norm(x),conj(x))

def det(x,y):
    return x[0]*y[1]-x[1]*y[0]

def vp_int(x,p=11):
    assert x != 0
    n=0
    while x%p == 0:
        x //= p
        n += 1
    return n

def vp(x):
    return vp_int(x.numerator)-vp_int(x.denominator)

def red(x,p=11):
    assert x.denominator%p != 0
    return x.numerator*pow(x.denominator,-1,p)%p

def residues(x):
    return red(x[0]+5*x[1]),red(x[0]-5*x[1])

def local_norm_split(x):
    # The chosen + root of X^2+19 is 5 modulo 11, and 49 modulo 121.
    # Using a precision beyond the denominator valuation suffices here.
    d=11**3
    roots=[r for r in range(5,d,11) if (r*r+19)%d==0]
    assert len(roots)==1
    r=roots[0]
    assert vp(Q(d)*x[1]) > max(vp(x[0]+r*x[1]),vp(x[0]-r*x[1]))
    return vp(x[0]+r*x[1]),vp(x[0]-r*x[1])

def unit_edges(P):
    return {(i,j) for i,j in combinations(range(len(P)),2)
            if norm(sub(P[i],P[j])) == 1}

def phase(t):
    return mul((Q(1),t),inv((Q(1),-t)))

def check_three():
    assert (5*5+19)%11==0
    assert 8 not in {i*i%11 for i in range(11)}
    # N=1101 is a representative; all N=1 mod 11 give identical residues.
    N=1101
    ls=[phase(Q(j,N)) for j in (0,3,10)]
    assert all(norm(l)==1 for l in ls)
    assert [residues(l) for l in ls] == [(1,1),(2,6),(3,4)]
    for a,b in combinations(ls,2):
        v=mul(conj(a),b)
        s,t=residues(v)
        assert s*t%11 == 1 and s!=t and 1 not in (s,t)
        assert vp(v[1])==0

def check_octagon():
    phases=A,B,U,V
    assert all(norm(d)==1 for d in phases)
    assert [local_norm_split(d) for d in phases]==[(0,0),(0,0),(-1,1),(1,-1)]
    p=[Z]
    steps=A,U,B,V
    for d in steps+tuple(map(neg,steps)):
        p.append(add(p[-1],d))
    assert p.pop()==Z and len(set(p))==8
    cyclic={(i,i+1) for i in range(7)}|{(0,7)}
    assert unit_edges(p)==cyclic
    L=tuple(zip(p[::2],(A,B,A,B)))
    for k,x in enumerate(p):
        assert {i for i,(q,d) in enumerate(L) if det(sub(x,q),d)==0}=={k//2}
    crossings=[]
    parallel=[]
    for (i,(p1,d1)),(j,(p2,d2)) in combinations(enumerate(L),2):
        delta=det(d1,d2)
        if delta==0:
            assert det(sub(p2,p1),d1)!=0
            parallel.append((i,j))
        else:
            x=add(p1,mulq(det(sub(p2,p1),d2)/delta,d1))
            assert det(sub(x,p2),d2)==0 and x not in p
            crossings.append(x)
    assert parallel==[(0,2),(1,3)] and len(set(crossings))==len(crossings)==4
    ext=p+[add(p[1],mulq(2,A)),add(p[2],mulq(2,B))]
    assert len(set(ext))==10
    assert norm(sub(ext[1],ext[8]))==norm(sub(ext[2],ext[9]))==4
    assert (1,2) in cyclic and unit_edges(ext)==cyclic|{(3,9)}
    for k,j in [(8,0),(9,1)]:
        assert {i for i,(q,d) in enumerate(L) if det(sub(ext[k],q),d)==0}=={j}
    print("Fully checked: induced C8, two+two split signs, four distinct meetings, two length-2 pairs.")

if __name__ == "__main__":
    check_three()
    check_octagon()

