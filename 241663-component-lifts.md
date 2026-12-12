# Large components and signed starts in 241663

Use the notation of [the windmill opening](241663-active-start.md). The following refinements do not add a palette hypothesis.

## 1. Large-component isolation for the hub and the four leaves

Fix a hue $i\in12345$. Count sites with a simple cycle through $i$, **other than** the triangle of that leaf, its mate, and 6 when $i$ is a leaf. For each $\delta>0$, the counted sites on components of $F_i$ of diameter at least $\delta$ are locally finite, summed over all such components.

We use [the large-component theorem, §§2–6](98047-large-component-cycle-packing.md)). Its sole profile input is the following mark property for the counted sites: there is one fixed different label found in every adjacent angular row omitting $i$. The choice may depend on the site, since a subsequence with fixed label is all that argument needs. In a row, each robust edge needs a common peripheral choice completing both labels by genuine wheels, and adjacent lists are disjoint.

* For $i=1$, use any non-hub edge of the cycle. For two leaves, the only peripheral pair avoiding 1 is the pair of remaining leaves: the two leaves have only 1 as common neighbor in the guard link. For an edge of 6 with a leaf, the choice avoiding 1 must be the opposite arm. Take either forced label.
* For $i$ a leaf, take an edge avoiding $i$. A two-leaf edge forces 1. For $1a$, the common choices avoiding $i$ are the pair of the two leaves outside $i,a$, or 6 with the mate of $a$ if that mate is not $i$. Use the mate when available and otherwise either of the two residual leaves. For $6a$ with $a$ in the opposite arm from $i$, the only choice avoiding $i$ is 1 with the mate of $i$. These alternatives cover every counted cycle: if its sole edge avoiding $i$ is 6 with its mate, it is the exceptional triangle. If a cycle has more such edges, at least one is not that particular edge.

Thus the claimed local finiteness follows, without saying that the whole cycle locus is locally finite or that the two exceptional triangles are absent.

## 2. Charges on both ends of a hub bridge

In the proof of [the opening, §1](241663-active-start.md) take the nonzero literal rim coefficient $1a$, on the subsequence yielding that particular edge. Its rim is clear of **all** $Z_1$, which was proved before invoking any paired conclusion. Apply [large-component charge transfer](large-component-charge-transfer.md) with $i=1$ using §1 above. Relabel $a=2$. We may choose the two $Z_{12}$ sites $p,q$ on the common continuum to have nonzero signed $12$ coefficients and another nonzero signed hub coefficient **at each site**, each joined to a different cycle site by a nondegenerate continuum of its own pair. The [strict chord obstruction](241663-crescent.md) applies to the selected pair.

At either signed hub site, any supported leaf $b$ whose triangle with the mate and 6 is absent in the local graph meets the additional local transfer hypothesis of §3 of the charge theorem: by upper semicontinuity no such triangle occurs nearby, so §1 here applies to all cycles through $b$ in that neighborhood. Thus the hub and these leaves have consistent incident balances, each nonzero edge producing an actual continuum through that site. In particular **on a bare square** $12,15,26,56$ with $S=1256$, all four edges have such continua through the site. Indeed use $J=\{1,2,5\}$; the remaining graph is a single vertex 6. Conservation at the degree-two vertices forces all four coefficients nonzero since $12$ is nonzero. Likewise on a bare square of non-6 labels all its edges are charged. These statements concern the selected signed sites, not arbitrary local cycles.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
