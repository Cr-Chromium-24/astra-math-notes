# A full-six triangle and its neighboring high sites

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof. Not peer reviewed.

## Statement and scope

Let six pairwise disjoint open sets of the Euclidean plane have dense union, each avoiding unit distance. Write Fᵢ for their closures, S(x) for the list of indices of the closures containing x, and Γₓ for the unit circle about x. A point is **high** if its list has at least four labels, **low** otherwise, and **full** if it has all six. The high graph joins high sites at distance one.

The **robust graph** at x has vertices S(x), with edge ij if every neighborhood of x contains a nondegenerate compact connected subset of Fᵢ∩Fⱼ, not necessarily through x. A pair is **active** at x if its labels belong to S(x) and it occurs as the exact list on a nonempty open subarc of Γₓ.

Start with a unit equilateral triangle of full sites. Its **cluster** consists of all unit equilateral triangles of full sites obtainable from it by a finite chain across shared sides. All are faces of its triangular tessellation.

**Theorem.** The following conditions cannot hold simultaneously:

1. Every high site at distance one from a vertex of the cluster is full.
2. At each vertex of the cluster, every label in an active pair has robust degree at least two.

In particular if all high edges have equal lists and no robust-graph leaf at an endpoint has two nonparallel unit witnesses of its hue, then there is no full triangle. A witness is a point of the closed hue at distance one, and an active interval supplies nonparallel witnesses. Robust graphs are connected.

This theorem does not require any restriction on the equilateral palettes of ordinary points. It does not exclude an isolated full edge or force the two stated hypotheses on an arbitrary sample. The underlying six-color question remains open in this argument.

## Proof route

For the full-six theorem the only earlier input is [basic contact tools, §1](equal-four-1-contacts.md): nonstraddling and transverse arc tests, the common-continuum ball test, robust connectedness and radial side comparisons. The transport in Part 1 §2 adapts the method of comparing moving circle traces at two fully supported poles. We supply its proof here, including the singular antipodal geometry. No earlier result on two full poles is assumed.

1. [Reflections](equal-six-triangle-1-reflections.md). Translating a full triangle by a generic unit vector partitions the six labels into three pairs. These rows agree along the cluster. Complementary antipodal traces are impossible; the resulting restrictions on one, two or three low reflected neighbors force the whole tessellation to be full at its vertices.
2. [The full tessellation](equal-six-triangle-2-lattice.md). At a change of translated partition, six neighboring witnesses exclude a high translated site, and opposite exchanges exclude a low change. The remaining 60° intervals force saturation on incident arcs, contradicting a third neighbor.

Angles are in degrees; e_t denotes the unit vector of bearing t and J a positive quarter-turn. A **generic** parameter for a finite family of circular slots means the memberships are locally constant and the stated finitely many exceptional directions are avoided. Such parameters form a dense open set by deleting the relative boundaries of the finite closed memberships. A pattern is **cofinal** at a parameter when it occurs at generic parameters arbitrarily close to it. A through-arc contains the point in its relative interior; a one-sided arm includes its endpoint, and a bearing of an arm means a limiting secant direction.

## Combined corollary: the high graph has no triangles

This corollary additionally uses [the five-label triangle obstruction](equal-five-triangle.md). Suppose **every high edge joins identical lists**, with no restriction on their size, and **every label incident to an active pair has robust degree at least two at every high-edge endpoint**. Then the high graph is triangle-free. This also follows under the stated stronger leaf rule in place of the active-pair degree condition.

A high triangle has one common list. Sizes six and five follow from this theorem and the linked five-label theorem respectively. Here is the size-four reduction, localized from [four-label entry, §1](equal-four-2-entry.md) and [the four-label triangle test, §2](equal-four-3-sectors.md). At any vertex X of this triangle, generic lists on Γ_X without either outsider are pairs: a singleton is impossible, and an arc with all four labels excludes all of them from a tangent sector near X. A triple interval gives a robust triple at each point, so by [complementary coverage, §2](equal-four-1-contacts.md) the fourth label passes through X on that point's unit circle. Taking the point off the diameter of another triangle vertex gives a transverse contradiction. The active pairs form a matching by the degree bound. Both edges are required: a single pair would extend through a second vertex on Γ_X against the third. The matchings at distinct vertices differ, since active pairs on intervals approaching a second vertex are robust there.

Translate the triangle by e_{t+60j} at generic t just above zero, with vertices A=0, B=e₀, C=e₆₀ and j=0,…,5. The lists in each column are disjoint. Two outsider-free slots in one column would use intersecting edges of different matchings, so the two outsider labels occur in different rows, each exactly once, and the remaining row is outsider-free. The slots approaching original vertices force the outsider-free rows to be A,A,B,B,C,C respectively. Name the outsiders k,m so B has k in column 0. Then C has m in 0, k in 1 and m in 2 by neighboring disjointness. Thus A has k in 2, m in 3 and k in 4. This forces B to have m in 4 and k in 5, contradicting B's k in 0. This completes the corollary, independently of the later parts of the four-label edge proof.
