# Repeated active shoulders on a four–six edge

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof. Not peer reviewed.

## The fixed configuration

Take a proper dense-open six-hue sample on the real plane: disjoint open sets with dense union, none containing two points at unit distance. Use their closed supports Fᵢ and the list S(p) of labels present there. A site is high when its list has order at least four, full at order six and low otherwise. Join high sites at unit distance. Work in a fixed component of this graph.

A pair from S(p) is robust if there are nondegenerate compact connected common subsets of its supports in every neighborhood of p, not necessarily through p. It is active if some nonempty open arc of the unit circle Γ_p has precisely that pair as list. A four-site with two active pairs is dual. A label is witnessed at p if it belongs to S(p) and also to some list on Γ_p.

Use the following assumptions on the same sample.

* In this component, endpoints of an edge between nonfull vertices have equal lists. There are no five-sites, no unit triangles of a full and two four-sites, and no dual four-site with a full neighbor. These exclusions are explicit premises; in particular one need not infer them under weaker preparation hypotheses.
* At every vertex of the component a label incident to an active pair has at least two robust neighbors. Every full vertex used has all labels witnessed. At exact three-sites assume no active pair; it suffices to impose the same degree condition there.
* At four-sites of this component with a full neighbor and at the original full endpoint X below, exclude the supported-interface data of [the local moves, §1](dual-four-six-2-local-moves.md) for a source with two nonparallel unit witnesses. Only the two-piece case from an active source is needed at four-sites. At full vertices use the [two-sector rule](active-pair-deletion.md) for active pairs. The latter requirement is used only at a shifted full vertex in [Part 5 §4](one-active-p-5-right-full.md) in applying [the distinct-outsider exclusion](four-six-distinct-outsiders.md).

Normalize Y=0, X=e₀, with e_t the unit vector at angle t in degrees. Suppose S(Y)=1234, S(X)=1234km and Y has just one active pair P=12. Juxtaposition denotes unordered lists. Write

         U=e₆₀,  V=e₃₀₀,  A=X+U,  B=X+V.

**Claim.** The following two properties cannot hold together.

1. Both outsiders k,m pass through both U,V on Γ_X.
2. Both labels of P pass through both A,B on Γ_X.

Here “pass through” means supported throughout an open arc containing the indicated point; extra labels are allowed. U,V are the two common unit neighbors of X,Y, and A,B are the next rim sites beyond them going away from Y. Their exact lists km and P follow in Part 1; they need not be assumed.

This is one branch of the one-active problem. It concerns neither an arbitrary choice of the other shoulder pair nor primary sites where an outsider fails to pass through. No replacement sample, preservation of a component under replacement, or general exclusion of a six-coloring is asserted.

## Proof and scope of earlier inputs

* [Part 1](one-active-p-1-entry.md) gives the sectors, the two vertical outsider arms and a left/right assignment for each P member. It states the angular conventions and primary rules. It uses the local tools of [dual four–six, Part 1 §§1–2](dual-four-six-1-rules.md) and the marker test of [Part 2 §§1–2](dual-four-six-2-local-moves.md).
* [Part 2](one-active-p-2-chambers.md) disposes of opposite assignments by specifying the inputs for the final angular arguments of dual four–six, Parts 19–21. It sets up the two same-side cases. Both equal and opposed choices of upper/lower markers are included.
* With both assigned left, [Part 3](one-active-p-3-left-full.md) excludes a full second position at the first change, including a local two-circle orientation comparison; [Part 4](one-active-p-4-left-end.md) excludes the remaining first changes.
* With both assigned right, [Part 5](one-active-p-5-right-full.md) and [Part 6](one-active-p-6-right-antipode.md) exclude a full second position and its full antipode respectively. [Part 7](one-active-p-7-right-switch.md) forces a particular first transition, and [Part 8](one-active-p-8-exterior.md) uses its reflection to obtain a forbidden forward change of the exterior angular permutation.

The proof uses no search or computational premise. Earlier statements are used only in the indicated local or conditional forms, not with the stronger graph or initial-site hypotheses of any surrounding theorem.