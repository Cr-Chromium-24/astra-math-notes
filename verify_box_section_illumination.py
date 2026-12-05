#!/usr/bin/env python3
"""Finite exact checks of the projected slab formulas, independent of their proofs."""
from fractions import Fraction
from functools import lru_cache
from itertools import product


def adjacent(x, y):
    return sum(a != b for a, b in zip(x, y)) == 1


def check(d, weights, width, lower, upper):
    cube = list(product((0, 1), repeat=d))
    value = {x: sum(a * b for a, b in zip(weights, x)) for x in cube}
    low = [x for x in cube if value[x] < lower]
    kept = [x for x in cube if lower <= value[x] <= upper]
    high = [x for x in cube if value[x] > upper]
    if not (low and high):
        threshold = upper if not low else sum(weights) - lower
        predicted = sum(s <= threshold for s in value.values()) + sum(
            a > threshold for a in weights
        )
    else:
        paths = [
            frozenset((a, b, c))
            for a in low
            for b in kept
            for c in high
            if adjacent(a, b) and adjacent(b, c)
        ]

        @lru_cache(None)
        def hit(chosen):
            p = next((p for p in paths if not p & chosen), None)
            return 0 if p is None else 1 + min(hit(chosen | {v}) for v in p)

        predicted = len(kept) + hit(frozenset())

    # Enumerate actual vertices and independently solve the direction set cover.
    vertices = [tuple(map(Fraction, v)) for v in kept]
    for v in cube:
        for i, a in enumerate(weights):
            if v[i]:
                continue
            for plane in (lower, upper):
                if value[v] < plane < value[v] + a:
                    x = list(map(Fraction, v))
                    x[i] = (plane - value[v]) / a
                    vertices.append(tuple(x))
    covers = set()
    for code, slope in product(cube, (-1, 1)):
        if (slope > 0 and all(code)) or (slope < 0 and not any(code)):
            continue
        mask = 0
        for i, x in enumerate(vertices):
            v = sum(a * b for a, b in zip(weights, x))
            if (v == lower and slope < 0) or (v == upper and slope > 0):
                continue
            if any(
                (p == 0 and sign == 1) or (p == 1 and sign == 0)
                for p, sign in zip(x, code)
            ):
                continue
            mask |= 1 << i
        if mask:
            covers.add(mask)

    @lru_cache(None)
    def cover(mask):
        if not mask:
            return 0
        first = mask & -mask
        return 1 + min(cover(mask & ~c) for c in covers if c & first)

    assert predicted == cover((1 << len(vertices)) - 1), (weights, width, lower, upper)


def main():
    checked = 0
    for d in (2, 3):
        for a in product(range(1, 4), repeat=d):
            r = sum(a)
            for width in range(max(a), r + 1):
                for t in range(1, 2 * (r + width)):
                    upper = Fraction(t, 2)
                    lower = upper - width
                    if max(lower, 0) < min(upper, r):
                        check(d, a, width, lower, upper)
                        checked += 1
    print(f"Exact rational direction/set-cover checks passed: {checked}")


if __name__ == "__main__":
    main()
