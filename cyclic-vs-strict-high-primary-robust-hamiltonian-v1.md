# Robust Hamiltonians at the four cyclic/strict mixed high primaries

Working mathematical manuscript. Prepared with GPT-6.2 Astra Ultra and checked independently in a separate review. Not peer reviewed.

## Scope and dependency

Use the identical fixed ordinary/binary/witnessed-triple terminal proper sample, original retained unequal-five YX, no four–five edge, Y exact active C5, and X strict of the [cyclic/strict high-primary reduction](cyclic-vs-strict-two-source-high-reduction-v1.md). Suppose one primary P is high. The cited reduction makes P exactly five and the other primary V=hbd low and gives four necessary signed menus. Here we refine the **robust graph of P itself**, without assuming its components attached, its robust graph a pentagon, or its active graph exactly a fork. This proof does not claim a configuration exists or eliminate every high primary. It does not depend on the later exclusion of two low primaries.

## 1. A robust pair cannot hide from a fixed incoming signed row

Let i,j be a pair retained by X at P with opposing true X→P roles τ. The earlier actual source comparison confines the **whole** nearby supports at P of these labels to opposite closed sides of Γ_X. Any common compact connected nondegenerate set sufficiently near P therefore lies on the short circle Γ_X near P, and contains a nonempty relative open interval on that circle. A generic point of the interval must carry both i,j. In the signed replay such a point is at x₂⁻ or x₂⁺. Thus if neither slot has a permitted list containing both i,j, the pair cannot be robust at P. The same test holds for a pair retained by Y with opposing σ, now on y₁⁻ or y₁⁺. When both tests apply, it must pass both separately. This argument concerns robust common continua that can be detached from P; it uses no local component choice at P and no exact-pair/no-masking assertion for these incoming rows. A third label cannot save a pair if no admissible list contains the pair at all.

The [standalone exact replay](cyclic-vs-strict-high-primary-robust-hamiltonian-v1.js) runs the original high model with its exact five-only degree cap and computes the following four incoming domains. Row numbering agrees with the cited high proof. Lists separated by a slash are alternatives, not simultaneous requirements.

| Row | x₂⁻ | x₂⁺ | y₁⁻ | y₁⁺ |
|---|---|---|---|---|
| 1 | ck | d/ad | k/ak | bd |
| 2 | bc/ck | d/ad | ac | bd |
| 3 | ah/ak | d/cd | ac | hd |
| 4 | ak | d/cd | k/ck | hd |

The actual compulsory P activations are ab,cd,dk in rows 1/2, and hc,ad,dk in rows 3/4. Exclude those from the robust graph as well, but do not infer activity from failure of robustness.

## 2. A unique cycle and its complementary activity menu

P is matched from the two disjoint compulsory activations. It has no four-neighbor in the fixed high component and has a different-list five neighbor among X,Y. Thus the [matched Hamiltonian theorem](five-cut-hamiltonian.md) gives a robust pentagon. On the resulting allowable graph (§1), check the twelve unoriented cyclic orders with one fixed initial hue. In each of the four rows only one cycle survives; hence all its edges really are robust. Every other robust edge is among the displayed optional chords. Activity lies in the complement of the mandatory cycle.

| Row | Mandatory robust order at P | Only optional robust chord | Additional active possibilities beyond the compulsory three |
|---|---|---|---|
| 1 | a–d–b–c–k–a | none | ac,bk |
| 2 | a–c–k–b–d–a | bc | bc,ak |
| 3 | a–c–d–h–k–a | ah | ah,ck |
| 4 | a–h–d–c–k–a | none | ac,hk |

In rows 2/3 the same-named optional robust and active edges are mutually exclusive. No listed optional edge is asserted to exist. In particular a nonrobust allowed activation cannot be discarded merely because it failed the robust test. The active type at P before the next observation is an exact fork, a spanning P5 obtained by one bridge, or an exact C5 obtained by both bridges. The absence of a central triple at P would also follow from [the fork-subgraph triple theorem](five-fork-2-triples.md), which unlike the exact-fork incident-edge theorem assumes only the three named pairs. That absence is not used in this cycle determination.

## 3. The first and fourth rows cannot give a cyclic P

Set T=X+P, the other common primary of the edge XP besides Y. From the compulsory intersections of x₁⁻/⁺ and p₀⁻/⁺, T carries hbcdk in row 1 and ahbdk in row 4; thus T is high in those two rows. The edge XP is unequal five–five and is retained, e.g. by [one-strict-end automatic retention](strict-endpoint-automatic-retention-v1.md). If P were exact active C5, the **original** cyclic/strict high-primary theorem (not this refinement) would apply to PX, since X is still strict. It forbids both its primaries being high, but Y and T are high. So the two optional active edges cannot both be present in rows 1/4. This is a direct reapplication to a new edge, not an assertion that P is cyclic in order to obtain the graph restrictions in §2.

Rows 1/4 therefore leave exact fork or exact active P5; rows 2/3 have not excluded exact active C5. None of these is said realized. The first remaining obstruction is to rule out an actual fork or spanning-path primary in these menus, or to control the still-possible cyclic branch in rows 2/3.
