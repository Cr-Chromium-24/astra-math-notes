# Four colors for an arbitrary outer pair around three consecutive 2-adic valuation levels

**Status.** AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. Elementary strengthening of the exact four-color formula in `q2-five-level-four-color.md`. This is a pointwise local construction and therefore applies to any finite field embedding with the indicated valuation menu. It is not a six-coloring of the unrestricted field.

Let \(K=\mathbb Q_2(i)\), \(\mathcal O=\mathbb Z_2[i]\), \(\pi=1+i\), and \(v(\pi)=1\). For increments \(\Delta U\Delta V=1\), suppose every edge has valuation \(j=v(\Delta U)\) in
\[
 \{a,k-1,k,k+1,b\},\qquad a<k-1,\quad b>k+1.
\]
Then the graph is four-colorable, with **no restriction on either outer gap**. In particular the whole five-level menu need not be consecutive.

For each scaled coordinate used below, take residue digits after subtracting a fixed representative of each additive coset of \(K/\mathcal O\), as in the previous manuscripts. A digit at depth \(\ell\) is unchanged by an integral increment of valuation \(>\ell\), and flips if that increment has valuation exactly \(\ell\). Digits may be chosen using different coset representatives for different coordinate scalings; on any edge where the relevant increment is integral, the representatives cancel in that coordinate. On edges where an irrelevant bit's increment is not integral, we will not assume its value or compare its digits: the other bit already distinguishes the edge.

Use the central normalization
\[
 X=\pi^{2-k}U,\qquad Y=\pi^{k+2}V.
\]
Write \(t=X_2\oplus X_3\) from the canonical digits of the scaled local coordinate \(X\); write \(s=Y_3\). Let
\[
 p=D_0(\pi^{-a}U),\qquad q=D_0(\pi^bV)
\]
be the low residue bits of the separately scaled coordinates (their read levels in unscaled \(U,V\) are \(a,-b\), respectively). Color by
\[
 (q\oplus t,\quad s\oplus p).
\]

Check every allowable level:

* \(j=a\): the bit \(p\) flips, while the \(Y\)-increment has valuation \(k+2-a>3\), so \(s\) is unchanged. The second color bit flips; no assertion about \(t\) is needed.
* \(j=b\): \(q\) flips, while the \(X\)-increment has valuation \(2-k+b>3\), so \(t\) is unchanged. The first bit flips.
* \(j=k-1\): the \(Y\)-increment has valuation \(3\), so \(s\) flips; \(p\) is unchanged because \(j>a\). The second bit flips.
* \(j=k+1\): the \(X\)-increment has valuation \(3\), so \(X_2\) is unchanged and \(X_3\) flips; \(q\) is unchanged because \(j<b\). The first bit flips.
* \(j=k\): both central increments have valuation \(2\) and product \(\pi^4\), exactly the middle case of the previous analytic formula. Writing \(\Delta X=\pi^2u,\Delta Y=\pi^2u^{-1}\) for a unit \(u\), its residue modulo \(2\mathcal O\) is either \(1\) or \(i\). In the former case \(\Delta X\equiv 2i\bmod4\) so \(t\) flips (it is the second binary digit of the imaginary coefficient of \(X\bmod4\)). In the latter case \(\Delta Y\equiv2\bmod4\), so \(s\) flips (the low two \(Y\)-digits are unchanged and the real coefficient is \(Y_0+Y_1-2Y_3\bmod4\)). Both outer bits \(p,q\) are unchanged at this central level. Hence at least one color bit flips.

This proves the formula on the entire actual restricted local graph, with arbitrary higher digits and arbitrary gaps above or below the middle triple. It includes the previous five-consecutive-level formula when \(a=k-2,b=k+2\). At that specialization the two low bits of the central-normalized coordinates can be chosen to be the same as the separately scaled residue bits, reproducing the analytic four-color rule.

In particular every non-six-colorable graph embedded in any of our selected real quadratic fields (whose unique 2-adic completion is \(K\)) has at least five distinct valuation levels, spread at least five, and if it has **exactly five** levels \(j_1<\cdots<j_5\), then its middle two gaps cannot both be 1. Thus at minimal spread five with five selected levels, the single missing integer cannot be one of the two near-outer gaps: it must lie between \(j_2,j_3\) or \(j_3,j_4\). These statements concern field-valued coordinate embeddings only; the externally reported, conditional field-equivalence theorem with its EL and W inputs is required to connect their possible failures to the unrestricted plane.

The proof does not claim that arbitrary five-level menus, six consecutive levels, or larger menus are colorable. The separate spectral theorem rules against sufficiently large finite menus in this single-local measurable approach irrespective of outer gaps.
