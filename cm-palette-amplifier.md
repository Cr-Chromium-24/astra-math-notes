# A finite palette amplifier for CM unit-distance graphs

**Abstract.** Let $H$ be a finite planar unit-distance graph with a
marked vertex $o$. Suppose that in every proper $k$-colouring of $H$,
a designated subset $T$ of the neighbours of $o$ sees all $k-1$
colours other than the colour of $o$. If $H$ has a realization over
a CM field and the designated neighbours lie strictly to one side of a
line through $o$, we give a finite algebraic unit-distance graph that
is not $k$-colourable. Unlike a single-star propagation argument, the
construction can move through the full Minkowski lattice even when a
conjugate of the designated star has its centre in its convex hull.
It uses rooted conjugate realizations, with a common rotation for the
whole graph used in each step.

*AI-assisted research note; not peer reviewed. The theorem is conditional.
No palette-full input at $k=5$, and hence no explicit non-five-colourable
graph, is established here.*

## 1. Statement and relation to earlier work

An embedded unit-distance graph means a graph on distinct points
of $\mathbb C$ whose edges join points at distance one; it need not
contain all possible unit edges. A **CM field** is a totally imaginary
quadratic extension of a totally real number field. A designated set
$T\subseteq N_H(o)$ is **palette-full for $k$** if in every proper
$k$-colouring of $H$, the vertices in $T$ use all $k-1$ colours
distinct from the colour of $o$.

**Theorem.** Fix $k\ge2$. Let $H$ be a finite planar unit-distance
graph whose vertex coordinates lie in a CM field $E\subset\mathbb C$.
Suppose $T\subseteq N_H(o)$ is palette-full for $k$ and all
displacements $v-o$ for $v\in T$ belong to an open half-plane
with boundary through $0$. One can construct an explicitly specified
finite planar unit-distance graph with algebraic coordinates and
no proper $k$-colouring.

When $T=N_H(o)$, the palette premise is the absence of a proper
$k$-colouring with a bichromatic origin studied by
[Frankl, Hubai and Pálvölgyi](https://doi.org/10.1007/s00454-023-00526-9).
Their Section 5.2, especially Theorems 5.3–5.5 and Proposition 5.6, already uses inward propagation, a factorial choice
of scale and congruent unit circles to treat physically extreme
stars in a rotatable planar lattice. The new step here replaces
the planar lattice argument by a Minkowski lattice and makes
conjugate realizations available as separate whole-star moves.
The earlier theorem, unlike ours, does not require a CM realization
of the entire carrier. The two hypotheses should be compared on
the stars to which their respective methods apply, not by claiming
that either theorem subsumes the other.

## 2. Conjugate realizations

Assume $H$ is $k$-colourable, since otherwise take $H$ itself.
Then $T\ne\varnothing$. Translate $o$ to zero and let
$u_1,\ldots,u_m$ be the coordinates of the marked neighbours.
All have modulus one.

We may pass to the normal closure $K$ of $E$, which is also CM.
Indeed, write $E=F(\sqrt{-a})$, with $F$ totally real and
$a\in F$ totally positive. The normal closure $F_0$ of $F$
is totally real. If $a_0,\dots,a_\ell$ are the conjugates of $a$
in $F_0$, the field
$$
 F_1=F_0\bigl(\sqrt{a_0a_1},\ldots,\sqrt{a_0a_\ell}\bigr)
$$
is totally real, since every embedding of $F_0$ sends each
radicand to a positive real. Adjoining $\sqrt{-a_0}$ to $F_1$
gives precisely $F_0(\sqrt{-a_0},\ldots,\sqrt{-a_\ell})=K$:
the remaining imaginary roots are recovered up to sign by division,
and conversely each real product root lies in this latter field.
Thus $K/F_1$ is totally imaginary quadratic.

Every embedding of $K$ commutes with complex conjugation, as
it sends $F_1$ to reals and $\sqrt{-a_0}$ to an imaginary
number. In particular, for $g\in\operatorname{Gal}(K/\mathbb Q)$,
$$
 |g(v)-g(w)|^2=g\bigl((v-w)\overline{(v-w)}\bigr).
$$
This is one exactly when $|v-w|=1$. Distinct vertices stay distinct.
The conjugate rooted graph $g(H)$ has the same unit adjacencies
and its marked subset $g(T)$ is palette-full. We do not claim
that $g$ preserves other Euclidean lengths or is a congruence.

## 3. A finite table of uniformly inward moves

Write $d=[K:\mathbb Q]/2$. Take representatives
$\sigma_1,\ldots,\sigma_d:K\to\mathbb C$ of the complex conjugate
embedding pairs, with $\sigma_1$ the given inclusion. Use the
Minkowski map $\Phi(x)=(\sigma_j(x))_j$ and the ordinary real
Euclidean metric on $V=\mathbb C^d$, writing
$\|x\|_\Phi=\|\Phi(x)\|$. The image of the ring of integers
$\mathcal O_K$ is a full lattice in $V$, so the image of
$K$ is dense in $V$: it is the rational span of a real basis.
Each $\sigma_j$ is an automorphism of the given $K$; put
$g_j=\sigma_j^{-1}$. Thus
$\sigma_j(g_j(u_i))=u_i$ in block $j$.

Here is an explicit way to choose a finite move table. Take an
algebraic unit complex number $z$ and a rational $\gamma>0$
with $\operatorname{Re}(\overline z u_i)\ge\gamma$ for every $i$.
They exist by the open half-plane condition and can be found using
a rational vector in the open supporting cone, normalizing it
and bounding its positive margin from below. Take an integer
$M>8/\gamma$, and let $q$ run through the $M$-th roots of unity.
For each pair $(j,q)$ prescribe the ideal multiplier tuple with
entry $-q\overline z$ in block $j$ and zero in all other blocks.
Choose a nonzero $a_{j,q}\in K$ whose image $\Phi(a_{j,q})$
differs from this tuple in norm by less than $\gamma/(4\sqrt d)$.
For example, express the tuple in an integral basis of the lattice
and approximate its real coefficients by rationals.

Given any real unit vector $n\in V$, take a block $j$ with
$|n_j|\ge1/\sqrt d$. Write $v=n_j/|n_j|$ and choose a mesh
phase $q$ with $|q-v|\le\pi/M<\gamma/2$.
For the ideal multiplier, the inner product of $n$ with each
displacement has the bound
$$
 -|n_j|\operatorname{Re}(\overline v q\,\overline z u_i)
 \ \le\ -\frac{\gamma}{2\sqrt d}.
$$
For the actual multiplier, the error is less than
$\gamma/(4\sqrt d)$, since multiplication by the tuple
$\Phi(g_j(u_i))$ preserves the norm of every error tuple
(each entry has modulus one). Take a common positive integer
$Q>8\sqrt d/\gamma$ that clears all denominators of all
$a_{j,q}g_j(u_i)$ in $\mathcal O_K$, and put
$\alpha_{j,q}=Qa_{j,q}$. This gives $dM$ labels
$\ell=(j,q)$, each carrying the conjugate graph $g_j(H)$
and integral displacements
$$
 s_{\ell i}=\Phi\bigl(\alpha_{j,q}g_j(u_i)\bigr).
$$
For every unit $n$ one label satisfies
$\langle n,s_{\ell i}\rangle\le-2$ for all $i$. All choices
and strict numerical tests can be made using real algebraic
arithmetic.

Let $B=\max_{\ell,i}\|s_{\ell i}\|$ and take an integer $R$
with $2R>1+B^2$. For $r\ge R$ and a vector $x\in V$ with
$r<\|x\|\le r+1$, choose the label for $n=x/\|x\|$. Then
$$
 \|x+s_{\ell i}\|^2
 \le (r+1)^2-4r+B^2<r^2
 \qquad(1\le i\le m).
$$
Thus one entire labelled family of displacements moves $x$
into the preceding ball.

## 4. The finite planar graph and its obstruction

Let $S=\{x\in\mathcal O_K:\|x\|_\Phi\le R\}$ and let $L$
be a finite Hales–Jewett length for alphabet $S$ and $k$ colours.
Any known finite bound suffices; exhaustive checking of finite
word colourings also specifies a terminating way to find $L$.
Choose an integer $U\ge1$ with $U\ge\max_\ell|\alpha_\ell|$
in the physical embedding, set $D=UL!$ and
$\delta=1/D$, and take an integer $R_*\ge\max(R,\sqrt d\,D)$.

The vertex set is the union of the following finite sets, with
coincident points identified. Edges are all actual unit distances
among these points.

1. Put in $\delta p$ for every $p\in\mathcal O_K$ with
   $\|p\|_\Phi\le LR+L R_*$.
2. For each such $p$, each integer $1\le\lambda\le L$,
   and each label $\ell=(j,q)$, put in one rigidly moved copy of
   $g_j(H)$ as follows. Write $\mu=\delta\lambda\alpha_\ell$,
   so $0<|\mu|\le1$, and choose
   $$
     \omega=\frac{\mu}{2}
       +i\frac{\mu}{|\mu|}\sqrt{1-\frac{|\mu|^2}{4}}.
   $$
   The copy has vertices $\delta p+\omega g_j(w)$ for
   $w\in V(H)$, hence root $\delta p$. Include the probe
   $\delta p+\mu g_j(u_i)$ for every marked vertex, even if
   the probe lies outside the lattice ball used in step 1.

The other coordinates of $H$, including unmarked neighbours,
remain in every copy. We have $|\omega|=|\omega-\mu|=1$,
so the graph copy is congruent to its chosen conjugate realization
and each probe is exactly one unit from its marked vertex.
There is only one rotation for this entire copy. Identifying
coincident points cannot identify the two endpoints of any unit
edge. All coordinates and unit adjacency tests are algebraic.

Suppose this graph is properly $k$-coloured. Colour words
$(x_1,\dots,x_L)\in S^L$ by the colour of
$\delta(x_1+\cdots+x_L)$, which is included in step 1.
A combinatorial line gives a monochromatic set of points
$\{\delta(t+\lambda x):x\in S\}$, say blue, with
$\|t\|_\Phi\le LR$ and $1\le\lambda\le L$.
Inductively assume all lattice points of the form
$\delta(t+\lambda x)$, $\|x\|_\Phi\le r$, are blue,
where $R\le r<R_*$. For $x\in\mathcal O_K$ in the next
unit-width shell take $p=t+\lambda x$ and the label for
$\Phi(x)$ from Section 3. The corresponding probes are
$$
 \delta\bigl(t+\lambda (x+\alpha_\ell g_j(u_i))\bigr)
$$
with scaled-back Minkowski norm
$\|x+\alpha_\ell g_j(u_i)\|_\Phi<r$; all are blue.
If the root $\delta p$ were not blue, each marked neighbour
in this copy would avoid both blue, by its probe edge, and
the root's colour, by its root edge. This violates the
palette premise. Hence the whole next shell is blue.
All roots in this induction were included in step 1, by
$\|t+\lambda x\|_\Phi\le LR+L R_*$.

In the resulting terminal blue set choose $x=0$ and
$x=(D/\lambda)\,1$. Both are integral because
$\lambda\mid L!$, and the second has Minkowski norm at most
$\sqrt d\,D\le R_*$. Their physical points differ by $1$,
so their unit edge contradicts proper colouring.

## 5. Why one fixed shape is not enough

For a single fixed star, suppose some embedding $\sigma$
has $0\in\operatorname{conv}\{\sigma(u_i)\}$. Then for
every multiplier in $K$ a normal supported entirely in that
block cannot give strictly inward displacements for all $i$:
the same convex combination of the multiplied displacements
is still zero. This is a geometric restriction of the
fixed-star move rule, not an obstruction to other finite
methods. More generally, the proof works with any finite
family of palette-full realized stars whose marked
displacements lie in one CM field, provided each embedding
has at least one family member strictly extreme there.
The nonmarked coordinates need not lie in the CM field for
this family formulation; require them algebraic for the
algebraic-output claim.

For example, set $K=\mathbb Q(\zeta_8)$, with
$\zeta_8=e^{2\pi i/8}$, and consider the four unit directions
$1,\zeta_8,\zeta_8^2,\zeta_8^3$. Their physical angles
$0,45,90,135$ degrees are in an open half-plane, but
the $\zeta_8\mapsto\zeta_8^3$ shadow includes
$\zeta_8,\zeta_8^3,-i$, with
$\zeta_8+\zeta_8^3+\sqrt2(-i)=0$.
Every fixed conjugate star still has a bad block, since
the embeddings are merely permuted up to conjugation.
The four directions are rationally independent, so they
do not lie in any common rank-two planar lattice, even
after a physical similarity. This example separates
geometric hypotheses only: it does **not** assert a
palette-full graph with these marked neighbours.

## 6. A necessary test for candidate roots

Suppose $H-o$ has a proper $(k-1)$-colouring, and call
these $k-1$ colours old. If $T$ is palette-full, in
every such colouring all old colours occur on $T$, as
seen by assigning the root the new $k$-th colour. For
each ordered pair $a,b$ of distinct old colours, there
must be a literal edge from an $a$-coloured neighbour
of $o$ to a $b$-coloured member of $T$. Otherwise
the union of those two classes restricted to the indicated
sets is independent. Recolour it with the new colour and
give $o$ colour $a$. This is proper, and $T$ omits
$b$ as well as the root colour, a contradiction.
A neighbour of $o$ has at most two neighbours within
the full unit-circle link, at angles differing by
$\pm\pi/3$. Each old colour must consequently occur
on at least $\lceil(k-2)/2\rceil$ marked vertices.
For $k=5$ this gives $|T|\ge8$; it is not sufficient.

## References

- Nóra Frankl, Tamás Hubai and Dömötör Pálvölgyi, [Almost-Monochromatic Sets and the Chromatic Number of the Plane](https://doi.org/10.1007/s00454-023-00526-9), *Discrete & Computational Geometry*, §5.2.
- Alfred W. Hales and Robert I. Jewett, [Regularity and Positional Games](https://www.jstor.org/stable/1993764), *Transactions of the American Mathematical Society* 106 (1963), 222–229.
