# No three pins are mandatory in every compatible choice from two five-pin rings

**Geometric theorem (finite exact proof).** Let a,b be two distinct plane sites, and A,B each consist of five distinct points at unit distance from a,b respectively. Neither center occurs as a pin on either shore. A compatible choice is a pair of distinct pins from A and a pair of distinct pins from B whose physical union is unit-independent. The shores may share up to two physical pins. Then the intersection, over all compatible choices, of their physical unions has size at most **two**.

**Critical-core consequence.** In any finite seven-vertex-critical planar unit-distance graph with exactly two nonempty degree-six components, the induced high graph H contains at least two distinct induced six-vertex-critical subgraphs. Edges at geometric distance one need not all be marked. Indeed H needs six hues by the prior theorem. If its six-critical induced vertex set were unique, the separately established singleton/leafless exclusions force both low components to be nonsingletons with leaves. The paired local palette and intersection argument (using the published lower bound v₆≥42 of [de Grey and Parts](https://arxiv.org/pdf/2303.14714), p. 3) then forces a common physical triple in **all** compatible repeat unions over opposite leaf choices. Fixing one opposing pair of degree-one lows gives two five-pin rings satisfying the geometric theorem, a contradiction. This does not disallow high cores with more than one six-critical induced subgraph or settle six-colorability.

The verifier is `[verify_five_rings_no_mandatory_triple.js](verify_five_rings_no_mandatory_triple.js)` (standalone ECMAScript, no libraries; run with Node or import its `run()`). The following specifies precisely the finite reduction and why every rejection is exact.

## 1. Finite abstract ring and cross shapes

Translate a to 0 and write b=d≠0, interpreted as a complex displacement (not necessarily positive real). Use directions x=A-site and z=d−B-site, both unit. Thus a cross unit contact is exactly the equation x+z+t=d with a third unit direction t. The directions equal to d are absent from both labeled shores because neither center is a pin. If a unit direction x is fixed, d−x is nonzero, and the unordered unit pair with that sum is unique whenever it exists (the two intersections of unit circles, allowing tangency). Hence cross contacts are confined to one three-summand multiset of directions at a time. A triple of distinct directions gives a six-cycle on its two copies with the equal-label matching omitted; a repeated triple gives at most a four-vertex path, and a threefold repetition at most one edge. If the multiset contains d then |d|=1 and the d label is prohibited, leaving only matching contacts between opposite directions. Thus each cross component is an isolated pin, an alternating path with two through five vertices, or a full six-cycle. No identification of actual physical pins is made in this labeled graph.

The internal unit graph on either ring is a subgraph of separate regular six-cycles (unit angular steps are ±60°), and, on five points, is a forest of paths. The program generates all 206 labeled path forests on five indices by ranging over the ten possible edges, excluding degree greater than two and cycles. Cross-component types are ordered: isolated A; isolated B; edge; three-vertex path with A majority; three-vertex path with B majority; four-vertex path; five-vertex path with A majority; five-vertex path with B majority; six-cycle. The numbers are 0 through 8, and reversing an even path accounts for either initial shore. Enumerate sorted multisets of these types giving five pins on each shore. This yields 55 cross shapes up to independent relabeling of each shore; all internal graphs are still enumerated on those labeled shores. It is harmless that some abstract patterns are not geometrically realizable.

## 2. Exact screening for a common physical triple

For each pair of internal graphs and a cross pattern, enumerate the possible nonunit label pairs on each shore whose union has no cross edge. This is the list of compatible choices in the geometric graph. In a bit-mask implementation each allowed A pair specifies the allowed B-pair mask; intersect the used labels of A and B over these choices. The code checks that every abstract pattern already has at least one compatible choice; this is also the known (5,5) selection theorem.

There can be at most two shared physical sites by intersection of the two unit circles. For a potential identity A_i=B_j, the cross edge (i,j) must be absent; moreover the internal A-neighborhood at i must equal the cross A-neighborhood of B_j, and similarly with the other shore. These are necessary conditions, used only to overinclude potential identities. A site obtained by merging those two labels is mandatory exactly if each compatible choice contains at least one of them. Enumerate zero, one or two distinct matched identities of this mandatory kind; for each, remove their constituent label bits from the mandatory-label intersection and add one for each mandatory merged site. This detects every way an actual embedding could have three mandatory physical sites. Indeed a nonmandatory actual identity is avoided as a whole by some choice and hence neither of its labels can be mandatory; omitting it from the screening is safe. No identities are imposed during the later rejection, which only relaxes that part of the geometry.

## 3. Exact geometric rejection of every candidate

For an internal path orient the sequence in either of the two angular ways. Each step is multiplication by ω or by ω⁻¹, where ω=e^{iπ/3}; the signs must be constant along the path since an angular reversal would revisit the preceding vertex. Enumerate both signs for each path. Pin direction variables can then be identified with powers of ω times another variable. Also impose the following forced direction equalities and sum equations on an alternating cross path, whose vertices are v₀,v₁,... in path order (the instructions ignore which shore starts the path):
- A single edge uses v₀+v₁+t=d for one fresh formal unit direction t; subsequent screening need not even enforce |t|=1.
- A path with three vertices has v₀+v₁+v₂=d. The middle label's two partners are uniquely determined by its nonzero remainder, so these two contacts supply both.
- Four vertices have v₀=v₃ in direction and v₀+v₁+v₂=d. For a distinct triple, their unique missing cross pair consists of equal labels; for a repeated triple P4 its ends are both the unrepeated direction, while its two interior labels are the repeated direction.
- Five vertices have v₀=v₃ and v₁=v₄ in direction, and v₀+v₂+v₄=d. Such a component must come from a distinct triple, with all three labels on the larger shore and matching nonedges between labels that occur twice.
- A full six-cycle in cyclic order has the equal-direction antipodal label pairs v₀=v₃, v₁=v₄, v₂=v₅. Its remaining three labels obey v₀+v₂+v₄=d.

Propagate the resulting direction relations as a graph of exponents modulo six. A contradictory exponent around a cycle is impossible because every direction variable is nonzero. Within a connected relation component, two same-shore pins cannot acquire identical directions; nor can an omitted internal unit edge have enforced relative exponent ±1. Reject those cases. Substitute the remaining independent direction components into the equations with right-hand side d. Everything is exact over Z[ω], with ω²=ω−1. Multiplying rows by nonzero pivot coefficients and subtracting, without division, is legitimate over its complex embedding. A row with all directional coefficients zero and a nonzero coefficient of d is impossible since the centers are distinct. These necessary tests are sufficient to reject all candidates; the verifier does not assume their converses or solve the general geometric realization problem.

## 4. Replay counts

The cross type indices are those listed in §1, starting at zero. Each row gives abstract candidates; rotation/duplicate/nonedge rejections; exact sum-system rejections, respectively:

    2,2,8     24      96     0
    2,3,7      4      16     0
    2,4,6      4      16     0
    2,5,5      1       2     2
    3,4,5     60       0   288
    5,8     1512    7176     0
    6,7       24      96     0

In total 1,629 abstract candidates give 7,692 orientations; 7,402 are rejected by weighted rotations, same-ring duplicates or enforced missing edges, and 290 by exact linear incompatibility. No orientation survives. The script uses BigInt for all coefficients of the sum systems; no approximate trigonometry, floating feasibility solver, SMT timeout or conjectural classification contributes to rejection. This is an exact finite certificate with separate mathematical reduction, not a claim of full-plane proof.

AI-assisted working manuscript, independently checked, not peer reviewed.

[Exact standalone replay](verify_five_rings_no_mandatory_triple.js) · [Prior singleton and leafless exclusions](high-core-leafless-excluded.md).
