from runpy import run_path
from fractions import Fraction
import sys
# Usage: python verify_dyadic_anchor.py verify_degrey_direction_closure.py degrey_1581_no4coloring.json
verifier,src=sys.argv[1:]
sys.argv=[verifier,src]
g=run_path(verifier)
A=g['All']
assert len(A)==67 and g['den']==768
assert all(v[j]==0 for v in A for j in (16,21,27,3,6))
raw=lambda v:(368*v[0]+3277*v[5]+1637*v[11]+1664*v[19]-2*v[22])%8192
dist=lambda t,q:min(t,q-t)
assert min(dist(raw(v),8192) for v in A)==1640
a,b=Fraction(1),Fraction(1,8)
ph=[]
for n in range(1,5):
    r=69*b/2
    ph.append(r % 1)
    assert 5*min(r%1,(-r)%1)>1
    a,b=b,b/4-a
assert ph==[Fraction(5,16),Fraction(37,64),Fraction(85,256),Fraction(261,1024)]
print('PASS: all 67 anchor axes; strict dyadic margin; four base powers.')
