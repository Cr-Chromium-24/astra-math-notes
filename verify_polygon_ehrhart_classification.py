"""Exactly recompute ordinary Ehrhart coefficients for n-gon full face lattices.
Python 3 standard library. Examples: python verify.py ; python verify.py 13 40 --direct
No floating point is used by the coefficient calculations.
"""
import argparse
from fractions import Fraction as Q
from math import comb, factorial

def trace_fast(m, n):
    # det(I-z M_m) = sum_j (-1)^j binom(m+j,2j) z^j.
    q = [(-1)**j*comb(m+j, 2*j) if j<=m else 0 for j in range(n+1)]
    p = [0]
    for s in range(1,n+1):
        p.append(-s*q[s] - sum(q[j]*p[s-j] for j in range(1,min(s-1,m)+1)))
    return p[n]

def trace_direct(m, n):
    # Each column starts as a unit vector. Apply M(i,j)=min(i,j)
    # by a forward weighted prefix and a backward unweighted suffix.
    trace = 0
    for col in range(m):
        v = [int(i==col) for i in range(m)]
        for _ in range(n):
            a, b = 0, sum(v)
            w = []
            for j,x in enumerate(v,1):
                a += j*x
                b -= x
                w.append(a+j*b)
            v=w
        trace += v[col]
    return trace

def coefficients(n, d, direct=False):
    # Dimension 2n+2: 2n+3 evaluations; t=0 is included.
    vals=[]
    accum=total=0
    for m in range(1,2*n+4):
        p=trace_fast(m,n)
        if direct:
            assert trace_direct(m,n)==p
        accum+=p
        total+=accum
        vals.append(total)
    # E(t)=sum_j Delta^j E(0) binom(t,j), truncated by MONOMIAL degree.
    basis = [Q(1)]+[Q(0)]*d
    out   = [Q(0)]*(d+1)
    for j in range(2*n+3):
        for k in range(d+1):
            out[k]+=vals[0]*basis[k]
        vals=[b-a for a,b in zip(vals,vals[1:])]
        basis=[((basis[k-1] if k else 0)-j*basis[k])/(j+1) for k in range(d+1)]
    return out

def boundary_certificate():
    # y_r=[x^r]x Gamma(x)=G_(r-1).  The denominator below has w_0=1.
    w=lambda r:Q(2**(r+2)-2,factorial(r+2))
    y=[]
    for r in range(101):
        y.append(Q(7,2)**r/factorial(r)-sum(w(i)*y[r-i] for i in range(1,r+1)))
    assert all(y) and [r-1 for r,v in enumerate(y[:41]) if v<0]==[26,27,30,31,34,35,38,39]
    # Uniform diagonal bound for large n and the rightmost 101 columns.
    # The odd-zeta sum is < 5/4 and pi^2/32 < 5/16.
    worst=(Q(0),-1)
    for l in range(-1,100):
        R=Q(0)
        den=1
        for j in range(1,(l+1)//2+1):
            den*=j*(201-2*j)
            R+=Q(5,16)**j*abs(y[l-2*j+1]/y[l+1])/den
        worst=max(worst,(Q(5,4)*R,l))
    assert worst[0]<Q(24,25) and worst[1]==23
    assert max(abs(y[l+1])*7**max(l,0) for l in range(-1,40))<10**8
    assert Q(5,2)*10**8*Q(13**31,factorial(31)**2)<Q(1,1000)
    return y

def neg_in_limit(n,d):
    l=2*n+1-d
    return l>=26 and l%4 in (2,3)

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('sizes',type=int,nargs='*',default=[7,13,18,25,32,40])
    ap.add_argument('--direct',action='store_true',help='check traces against independent exact matrix/vertex-label calculation')
    ap.add_argument('--degree',type=int,default=8)
    ap.add_argument('--full-range',type=int,default=0,metavar='N',help='check the complete eventual sign pattern on all polygons 3..N (finite evidence only)')
    args=ap.parse_args()
    if args.degree < 1 or any(n<3 for n in args.sizes):
        ap.error("require positive degree and all n >= 3")
    boundary_certificate()
    print("Certified the 41 exceptional-range signs and the uniform n >= 100 estimates.")
    print("n : coefficient of t ; signs for degrees 1..d ; limiting prediction at those degrees")
    if args.full_range:
        mismatches=[]
        for size in range(3,args.full_range+1):
            actual=coefficients(size,2*size+2)
            mismatches += [(size,d) for d in range(1,2*size+3) if (actual[d]<0)!=neg_in_limit(size,d) or not actual[d]]
        assert not mismatches, mismatches
        print('Full polynomial comparisons, n=3..%s: mismatching (n,d) ='%args.full_range,mismatches)
    for n in args.sizes:
        d=min(args.degree,2*n+2)
        c=coefficients(n,d,args.direct)
        assert c[0]==1
        if n==7: assert c[1]==Q(1523,180)
        if n==13: assert c[1]==Q(-298495711,35302608)
        sig=lambda x: '+' if x>0 else '-' if x<0 else '0'
        print(n,":",c[1],";",''.join(map(sig,c[1:])),";",''.join('+' if (n-j//2)%2==0 else '-' for j in range(1,d+1)))

if __name__=='__main__':
    main()

