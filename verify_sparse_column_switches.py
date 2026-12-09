"""Exact rational bounds for arbitrary-phase sparse-column switching."""
from fractions import Fraction as F
def Q(v): return F(v)
W,H,r,l,e=map(Q,("1.8434",".5",".0057",".0138",".0001"))
assert Q(".05")*r==Q(".000285")
assert Q(".05")+Q(".0125")/l+e/r+e/l<1
assert Q(".05")+Q(".006")/l+e/r+e/l<1
assert W/4+Q(".00025")==Q(".4611")
assert W-W/4+Q(".00025")-1==Q(".3828")
S=(Q(".025"),Q(".225"))
assert (S[0]-Q(".006"),Q(".25")+S[1]-Q(".006"))==(Q(".019"),Q(".469"))
assert (Q(".506")-S[1],Q(".506")-S[0])==(Q(".281"),Q(".481"))
def g(s): return Q(".97435")-Q(".4")*s
assert all(1-(s+Q(".238"))**2-g(s)**2>Q(".00085") for s in S)
assert 1-Q(".237")**2>Q(".971")**2
assert g(S[0])==Q(".96435") and Q(".971")-g(S[0])>Q(".0004")
assert Q(".0004")>e*(1+Q(".4"))
assert 1-(Q(".238")+S[1])**2>Q(".88")**2
assert Q(".4611")-Q(".88")<-e
assert 4*e*e==Q(".00000004") and 2*e<H
assert S[0]-Q('.012')==Q('.013')>2*e
assert S[1]-Q('.012')==Q('.213')<H-2*e
assert Q('.238')-Q('.75')+H==Q('-.012')
assert -Q('.262')-Q('.75')+2*H==Q('-.012')
print("PASS: arbitrary-phase strict column switches; 4e² minority-area witness.")

