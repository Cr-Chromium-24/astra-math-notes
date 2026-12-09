# No finite-depth stable-place six-colouring of the mixed-cycle field

AI-assisted research note, independently checked; not peer reviewed. This rules out broad local residue models, **not**
ordinary six-colourings of the Euclidean field graph or plane. The relevant
geometry is the explicit [induced \(C_{41}\) on genuinely rotated stocks](coincident-rotated-stock-odd-circuits.md).

Let \(D=1271=31\cdot41\). From that cycle take the integer numerator
coordinates
\[
 (X,Y)=(1+5n,31+(n\bmod2))\quad(0\le n\le36),
 \qquad (1+36l,31)\quad(l=1,2,3,4).
\]
Put \(N(X,Y)=X^2+DY^2\), \(L=\mathbb Q(\sqrt{N(X,Y)}:\text{listed vertices})\),
\(M=L(\sqrt{-3},\sqrt{-D})\subset\mathbb C\), and
\(K=M\cap\mathbb R=L(\sqrt{3D})\). The last equality follows by writing
\(M=L(\sqrt{3D})(\sqrt{-3})\), whose coefficient field is real.
Then \(M=K(\sqrt{-3})\) and its nontrivial automorphism over \(K\) is
actual complex conjugation.

**Result.** At every finite place of \(M\) preserved by complex conjugation,
the actual Euclidean unit-distance graph on \(M\) has no proper six-colouring
which, on each additive valuation-ring coset, factors through any finite
power of that place. The depth and finite label map may vary from coset
to coset. The same holds for a finite joint residue scheme using several
conjugation-stable places at once (with joint cosets and finite depths).
Separately, in the completion at each such place, there is no Haar
measurable *weak* six-colouring of the additive integer ring with respect
to its local norm-one steps. Neither latter statement implies the
nonexistence of arbitrary colourings of the algebraic Euclidean graph.

## 1. All small rational primes are excluded

For every rational prime \(p\le101\), no prime of \(M\) above \(p\) is
fixed by conjugation.
If either \(-D\) or \(-3\) is square in \(\mathbb Q_p\), the two places in that
imaginary quadratic subfield are exchanged by conjugation. No place
extending either can then be fixed in \(M\). At \(p=2\) use
\(-D\equiv1\bmod8\). The odd-prime square roots modulo \(p\) below lift
by Hensel:

| Radicand | \((p,\text{nonzero root})\) |
|---|---|
| \(-1271\) | (3,1), (5,2), (11,4), (17,2), (29,11), (53,1), (59,26), (79,25), (89,8) |
| \(-3\) | (7,2), (13,6), (19,4), (31,11), (37,16), (43,13), (61,27), (67,8), (73,17), (97,26) |

For an unlisted odd \(p\), \(-3\) is a nonsquare unit in \(\mathbb Q_p\).
If the real field \(K\) contains a square root of a rational \(p\)-adic
nonsquare unit, then every completion \(K_v\) above \(p\) contains
the unique unramified quadratic extension of \(\mathbb Q_p\), hence
\(\sqrt{-3}\) locally. Thus \(M/K\) splits above every such \(v\);
conjugation exchanges the two places. Use the following real radicals,
where \(N_n\) refers to the ramp index \(n=0,1,\ldots,36\):

| \(p\) | Rational radicand | Residue modulo \(p\) |
|---:|---|---:|
| 23 | \(N_0\) | 17 |
| 41 | \(N_8/(3D)\) | 6 |
| 47 | \(N_0\) | 43 |
| 71 | \(N_1\) | 39 |
| 83 | \(N_3\) | 71 |
| 101 | \(N_0\) | 39 |

The column names the rational radicand, whose square root belongs to
the real field \(K\); it is nonsquare in \(\mathbb Q_p\), not in \(K_v\).
For \(41\), \(N_8=41^2+D\cdot31^2\) has valuation one; dividing by
\(3D\) gives a unit with residue \(31^2/3=6\) in \(\mathbb F_{41}\).
Its real square root belongs to \(K\), since \(\sqrt{3D}\in K\).
The [integer replay](verify_mixed_cycle_local_residue_veto.py) checks
the prime list, modular roots, and nonsquare units. Thus every stable
place lies over a rational \(p\ge103\).

Now fix any such stable place \(w\) on \(M\), with restriction \(v\) to \(K\).
Since \(-3\) is a unit at \(v\) and the residue characteristic is odd,
\(\sqrt{-3}\) either already belongs to \(K_v\) (in which case \(w\) would
not be stable) or gives the unramified quadratic extension. Thus \(M_w/K_v\)
is unramified quadratic, conjugation acts nontrivially on the residue, and
its residue fields are \(\mathbb F_{q^2}/\mathbb F_q\) with \(q\ge103\).
Choose a uniformizer \(\pi\) of \(K_v\), which is also a uniformizer of
\(M_w\) and is fixed by conjugation. Write \(O\) for the completed
integer ring of \(M_w\), and \(O_M=M\cap O\).

## 2. The exact quotient graph at all depths

Every actual unit step \(u\in M\) satisfies \(u\bar u=1\). Stability
implies \(w(u)=w(\bar u)\), so \(w(u)=0\). Therefore all actual unit
edges stay inside additive cosets of \(O_M\).
At depth \(j\ge1\), write \(R_j=O/\pi^jO\) and
\[
                   U_j=\{u\in R_j:\ u\bar u=1\}.
\]
Every member of \(U_j\) is the reduction of a genuine global unit step.
Indeed, for any \(g\in U_j\) with \(\operatorname{red}(g)\ne-1\),
\(1+g\) is a unit and \((1+g)/(1+\bar g)=g\) in \(R_j\).
If \(\operatorname{red}(g)=-1\), apply this to \(-g\), and multiply
the resulting numerator by the unit \(\sqrt{-3}\), whose
ratio with its conjugate is \(-1\). In either case obtain a unit
numerator \(b\in R_j^\times\) with \(b/\bar b=g\).
Lift \(b\) to an actual \(M\)-element \(B\) integral and nonzero modulo
\(\pi\) at \(w\), using density in the completion. Then \(B/\bar B\)
has complex norm one exactly and equals \(g\) modulo \(\pi^j\).

Consequently a proper coset colouring constant on depth-\(j\)
residue classes would give a proper colouring of the **whole**
finite graph \(\operatorname{Cay}(R_j,U_j)\). All additive residue
classes are realized by density; for the edge from residue \(x\) to
\(x+g\), lift \(x\) in that coset and add the exact unit step lifting \(g\).
The same lifting argument proves the norm-one reduction
\(U_j\to U_{j-1}\) is onto. At \(j\ge2\) its kernel is
\[
 \{1+\pi^{j-1}s:\ s\in W\},\qquad
 W=\ker\operatorname{Tr}_{\mathbb F_{q^2}/\mathbb F_q}.
\]
Indeed the quadratic term vanishes modulo \(\pi^j\). The kernel has
\(q\) elements, so \(|U_j|=(q+1)q^{j-1}\).

## 3. Every depth has the same useful spectral bound

Use normalized adjacency, averaging over \(U_j\). Its additive
character eigenvalues are real since \(U_j=-U_j\).
We claim every nonconstant eigenvalue has absolute value at most
\[
                            \rho_q=\frac{2\sqrt q}{q+1}<\frac15 .
\]

At depth 1 this is the classical norm-one Cayley graph bound; see
[Li, *Number theoretic constructions of Ramanujan graphs*, §3, \(n=2\) case](https://numdam.org/item/AST_1995__228__101_0.pdf#page=7)
and [Weil's original exponential-sum estimate](https://doi.org/10.1073/pnas.34.5.204).
Here is the short signed reduction for the odd characteristic used here.
Write an additive character at a nonzero coefficient \(a\) as
\(z\mapsto\psi(\operatorname{Tr}(az))\), with \(\psi\) a nontrivial additive
character on \(\mathbb F_q\). Replacing \(az\) by \(w\) gives
\(N(w)=b=N(a)\ne0\). For trace \(t\), the number of such \(w\) is
\(1-\eta(t^2-4b)\), where \(\eta\) is the quadratic character and
\(\eta(0)=0\): a nonsplit quadratic has two conjugate roots,
a nonzero split discriminant contributes no extension-trace roots
of that trace and norm, and the repeated root contributes one.
The number of \(x\ne0\) in \(\mathbb F_q\) satisfying \(x+b/x=t\)
is instead \(1+\eta(t^2-4b)\). Since \(\sum_t\psi(t)=0\), the unnormalized
eigenvalue is
\[
                  -\sum_{x\in\mathbb F_q^\times}\psi(x+b/x),
\]
of absolute value at most \(2\sqrt q\) by Weil. The degree is \(q+1\).

At depth \(j\ge2\), a character factoring through a smaller depth has
the same normalized eigenvalue there by equal fibres. Otherwise its
restriction to \(\pi^{j-1}O/\pi^jO\cong\mathbb F_{q^2}\) is a
nontrivial additive character \(\chi\). For each \(u\in U_j\)
sum the character over the deepest fibre
\(u(1+\pi^{j-1}s)\), \(s\in W\). Apart from a unit-modulus factor,
the sum is \(\sum_{s\in W}\chi(\operatorname{red}(u)s)\), zero unless
\(\chi\) is trivial on the \(\mathbb F_q\)-line \(\operatorname{red}(u)W\).
Write \(\chi(z)=\exp(2\pi i\,\operatorname{Tr}_{\mathbb F_{q^2}/\mathbb F_p}(cz)/p)\)
with \(c\ne0\). If \(s_0\) generates the line \(W\), triviality on every
\(\mathbb F_q\)-multiple of \(\operatorname{red}(u)s_0\) is equivalent,
by trace nondegeneracy over \(\mathbb F_q/\mathbb F_p\), to
\(\operatorname{Tr}_{\mathbb F_{q^2}/\mathbb F_q}
    (c\,\operatorname{red}(u)s_0)=0\).
This puts \(\operatorname{red}(u)\) in a single \(\mathbb F_q\)-line
through zero. Such a line meets the norm-one conic in at most two
points, because along the line the norm is a nonzero scalar times
the square of the \(\mathbb F_q\) parameter. Therefore all but at
most \(2/(q+1)\) of the residue fibres cancel. The normalized
eigenvalue has absolute value at most \(2/(q+1)\le\rho_q\).
This covers all finite depths.

For \(q\ge103\), \((q+1)^2>100q\), giving \(\rho_q<1/5\).
A colour class of density \(\beta\) independent for the finite graph
satisfies \(0=\langle1_A,T1_A\rangle\ge
\beta^2-\rho_q\beta(1-\beta)\), by applying the spectrum bound to
\(1_A-\beta\) and using the constant eigenvalue 1. Thus
\(\beta\le\rho_q/(1+\rho_q)<1/6\), and six such classes cannot cover
the graph. This is the ratio bound in normalized form.

## 4. Finite products and the completed graph

For a finite set of distinct stable places \(w_i\) and positive depths
\(j_i\), use joint additive cosets of \(\bigcap_i O_{M,w_i}\).
Additive residue tuples are simultaneously realizable by weak
approximation in \(M\). Every tuple of norm-one residues is also
the simultaneous reduction of a genuine unit step: first choose
the local Hilbert-90 numerators as in §2, then approximate them
simultaneously by one \(B\in M\). It is a valuation unit at every
chosen place and \(B/\bar B\) gives the required tuple. The resulting
quotient has the full product generating set \(\prod_i U_{j_i}\).
Normalized adjacency is a tensor product. Every nonconstant character
has at least one nontrivial factor, so its eigenvalue is bounded in
absolute value by \(\max_i \rho_{q_i}<1/5\). The same ratio bound
rules out six for these joint residue schemes.

At one stable completion, let \(\nu\) be Haar probability on the
compact multiplicative norm-one group
\(U=\{u\in O:u\bar u=1\}\), and take Haar probability on the additive
\(O\). Every reduction \(U\to U_j\) is onto by the exact global
lifts, so \(\nu\) pushes to uniform mass on \(U_j\). Conditional
step functions factoring through finite additive quotients are dense
in \(L^2(O)\). The averaging operator \(Tf(x)=\int_U f(x+u)\,d\nu(u)\)
is a self-adjoint contraction preserving constants, and the finite-depth
spectral lower bound passes by \(L^2\) density to all mean-zero vectors.
If the same-label unit pairs of a measurable colouring have zero
measure for additive Haar times \(\nu\), every class has
\(\langle1_A,T1_A\rangle=0\) and hence density strictly less than
\(1/6\), a contradiction. This is a local Haar statement, not a
regularity property forced on a colour class of \(M\). The argument
does not address nonstable places, archimedean information, infinite or
irregular residue factors on the algebraic field, or an unrestricted
colouring confined to one of the rotated stocks.

## 5. Why taking one lift per residue cannot lift every edge

There is also a direct geometric obstruction to an **injective**
unit-distance realization of the entire quotient
\(\operatorname{Cay}(R_j,U_j)\). Write \(\alpha=(1+\sqrt{-3})/2\).
Take \(u=1\), \(w=\alpha\),
\(v=\alpha-1\), all norm-one elements, with \(w-v=u\).
At a stable place here \(\alpha\) does not reduce into \(\mathbb F_q\):
its discriminant is \(-3\), a nonsquare in the real residue field.
For either \(h=v\) or \(h=w\), \(u,h\) are nonzero and independent
over \(\mathbb F_q\) upon reduction. Thus
\(x,x+u,x+u+h,x+h\) are four distinct sites at any depth and form
a unit-edge cycle.

Suppose an injective realization exists. Four distinct Euclidean points
on a four-unit-edge cycle are a parallelogram: the two opposite tips
are the two distinct intersections of equal unit circles around the
other opposite pair, so both opposite pairs have the same midpoint.
It follows that the realized \(u\)-step vector is unchanged by
translation by \(v\) and by \(w\), hence also by \(w-v=u\).
But \(u\ne0\) has finite additive order in \(R_j\); adding this same
unit vector around its finite \(u\)-cycle would give zero, impossible.
Accordingly no injective choice of one point per residue preserves all
quotient edges at once. This particular argument does not concern
noninjective homomorphisms where opposite cycle vertices may coincide.
