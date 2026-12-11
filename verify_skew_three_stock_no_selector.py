def q(a,b): return a*a+a*b+b*b

p = (-10,700)  # thousandths
p_end = [(-490,2510),(-490,2980)]
assert [q(a-p[0], b-p[1]) for a,b in p_end] == [2637700,4334400]
assert 2637700 < 4000000 < 4334400
q0 = (15,-13)  # fourteenths
u = [(23,9),(25,9)]
assert [q(a-q0[0], b-q0[1]) for a,b in u] == [724,804]
assert 724 < 784 < 804
end = [(-9940,9990),(-9937,9990)]  # ten-thousandths
D = 140000
sgn = [q(q0[0]*10000-a*14, q0[1]*10000-b*14)-4*D*D for a,b in end]
assert sgn == [5207600,-7745956]
assert q(6,1999) == 4008031 > 4000000
assert q(63,14990) == 225648439 < 400000000
print("All exact strict skew-gate signs verified.")
