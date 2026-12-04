#!/usr/bin/env python3
"""Certify the n=32 and n=64 perimeter bounds in equilateral-dyadic-polygons.md.

Only the Python standard library is needed. All arithmetic, including
square roots and decimal output, uses exact integers with outward rounding.
"""
from itertools import combinations
from math import isqrt

SCALE = 1 << 384


def require(condition, message):
    if not condition:
        raise ArithmeticError(message)


def ceil_div(a, b):
    return -((-a) // b)


class Interval:
    """[lo/SCALE, hi/SCALE], with endpoints stored as integers."""

    def __init__(self, a, b=None):
        if b is None:
            self.lo = self.hi = a * SCALE
        else:
            require(a <= b, "empty interval")
            self.lo, self.hi = a, b

    def __add__(a, b):
        return Interval(a.lo + b.lo, a.hi + b.hi)

    def __neg__(a):
        return Interval(-a.hi, -a.lo)

    def __sub__(a, b):
        return a + (-b)

    def __mul__(a, b):
        products = [x * y for x in (a.lo, a.hi) for y in (b.lo, b.hi)]
        return Interval(min(products) // SCALE, ceil_div(max(products), SCALE))

    def __truediv__(a, b):
        require(b.lo > 0, "division requires a positive denominator")
        return a * Interval(SCALE**2 // b.hi, ceil_div(SCALE**2, b.lo))

    def square(a):
        lo = max(a.lo, -a.hi, 0)
        hi = max(abs(a.lo), abs(a.hi))
        return Interval(lo**2 // SCALE, ceil_div(hi**2, SCALE))

    def sqrt(a):
        require(a.lo >= 0, "negative square-root lower endpoint")
        lo = isqrt(a.lo * SCALE)
        hi = isqrt(a.hi * SCALE)
        return Interval(lo, hi + (hi * hi < a.hi * SCALE))

    def decimal(a, places=17):
        scale10 = 10**places
        lo = a.lo * scale10 // SCALE
        hi = ceil_div(a.hi * scale10, SCALE)

        def format_endpoint(x):
            sign = "-" if x < 0 else ""
            whole, frac = divmod(abs(x), scale10)
            return f"{sign}{whole}.{frac:0{places}d}"

        return f"[{format_endpoint(lo)}, {format_endpoint(hi)}]"


ZERO, ONE, TWO, FOUR = map(Interval, (0, 1, 2, 4))


def add(a, b):
    return (a[0] + b[0], a[1] + b[1])


def subtract(a, b):
    return (a[0] - b[0], a[1] - b[1])


def complex_multiply(a, b):
    return (a[0] * b[0] - a[1] * b[1], a[1] * b[0] + a[0] * b[1])


def cross(a, b):
    return a[0] * b[1] - a[1] * b[0]


def norm_squared(a):
    return a[0].square() + a[1].square()


def certify(code, p, q, earlier_upper_scaled):
    n = len(code)
    require(n >= 4 and (n & (n - 1)) == 0, "not a dyadic length")
    require(set(code) == {"+", "-"}, "invalid sign string")

    # Repeated half-angle formulas, starting from cos(pi/2)=0.
    c = ZERO
    for _ in range(n.bit_length() - 2):
        c = ((ONE + c) / TWO).sqrt()
    s = (ONE - c.square()).sqrt()
    zeta = (c, s)
    sin_half = ((ONE - c) / TWO).sqrt()

    edges = []
    z = (ONE, ZERO)
    residual = (ZERO, ZERO)
    for sign in code:
        a = z if sign == "+" else (-z[0], -z[1])
        edges.append(a)
        residual = add(residual, a)
        z = complex_multiply(z, zeta)

    # If w=(x,y), the repair is w/2 plus or minus the perpendicular
    # vector of length sqrt(1-|w|^2/4). Its orientation at r=0 assigns p,q.
    x, y = subtract(add(edges[p], edges[q]), residual)
    modulus_squared = norm_squared((x, y))
    require(0 < modulus_squared.lo <= modulus_squared.hi < 4 * SCALE,
            "the repair must have 0<|w|<2")
    factor = ((ONE - modulus_squared / FOUR) / modulus_squared).sqrt()
    orientation = cross(edges[p], edges[q])
    require(orientation.lo > 0 or orientation.hi < 0, "ambiguous branch")
    if orientation.hi < 0:
        factor = -factor
    corrected_p = (x / TWO + factor * y, y / TWO - factor * x)
    corrected_q = (x / TWO - factor * y, y / TWO + factor * x)

    # The inequality |a-b| < sin(pi/(2n)) suffices for an angle
    # shift < pi/(2n): for unit vectors the shift is 2*asin(|a-b|/2).
    for i, corrected in ((p, corrected_p), (q, corrected_q)):
        require(norm_squared(subtract(corrected, edges[i])).hi
                < sin_half.square().lo, "direction order not certified")
    edges[p], edges[q] = corrected_p, corrected_q

    order = sorted(range(n), key=lambda j: j + (n if code[j] == "-" else 0))
    vertices = []
    v = (ZERO, ZERO)
    for i in order:
        vertices.append(v)
        v = add(v, edges[i])

    # Exact closure and unit lengths follow from the formula. Check
    # convexity independently by evaluating every support determinant.
    for i in range(n):
        j = (i + 1) % n
        edge = edges[order[i]]
        for k in range(n):
            if k != i and k != j:
                require(cross(edge, subtract(vertices[k], vertices[i])).lo > 0,
                        "strict convexity not certified")

    squared_distances = [norm_squared(subtract(a, b))
                         for a, b in combinations(vertices, 2)]
    diameter = Interval(max(d.lo for d in squared_distances),
                        max(d.hi for d in squared_distances)).sqrt()
    perimeter = Interval(n) / diameter
    require(perimeter.lo * 10**10 > earlier_upper_scaled * SCALE,
            "improvement over the earlier upper bound was not certified")
    deficit = Interval(2 * n) * sin_half - perimeter
    print(f"n={n}: perimeter {perimeter.decimal()}; deficit {deficit.decimal()}")


if __name__ == "__main__":
    # Earlier upper bounds: 3.1403202340 and 3.1412752156.
    # See Ayala Hoffmann–Ayala Coppola, Proposition 6.7(6).
    certify("+++-+-+-++--+--+--++-+-+-+++--++", 29, 30, 31403202340)
    certify("-++++++-----+--+-+++--+---+--+++---++-+++-++---+-++-+++++------+",
            31, 32, 31412752156)
