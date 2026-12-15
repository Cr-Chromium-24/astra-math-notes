# Equal four-label edges cannot exhaust a nonempty high graph

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof. Not peer reviewed.

## Statement

Let six pairwise disjoint open subsets of the Euclidean plane have dense union. No one of the six may contain two points at distance one. Write Fᵢ for their closures, S(x)={i:x∈Fᵢ} for the support list of a point, and Γₓ for its unit circle. A point is **high** if |S(x)|≥4. The **high graph** has all high points as vertices, joining two at distance one. A low point has at most three labels.

At x, the **robust graph** has vertices S(x) and an edge ij whenever every neighborhood of x contains a nondegenerate compact connected subset of Fᵢ∩Fⱼ. The subset need not go through x. A witness of hue i at x is a point of Γₓ in Fᵢ. Two witnesses are nonparallel if their radii from x are not collinear.

**Theorem.** Suppose that

1. for every high edge xy one has S(x)=S(y) and |S(x)|=4;
2. at a high-edge endpoint no degree-one vertex of its robust graph has two nonparallel witnesses of its hue.

Then the high graph has no edges.

The list in condition 1 may depend on the edge. The condition is global: new high edges found during the argument must also obey it. High points with no high neighbor may have more than four labels.

The only use of condition 2 is in [Part 2 §1](equal-four-2-entry.md). It is enough to require this weaker local rule at the endpoints in condition 1: if a nonempty open subarc of Γₓ has a constant exact two-label list contained in S(x), then both labels have robust degree at least two at x. In fact such an arc supplies the nonparallel witnesses. No leaf rule is used at any other point, and no stronger witness, local finiteness, minimality or geometric regularity hypothesis is imposed.

**Contrapositive.** In a sample obeying the stated leaf rule, if the high graph has an edge then it has an edge with different lists, or an edge with the same list of size at least five. These alternatives allow coexistence. Neither the existence of a high edge nor an exclusion of the remaining possibilities is asserted. In particular this is a conditional restriction, not a resolution of the plane six-coloring question. There is no assumption about missing equilateral palettes.

## Organization and dependencies

Read the following parts in order. The contact and partner arguments used here are given in the package, restricted to the incidences needed in this proof. In particular we need neither a theorem forcing a partial pole for an arbitrary pair of partners, nor a general prohibition of three partners. The elementary compactness, crossing and winding arguments are included where used. There is no computational premise.

1. [Contact and partner tools](equal-four-1-contacts.md). Closed-support comparisons, connectedness of robust graphs, complementary coverage at robust triples, partial-pair uniqueness and the pole bound in the presence of a partial pole. Splitting for a pair having a dual pole, and the projective order bound at four incidences.
2. [Entry and the closed binary wall](equal-four-2-entry.md). At a high edge the two endpoints either have one exactly active pair each or two each. The first possibility gives a winding binary continuum with a forbidden double point. In the second the endpoints have different pairings and clean switches.
3. [Sectors and endpoints](equal-four-3-sectors.md). Thresholds, at most two high neighbors, no high equilateral triangle, low primary ends, unit spacings and the reduction if no complementary ends occur.
4. [The open binary wall](equal-four-4-walls.md). Every high-edge endpoint sees complementary paired ends on its circle. The no-return case for a short sector is excluded even with other paired ends.
5. [A single low end](equal-four-5-singleton.md). A lifted three-state comparison and two-coordinate cuts on the open wall show that both primaries need at least two arcs.
6. [Sparse cells and radial roles](equal-four-6-roles.md). The local charts are derived before the short two-neighbor sector is excluded. With one versus two endpoints, the repeated endpoints have opposite roles; with no high neighbor one gets an additional middle-direction constraint.
7. [Four corners and capacity](equal-four-7-capacity.md). Simultaneous incidences at second poles restrict the sign choices and rule out the short two-neighbor sector. A hypothetical 1×1 cell gives branching factor four but only quadratic packing capacity. The remaining rows with high neighbors have the exact counts needed next.
8. [Interleaving and alignment](equal-four-8-alignment.md). Translated rows force exact 60° touching for adjacent degree-one sites, common orientation for degree-two sites and no mixed edge.
9. [The remaining 2×2](equal-four-9-exception.md). Angular order at three dual poles and the alignment law eliminate the exceptional cell at a pole without a high neighbor. Every dual pole now has two cells of type 2×1. A middle singleton with another dual pole has no third partner.
10. [The small lens and the isolated edge](equal-four-10-lens.md). Intersect the high neighbor's circle with a partner's second pole circle, excluding the degree-two row even when that second pole has five labels. In the degree-one row the exact touches force a second dual pole with incompatible start and end signs.

Both the capacity and alignment arguments are used in the proof, not just motivations.

## Terminology

A **robust triple** has exactly three labels and all three robust edges. Two such triples of complementary labels at distance strictly between zero and two are **partners**. The two common unit neighbors are their **poles**. Each pole retains at least two labels of either triple; retaining just two on a side is called partial, and partial on both sides is **dual**. The two retained pairs at a dual pole are its diagonals, the missing edges of its robust graph. A **true** contact requires a nondegenerate common continuum through the indicated point.

At a square center, a primary arc on its unit circle carries one diagonal with opposite inner and outer roles. Low endpoints have this pair and one of the two noncentral labels (the exteriors or outsiders). A **cell** of size i×j counts endpoints of two complementary classes at the same pole, all cross-pairs being partners. In a 2×1 the member of the singleton class therefore has **two** partners on the circle. The number h of high neighbors of a pole, the partner degree of a triple, and a hue's robust degree at a point are different counts. Angles are in degrees, with J denoting positive rotation by 90°; points and their radii are identified when the center has been translated to zero.