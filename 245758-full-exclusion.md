# Exclusion of the sixteen-palette list 245758

**Theorem.** Every proper unit-distance coloring of the real plane, or of its real-algebraic points, by six labels realizes at least one of the following unordered palettes on a unit equilateral triangle:
$$
                         123,\qquad246,\qquad356,\qquad456 .
$$
The statement holds under arbitrary simultaneous relabeling. It excludes containment in the sixteen-palette list $245758$ (lexicographic order on the triples, starting at bit zero).

Assume these four palettes absent. Use the same allowed-list real representative of [the local reduction](245758-local.md), with dense genuine opens $O_i$ and closed supports $F_i=\overline{O_i}$, and its notation for the connected robust graph $G_p$. The cycle sites are locally finite by that reduction. By the [six-support exclusion](245758-no-six.md) and the [five-support cycle exclusion](245758-no-five-cycle.md), every cycle site supports at most four hues. We use **no** corresponding bound on sites without cycles.

## 1. The relevant part of the remaining table

Write $Z_{ij}$ for the sites where a simple cycle uses edge $ij$. Say $p$ marks $h$ if on dense open synchronized charts of its unit circle the membership bit for $F_h$ flips under rotation by $\kappa=60^\circ$. Use the bit order of [the local replay](verify-245758-local.js), from the low bit:
$$
                    (12,13,14,15,23,24,26,35,36,45,46,56).
$$

Of the 453 surviving graphs, 44 have at most four vertices. Exactly 18 of these have a cycle through 1. Here are the nine having a cycle through edge $12$; exchanging $2,3$ and $4,5$ simultaneously gives the other nine. In each row the only incident edges at 1 on **any** simple cycle are $12$ and the displayed second edge; extra pendant edges do not count.
$$
\begin{array}{r|l|c|c}
 \text{mask}&G_p&\text{second edge}&\text{guaranteed marks}\\\hline
37&12,14,24&14&3\\
39&12,13,14,24&14&35\\
45&12,14,15,24&14&3\\
53&12,14,23,24&14&3\\
101&12,14,24,26&14&3\\
153&12,15,23,35&15&4\\
549&12,14,24,45&14&3\\
1061&12,14,24,46&14&3\\
2121&12,15,26,56&15&34
\end{array}
$$
The symmetry mate of $153$ is $54$, with edges $13,14,23,24$. There the possible six-slot words around $p$ are, up to rotations,
$$
            (12,X_1,12,X_2,12,X_3),\quad X_i\in\{5,56\},
                   \qquad\text{or}\qquad (35,46)^3 .
$$
These small tables are read directly from the local replay: append the following for the incident rows and the words at 54. Its field $Q$ on a state records the edges lying on simple cycles, and $A$ records the intersection of the chart marks.

```js
const small=Q.filter(p=>n(p.S)<=4);
console.log(small.length);
for (const p of small) if (p.Q & inc[1]) {
  console.log(p.g,bits(p.g).map(txt),bits(p.Q & inc[1]).map(txt),txt(p.A));
  if (p.g===54) console.log(p.W.map(t=>t.w.map(txt)));
}
```

## 2. Why every paired $12$ contact needs a $153$ end

Let distinct $p,q\in Z_{12}$ lie in the same $F_1$ component and the same $F_2$ component. We claim that at least one has mask $153$.

Otherwise both mark $3$ by the table. Their distance is at least one by the [one-alternator gap](one-alternating-hue-unit-gap.md), and at most one by the diameter bound on each component. For the resulting unit chord the only palettes disjoint from $12$ are $345,346$. The [two-palette crescent lemma, §1](241663-crescent.md) therefore gives a genuine sector of hue $3$ at $p$. Here we need only the first section, where the two shared components can be different.

For clarity, in the open crescent $\{|x-p|<1<|x-q|\}$ both $F_1,F_2$ are absent by nonstraddling. The three classes $3,4,56$ fill the three different roles on any unit triangle in the crescent. At a vertex of such a triangle the class is locally fixed by the robust-edge and genuine-wheel argument of the lemma. Its connected family of translated triangles has a far vertex limiting to an arc of $120^\circ$, so the class there cannot be a single hue, by the diameter bound. The two near sectors thus have the two single hues $3,4$. In particular the component of $F_3$ at $p$ has more than one limiting secant ray: the sector has a positive interval of directions even as its radius tends to zero.

But an alternating site has at most one such ray in the component of its alternating hue, by [the alternating tangent argument, §1](reciprocal-switch-single-hue.md). Indeed two different rays admit an open interval of directions projecting strictly oppositely on them, as do the antipodal directions. A witness exists in one of a generic antipodal pair by three shifts; it would strictly straddle the component. This contradiction proves the claim.

## 3. No site has mask $54$ or $153$

First consider **any** center with graph $54$. The pure positive slot required by [the local reduction, §1](245758-local.md) must be $12$. It is an active slot. Every such arc extends to a full closed circular seam of the pair, of angular length at most $\kappa$, with both ends in $Z_{12}$ by [two-sided literal endpoints](two-sided-literal-endpoints.md). Only finitely many seams occur by local cycle finiteness. Each interior of a seam has generic slots $12$, since there are no triple continua. Conversely every generic $12$ slot lies in such an interior.

No exceptional chart $(35,46)^3$ can occur at the center. Otherwise, with all six positions rotating together, we can pass from an interval with three $12$ positions to an interval with the exceptional form. Indeed the union of the active seams and all their $\kappa$-shifts has finitely many endpoints, and on a component of their complement active membership is fixed. At a boundary between the two forms, the three $12$-positions all end. Thus the three corresponding points on the circle belong to $Z_{12}$. From the exceptional side choose arbitrarily close charts with fixed rotational alignment along a subsequence. Each of those three points then also has robust edge $35$, or each has robust edge $46$, by closedness. The only possibilities in the table are respectively $153$ at all three or $1061$ at all three. In either case three centers forming an equilateral triangle of side $\sqrt3$ have a common mark, contrary to the [equilateral alternator gap](equilateral-alternator-gap.md).

Thus every $54$ center marks $1,2$. By symmetry every $153$ center marks $1,3$. Now fix a $54$ center and one generic $12$ slot. The slots rotated by $2\kappa,4\kappa$ are also $12$. More precisely the interiors of the full $12$-seams, taken together, are invariant under $2\kappa$: every interior subarc rotates into $F_1\cap F_2$ by density and closedness, and the same holds on rotating back. Thus the chosen seam and its two rotations are full seams. They are disjoint even at endpoints, since their length is at most $\kappa$. The two ends of each share both components along the seam, so §2 gives a $153$ end on each.

The center and these three different unit neighbors all mark 1. This is impossible by the [same-phase diameter gap, §4](same-phase-alternator-diameter.md): any two of the neighbors have the same absolute phase, opposite that at the center, and so must be antipodal. This rules out $54$ and, by symmetry, $153$.

## 4. A forced paired edge through 1

There is a genuine point of hue 1 having a witness of each of the other five hues at unit distance. Indeed the [plane non-five theorem](https://github.com/openai/math/blob/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/main.tex) and graph compactness give a finite non-five-colorable unit-distance graph. Place all its vertices in the dense open union by a common translation. If every hue-1 vertex missed a neighbor label from the other five, recolor all such vertices independently with missing labels, impossible.

Apply the [signed paired-contact theorem, §4](two-paired-robust-contacts.md) in its $F_1$ component. Local finiteness was established before any graph elimination. At one site $p$ a circulation on $G_p$ has at least two nonzero incident coefficients at 1, and for **each** such edge $1j$ a continuum in $F_1\cap F_j$ joins it to a different site of $Z_{1j}$. A circulation vanishes on bridges, so its nonzero incident edges must lie on simple cycles. By §1 one of them is $12$ or $13$. For $12$, §2 forces a $153$ site. For $13$, symmetry forces a $54$ site. Both contradict §3. This proves the theorem.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
