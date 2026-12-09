#!/usr/bin/env python3
"""Exact rational checks in the C5-link spectral obstruction.

The analytic tail, small-argument bound, and interpolation are proved
in c5-link-spectral-obstruction.md and do not rely on numerical Bessel calls.
"""
from fractions import Fraction as Q


def j0_interval(s: Q) -> tuple[Q, Q]:
    """Odd/even Taylor sums at orders 49 and 48, with s=x*x/4."""
    assert 0 <= s <= 169 < 49 * 49
    term = total = Q(1)
    for k in range(1, 50):
        term *= -s / (k * k)
        total += term
        if k == 48:
            hi = total
    return total, hi


def run() -> None:
    assert Q(1, 100) + Q(5, 4) * Q(77, 100) ** 2 < Q(87, 100) ** 2
    assert Q(87, 100) ** 2 * 33**2 < 64 * 13
    assert Q(134, 800) < Q(1, 5)
    assert Q(99, 100) ** 2 / 3 > Q(8, 25)

    bounds: list[Q] = []
    for m in range(10, 131):
        s = Q(m * m, 400)  # t=m/10
        low1, _ = j0_interval(s)
        low2, _ = j0_interval(4 * s)
        _, high3 = j0_interval(3 * s)
        lower = 8 + 3 * low1 + 14 * low2 - 25 * high3
        assert lower > Q(1, 5), m
        bounds.append(lower)

    assert len(bounds) == 121
    minimum = min(bounds)
    print(
        "121 exact grid lower bounds exceed 1/5; "
        f"smallest is at t={(bounds.index(minimum) + 10) / 10:g}. "
        "Tail, interpolation, and radius-100 rational comparisons pass."
    )


if __name__ == "__main__":
    run()
