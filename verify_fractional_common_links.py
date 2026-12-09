#!/usr/bin/env python3
"""Replay the common-link overlap screening for the published P1--P7 catalog.

Uses only Python's standard library and the explicit representative palettes.
It checks necessary overlap conditions, not existence of geometric colorings.
"""
from itertools import combinations, product

LABELS = "123456"
RAW = (
    "123 124 125 126 134 136 234 235 236 246 256 346 356 456",
    "123 124 125 126 134 135 136 234 235 236 256 346 356 456",
    "123 124 125 134 136 146 234 236 246 256 345 346 356 456",
    "123 124 125 134 135 136 146 234 236 256 345 346 356 456",
    "123 124 125 126 134 136 146 156 234 236 246 256 356 456",
    "123 124 125 126 134 135 136 146 156 234 236 256 356 456",
    "123 124 125 126 134 136 145 156 234 235 246 256 356 456",
)
EXPECTED_PAIRS = (
    "14 15 16 23 45 46", "15 16 23 45 46 56", "12 15 16 25 26 34",
    "15 16 26", "12 34 35 36 45 46", "16 23 25 35 46", "15 16 25 26",
)
EXPECTED_TRIPLES = ("145", "456", "125", "", "345", "", "")
EXPECTED_MATCHING_MISSING = (
    {"15|23|46": {"245", "345"}, "16|23|45": {"135"}},
    {"15|23|46": {"245", "345"}, "16|23|45": {"246"}},
    {"15|26|34": {"235", "245"}, "16|25|34": {"135", "145"}},
    {},
    {"12|35|46": {"145", "245"}, "12|36|45": {"135", "235"}},
    {},
    {},
)


def common_triangle(profile, selected):
    rest = set(LABELS) - set(selected)
    return any(
        all(tuple_sorted((u, v, t)) in profile
            for u, v in combinations(three, 2) for t in selected)
        for three in combinations(sorted(rest), 3)
    )


def tuple_sorted(chars):
    return "".join(sorted(chars))


def perfect_matchings(labels):
    if not labels:
        yield ()
        return
    for i in range(1, len(labels)):
        for rest in perfect_matchings(labels[1:i] + labels[i+1:]):
            yield (labels[0] + labels[i],) + rest


def check():
    all_matches = list(perfect_matchings(LABELS))
    assert len(all_matches) == 15
    every_face = {tuple_sorted(t) for t in combinations(LABELS, 3)}
    for k, raw in enumerate(RAW, start=1):
        profile = set(raw.split())
        assert len(profile) == 14 and profile <= every_face
        complement = lambda f: tuple_sorted(set(LABELS) - set(f))
        assert sum(complement(f) in profile for f in profile) == 8
        assert all(f in profile or complement(f) in profile for f in every_face)
        pairs = {tuple_sorted(t) for t in combinations(LABELS, 2)
                 if common_triangle(profile, t)}
        triples = {tuple_sorted(t) for t in combinations(LABELS, 3)
                   if common_triangle(profile, t)}
        assert pairs == set(EXPECTED_PAIRS[k-1].split())
        assert triples == set(EXPECTED_TRIPLES[k-1].split())

        missing_by_matching = {}
        unexcluded = {}
        for matching in all_matches:
            if not set(matching) <= pairs:
                continue
            bit_false = [bits for bits in product((0, 1), repeat=3)
                         if tuple_sorted(pair[b] for pair,b in zip(matching,bits))
                         not in profile]
            missing = {tuple_sorted(pair[b] for pair,b in zip(matching,bits))
                       for bits in bit_false}
            key = "|".join(matching)
            missing_by_matching[key] = missing
            if any(sum(b != c for b,c in zip(i,j)) == 1
                   for i,j in combinations(bit_false,2)):
                continue
            unexcluded[key] = missing
        assert missing_by_matching == EXPECTED_MATCHING_MISSING[k-1]
        if k <= 2:
            missing_face = ("135", "246")[k-1]
            assert unexcluded == {"16|23|45": {missing_face}}
            preferred = "23"[k-1]
            assert all(tuple_sorted((p[0], preferred, p[1])) in profile
                       for p in product("16", "45"))
        else:
            assert not unexcluded
        print(f"P{k}: {' '.join(sorted(pairs))}; triples {' '.join(sorted(triples)) or '-'};"
              f" matching survivors {sorted(unexcluded)}")


if __name__ == "__main__":
    check()
