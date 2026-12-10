"""Check the corrected lattice regression and triangle-norm bands exactly."""
from fractions import Fraction as Q

W, H, r, ell = map(Q, ("1.8434", ".5", ".0057", ".0138"))
assert Q(".75") - H == H/2
assert W > 1 and 3*r < W/2 and H/2 > 3*ell
assert 3*r < Q(".39") < W/2

c, d, t = map(Q, (".999999", ".000001", ".4999985"))
err = Q(".000004")
assert abs(c-1) < err
assert all((-(c-1)/2 + sign*d)**2 + 3*(t-Q(".5"))**2 < err**2
           for sign in (-1, 1))
assert 2*err < Q(".001")
assert (Q("1.732")+2*err)**2 < 3 < (Q("1.733")-2*err)**2

# The diamonds use units of 1/10000. Outside these index ranges a
# coordinate in absolute value already exceeds the largest outer radius,
# even after subtracting that coordinate's diamond half-width.
assert min(abs(3900-18434*i) for i in (-2, 2)) - 171 > 17330
assert min(abs(2500-2500*i-5000*j)
           for i in range(-1, 2) for j in (-7, 7)) - 414 > 17330
centers = [(3900-18434*i, 2500-2500*i-5000*j)
           for i in range(-1, 2) for j in range(-6, 7)]
for low, high, n_below in [(0, 10, 0), (9990, 10010, 4), (17320, 17330, 9)]:
    below = above = 0
    for x, y in centers:
        A, M = x*x+y*y, max(171*abs(x), 414*abs(y))
        b = low > 414 and A < (low-414)**2
        a = A > M and (A-M)**2 > high*high*A
        assert b != a, (x, y, low, high)
        below += b
        above += a
    assert below == n_below
    print(f"Band {low}..{high}: {below} below, {above} above")
