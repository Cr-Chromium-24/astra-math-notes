# A robust pentagon at a matched five-site

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use one sample terminal for [ordinary preparation, §§2–4](nonfull-edge-preparation.md). Its six disjoint open sets are dense in union and each avoids unit distance. The list at Y consists of the closed supports containing it, and its order is the list size. Join two labels of this list:

* in the robust graph if every neighborhood of Y contains a nondegenerate compact connected set common to both supports;
* in the active graph if some open arc of the unit circle about Y has exactly those labels.

Call Y matched if its active graph contains two disjoint edges.

**Theorem.** Let Y be matched of order five, with no order-four unit neighbor and at least one unit neighbor of a different five-list. Its robust graph has a cycle through all five labels. In particular its active graph is contained in the complementary pentagon. This is a statement about robust edges; the continua need not be attached to Y.

**Proof.** [Part 1](five-cut-1-arms.md) with its [direct complementary-cover clarification](five-cut-1a-cover.md) and [Part 2](five-cut-2-switches.md) show that the robust graph is connected with no cut vertex. The main additional inputs are [the cut-vertex theorem](robust-articulation.md) and [the reciprocal-height test](five-cusp-projections.md).

Such a graph on five vertices contains a cycle of length at least four. Indeed its minimum degree is at least two, so it contains a cycle. If this is a triangle, any component off the triangle has two distinct neighbors on it since there is no cut vertex. A path between these neighbors through that component and the longer triangle route give a cycle of length at least four.

If there is no five-cycle, fix a four-cycle. The remaining vertex has at least two neighbors on it, no two consecutive since it could then be inserted. Thus it has exactly two opposite neighbors u,v. The other two cycle vertices cannot be joined, since their edge would likewise give a five-cycle. Hence the three vertices outside {u,v} form an independent set and every cross edge to {u,v} is robust.

Active edges cannot be robust. A matching of size two must therefore include uv. But [deleting this active pair](active-pair-deletion.md) leaves three robust components, impossible by the two-sector rule in the ordinary terminal sample. This proves the theorem.

**Application to passage-free components.** Under the stronger fixed hypotheses of [the matched noncycle theorem](matched-five-noncycle.md), every component 𝒟 there containing an edge has a vertex with a robust pentagon whose active graph is, up to relabeling, one of

1. two disjoint edges and an isolated vertex;
2. a two-edge path and a separate edge;
3. a three-edge path and an isolated vertex;
4. a four-edge path.

Indeed choose the matched noncyclic vertex supplied in that same 𝒟. The list follows by keeping a matching in a proper subgraph of the complementary pentagon. These four possibilities are not claimed to occur or to be excluded. The different-five-list case and the general plane question remain open.
