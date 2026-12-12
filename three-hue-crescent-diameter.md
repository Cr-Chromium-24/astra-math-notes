# Three common closed hues force a strict crescent obstruction

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra and independently checked within the project; not peer reviewed.*

**Theorem.** Let $O_1,\ldots,O_6$ be disjoint open subsets of the real plane with dense union, each avoiding distance one, and $F_i=\overline{O_i}$. If $A,B$ belong to the **same component of each** of $F_i,F_j,F_k$ for three distinct hues, then
$$
                    |A-B|\le d_*=\frac{\sqrt{11}-\sqrt3}{2}
                                  \simeq 0.792287 .
$$
The three connecting components need not be the same set, and no shared connecting arc or continuum is required. Equivalently, every intersection of three fixed monochromatic components of distinct hues has this diameter bound even when disconnected. In particular every connected component of $F_i\cap F_j\cap F_k$ has diameter at most $d_*$.

This is independent of any restriction on unit-triangle palettes. Any hypothetical ordinary proper six-coloring of the real or algebraic plane admits a dense-open representative by [closed-list transfer](closed-list-palette-dense-open.md) with every rainbow triple allowed. The statement concerns these genuine closures, or directly any coloring with dense monochromatic opens. It does not impose the assertion on an arbitrary enlargement of their closures.

## 1. The tricolor crescent

No genuine point of a hue is unit from its closed support: translate the former by a sufficiently small displacement realizing the closed endpoint genuinely. A component of any $F_i$ has diameter at most one. Indeed if two of its points had distance greater than one, a genuine approximation to the first point would have distances below and above one on the component, and hence a forbidden unit distance by connectedness.

Set $d=|A-B|$, and assume $d_*<d\le1$. Consider the open crescent
$$
                   \Omega=\{x:|x-B|<1<|x-A|\}.
$$
No genuine site in $\Omega$ has any of the three indicated hues. Otherwise its distances to the component of that hue containing $A,B$ take values strictly on both sides of one, again impossible. The three remaining genuine colors thus form a dense open partial proper coloring of $\Omega$. In particular its full unit graph is ordinarily three-colorable: any finite configuration in the open region admits one sufficiently small common translation into the dense open union, and compactness applies.

## 2. A moving unit triangle

Identify $A=0,\ B=d$ in the complex plane. Consider
$$
                    z(t)=d+\rho e^{it}.
$$
At $\rho=1,\ |t|\le\pi/6$,
$$
           |z(t)|^2\ge d^2+\sqrt3\,d+1>3,
$$
where the positive threshold for the last inequality is exactly $d_*$. Thus one can choose $\rho<1$ sufficiently close to one and a number $T$ with $\pi/6<T<\pi/4$ such that
$$
          |z(t)|>\sqrt3\quad (|t|\le T),\qquad 2\rho\sin T>1 .
$$
First enlarge the angle slightly with $\rho=1$, then decrease $\rho$. Write $\psi(t)=\arg z(t)$, taking the continuous argument near zero. At $\rho=1$ and $|t|\le\pi/6$ one has $|t-\psi(t)|<\pi/6$: the argument lies strictly between zero and $t$ if $t\ne0$, and both vanish at zero. By compactness retain this strict inequality under the same choices of $T,\rho$.

Use the two other vertices
$$
          z_\pm(t)=z(t)-e^{i(\psi(t)\pm\pi/6)} .
$$
These form a unit equilateral triangle with $z(t)$. All three sites are in $\Omega$. For the two added vertices,
$$
 \begin{split}
 |z_\pm(t)|^2&=|z(t)|^2+1-\sqrt3\,|z(t)|>1,\\
 |z_\pm(t)-d|^2&=\rho^2+1-2\rho\cos(t-\psi(t)\mp\pi/6)<1,
 \end{split}
$$
since the angle in the cosine has absolute value less than $\pi/3$ and $0<\rho<1$. The two inequalities at the original vertex follow directly.

By Kruskal's tri-rod lemma, as recalled in Alm and Manske, [*On Radial Colorings of Annuli*, Lemma 2](https://arxiv.org/pdf/1305.5229), any continuous motion of a unit equilateral triangle with all three vertices interior to a three-colored region has monochrome vertex tracks. The track $z(t)$ has endpoints farther than one apart, so contains a unit pair by continuity, a contradiction.

## 3. Direct genuine-closure check, without the tri-rod theorem

Here is an independent local justification sufficient for these dense opens. At a vertex $z$ of a unit equilateral triangle in $\Omega$, suppose two of the three remaining supports occur. In a sufficiently small chart about $z$ the local robust graph on the supported hues is connected by [planar detour](robust-contact-cycles-closed-cover.md). In detail, join two genuine sites by a path in the chart avoiding the finitely many closed totally disconnected pair intersections corresponding to nonrobust pairs. The overlapping closed preimages of the supported colors cover the path and connect their labels. Thus some two hues have a nondegenerate compact common continuum in every neighborhood of $z$.

Write $c$ for the third remaining hue. A short open unit arc about **each** of the other two triangle vertices, on the circle centered at $z$, lies in $F_c$. Indeed keep each arc inside $\Omega$. To approximate any point of it, add a still shorter interval of unit directions to an arbitrarily small common continuum near $z$. This sum has interior by the [strict-bracket argument](common-star-no-genuine-support-continuum.md): choose a short nonzero secant and a direction inside the interval with a projection at least a fixed positive fraction of its length in absolute value. At the secant midpoint plus this direction the two endpoint distances strictly bracket one; the same holds nearby, with all relevant directions retained. Connectedness supplies the unit hit. A genuine point of that interior cannot be either common hue, so is $c$. Passage to the limit gives the asserted arcs.

This is impossible: the distance from one vertex to the other arc strictly straddles one, since the two radii meet at $60^\circ$ and $2\sin(\theta/2)$ has nonzero derivative there. Approximate the fixed vertex genuinely in $c$ retaining both strict inequalities on that arc, and use connectedness in $F_c$. Hence the support at any triangle vertex is a singleton, giving local constancy on genuine sites there. Along the connected track in §2 the singleton is fixed by closedness. A monochromatic connected subset of $F_c$ cannot have endpoints farther apart than one, as in §1. This proves the theorem again.

Neither argument resolves the unrestricted six-versus-seven question.
