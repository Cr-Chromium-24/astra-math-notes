# A five-label high triangle requires a different-list high edge or a local degree failure

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof. Not peer reviewed.

## Statement

Let six pairwise disjoint open sets of the Euclidean plane have dense union, each avoiding distance one. Their closures are Fᵢ. Write S(x) for the list of indices of the closures containing x, and Γₓ for x's unit circle. A **high** site has at least four labels; a **low** site has at most three. High sites at distance one form a high edge.

At x the **robust graph** on S(x) has edge ij when every neighborhood of x contains a nondegenerate compact connected subset of Fᵢ∩Fⱼ, not necessarily through x. Call ij **active** at x if i,j∈S(x) and the list on some nonempty open subarc of Γₓ is exactly {i,j}.

**Theorem.** Suppose X,Y,Z are the vertices of a unit equilateral triangle with the same five-label list S. The following two conditions cannot both hold:

1. Every high point on Γ_X, Γ_Y or Γ_Z has list S.
2. At each of X,Y,Z, every label incident to an active pair has robust degree at least two.

In particular suppose all high edges have equal lists at their two ends, with no restriction on the common size, and at every high-edge endpoint no robust-graph leaf has two nonparallel unit witnesses of its hue. Then the high graph has no triangle with a five-label vertex. Indeed any such triangle would have the same five-label list throughout, and an active interval gives nonparallel witnesses at its center. The robust graph is connected.

This is a local triangle obstruction. It does not exclude a single equal-five edge, prove that the indicated hypotheses always hold, or settle the plane six-color question. There is no assumption about which ordinary equilateral palettes occur in the plane.

## Dependencies and route

The only previous input is [basic closed-support and contact tools, §1](equal-four-1-contacts.md): nonstraddling, transverse arc tests, the common-continuum ball test, rectangle crossing, connectedness of the robust graph, and radial side comparisons. No four-label edge theorem or global preparation theorem is assumed.

The five labels of S are called **central**, the remaining label k the **outsider**. A true arm or contact through a site requires a nondegenerate continuum through that site, unlike a robust edge. A ray or bearing of such an arm means a limiting direction of secants. Angles are in degrees, e_t is the unit vector at bearing t, and J rotates by 90° counterclockwise. When comparing unit circles we work at generic phases for any stated finite family of lists, so all these lists stay constant on a short simultaneous phase interval. Such phases form a dense open set, by removing the relative boundaries of the finitely many closed memberships and any specified finite exceptional angles.

1. [Opposites and the fan](equal-five-triangle-1-fan.md). In any row of six rim slots at successive 60° spacings, at least one slot uses k. A single such slot forces an ordered fan of five true contacts.
2. [Excluding the fan](equal-five-triangle-2-menus.md). Translate the high triangle by a rotating unit vector. The three rows have a single k-sender in each column. The fan would force rigid angular menus forbidding the necessary changes of sender. Thus each row sends exactly twice.
3. [Balanced switches and parity](equal-five-triangle-3-switches.md). Compare sender words at their common limiting phases. Disjointness, sign and degree arguments reduce the contradiction to one possible change of three consecutive columns.
4. [The last block](equal-five-triangle-4-block.md). Exclude this change by hand. The last pair of five-cycles gives incompatible tangent bearings at the two ends of a common edge.

All references to high points beyond X,Y,Z use condition 1 only on the three specified circles. All robust degree lower bounds are used only at X,Y,Z. The arguments do not require locally finite interfaces or transition sets, and involve no numerical search.
