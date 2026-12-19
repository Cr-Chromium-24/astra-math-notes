from pathlib import Path
from runpy import run_path

state = run_path(str(Path(__file__).with_name('verify_degrey_direction_closure.py')))
All = state['All']

raw=sorted({tuple(d[i]+d[16+i] for i in range(16)) for d in All})
assert len(raw)==67
assert all(not (any(d[i] for d in All) and any(d[16+i] for d in All)) for i in range(16))
w2=(0,-19,9,8,15,-30,-2,25,-19,0,0,19,-30,-11,25,-30)
w3=(3,9,3,12,-7,6,6,-1,12,-9,6,6,-11,-6,2,-10)
P={j for j,v in enumerate(raw) if sum(a*b for a,b in zip(v,w2))%64==32}
T={j for j,v in enumerate(raw) if sum(a*b for a,b in zip(v,w3))%27 in (9,18)}
assert (len(P),len(T),len(P|T),set(range(67))-(P|T))==(40,47,63,{8,10,12,13})
print('PASS: explicit pair of color rules covers 63 whole rational-rotation orbits.')
