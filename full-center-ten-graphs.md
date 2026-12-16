# The ten full-center graphs, by hand

Working mathematical manuscript. Hand proof. Not peer reviewed.

## 1. Graph inputs

Let E be a simple graph on six vertices; let H be its complement. Assume

* H is connected and has minimum degree at least two;
* H contains neither a diamond (a complete graph on four vertices less one edge) nor a complete bipartite graph with parts of sizes two and three, both exclusions as subgraphs, not just induced subgraphs.

These are the abstract inputs; their geometric necessity is a separate step. The second exclusion says that in E deleting one vertex cannot leave a partition of the other five into two and three vertices with no edge across it. In the table a theta is the union of three internally disjoint paths with the same two endpoints; the numbers are path lengths. A matching between triangles uses distinct endpoints in each triangle. Masks indicate representative E's for reference (pairs in lexicographic order on 0,…,5, first edge the low bit). No canonical-label computation is needed.

| Mask | Edges of E | Description of H |
|---:|---|---|
| 1749 | 01,03,05,13,14,23,24 | Two triangles sharing one vertex, plus a length-two path between their unshared vertices on opposite triangles |
| 1788 | 03,04,05,12,13,14,23,24 | Triangle and four-cycle sharing one vertex |
| 1880 | 04,05,13,15,23,24 | Disjoint triangles with a matching of three |
| 1881 | 01,04,05,13,15,23,24 | Triangle and a three-vertex path with a perfect matching between them |
| 1884 | 03,04,05,13,15,23,24 | Disjoint triangles with a matching of two |
| 1916 | 03,04,05,12,13,15,23,24 | Theta 1,2,4 |
| 2012 | 03,04,05,13,14,15,23,24 | Disjoint triangles with a matching of one |
| 5941 | 01,03,05,12,15,23,24,34 | Theta 1,3,3 |
| 5948 | 03,04,05,12,15,23,24,34 | Theta 2,2,3 |
| 7100 | 03,04,05,12,14,15,23,25,34 | Six-cycle |

## 2. Exhaustion

The neighbors of any vertex induce a matching and isolated vertices, else two edges there sharing an endpoint make a diamond with that vertex. Degree five is therefore impossible: on five neighbors such a matching leaves some degree-one neighbor.

If v has degree four, its one nonneighbor x has exactly two neighbors, since three common neighbors with v are forbidden. Among the four neighbors of v at least two must therefore be matched. A single matching edge forces x to join the other two, giving 1788. For a matching of size two, x cannot join a matched pair since that would make a diamond; joining opposite edges gives 1749.

Now all degrees are two or three, with an even number of degree-three vertices. With none, H is a six-cycle. With two, suppress the degree-two vertices along paths. Connectedness and the two degrees three leave either a cycle at each branch vertex with a path joining them, or a theta. In the former case two triangles joined by one edge already exhaust the six vertices. In the latter case the three lengths sum to seven, are positive and include at most one unit length. The possibilities are 1,2,4 or 1,3,3 or 2,2,3.

With four or six degree-three vertices H has eight or nine edges. If triangle-free it is bipartite: otherwise a shortest odd cycle is a chordless five-cycle and the sixth vertex can join at most two vertices of that cycle. But a bipartite graph of maximum degree three with at least eight edges on six vertices has parts of size three, so omits at most one cross edge, giving the forbidden complete bipartite subgraph. Hence there is a triangle. At most three edges leave it, a matching since the maximum degree is three and two links from a single outside vertex give a diamond. At least two edges must lie among the remaining three vertices. They form a path with all three matching links, or a triangle with two or three matching links.

This proves the classification. The rows 1880,1884,2012 are bipartite in E. In rows 5941,7100 the graph E consists of two disjoint triangles with a matching of two or three respectively. The displayed edge lists can be checked directly by complementing.

## 3. The cut vertex row

If E is the exact active graph at a full center in the [prepared sample](nonfull-edge-preparation.md), row 1788 is impossible. Indeed every robust edge lies in H. Deleting the active pair 05 in the displayed representative leaves vertices 1,2,3,4 with at most the one edge 34 in the robust graph, hence at least three components. This contradicts the [two-sector deletion rule](active-pair-deletion.md). This last implication does not need high-edge separation.