# Deleting an active pair using separation of the remaining lists

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Consider one sample terminal under [ordinary preparation, §2](nonfull-edge-preparation.md). It has six disjoint open hues, dense in union, each avoiding unit distance. Memberships in their closed supports give the list \(S(x)\). Fix a point \(p\) of order \(m=|S(p)|\ge4\) and an active pair \(Q=ab\): both labels occur at \(p\) and some open arc of the unit circle \(\Gamma_p\) has exactly that pair throughout.

**Rule.** Partition \(S(p)\setminus Q\) into nonempty classes. Suppose that throughout some neighborhood of \(p\) every list missing both \(a,b\) lies wholly in one class. For each interior unit radius \(n\) of an exact \(Q\) arc, the two small opposite open punctured tangent sectors about \(\pm Jn\) represent all the classes. In particular there are at most two classes, and if there are two they occur one per sector.

This is a local-list version of [active-pair deletion](active-pair-deletion.md). It allows common continua across classes at points that also carry a member of \(Q\). It does not require different classes to be separated in the robust graph at \(p\).

## Proof

We give the argument to make precise the weaker separation hypothesis. Put \(p=0\) and work close enough to admit only its list. The bracketing and projection comparisons in [active-pair deletion, §2](active-pair-deletion.md) give:

1. The two tangent sectors miss \(Q\) by strict straddling against bracketing points of the arc.
2. Near \(0\) two points in \(a,b\), respectively, with equal projection on \(n\), must coincide.

On every connected set missing \(Q\), the class is constant by the disjoint finite closed alternatives. This applies to each tangent sector. Suppose some class \(G\) is missed by both. In a sufficiently small closed rectangle on axes \(n,Jn\) with coordinates \(c,t\), take the top and bottom in the two sectors, as in [active-pair deletion, §3](active-pair-deletion.md). On the line \(c=0\) only \(0\) can carry any member of \(G\).

Call a point internal if its whole list belongs to \(G\); this is an open condition. Each vertical segment of fixed \(c\) with an internal point in the open rectangle must meet \(Q\) on either side of it. Otherwise a connected set missing \(Q\) would change class. By comparison 2 there is thus a unique member of \(Q\) occurring anywhere on that segment. It is locally constant in \(c\) on the projections of the internal points by compactness of the segments. Assign each such internal point to this target.

For each target take the closure of its assigned points, working thereafter in a smaller neighborhood of \(0\). These two pieces cover the closed union of \(G\), by approximation by original open points. A noninternal point on a piece already has the piece's target: it must carry a member of \(Q\) by the class hypothesis; on the same vertical segment a limit of target occurrences gives the target somewhere, so comparison 2 applies if the first member was the other one. An internal point lies only on its own piece, by local constancy.

Now [active-pair deletion, §4](active-pair-deletion.md) applies without further graph information. Indeed if points of a piece tended to \(0\) with open witnesses of the target, the witnesses' short circle arcs through those points would miss the closed target. Membership in the piece would be both closed and open on those arcs, by the preceding paragraph. A limiting arc through \(0\) in the closed union of \(G\) cannot be tangent to \(c=0\) by the missing sectors. In the transverse case the approximating arcs must meet that line and cannot use \(0\), also impossible. This gives clearance near \(0\).

Transfer all old open points of \(G\) on the inside of an ordinary small patch to their assigned targets, removing the old opens of \(G\) on the closed patch. Choose the boundary to miss the old order-at-least-\(m\) set by the same §4: locally this set lies in the totally disconnected common part of \(a,b\) by their activation. The assignment is locally constant where used, and every actual gain, even on the cut, is at a formerly internal point with the same local assignment. Clearance excludes a new closed link by approximating a closed witness by old open points and translating the internal point by the same displacements; two gains cannot be a unit apart by patch diameter. The open sets stay disjoint, proper and dense in union. The interior loses \(G\), and cut gains raise a list of size at most \(|G|\le m-3\) by at most one, since a different class occurs in the sectors. This is a forbidden closed-patch rank \(m\) move, proving the rule.
