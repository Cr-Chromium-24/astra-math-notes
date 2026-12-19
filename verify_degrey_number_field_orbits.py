"""Replay the de Grey structural orbit and mod-11 identities."""
from pathlib import Path
from runpy import run_path
from collections import Counter

state = run_path(str(Path(__file__).with_name("verify_degrey_direction_closure.py")))
All, D = state["All"], state["D"]
norms=[]
for v in All:
    co=[0]*16
    for block in (v[:16],v[16:]):
        for j,a in enumerate(block):
            if j&4: continue
            for k,b in enumerate(block):
                if not k&4: co[j^k]+=a*b*D[j&k]
    assert not any(co[1:])
    norms.append(co[0])
assert Counter(norms)=={768**2:1,768**2//64:66}
assert any(abs(v[0])==768 and not any(v[1:]) for v in All)
assert [18*(pow(5,n,11)+2*pow(9,n,11))**2%11 for n in range(5)]==[8,7,0,7,8]
assert all(x not in (0,1,10) for x in range(11) for y in range(11) if (x*x+y*y)%11 in (7,8))
print('PASS: exact 66+1 decomposition into number-field rotation orbits; covered exponent residues 0,1,3,4.')
