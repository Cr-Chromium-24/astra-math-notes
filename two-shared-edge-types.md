# Edge types and cyclic high triangles without excluding approach

Working mathematical manuscript. Hand proof, not peer reviewed.

Use one [simultaneously prepared](nonfull-edge-preparation.md) six-hue sample. Assume only

* (T) each high edge shares exactly two labels.

Write \(S(C)=ijcd,\ S(X)=ijhg,\ |C-X|=1\). Each center has an activation by [active entry](two-shared-active-entry.md), and active pairs at a four-site form a matching. Relative to this edge call an endpoint pure if its activations are only group pairs (shared ij or private cd or hg), and mixed otherwise; all its activations then use one shared and one private label. A dual endpoint has two activations.

**Claim.**

1. Two pure ends cannot both be dual. If exactly one is dual, the other activates only ij; if neither is dual, one activates ij and the other its private pair.
2. Across a pure–mixed edge the pure center is dual. On its unit circle exact ij intervals occur arbitrarily near the mixed endpoint.
3. Every high triangle has only single, pure activations. Each vertex activates the pair shared with the next one in a cyclic order.
4. If exact ij intervals on \(\Gamma_C\) approach X, the only possibilities are:
   * C activates only ij and X only hg;
   * C is dual on ij,cd and X is mixed.

No hypothesis of absent approaching intervals is used. The argument does not rule out either pattern in 4.

## 1. Across pure–mixed edges

We use the elementary tools of [dual entry, §1](two-shared-dual-entry.md) and the [mixed exact-continuum lemma](mixed-activation-pinning.md). If X is mixed, the pairs ij and hg are robust at X by activated degree. Any **low** common neighbor Y of C and X lacks at least one of h,g, by the direct list check in [the unmixed proof, §1](two-shared-unmixed-edges.md) (independent of the no-approach assumption). Hence some active pair of C is retained at Y: at most one exterior is available locally on \(\Gamma_C\), and a through exterior conflicts with X, giving cofinal exterior-free gaps and the central-pair test.

Suppose C has only cd active. Each low common neighbor thus carries cd; so does any high one by (T). On both common neighbors' circles near C, i,j cover: a gap would give an exact cd arc, even though cd is locally nonrobust at C. Project the same exact ij continua approaching X supplied by the mixed activation to these two transverse covers. As in [the unmixed proof, §2](two-shared-unmixed-edges.md) their two pinning centers must coincide, hence equal C. This activates ij at C, impossible.

Suppose C has only ij active. Write ih for a mixed activation at X. Any low common neighbor has ij and one exterior (without the exterior the pair goes through against X). It cannot have ijg: complementary coverage would force h through at X on its circle, against nonparallel h witnesses. Thus any low common neighbor has ijh and forces g through at X. If both are low this conflicts with the required witness of g at a high site; if only one is low the other itself witnesses g transversely. If both are high, both have cdhg by (T). On \(\Gamma_C\) near both, h,g cover since cd does not activate at C. This contradicts robustness of hg at X by [the two-crossing projection](two-shared-active-entry.md).

Thus a pure neighbor of a mixed center must be dual. At dual C, tangent sectors from cd activation show that the two shared labels have opposite radial roles near X, using an interior radius nonparallel to CX. The exact ij continua approaching X must lie on \(\Gamma_C\), hence give the claimed approach.

## 2. Pure pairs and the triangle

By [private translation](two-shared-private-pairs.md), any pure–pure edge with a private activation has the shared activation at the opposite end. Suppose the two pure endpoints of an edge are dual. There is no low common neighbor Y: the private-pair test at Y in [the unmixed argument, §3](two-shared-unmixed-edges.md) uses only low order there. It gives exact private-pair arcs at one end approaching Y. The fixed-radius three-arc exclusion of [the dual-pair test](two-shared-dual-pair.md) then applies. Specifically, if Y is approached by hg arcs on \(\Gamma_X\), fix b with cd at \(C+b\) and ij at \(X+b\), both through transversely to \(Y+b\); then \(Y'+b\) for interior hg points \(Y'\to Y\) lacks all six. This exclusion also forbids such an approach at a **high** common neighbor, with either orientation.

In a high triangle the three lists are ijcd, ijhg, cdhg. The division into group pairs is independent of which incident edge is used. There cannot be two mixed vertices C,X: at the third Y the circle \(\Gamma_Y\) near X is ij-covered (otherwise an hg arc near X violates local robustness of hg). This is the prohibited transverse cover of the mixed exact-continuum lemma §2. A single mixed vertex would force the other two to be pure dual by §1, and the approach of §1 to the mixed vertex would then be the forbidden approach at a common neighbor in the preceding paragraph.

In a pure triangle, one activation propagates to the other two in a cycle by private translation. For example C activating ij forces Y activating cd, which forces X activating hg. A dual vertex thus makes all three dual. We exclude this latter possibility. Every one of the six radius directions of the triangle is absent from the closures of exact primary arcs about all three vertices. In fact a radius in such a closure is in all three corresponding cyclic closures by translation. In one row it reaches another vertex, where this would give a common pair robust at a center activating it. (A pair absent there is even more immediate.)

Thus all six slots around each vertex have exterior coverage locally by the central-pair test. Apply [the short-rotation proof, §3](two-shared-triangle-entry.md). To justify its second use of the six-slot property, each new triangle obtained at a rotation with two exterior assignments is a high triangle through the **same dual C**. By the conclusions above it too is pure and entirely dual, so the just-proved six-slot property applies to it. The three actual arms in that proof now give the same contradiction. This excludes dual triangles and therefore pure dual–dual edges.

For a pure–pure edge with neither end dual there is at least one low common neighbor unless it borders two high triangles. In the former case the low-site test as above gives a private activation at one end, in the latter the cyclic conclusion does so. If just one end is dual, its private activation enforces the shared pair at the other. This proves 1 and 3.

Finally at an approaching edge ij activates at C and is robust at X, so X cannot activate it. The first two conclusions give exactly 4.

*Independently checked AI-assisted working proof; not peer reviewed.*
