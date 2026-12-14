# 245759, part 2: correction to the isolated-switch sign table

[Original part 2](245759-2-switches.md) · [Overview](245759-full-exclusion.md) · [Use in 262135](262135-1-setup.md)

## Scope

Read [§2, “A three-edge sign test”](245759-2-switches.md#2-a-three-edge-sign-test) with the correction below. In the first paragraph of [“Completing the hand check”](245759-2-switches.md#completing-the-hand-check), the original core argument restricts all three low labels at a rigid column by nonstraddling. But C=23 is assumed only robust in the core. Its nearby continua need not be attached to either component through the center, so a sign opposition involving C alone does not justify that restriction. The true arms A=12 and B=13 do share the central 1 component. The mixed case has its own stronger attachment hypothesis, but the repair below works for both without using attachment of C.

Use the following [adjacent-full lemma](#adjacent-full-assignments) immediately before “Completing the hand check”, and the [replacement paragraph](#replacement-paragraph) instead of its first paragraph. All subsequent arguments, including the two pin tables, remain in place. No edit of the original text is needed to use this note.

## Adjacent full assignments

Call an assignment **full** if the two true rows A,B have equal strict signs there. This definition does not depend on C. Two consecutive full assignments cannot have opposite signs by the exact neighboring comparison. We show that they cannot have the same sign either.

Suppose positions j and k=j+1 both have full sign m. At each position use the radial reflected point, so the two angular offsets are equal and opposite. Their radial order is fixed by m. There is a **single true contact U**, one of A,B, such that the apex demand from j toward k and also that from k toward j both use U, and the demanded label belongs to the other true contact V.

* In the core, the summands indexing those two demands carry the same mark. Indeed the summand at k in the first reflection uses the second offset, and the summand at j in the second reflection uses the first. The phases differ between the two offsets and the parities differ between the two positions. If the common mark is 4, the moving-apex exclusion of 5 makes A demand 3. If it is 5, the exclusion of 4 makes B demand 2.
* In the mixed case simply use U=B in both directions, since it requires 2 at both neighbors.

Fix limiting rays on the true arms along the displacements giving the finite sign table. In at least one of these two directed comparisons the U ray is nontangent at the target: the two target radii differ by 60°. Denote that comparison by j to k, allowing either orientation. Hold a short V arm and its blocker fixed with the specified strict signs at j,k. Take arbitrarily short U arms with displacements z tending to zero along the chosen ray and giving the selected signs. Solve

                    |(1+s)qⱼ−z|=1

for s near zero. It has strict sign m by the U sign at j, so x=(1+s)qⱼ is the desired reflected sum with equal and opposite offsets. Their separation is comparable to |s|; no lower bound for |s|/|z| is needed.

The solved offsets need not be generic. Both full angular sides carry their indicated marks by closedness. Approximate x by a genuine point x′ unit from z′ on a short U subcontinuum near z, using genuine-wheel density on arbitrarily short such pieces. Take both errors negligible compared with |s| and |z|. This keeps both transverse mark exclusions, the strict V bracket, and the angular margins of the moving-apex exclusion in §1. The exact U hit and V bracket exclude the three central labels, so x′ is genuine 6. The equilateral apex y over x′,z′ near qₖ must therefore support the demanded label by the U cut. But y is unit from z′ and tends to qₖ, so

                    |y|−1=z·qₖ+o(|z|).

The right side has the strict U sign at k for small displacements by nontangency. This is also the strict V sign there, so the fixed V arm between its blocker and the center bars the demanded label at y. This contradiction excludes consecutive full assignments without using any attachment of C.

## Replacement paragraph

A column is **rigid** if its three signs are strict and not unanimous. Two neighboring rigid columns cannot have the same minority edge; a unanimous column cannot neighbor a rigid column. Indeed for a rigid minority C, a neighbor with the same minority or a unanimous neighbor gives two adjacent full assignments, just excluded. For a rigid minority A or B, the two true rows oppose, so 1 is absent by nonstraddling on their common 1 component. A neighbor with the same minority or a unanimous neighbor would require 1 there by the C hit and its two apex demands. This proves the required properties in both the core and mixed cases.

## Consequences

Resume the original argument at “Two antipodal positions cannot both be unassigned”. Its conclusions about the core and mixed cases are unchanged. In particular, [part 3](245759-3-core.md) can exclude robust 23 at the stated crossing terminal, and [part 4](245759-4-mixed.md) can use the mixed test as stated. The separate invocation in [262135, part 1](262135-1-setup.md) checks the abstract table’s sign, rigid-column and demand hypotheses in its own setting with true contacts. It continues to use the unchanged “Two unassigned positions are necessary” argument and the two pin tables, not a robustness-to-attachment implication.

*Research correction prepared with GPT-6.3 Astra Persistent and independently checked. This note has not been peer reviewed.*
