"""Exact scalar margins underlying the two continuous sparse-stock bridges."""
from fractions import Fraction as F
from math import factorial
def q(s): return F(str(s))
a0,a1,b1=map(q,(".4767",".7867",".1"))
assert a0**4>b1*b1                                                # D lower monotonicity
assert 1-(b1/a1)**2-a1*a1>q(".603")**2
assert 1-a0*a0<q(".88")**2
assert 1-a1*a1<q(".618")**2
assert a0*a0*q(".617")>b1 and q(".617")**2<1-a1*a1                  # abscissa monotonicity
assert a1+b1*q(".618")/a1<q(".866")
W=q("1.8434")
assert (W-q(".89"))/2==a0 and (W-q(".27"))/2==a1
assert W-a0+b1*q(".88")/a0<q("1.552")
assert W-a1==q("1.0567")
assert q(".8717")+q(".4")*q(".05")-q(".89")==q(".0017")
assert W-q(".89")-(q(".8717")+q(".4")*q(".2"))==q(".0017")
assert q(".75")-b1-q(".88")==q("-.23")
assert q(".75")-q(".603")==q(".147")
assert b1-q(".603")==q("-.503")
assert q(".2")<a0*a0<a1*a1+b1*b1<q(".64")
d0,d1,t1=map(q,(".90",".9217",".06"))
assert 1-(t1/d0)**2-d1*d1/4>q(".88")**2
assert 1-d0*d0/4<q(".90")**2
assert d0/2-t1*q(".90")/d0==q(".39") and d1/2==q(".46085")
assert q(".88")-t1/2-q(".5")==q(".35") and q(".90")-q(".5")==q(".4")
assert q(".439")<d0-q(".46085") and d1-q(".39")<q(".532")
assert q(".8717")+q(".4")*t1==q(".8957")
assert W-d0==q(".9434") and q(".8717")+q(".4")*(q(".25")-t1)==q(".9477")
assert q(".2")<=d0*d0/4<=(d1*d1+t1*t1)/4<q(".64")
assert 4*q(".2")*(1-q(".64"))>q(".5")**2
r,l=q(".0057"),q(".0138")
assert (r*l)**2>q(".005")**2*(r*r+l*l)
assert q(".0017")**2>q(".001")**2*(1+q(".4")**2)
new=4*(q(".62")*q(".2")+q(".0217")*q(".06"))/(W*q("1.5"))
assert new==F(125302,691275)>q(".1812")
assert new+F(3840,9217)==F(413302,691275)>q(".5978")
assert 3*factorial(4)-3*factorial(2)+1==67
print("PASS: both continuous exact circle bridges, strict clearance and turn, phase fractions.")

