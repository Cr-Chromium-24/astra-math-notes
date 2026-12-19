# Finite congruence textures cannot extend the Fano–hex selector

*Developed with GPT-6.2 Astra Ultra; independently checked. Not peer reviewed.*

## Statement
Use the seven old hues of the infinite open regular-hexagon tiling on the triangular center lattice with spacing 4/5 and old hue h(a,b)=a+3b mod 7; use fine menus M_k={(k+d mod 7) mod 6 : d in {0,1,3}}. Write η=(1+i√3)/2 and R=(5+i√11)/6. Let A=Z[η,1/3,R,R^{-1}] inside C. For every unital homomorphism π from A to a finite ring, there is no function f(h,π(x)) selecting a proper menu-respecting fine label on all x in A that lie strictly inside an old cell. This only excludes a specified factorization on a specified domain. In particular actual geometric-position information modulo physical periods is not the same thing as this finite arithmetic texture.

## The template
A column is a tuple s of length seven with s_k ∈ M_k. A compatible pair of columns s,t would have s_k ≠ t_l for every k≠l. No such pair exists. The optional [Python cross-check](verify_fano_finite_congruence.py) enumerates all 3^6·2=1,458 legal columns and all 1,063,611 unordered pairs including repeats; for each it finds some repeated fine label across distinct indices. Criterion: for each fine label c, mark by bitsets I_c,J_c the indices where it occurs in s,t. If both masks are nonempty, no conflict contributed by c is equivalent to I_c=J_c a singleton. Symmetry justifies unordered enumeration. The following direct proof also establishes the column obstruction without computation.

### A direct proof of the two-column obstruction

Number the seven points 0 through 6 modulo 7. The seven triples L_k=k+{0,1,3} are the Fano lines: each pair is on exactly one line because the six directed nonzero differences among 0,1,3 are the six nonzero residues. The proposed menus are these lines after identifying 0 with 6.

Suppose compatible columns s,t existed. Each column uses some label twice, and any such repeated label cannot occur in the other column. Thus among the six labels there are at least two different exclusive ones, and at most four shared labels. A shared label c can occur only once in each column, in the same row k(c); and different shared labels have different such rows.

Temporarily color source-only labels red, destination-only labels blue, and unused labels arbitrarily. A row with no shared selection already has two differently colored menu entries. It remains to color the shared labels, protecting previously secured witnesses. For every nonempty set T of t≤4 currently uncolored labels, fewer than t entire menus lie in T: its preimage among the seven Fano points has at most t+1 elements. The maximal numbers of lines contained in a set of at most 2,3,4,5 points are respectively 0,1,1,2. For 4 points, two distinct lines have union size 5; for 5 points, the two missing points together belong to five of the seven lines (three through each and one in both). The other bounds are immediate. Consequently among the t distinct rows k(c), c in T, at least one has a menu entry already colored. Give its uncolored c the opposite color. Iteration ensures that every row contains red and blue.

Pull back red and blue along the identification to the seven original points. In a Fano plane with every line bichromatic, each of seven lines has exactly one monochromatic unordered pair. But any bipartition of the seven points has at least C(3,2)+C(4,2)=9 monochromatic pairs, and each pair belongs to exactly one line. Contradiction.


## Why it applies
The unit R is not a root of unity: if it were, R+R^{-1}=5/3 would be a rational algebraic integer and hence an integer. Let m be the multiplicative order of π(R), using m=1 also in the trivial quotient. The set of unit directions R^{mn} is dense on the physical circle, all with the *same* image 1. Each nonempty π-fiber is dense in C: if d is the additive characteristic of the finite image, d Z[η,1/3] is in the kernel and is dense (for the trivial quotient take d=1). Hence every hue occurs at every residue.

Fix the source residue 0 and destination residue π(1). For each k≠l, choose neighboring old centers with these hues. Indeed axial steps ±(1,0), ±(0,1), ±(1,−1) give the six nonzero hue differences mod 7. Write their centers c,c+(4/5)e, with e a unit direction. The interior points c−e/10 and c+(9/10)e have separation e; these lie strictly inside their hexagons because each center deviation has norm 1/10 and the inradius is 2/5. For u in a small open arc about e, there is a nonempty open set of x with x in the first cell and x+u in the second (one can keep x=c−e/10 and perturb). Choose such u=R^{mn}; then choose an x in that open intersection with π(x)=0. Now x+u has residue π(1), giving a real unit edge requiring f(k,0)≠f(l,π(1)). Doing this for every ordered pair k≠l yields exactly the impossible compatible column pair. If π is trivial, both columns coincide, also excluded.

This is stronger than checking a single mesh period: for the entire rotation-rich ring, no finite residue quotient, of any cardinality, can be the only auxiliary label beyond the old hue. It does not rule out other geometric textures even on A, the original seven-layer construction, or any ordinary plane coloring. In particular it does not promote dense discrete tests to general plane tests.
## Finite additive states are also excluded for the Fano–hex selector

Keep precisely the old hexagonal hues, menus, strict-interior domain and ring A above. If H is any finite-index subgroup of the additive group of A, no proper menu selector on that domain factors as f(h(x), x+H).

Indeed, set d=[A:H]. The finite additive group A/H has order d, so dA is contained in H. Write B=Z[1/3]. The identities η²=η−1, R²=(5/3)R−1 and R⁻¹=5/3−R show that A is spanned as a B-module by 1, η, R, ηR; this does not need freeness. The ring B/dB is finite: write d=3^v e with e coprime to 3, so dB=eB and reduction mod e sends m/3^j to m times the inverse of 3^j modulo e (with the zero ring for e=1). Consequently the unital ring quotient A/dA is finite (at most e^4 elements). The map A/dA → A/H sending x+dA to x+H is well-defined and additive because dA is contained in H. No multiplicative structure on A/H is assumed. Any selector of the stated form would therefore factor through the finite unital ring image A/dA, contradicting the finite arithmetic obstruction.

This concerns genuinely finite additive-state quotients on the specified dense ring. It makes no claim about coloring as a function of geometric position modulo an ordinary lattice of physical translations, whose restriction to A need not even have finite index.

