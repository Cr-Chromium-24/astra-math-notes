from itertools import combinations, product
from functools import lru_cache

FULL = 0b111111
ENDS = 0b100001

def mask(vertices):
    return sum(1 << (v-1) for v in vertices)

def path_supports():
    E = [mask((i, i+1)) for i in range(1, 6)]
    results = set()
    for sub in product((0,1), repeat=5):
        M = 0
        for e, take in zip(E, sub):
            if take:
                if M & e:
                    break
                M |= e
        else:
            results.add(M)
    return results

U = path_supports()
LOSS = sorted({A ^ B for A in U for B in U if A != B and (A & B) == B
               and ((A ^ B) & ENDS) != ENDS})

@lru_cache(None)
def partitions(R):
    if not R:
        return ((),)
    w = R & -R
    return tuple((D,) + P for D in LOSS if (D & w) and (D & R) == D
                 for P in partitions(R ^ D))

def mains():
    allowed = [0b1100, 0b0101, 0b1001, 0b0110,
               0b1010, 0b1101, 0b1110]
    choices = compatible_color_choices = completions = survivors = 0
    for local in product(allowed, repeat=4):
        A = [ENDS, ENDS, 1, 32]
        for low, stamp in enumerate(local, 1):
            for j in range(4):
                if (stamp >> j) & 1:
                    A[j] |= 1 << low
        choices += 1
        for tail_color, alpha, beta in product((2,3), range(5), range(5)):
            C = [0, 1, 2, tail_color]
            required = [FULL] * 5
            required[alpha] &= ~mask((2,3))
            required[beta] &= ~mask((4,5))
            for j in range(4):
                color = C[j]
                if (required[color] & A[j]) != A[j]:
                    break
                required[color] ^= A[j]
            else:
                menus = [partitions(R) for R in required]
                if any(not menu for menu in menus):
                    continue
                compatible_color_choices += 1
                for outside in product(*menus):
                    completions += 1
                    attachments = A + [D for P in outside for D in P]
                    for i,j in combinations(range(6), 2):
                        bits = (1 << i) | (1 << j)
                        count = sum((D & bits) == bits for D in attachments)
                        if count > 2 - (j-i == 2):
                            break
                    else:
                        survivors += 1
    print(choices, compatible_color_choices, completions, survivors)
    assert len(U) == 13
    assert len(LOSS) == 13
    assert (choices, compatible_color_choices, completions, survivors) == (2401, 680, 7396, 0)

if __name__ == "__main__":
    mains()
