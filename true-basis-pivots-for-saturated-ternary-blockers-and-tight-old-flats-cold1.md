# Independent Cold1 review: true rational pivots, saturated ternary blockers, and a tight old subfamily

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

**Verdict: PASS**, for the frozen hypotheses and for the separate, specifically stated order-four 0013 implication. No gap in the pivot, finite near-character data, genuine group extensions, or extremal increment was found. In particular this does not remove all high-m3 cases.

**Inputs checked.** Primary manuscript: `true-basis-pivots-for-saturated-ternary-blockers-and-tight-old-flats.md`. I read the relevant classifications and their hypotheses in `characteristic-three-gram-specialization-and-all-rank-three-ternary-blockers.md` §§1–2 and the actual-group 0013 chamber result in `small-cyclic-quartet-complete-chambers-and-exceptional-four-contact.md` §§3–4. I independently enumerated the marked near-functionals; I did not run the paper's one-zero/sign-enumeration code for that verification.

### 1. Pivot in the actual marked groups

H is the actual finitely generated torsion-free abelian span; B is a rational basis of its span, not necessarily an integer basis of H or a basis of H/3H. A physical mark y outside B has at least two actual rational B-support indices. Support is nonempty since the vector is unit, and a one-term rational expansion in a unit vector would have coefficient ±1, forbidden for distinct unoriented marks. If chi vanishes only at y among A and is nonzero on b in this *rational* support, its old zero list is B₀(chi) plus y. No rational combination of B₀ can make y since its unique basis expansion uses that omitted b. Hence the zero list is rationally independent, a genuine integer basis of the subgroup *it generates*, giving a homomorphism of that group to F₂ assigning one to each mark. No extension of that binary map to all of H is required for an intrinsic binary side. The restricted chi on the nonzero marks is a genuine ternary character inherited from H. This can change several assignments from the old partition; the reasoning never divides the rational coefficients modulo three. I find no claim of an unimodular one-slot exchange.

### 2. Saturation and the common annihilator

The listed relation rows must span the entire kernel for S in the ambient true V=H/3H. The other indexed A marks are independent modulo its span V_S by explicit hypothesis. In the cited automatic case let M be the actual integer span of A: surjectivity M/3M→H/3H forces rank M≥rank H by dimension, while containment forces the reverse inequality. The map is then an isomorphism. The kernel for all indexed A has dimension |A|−rank M=s; the s independent rows supported on S exhaust it. This indeed excludes any further dependence on the other columns, even modulo V_S. Local masks without such saturation or independent variation do not suffice.

Choose a linear complement using the independent remaining marked axes, and then the unmarked directions. For each y∈S, a genuine near-functional on V_S has nonempty extensions of the required kind: assign each remaining marked axis either 1 or 2 independently; values on unmarked complementary axes are arbitrary. Subtract two extensions differing on only one coordinate. In F₃ the difference between 1 and 2 is a unit, so any vector annihilated by *all* near-functionals has zero component in each remaining marked and unmarked direction. Its V_S part is killed exactly by the span of the local near-functionals. This proves U_y has exactly the stated dimension, including the degenerate S singleton where V_S=0 and the local near-character is the zero functional. The optional variant also holds: in a direct sum with V_T, taking the same near-functional on V_S and opposite feasible assignments ±lambda on V_T gives difference 2lambda. If those feasible assignments span V_T*, this detects every nonzero V_T coordinate; unconstrained directions are handled separately.

### 3. Independent finite verification

I enumerated all 3^n vectors, not only those with the required support, retained solutions of all displayed row equations, and used independent Gaussian elimination over F₃ to rank the rows and the near-vectors. For each coordinate I then took the representatives with first nonzero entry 1, retaining the zero vector in the singleton case. Thus obvious sign pairs, actual zero lines, and the full kernel cardinalities were tested independently of the author's generator.

| Number of marks | Dependency row rank | Number of all solutions | Solutions nonzero everywhere | Dimension of span of near-assignments per omitted coordinate | dim U_y |
|---|---:|---:|---:|---:|---:|
| 1 | 1 | 1 | 0 | 0 | 0 |
| 4 | 2 | 9 | 0 | 1 | 1 |
| 6 | 3 | 27 | 0 | 1 | 2 |
| 7 | 3 | 81 | 0 | 2 | 2 |

Ordered outputs, one row per omitted coordinate (opposite signs suppressed):

    1 mark: 0
    4 marks: 0111; 1012; 1201; 1120
    6 marks: 011111; 102111; 110222; 122012; 111201; 112210
    7 marks:
        0111111, 0111222
        1012111, 1012222
        1201111, 1201222
        1120111, 1120222
        1111012, 1222012
        1111201, 1222201
        1111120, 1222120

Independent enumeration recipe: for each integer k from 0 to 3^n−1 take all n base-three digits as the assignment. Retain x if D x = 0 modulo 3. Count full-support x, and for a single zero at coordinate y collect x with the indicated sign normalization. Ordinary row reduction of that collection gives the penultimate table column. Because S spans V_S, evaluation on its generators injects V_S* into F₃^S with image the full orthogonal complement of the kernel rows. Thus ranks of assignment arrays equal ranks of the actual functionals, not just counts of patterns.

As a cross-check on the invoked classification, I also enumerated the simple projective relation-column sets in dimensions 1, 2, and 3, computing attainable signed sums by subset recursion, filtering for full span and for zero unattainable on the full set but attainable after deleting each individual constraint/column. Grouping by all invertible matrices over F₃ (ordinary GL(s,F₃), computed by testing all possible images of the basis) gave one singleton orbit of size 1, one four-mark orbit of size 1, and two rank-three orbits of 6 and 7 marks of sizes 234 and 78, respectively. The manuscript's displayed rows match the cited representatives and the near-data above. This needs no assumption about the physical Gram ring containing or omitting 1/3.

### 4. Counting, and the tight subset without local independence

If there is no pivot, every rational support mark b of every y∈S must have its true residue in U_y. Otherwise the definition of this common annihilator directly supplies a permitted chi with chi(b) nonzero. Thus all these indexed B residues lie in V_S. For the low masks dim U_y≤1 cannot accommodate two linearly independent support indices. For the two rank-three masks, dim U_y=2 and U_y are pairwise different: for z different from y take any near-functional zero at y; it is nonzero at z, whereas v(z) belongs to U_z. Under the local independence assumption there are at most d indexed B residues in V_S and each U_y contains at least two of them, independent; that pair spans the plane U_y. The number of possible such planes is at most binom(d,2). Six exceeds binom(3,2)=3; seven exceeds binom(4,2)=6. The count uses common indexed B slots, not a completely new basis for each y, and does not count rational support size via reduction.

Without independence let T be just the union of the true rational support slots, X=S∪T. Then r_Q(X)=|T|, as S lies in the rational span of T; its residue span in H/3H is exactly V_S because it contains S, while v(T)⊂V_S. Since S and T are disjoint indexed lists, m3_H(X)=|X|−|T|−d=|S|−d=s. If v(T) were independent, the preceding contradiction would apply using this one list T alone. This proves genuine residue dependence of T, not the existence of a true rational relation among B. No closure of X in any matroid is needed for the extremal comparison; the statement certifies an actual subset. Injection into G/3G is needed to preserve its mod-three rank when passing to the ambient m3_G.

### 5. The specific 0013 extremal implication

Here one is in the stipulated genuine old central/binary factorization and the equal-unit-height 1111 case in the old quotient relative to the central subgroup, of cyclic order four and type (0,0,1,−1). Compare ranks in the *ambient* group G. From r_Q(S)=d obtain exactly three independent rational relations on S because |S|=d+3. By |A|−r_Q(A)=3 these already exhaust the rational relations on A. Consequently every relation-support mark C_A lies in S; this step would fail if r_Q(S)>d. Under no pivot v(T)⊂V_S and b3_H(B)>d, so T misses a rational basis slot; hence r_Q(X)<r. By injection H/3H→G/3G the just-proven old value is m3_G(X)=3.

A genuine non-P forbids rephasing the old A so that any three outsiders are also central: the unused outsider adds a rationally independent nonzero height to the binary B. I checked the exact support assertion in the companion chamber paper. For repeated marks a,b and singletons c,d, strict failure for every old central phase confines its values on a−b, J=2(c−d), I_a=2a−c−d and I_b=2b−c−d to open central arcs. There is an actual old central phase here. Variation of any nonzero coloop coefficient through the entire closed central arc cannot be contained in the open central arc, which proves membership in the *integer* subgroup generated by the old rational noncoloops C_A. The identities 2I_a∓J=4(a−c),4(a−d), their b analogues, 2J=4(c−d), and the repeated difference already in that subgroup together give 4(e_i−e_j)∈〈C_A〉 for every pair. The use of all these cross differences belongs to 0013, not to an arbitrary two-repeated-class pattern.

Since these multiples are in 〈X〉 and 4 is invertible over both Q and F₃, all outsiders project to one coset modulo the corresponding X spans. The common unit free height, which is zero on X, certifies an actual independent direction over Q and after reduction modulo three. Thus both ranks increase by exactly one. Cardinality increases by four, hence m3_G(X∪E)=3+4−1−1=5; rational rank rises from <r to ≤r, strictly below rank G=r+1. This contradicts the assumed ceiling of three on every proper-rank subset. There is no extremality conclusion for other chambers or for a mere abstract obstruction in F₃.

### 6. Full P from a pivot and real character extension

G/H free of 3-torsion gives H∩3G=3H: if 3g∈H then g+H has order dividing 3, hence g∈H. This yields the required injective H/3H→G/3G and a linear extension chi₀. For chi₀+t times the free height reduced modulo 3, each of the four outsiders is zero at exactly one t, because its individual height is nonzero modulo 3. Among three choices at least one has at most one zero outsider. Nonzero values give the genuine circle character values 1/3 or 2/3. The old zero family from the pivot was rationally independent, and one possible outer zero mark adds a nonzero rational height, so assigning 1 on every generator gives a binary character on its actual generated subgroup. No claim that arbitrary characters extend across 3-torsion is used.

**Editorial only.** In §4 spell out that 0013 is the torsion class pattern in (〈A〉+〈E〉)/〈A〉, while the no-3-torsion embedding and m3 comparison concern H=〈F〉 and ambient G. Naming the precise companion file/section would aid independent readers. In the saturated automatic case explicitly saying “surjectivity plus rank M≤rank H forces equality” removes a small implicit step. These are exposition improvements, not missing premises in the stated genuine branch.
