"""Exact endpoint arithmetic for the vertical sparse-overlay exclusion."""
from fractions import Fraction as Q
from math import isqrt
def q(s): return Q(str(s))
eps=q(".0001")
W,r,hole,Z,D=map(q,("1.8434",".0057",".0138",".9717",".0022"))
def box(s):
    assert s>0
    e=10**13
    k=isqrt(s.numerator*e*e//s.denominator)
    return Q(k,e),Q(k+1,e)
def enclose(t,A,b):
    w=q(".5")-t/2+b
    low,high=box(1-w*w)
    Xl,Xu=W-A-high,W-A-low
    Yl=box(1-(Xu+eps)**2)[0]
    Yu=box(1-(Xl+eps)**2)[1]
    return w,Xl,Xu,q(".25")+t/2-Yu,q(".25")+t/2-Yl
def read(*S): return tuple(map(q,S))
low=[
 (".0222",".0241",".0043",".0012"),
 (".0241",".0287",".0041",".0015"),
 (".0287",".0375",".0027",".0002"),
 (".0375",".0549",".0027",".0025"),
 (".0549",".0905",".0024",".0063"),
 (".0905",".1000",".0023",".0078"),
]
high=[
 (".4500",".4725",".0024",".0075"),
 (".4725",".4780",".0031",".0061"),
]
for branches,a0,b0,is_low in [(low,q(".0222"),q(".1"),True),
                                (high,q(".45"),q(".478"),False)]:
    now=a0
    for L,U,A,b in (read(*s) for s in branches):
        assert now==L<U
        now=U
        wL,XLl,XLu,ELl,ELu=enclose(L,A,b)
        wU,XUl,XUu,EUl,EUu=enclose(U,A,b)
        assert A>D and A/r+b/hole<1
        assert hole<L-b<=U-b<q(".5")-hole
        assert q(".87")<XUl<XLu<q(".98") and XUl>r and W-XLu-D>r
        if is_low:
            assert q(".45")<wU<wL<q(".5")
            assert q(".95")<XUl
            assert XUl-Z+q(".2")*U>q(".00002")
            EL,EU=EUl,ELu
        else:
            assert q(".26")<wU<wL<q(".29") and XLu+eps<q(".891")
            assert XLl-Z+q(".2")*L>q(".00002")
            EL,EU=ELl,EUu
        assert (max(abs(EL),abs(EU))/hole)+(D-eps)/r<1
        assert hole<q(".5")+EUl-U and q(".5")+ELu-L<q(".5")-hole
    assert now==b0
# Uniform derivative signs used between endpoints.
assert 1-q(".45")**2<q(".9")**2 and 1-q(".95")**2<q(".32")**2
assert q(".95")*q(".25")>q(".32")/2
assert 1-q(".29")**2>q(".95")**2 and q(".29")/(2*q(".95"))<q(".16")
assert 1-q(".891")**2>q(".45")**2 and q(".891")*q(".16")<q(".45")/2
# Joint-hole coverage at the two low-half endpoints, and upper half start.
assert D/r+q(".0222")/hole<2
assert q(".0055")/r+q(".014")/hole<2
# Rightward bridge on [.10,.45]. Concavity proves the intermediate phases.
A,b=read(".0023",".0081")
assert A>D and A/r+b/hole<1
assert hole<q(".1")-b<q(".45")-b<q(".5")-hole
assert hole<q(".5")+b-q(".45")<q(".5")+b-q(".1")<q(".5")-hole
for t in read(".1",".45"):
    m=box(1-(t+q(".5")-2*b)**2/4)[0]
    assert m-A-Z+q(".2")*t>q(".00030")
# Upper half: p=(-eps,t), q=(-eps,H), all coordinates vary continuously.
assert (q(".0055")+eps)/r<1
assert q(".014")>hole
assert box(1-q(".25")**2/4)[0]-eps-q(".0055")>q(".9717")
print("PASS: |d|≤.0022 at every phase, plus |d|≤.0055 on [.50,.75].")

