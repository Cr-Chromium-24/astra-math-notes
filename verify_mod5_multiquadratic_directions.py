"""All split unit displacements over F25, with J^2=2."""
from collections import Counter
p=5
R=[(a,b) for a in range(p) for b in range(p)]
one=(1,0)
def add(x,y):
    return ((x[0]+y[0])%p,(x[1]+y[1])%p)
def mul(x,y):
    a,b=x; c,d=y
    return ((a*c+2*b*d)%p,(a*d+b*c)%p)
def conj(x):
    return (x[0],-x[1]%p)
def norm(x):
    a,b=mul(x,conj(x))
    assert b==0
    return a
hist=Counter()
for r in R:
    if r==(0,0):
        continue
    s=next(t for t in R if mul(r,t)==one)
    w=add(s,mul((0,1),conj(r)))
    n=norm(r)
    assert norm(w)==(pow(n,-1,p)-2*n)%p
    assert w[0]!=0
    hist[n]+=1
assert hist=={1:6,2:6,3:6,4:6}
assert {norm((0,b)) for b in range(p)}=={0,2,3}
print("PASS: 24 split unit steps; all five-color increments are nonzero.")
