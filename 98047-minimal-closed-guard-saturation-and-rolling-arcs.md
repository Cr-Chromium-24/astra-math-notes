# A saturated minimal closed guard

For the allowed list
$$
M=\{123,124,125,126,134,135,136,145,156,234,235,236,245,246,345\}
$$
(all non6 triangles of distinct labels are allowed), suppose a weak proper six-coloring exists. There is a same-allowed-profile representative with dense genuine opens and essential supports exactly their genuine closures $F_i=\overline{O_i}$ such that:

1. In every pure6 ball, an open dense set of centers has **all five** other genuine hues on its unit circle, simultaneously at the same center.
2. Every $x\in F_6$ has an exact unit neighbor in each $F_i$, $i<6$.

This does not exclude the full palette profile. The preparation is one shared plane sample, not separate local modifications chosen for different hues. In particular it strengthens the previous separated genuine 246 and 156 motif statements to same-center genuine leaf witnesses $4,5$ in every pure6 ball. The argument works for any specified six-label profile allowing all distinct-hue triangles outside the distinguished hue.

## 1. Feasibility is closed under descending closed admissions for hue6

Call a closed set $P$ feasible if some weak proper measurable plane coloring obeying $M$ assigns label6 only in $P$ a.e. Suppose $P_n$ is a decreasing sequence of feasible closed sets. For corresponding samples take a subsequential weak-* limit $p_i$ of the phase indicators on all compact windows, using a countable exhaustion. The marginals lie in $[0,1]$, sum to one, and $p_6=0$ a.e. outside $P=\bigcap_nP_n$, because the tail is admitted in each fixed $P_k$.

The standard two-site weighted circle compactness gives the product law for any two distinct sites of a rotating triangle. Concretely, for each such pair, localizing pose tests and using the $L^2$-compact smoothly weighted circle convolution after reanchoring proves weak convergence of the joint indicator product to the product of the corresponding marginals. By taking weak-* limits of all the finitely many full triangle tuple indicators on compact pose windows, one gets a full conditional six-label law on the old allowed ordered triangles whose pair marginals are these products. Illegal tuples are identically zero before the limit and remain zero. Similarly the unit pair product law has zero diagonal at unit offsets.

Select 6 exactly at points where $p_6=1$, and otherwise choose any supported non6 label, say the least such label, measurably. At a.e. unit pose the selected endpoints have positive factors and cannot be equal. At any a.e. triangle pose using selected 6, that site has deterministic marginal 6. Hence the positive pair-product mass of the selected labels at the other two sites witnesses the corresponding allowed full tuple (the deterministic site cannot change in that joint law). With no selected 6, weak unit propriety suffices because all distinct-hue non6 palettes are admitted. This produces a weak $M$-sample under the limiting closed admission $P$. No triple-product convergence or arbitrary palette-preserving selector is asserted: the deterministic selected 6 and complete non6 family are essential.

## 2. A minimal closed admission produces simultaneously saturated genuine 6 shells

Fix a strictly positive integrable spatial weight $w$. Starting from all of $\mathbb R^2$, choose nested feasible closed sets $P_n$ whose $w$-mass at step $n$ is within $1/n$ of the infimum over feasible closed subsets of the preceding set. Their intersection $P_*$ is feasible by §1 and has the limiting $w$-mass. No feasible closed subset of $P_*$ has strictly smaller $w$-mass, since such a subset would be a competitor at every step.

Use the closed-list dense-opening preparation with the one closed admission $P_*$ for hue6 and no other restrictions. Then use fixed-closure purification, leaving all the genuine support closures $F_i=\overline{O_i}$ unchanged and setting the essential supports exactly equal to them. This last operation respects the original admission because $F_6\subset P_*$. The open hue6 is nonempty: otherwise the resulting $H_6=F_6$ is empty and the weak five-coloring contradiction applies.

For $i<6$, write $U_i=O_i+S^1$, open. If some nonempty open ball $B\subset O_6$ missed $U_i$, then the open shadow $B+S^1$ would miss $O_i$, hence also the entire $F_i=H_i$. Recolor every old6 point of $B$ to $i$. At a.e. affected edge, the other endpoint was neither 6 (old weak properness in the pure6 ball), nor $i$ (its location is in $B+S^1$). An affected triangle had one old6 site and no other 6, so now has three distinct non6 hues and is allowed. The a.e. assertion follows from fixed finite motif reanchoring, or Fubini at its affected vertex; boundaries and any old non6 null points in $B$ are immaterial. The new sample is admitted in the strictly smaller $w$-mass closed set $P_*\setminus B$, contradiction. Thus $U_i\cap O_6$ is relatively open dense for every $i<6$, and the five conditions intersect in a common open dense set of true6 roots. Approaching any $x\in F_6$ by such common roots and taking simultaneous limits of their five unit neighbors proves the closed witness assertion. This does not require the original priority-normalized sample, the old leaf motif tags, or a conull pure-open union.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
