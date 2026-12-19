"""Exact constants in the forest-overlap and curve-length screens."""
from fractions import Fraction as Q

m,b = Q(249557,100000), Q(6811,500000)
slo = Q(2688469755251,10**12)
shi = slo + Q(1,10**12)
assert slo**2 < 1+m*m < shi**2
A = 2*b*b/m
Vlo = (2*slo - Q(3,4) - 2*b)/(2*m)
ellhi = 4*b*shi/m
pi_lo,pi_hi = Q(333,106),Q(355,113)
assert Vlo/A>6197
assert pi_lo*(Vlo-A)/ellhi>Q(4931,100)
R = Q(51,10000)
assert R > b/slo
gamma = 2*R
def overlap(x,y):
    return max(0,1-(x+y)/(2*b))*max(0,1-abs(x-y)/(2*b))
S = Q(0)
for j in range(1,71):
    t=Q(j,10000)
    S+=overlap(m*(1+gamma)*t,gamma+(1+gamma)*t*t/2)
rho = Q(107,100000)
assert 2*S/(10000*pi_hi)>rho
assert 6200*(1-rho/2)<6197
print("Length > 49.31; averaged overlap > .00107; up to 6200 core sites pass.")
eta=Q(9,250)
assert A+ellhi*eta+pi_hi*eta**2+10*(ellhi/pi_lo+2*eta)<Q(914,1000)<Q(921,1000)<Vlo
print('Closed radius .035 at length 10 passes with enlarged radius .036.')

