#!/usr/bin/env python3
"""Verify the unique strict log-concavity failure for the KL families."""

import argparse


def multiply(left, right):
    product = [0] * (len(left) + len(right) - 1)
    for j, a in enumerate(left):
        for i, b in enumerate(right):
            product[j + i] += a * b
    return product


def add(*terms):
    result = [0] * max(map(len, terms))
    for term in terms:
        for j, value in enumerate(term):
            result[j] += value
    return result


def power(base, exponent):
    result = [1]
    for _ in range(exponent):
        result = multiply(result, base)
    return result


def verify(max_k):
    a, b = [1, 2], [1, 1]
    # Expanded coefficients in ascending order.
    p = [1, 10, 36, 62, 52, 17]
    f4 = [1, 9, 28, 38, 20, 1]
    bf3 = [1, 8, 22, 26, 12, 1]
    aa, ab, bb = multiply(a, a), multiply(a, b), multiply(b, b)
    graphs, inequalities = 0, 0

    for r in range(3):
        min_k = 4 if r == 2 else 3
        # Start at k=1: m=0, l=1+r, n=1+r.
        a_l, b_l = power(a, 1 + r), power(b, 1 + r)
        main = multiply(p, a_l)
        mix1 = [0] + multiply(f4, b_l)
        mix2 = [0] + multiply(bf3, a_l)
        tail = [0, 0] + multiply(bf3, b_l)

        for k in range(1, max_k + 1):
            if k >= min_k:
                s = add(main, mix1, mix2, tail)
                d = len(s) - 1
                if d != 2 * k + r + 6 or s[d] != 1:
                    raise ValueError(f"Unexpected degree or leading term at {k=}, {r=}")
                for j in range(1, d):
                    delta = s[j] ** 2 - s[j - 1] * s[j + 1]
                    if (j == d - 1 and delta >= 0) or (j != d - 1 and delta <= 0):
                        raise ValueError(f"Unexpected sign at {k=}, {r=}, {j=}: {delta=}")
                graphs += 1
                inequalities += d - 1
            # Both bundle exponents increase by one.
            main = multiply(main, aa)
            mix1 = multiply(mix1, ab)
            mix2 = multiply(mix2, ab)
            tail = multiply(tail, bb)

    return graphs, inequalities


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--max-k", type=int, default=399)
    args = parser.parse_args()
    if args.max_k < 3:
        parser.error("--max-k must be at least 3")
    graphs, inequalities = verify(args.max_k)
    print(f"Verified {graphs} graphs and {inequalities} inner inequalities (k <= {args.max_k}).")
