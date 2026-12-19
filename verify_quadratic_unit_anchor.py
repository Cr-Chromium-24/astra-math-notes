# Usage: python verify_quadratic_unit_anchor.py verify_degrey_direction_closure.py degrey_1581_no4coloring.json
from runpy import run_path
import sys
verifier, source = sys.argv[1:]
sys.argv = [verifier, source]
context = run_path(verifier)
All, den = context["All"], context["den"]
J=(0,1,2,3,8,9,10,11); imag={1,3,8,10}
tables=[(49,(7,18,43,34,6,11,2,27)),(2401,(686,754,412,148,202,1166,137,1303))]
ds=[[],[]]
for raw in All:
    assert all(raw[j if j in imag else 16+j]==0 for j in J)
    t=[raw[j]+raw[16+j] for j in J]
    for i,(N,w) in enumerate(tables):
        k=sum(a*b for a,b in zip(t,w))%N
        ds[i].append(min(k,N-k))
assert den==768 and len(All)==67
assert [(min(d),d.count(min(d))) for d in ds]==[(10,6),(483,2)]
assert 5*10>49 and 5*483>2401
assert all((x*x+y*y)%7!=6 or x not in (0,1,6) for x in range(7) for y in range(7))
print('PASS: all original and quarter-turned axes; ramified norm-shell separation.')
