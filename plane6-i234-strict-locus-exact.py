from fractions import Fraction as F
from math import isqrt
S=10**50
def I(n,d=1):
 q=F(n,d)*S; return (q.numerator//q.denominator,-(-q.numerator//q.denominator))
def add(a,b):return a[0]+b[0],a[1]+b[1]
def neg(a):return -a[1],-a[0]
def sub(a,b):return add(a,neg(b))
def mul(a,b):
 v=[x*y for x in a for y in b];return min(v)//S,-(-max(v)//S)
def div(a,b):
 assert b[0]>0;v=[F(x*S,y) for x in a for y in b];l=min(v);h=max(v);return l.numerator//l.denominator,-(-h.numerator//h.denominator)
def sq(a):
 if a[0]<=0<=a[1]:l=0
 else:l=min(x*x for x in a)
 h=max(x*x for x in a);return l//S,-(-h//S)
def sqrt(a):
 assert a[0]>=0;l=isqrt(a[0]*S);h=isqrt(a[1]*S);return l,h+(h*h<a[1]*S)
def calc(t):
 u=sqrt(sub(sq(t),I(1,4)))
 c=div(sqrt(I(3)),I(2))
 r0=div(sq(t),mul(I(2),u))
 r4=add(u,c)
 v=sqrt(sub(sq(r4),I(1,4)))
 r1=sub(v,c)
 r3=sqrt(add(mul(I(2),sq(r1)),mul(r1,sqrt(sub(mul(I(4),sq(r1)),I(1))))))
 res=sub(sub(add(sq(r0),sq(r3)),mul(mul(I(2),mul(r0,r3)),div(v,r4))),I(1))
 return res,[r0,r1,t,r3,r4]
lo=I(10209937546,10**10); hi=I(10209937547,10**10)
a,_=calc(lo);b,_=calc(hi)
assert a[1]<0 and b[0]>0
_,r=calc((lo[0],hi[1]))
# Conservative radius enclosures, all clearly positive and ordered, inside i234.
bounds=[(585512540,585512542),(817504469,817504472),(1020993754,1020993756),(1547289415,1547289418),(1756209792,1756209795)]
for q,(l,h) in zip(r,bounds):
 assert q[0]>=I(l,10**9)[1] and q[1]<=I(h,10**9)[0],(q,l,h)
assert all(r[i][1]<r[i+1][0] for i in range(4))
assert sub(r[4],r[0])[0]>S and sub(r[3],r[0])[1]<S and sub(r[4],r[1])[1]<S
print("PASS locus IVT signs",a,b,"radius bounds",bounds)
