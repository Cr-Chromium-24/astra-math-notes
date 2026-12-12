# A graph of degree at most three cannot carry planar parity by short faces

Let $G$ be a simple graph of maximum degree at most three. Assign points $z_P\in\mathbb R^2$ to its vertices, with $|z_P-z_Q|\le L$ on edges for some $0<L<\infty$. Suppose that the number of vertices with $|z_P|\le R$ is bounded by a polynomial in $R+1$. Realize the edges by straight segments. This need not be an embedding.

A face here means just a simple triangle or a chordless simple four-cycle of the abstract graph. Choose any subset of faces so that each edge occurs an even number of times. Then at any point $x$ off the realized edges, the **sum of their winding numbers is even**. The orientations do not matter modulo two. Only finitely many faces can wind about $x$, by the bounded length and growth assumptions.

## 1. A minimal choice cannot repeat a corner

Suppose there is a choice with odd total winding at $x$. Among all choices with the two required parities, minimize
$$
          \sum_F |F|\exp\!\left(-\frac{1}{30L}
                         \min_{P\in F}|z_P|\right),
$$
where $|F|$ is the number of edges of the face. A minimum exists: the family of subsets is a compact product of binary choices, the parity constraints are closed since each edge lies in only finitely many candidate faces and only finitely many can wind about $x$, and the objective is continuous by uniform summability. Indeed only boundedly many candidate faces meet each vertex, and the exponential dominates the polynomial growth.

No two chosen faces use the same unoriented corner $P\!-\!Q\!-\!R$. Two triangles sharing it coincide, and a triangle and chordless square cannot share it. If two distinct squares share it, replace them modulo two by the square with opposite vertices $P,R$ and the two other intermediate vertices. If the new square has a chord, split it into two triangles along that chord. Cancel any newly duplicated face. The boundary edge parities are unchanged, hence so is the total winding parity: count crossings of a generic ray from $x$ on the finite set of changed segments. All five involved vertices have mutual graph distances at most two, hence geometric distances at most $2L$. The total new perimeter is at most six against eight, and the weight ratio is at most $e^{1/15}$, so the cost strictly decreases, a contradiction.

## 2. The closed-star average contracts distances

Consider only the graph $G'$ of edges and vertices used by the minimizing faces. Every edge occurs on exactly two faces: there are at most two by corner uniqueness and the degree bound, and a positive even number by hypothesis. The two faces use different other neighbors at each endpoint, so $G'$ is cubic. At each edge $PQ$ match the other two neighbors at $P$ with the other two at $Q$ by these faces. The matched distances **in $G'$** are zero for triangles and one for squares.

On a connected component of $G'$, take any real function $f$ that is 1-Lipschitz in its graph metric. Average it at each vertex over that vertex and its three neighbors. At each edge $PQ$ the averages differ by at most $1/2$: the common terms $f(P),f(Q)$ cancel and each of the two matched pairs differs by at most one. Each average differs from its original value by at most $3/4$. Apply this to distance from a vertex to get, for any distance $r$ in that component,
$$
                              r\le 3/2+r/2 .
$$
Thus the component has diameter at most three and is finite. Each finite component contributes even total winding by even edge counts, again by counting ray crossings. Only finitely many components have any faces winding about $x$. This contradicts odd total winding and proves the claim.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
