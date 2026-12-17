# Opposite translated arcs forbid two dual ends sharing an active pair

Working mathematical manuscript. Hand proof, not peer reviewed.

Use a fixed prepared sample as in [the high triangle test](two-shared-triangle-entry.md): six disjoint open hues dense in union, each avoiding unit distance, with lists defined by their closed supports. A high site has at least four labels. An active pair occurs among its labels and as a constant exact list on an open arc of its unit circle. Call a four-site dual if it has two active pairs. Assume

* (T) every high edge has exactly two labels in common;
* (R) no high edge has exact shared-pair open arcs on one center's unit circle arbitrarily near the other endpoint.

**Claim.** Two adjacent dual sites cannot share a pair that is active at either one.

Suppose otherwise. By [the unmixed rule](two-shared-unmixed-edges.md) and the four-site matching both sites activate their common pair ij, and each its own private pair. Name the endpoints C,X with lists ijcd, ijhg. Each common unit neighbor is low and carries one of the private pairs with at most one additional label from the opposite private pair. Choose just **one** common neighbor Y. Interchange the centers and private-pair names if necessary so Y carries hg.

The point Y is approached by interiors of open exact hg intervals on \(\Gamma_X\). Indeed, if it has an extra label, only that one exterior of X is available locally. It cannot be through at Y on \(\Gamma_X\) against the transverse witness C. Thus exterior-free open subintervals occur arbitrarily close, and the central-pair rule gives exact hg subintervals because i,j are locally absent. If Y is bare the same conclusion is immediate. Neither choice of the common neighbor nor any specification of the approaching angular side is needed.

An open exact cd interval on \(\Gamma_C\) translates to ij on \(\Gamma_X\) by [private-pair translation](two-shared-private-pairs.md), since the activated pair at X meeting the shared pair can only be ij. Choose an interior unit radius b of this interval nonparallel to either \(Y-C\) or \(Y-X\). At \(C+b\) both c,d are through on \(\Gamma_C\), and at \(X+b\) both i,j are through on \(\Gamma_X\). Thus the point \(Y+b\), a unit translate from each of these two sites, lacks all of c,d,i,j by the two transverse comparisons. It has a whole neighborhood missing them by closedness.

For a sufficiently close interior point \(Y'\) of an exact hg interval as above, \(Y'+b\) is in that same neighborhood. The line of b is still transverse to the arc through \(Y'\), so this point lacks h,g as well. All six exclusions hold at one point, impossible. Only the fixed b and then the approximation \(Y'\to Y\) were used.

**Consequence.** On the unit circle of a dual center C, no two exterior doubles (sites carrying both labels exterior to C) are separated by 60 degrees. Two low sites are excluded by the first contact comparison of [dual entry, §2](two-shared-dual-entry.md); two high ones form a forbidden high triangle. In the remaining case let X be the high site with \(S(C)=ijcd,\ S(X)=ijhg\). By the unmixed rule the other site cannot carry hg on a mixed edge. On an unmixed one hg activates at X, while C is dual with active cd. Private-pair translation then also activates ij at X, giving the forbidden dual pair.
