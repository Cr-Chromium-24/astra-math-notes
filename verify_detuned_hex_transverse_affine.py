#!/usr/bin/env python3
"""Replay the affine-probe extension's rational near/far table."""
from fractions import Fraction as F

endpoints = ((F(9,20), F(-17,200), F(34,125)),
             (F(1,2), F(-1,64), F(15,64)),
             (F(1), F(5,16), F(1,16)))
def raw(z):
    e,x,y=z
    a=(1+e)/2
    return 0<y<1 and -1<x<1-y and e-2<x<e-y and a-1<x<a-y
assert all(map(raw,endpoints))
def vec(z,k):
    e,x,y=z
    a=(1+e)/2
    return ((1-x,1-y),(1+e-x,1-y),(e-2-x,3-e-y),
            (-2-x,3-y),(e-2-x,-y),(a-3-x,a-y))[k]
def q(x,y): return x*x+x*y+y*y
tables = (
    ((-96186304,-102703125),(67971,2492808,236096),
     (-112704,-1703125),(231571,13419608,120645696),
     (-88403904,-89203125),(199171,6006408,591296)),
    ((-6573,-8208),(363,4818,179),
     (-109,-4368),(331,4114,8595),
     (-5709,-8976),(619,-814,435)),
)
for i,S in enumerate((8000,64)):
    lo,hi=endpoints[i:i+2]
    for k in range(6):
        x,y=vec(lo,k); u,v=vec(hi,k); a,b=u-x,v-y
        A=q(a,b)*S*S
        B=(2*x*a+x*b+y*a+2*y*b)*S*S
        C=(q(x,y)-4)*S*S
        if k%2:
            assert (A,B,C)==tables[i][k]
            assert min(A,B,C)>0 or (A>0 and 4*A*C>B*B)
        else:
            assert (C,A+B+C)==tables[i][k]
            assert A>=0 and max(C,A+B+C)<0
print("2 affine intervals; 3 distinct near/far polynomial pairs on each; all exact signs pass.")
