from collections import Counter
shifts = {(5*a, 5*pow(a, -1, 5)) for a in range(1,5)}
shifts |= {(u,0) for u in range(25) if u%5}
shifts |= {(0,u) for u in range(25) if u%5}
assert len(shifts)==44
# Stereographic t in {0,...,124}, plus (-1,0).
# 7 is ι mod 25 for the choice ι≡2 mod 5; the opposite choice swaps r,s.
i=7
found={(20,20)}
for t in range(125):
    d=1+t*t
    if d%25==0:
        continue # Here v5(d)≥2 and one split numerator is a unit.
    c=pow(d//5,-1,25) if d%5==0 else 5*pow(d,-1,25)
    found.add((c*(1-t*t+2*i*t)%25,c*(1-t*t-2*i*t)%25))
assert found==shifts

def H(c):
    return 20 if c==0 else -5 if c%5==0 else 0
hist=Counter()
for a in range(25):
    for b in range(25):
        h=Counter((a*t+b*pow(t,-1,5))%5 for t in range(1,5))
        assert h[1]==h[4] and h[2]==h[3]
        # Eigenvalue H(a)+H(b)+h0 -(h1+h2)/2 +(h1-h2)*sqrt(5)/2.
        hist[(H(a)+H(b)+h[0],h[1],h[2])]+=1
assert hist=={(44,0,0):1, (19,0,0):8, (-6,0,0):16,
              (20,1,1):40, (-5,1,1):160, (2,0,1):100,
              (0,0,2):100, (0,2,0):100, (2,1,0):100}
print('Verified 44 realized shifts and 625 character contributions.')

