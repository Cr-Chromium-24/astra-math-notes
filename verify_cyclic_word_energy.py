"""Replay a known positive control for a cyclic energy certificate."""
from fractions import Fraction
for L in (4, 6, 8, 10, 12):
    P = L*L
    # Difference L-1 connects 1 and L in every translate of (0,1,L).
    # A 2-color assignment has at least one monochromatic edge per triangle.
    # Each oriented shift is counted once by the P translated triangles.
    shifts = (1, L, L-1)
    word = [i % 2 for i in range(P)]
    energy = Fraction(sum(word[i] == word[(i+d) % P] for d in shifts
                          for i in range(P)), 3*P)
    assert energy == Fraction(1, 3)
    if L >= 8:
        assert energy > Fraction(2, L)
print('Triangular fixture: exact E=e_L=1/3, positive certificate at L=8.')

