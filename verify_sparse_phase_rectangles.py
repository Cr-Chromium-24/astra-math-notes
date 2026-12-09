"""Exact corner certification for the wide sparse-hole reciprocal phase atlas."""
from fractions import Fraction as Q
from itertools import product
from verify_sparse_rectilinear_port import (
    v, add, sub, dot, sq, P, W, T, A, B, hole,
)

def solve():
    Hnear=v(".0005",".014")
    Vnear=v(".0058",".0001")
    qH=v(".00513","0")
    qV=v("0",".01242")
    branches=[
        ((".04",".12"), v("1.02",".282"),v(".02",".02"),qH,(Q(24,25),Q(7,25)),Hnear),
        ((".12",".25"), v("1.02",".36"),v(".02",".10"),qH,(Q(24,25),Q(7,25)),Hnear),
        ((".25",".44"), v("1.02",".49"),v(".02",".10"),qV,(Q(15,17),Q(8,17)),Vnear),
    ]
    area=Q(0)
    for V,(yy,M,Rn0,q,u,Lf) in enumerate(branches,1):
        radii=[];vF=add(q,u); Rn=add(Rn0,T)
        assert sq(q,vF)==1 and hole(q)
        assert W==Q(9217,5000)
        for t in product(map(Q,(".13",".85")),map(Q,yy)):
            assert A(t,0,0) and hole(sub(t,t))
            assert B(sub(q,t),-1,1)
            v0=add(t,(Q(63,65),Q(16,65)))
            Ln=add(t,v("-.01","-.02")); Rf=add(add(t,v("-.003","-.01")),T)
            assert sq(t,v0)==1
            for p in [Ln,Lf]:
                assert A(p,0,0), (V,t,p,"L old A")
                assert B(sub(p,t),-1,1), (V,t,p,"L shifted B")
            for p in [Rn,Rf]:
                assert A(p,1,0), (V,t,p,"R old A")
                assert B(sub(p,t),0,1), (V,t,p,"R shifted B")
            for p in [v0,M,vF]:
                assert B(p,0,1), (V,t,p,"old B")
                assert A(sub(p,t),0,0), (V,t,p,"shifted A")
            for i in range(2):
                assert max(Ln[i],Lf[i])<vF[i]<M[i]<v0[i]<min(Rn[i],Rf[i]), (V,t,i)
            assert sq(Rn,M)<1<sq(Rf,v0)
            assert sq(Ln,M)<1<sq(Lf,vF)
            radii.append(1-max(sq(Rn,M),sq(Ln,M)))
        area+=(Q(".85")-Q(".13"))*(Q(yy[1])-Q(yy[0]))
        print("branch",V,"passes all corner checks; near square slack at least",min(radii))
    ratio=4*area/(W*Q(3,2))
    assert ratio>Q(".416")
    print("four disjoint reflected rectangles cover fraction",ratio,"of labelled phase torus")
if __name__=="__main__":solve()

