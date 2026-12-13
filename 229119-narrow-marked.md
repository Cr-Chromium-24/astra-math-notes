# Every narrow node with an I arc marks 2 in 229119

Use the setting and no-signed-\(12\) hypothesis of [the narrow-node reduction](229119-narrow-nodes.md). At an \(N\) site \(p\) with an open exact \(I=1d\) slot, **2 is an alternating mark**. Here \(\{c,d\}=\{3,4\}\), \(J=c5,\ Y=c6,\ B=c56\). The other slots \(T\) carry 2.

## 1. A uniform completion rule

At unit-separated centers \(p,q\), compare two generic lists \(X,Y\) at the same absolute bearing. They are disjoint, by transverse unit contact at nearby angles. In addition, for each \(x\in X\) there exists a third hue completing \(x\) with **every** hue of \(Y\); that is, \(D(Y,\{x\})\ne\varnothing\) in the notation of the [angular test, §1](245727-no-six.md). This applies in either order.

Indeed write the two points as \(p+n,q+n\) with \(|n|=1\). Vary the latter on its open arc \(q+n(t)\) retaining \(Y\), and put the former at \(q+n(t)+u(s)\), with \(u(s)\) a varying unit direction about \(p-q\). The third vertex \(q+n(t)+R u(s)\), for a fixed \(60^\circ\) rotation \(R\), completes the unit triangle. Both maps from \((t,s)\) to the former and third vertex are locally open after avoiding the finitely many parallel directions \(n\parallel u\) or \(n\parallel Ru\): the two derivatives are independent. Make the former vertex genuine \(x\) by density in its closure, then the third genuine while preserving this first open condition. Tiny common translations now realize each member of \(Y\) genuinely with the two other hues fixed. In particular a \(c5\) slot excludes 6 in the opposite list, since the only completion of \(56\) is 3 and \(c36\) is never allowed.

## 2. A seam end that lacks 2

Suppose \(p\) has a word not marking 2. It has adjacent \(I,J\) by the second kind in [the reduction, §3](229119-narrow-nodes.md). Take a full \(I\) seam. Its two distinct ends are strictly less than one apart. They are signed sites with port \(d\) in a primary 1-block, by the clopen endpoint theorem. At least one end \(q\) does not mark 2 by [the one-hue gap](one-alternating-hue-unit-gap.md). This end does not support 2 either. Otherwise its whole rim would be covered by \(F_c\cup F_5\) by the terminal output of the reduction, impossible opposite the \(J\) slot at \(p\).

The edge \(1d\) lies on a cycle at \(q\). Since the full seam ends there, generic slots at \(p\) different from \(I\) must approach \(q\). They are not \(T\) sufficiently close, so the graph at \(q\) contains \(c5\) or \(c6\) by closedness of robust edge loci.

Compare our unmarked word with a simultaneous word about \(q\) at the same absolute bearings. We may use a simultaneous generic chart by openness and density. Opposite every \(J\), the list at \(q\) is a subset of \(1,d,2\), by §1. It must contain 2: \(1,d\) are supported at \(q\), so neither is a singleton slot there, and \(1d\) is a robust edge there, so it cannot be a slot. Recall that any adjacent row must allow a choice of two peripheral labels completing **both** ends of each robust edge.

Now compare any \(I\) next to a \(J\). The slot \(X\) at \(q\) opposite this \(I\) is contained in \(c,5,6\), since its neighbor contains 2. If \(c5\) is robust at \(q\), then in the row involving \(X\) this edge can use only 6 from \(X\), impossible since \(c5\) has no common guard-link neighbor. This eliminates \(c5\).

## 3. The remaining 46 edge

Thus \(c6\) is robust at \(q\), and it requires 5 from \(X\) and 3 from **each** of its neighbors. In particular \(c=4,\ d=3\); every \(J\) next to \(I\) has opposite slot \(23\) at \(q\), since no larger list containing \(23\) is possible. Examine the three unmarked forms of the reduction.

* For \(I,J,2,I,J,2\), both antipodal \(I\)'s are next to a \(J\). The required neighboring 3's include consecutive positions, impossible.
* For \(I,J,I,2,J',2\), both positions with singleton 2 at \(p\) have lists at \(q\) containing 3 and omitting 2. These lists must be \(34\). Indeed 3 alone is impossible since supported, \(13\) is robust, 5 is excluded by adjacency to an \(X\), and \(36\) cannot be next to a 5-bearing slot, since \(D(36,\{5\})\) is empty. Each \(X\), next to such a \(34\), is therefore \(5\) or \(56\). The cycle through \(13\) at \(q\) needs another edge at 3. Edges \(23,34\) are barred by the displayed slots at \(q\). Edge \(35\) is barred by \(X\): it would need to take 6 there, with no common guard-link neighbor. Edge \(36\) would have to take 5 there with partner 3, itself impermissible. No choice remains.
* For \(J,I,J,2,I,2\), the word at \(q\) has the form
\[
                              23,\ X,\ 23,\ U,\ V,\ W .
\]
Here \(X\) contains 5 and omits 1. Both \(U,W\) omit \(2,3\); \(V\) omits \(1,3\). The rows \(U,V\) and \(V,W\) without 3 must complete the robust edge \(46\), whose only such peripheral pair is \(12\). Hence \(U\) contains 1 and equals \(14\) or \(15\), since 1 is supported at \(q\). On the diametric axis of \(U\) and the first \(23\), the bilateral tangent list avoids both slots and is contained in \(D(23,X)\). The latter omits 6, since the sole common guard-link neighbor of \(23\) is 1, missing from \(X\). Thus the bilateral list is empty or is a singleton from \(4,5\). Both hues are witnessed (4 by the cycle-site test, 5 by \(X\)), so this is impossible by [the bilateral test](229119-narrow-nodes.md).

This proves the asserted mark. The proof uses no finiteness of the number of seams at \(p\) and no further numerical tests.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
