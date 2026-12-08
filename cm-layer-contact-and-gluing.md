# Contact bounds and palette gluing for independently rotated CM stocks

A stock layer is the complete point set \(p+\lambda K\), or any finite subset of it. Here \(K\subset\mathbb C\) is a nonreal field closed under complex conjugation, \(F=K\cap\mathbb R\), and \(\lambda\) is a complex number of absolute value one. We consider actual Euclidean unit edges, including all cross-contacts. The arithmetic bounds on contact counts do not assume any stock is five-colourable; the gluing statements say when given stock five-colourings can be joined.

## 1. The two-neighbour lemma, without a degree or number-field hypothesis

If an affine copy \(p+\mu K\) (\(\mu\ne0\), allowing scaling as well as rotation) has three distinct points on a circle of positive arbitrary radius about \(x\), then \(x\in p+\mu K\). In particular a point *outside* a layer has at most two actual unit neighbours in that layer.

To prove this normalize by subtracting \(p\) and dividing by \(\mu\). Take a nonzero purely imaginary \(\tau\in K\), with \(\tau^2=-d\), \(d\in F_{>0}\). Since \(K\) is conjugation-stable, each \(b\in K\) has the form \(x_b+\tau y_b\) with \(x_b,y_b\in F\), obtained by its symmetric and antisymmetric parts. Write the arbitrary new centre \(u=x+\tau y\) with real \(x,y\). For each normalized site \(b\) the circle equation has left side \((x-x_b)^2+d(y-y_b)^2\). Subtract two equations against a common reference site: the radius cancels, and the two independent linear equations have coefficients and right sides in \(F\). Their determinant is nonzero because the three sites on a circle are not collinear. Thus \(x,y\in F\) and \(u\in K\). If \(K\) happens to be real to start with, an affine copy is a real line and the two-neighbour bound is immediate. This excludes a third isolated contact branch even for transcendental rotations.

## 2. Independent quadratic rotations: at most six cross edges

Assume here \(p,q\in K\), and
\[
 \lambda_j=r_j+t_j,\qquad r_j\in F,\qquad \bar t_j=-t_j,\qquad
 t_j^2=r_j^2-1\in F .
\]
Assume \(K(t_1)\) and \(K(t_2)\) are **distinct nontrivial quadratic extensions** of \(K\). Then \(1,t_1,t_2,t_1t_2\) are linearly independent over \(K\). Also \(r_1^2\ne r_2^2\): equality implies \(t_1^2=t_2^2\) and \(t_1=\pm t_2\). We do not require \(r_j\ne0\).

Set \(s=q-p\), and write a cross difference between \(p+\lambda_1 a\) and \(q+\lambda_2 b\), \(a,b\in K\), as
\[
 C-t_1 a+t_2 b,\qquad C=s+r_2 b-r_1 a .
\]
For squared length one, comparing the coefficients in that basis gives
\[
 C\bar a-a\bar C=0,\quad b\bar C-C\bar b=0,\quad
 a\bar b+b\bar a=0.
\]
For nonpivot indices \(a,b\ne0\), the first two say \(C\) is real-collinear with both \(a,b\), and the third says \(a,b\) are orthogonal. Thus \(C=0\). The remaining equation is precisely
\[
 s=r_1a-r_2b,\qquad \operatorname{Re}(a\bar b)=0,\qquad
 (1-r_1^2)|a|^2+(1-r_2^2)|b|^2=1 .
\]
Conversely these equations give unit length, without any further incidence hypothesis.

Put \(A=|a|^2,B=|b|^2,S=|s|^2\). Orthogonality gives \(r_1^2A+r_2^2B=S\) and \(A+B=1+S\); these determine \(A,B\) uniquely. If both \(r_j\) are nonzero and \(s\ne0\), the vector \(x=r_1a\) lies on the circle of squared radius \(r_1^2A\) and on the projection line \(\operatorname{Re}(x\bar s)=r_1^2A\), leaving at most two \(a\)'s, and then \(b\) is determined. If \(r_1=0\), then \(r_2\ne0\), \(b=-s/r_2\), and \(a\) has fixed norm and lies on the perpendicular line through zero; again at most two (the other case is symmetric). When \(s=0\) there is no such nonpivot contact: \(r_1a=r_2b\) is impossible for two nonzero perpendicular vectors unless both coefficients vanish, and those coefficients cannot both vanish in different extensions. The two layers are disjoint for distinct pivots, and otherwise intersect exactly at their pivot, by independently comparing the \(t_1,t_2\) coefficients in a putative coincidence.

For a pivot incidence \(a=0\) and \(s\ne0\), the same expansion reduces to \(b=t s\) with \(t\in F\), and
\[
 S(1+2r_2t+t^2)=1.
\]
The analogous incidences to \(b=0\) reduce to \(a=t s\) with \(S(1-2r_1t+t^2)=1\). For \(S\ne1\) there are up to two solutions of each, neither zero. Together with the nonpivot contacts this gives at most **six cross edges**. For \(S=1\) the pivot-pivot edge is present and the only other pivot incidences possible are \(a=0,b=-2r_2s\) and \(a=2r_1s,b=0\) (duplicates of the pivot-pivot edge when the relevant \(r_j=0\)). Thus there are at most **five cross edges and four distinct cross endpoints in each layer**: its own pivot, at most one nonpivot neighbour of the other pivot, and at most two nonpivot rail endpoints. At unit separation nonpivot contacts require \(r_1^2,r_2^2\) to *strictly straddle* \(1/2\), since \(A,B>0\) and \(r_1^2A+r_2^2B=(A+B)/2\). At coincident pivots, there are no contacts off the shared pivot; any incident edges at that point belong to the respective complete layer internally.

### Sharp examples (only contact counts)

Take \(\lambda_1=(3+\sqrt{-7})/4,\ \lambda_2=(3+4i)/5\). For unit pivot gap \(s=1\), take \(K=\mathbb Q(\sqrt{-14})\) and \(f=\sqrt{-14}\). Then the two exact nonpivot contacts have indices
\[
 a_\pm=4(7\pm f)/27,\qquad b_\pm=5(-2\pm f)/27 .
\]
The additional incidences are \((a,b)=(0,0),(3/2,0),(0,-6/5)\). All five occur with just the four stated sites on each side. For nonunit pivot gap \(s=4/5\), use \(K=\mathbb Q(\sqrt2,\sqrt{41},\sqrt{-3503})\), \(g=\sqrt{-3503}\). The two nonpivot contacts are
\[
 a_\pm=(31\pm g)/135,\qquad b_\pm=(-113\pm g)/108.
\]
The other four have \(b=0,\ a=3/5\pm3\sqrt2/5\) or \(a=0,\ b=-12/25\pm3\sqrt{41}/25\). In both examples \([-7]\) and \([-1]\) are independent modulo the displayed field's squareclass span: distinct prime factors first kill the other prime-containing generators, and sign kills the residual \([-1]\). This can equally be seen from the linear independence of the corresponding multiquadratic bases. The compact [verify\_cm\_layer\_contacts.py](verify_cm_layer_contacts.py) computes exact norms of every cross pair. These examples show cardinality sharpness, not that either small fixture or its full field layers needs five or six colours.

## 3. Ordinary gluing, preserving chosen within-stock equalities

For two disjoint stocks with given proper five-colourings, fix the first stock's labels. Treat each second-stock colour class as a row of a palette matching; its allowed columns are all labels except those of first-stock classes joined to the row by a true cross edge. One forbidden edge can result from each geometric contact, even fewer when they use repeated labels. A matching assigning distinct columns to all rows gives a global proper colouring with both individual colour partitions preserved.

* **Two distinct pivots, always six.** Use five rows and six columns, leaving the sixth column free in all rows. At most six forbidden entries. A Hall violation for \(k\ge2\) rows would require an entirely forbidden rectangle with at least \(k(7-k)\ge10\) entries; one row cannot fail since the spare column is free. Thus there is an injective matching. At a common pivot, if both given five-colourings include the pivot, simply align its label and use five. If the pivot occurs in only one finite stock, recolour its entire old colour class in that stock with the sixth spare; only the pivot can have edges to the other stock, so this remains proper and preserves all old equality classes.
* **Two unit-separated pivots, always five.** There are at most five forbidden entries in the \(5\times5\) palette matrix. No row or column is entirely forbidden, since at most four vertices of either layer are incident to cross edges. The remaining Hall cuts, of sizes \(2,3,4\), would need \(k(6-k)\ge8\) forbidden entries. Thus a five-to-five matching always exists.
* **Three pairwise different quadratic extensions, at a true equilateral unit triangle of pivots, always six.** Among the three numbers \(r_j^2\), two lie on the same side of \(1/2\) (put equality into either half). No nonpivot cross edges occur between that pair of layers, so their interface has at most three edges. Pick one of these two as the last layer; the first two already glue in five. At most \(3+5=8\) cross edges enter the last layer, and the five-by-six argument with a free column still applies.

These operations preserve any equalities **already satisfied in a given initial proper five-colouring of each stock**; several prescribed pairs within one stock need to be simultaneously satisfied there, not separately. None of these arguments prescribes how to match a label across two stocks for a port pair split between them.

## 4. Shared-extension rotations: common meeting point and contact ellipses

For contrast let both layers be in a **common quadratic extension** \(M/K\) and assume \(\lambda_2/\lambda_1\notin K\). Their directions are linearly independent over \(K\), hence \(p+\lambda_1 K\) and \(q+\lambda_2 K\) meet at a unique physical point \(w\in M\). For the ray-wise contact equation retain the real-cosine hypotheses of §2, \(r_j\in F,\ t_j\notin K\); these allow \(t_j=\gamma_j\tau\) for one purely imaginary \(\tau\) with \(\tau^2\in F\) and \(\gamma_j\in F\). Indeed the square \(t_j^2\in K\) forces the constant coefficient in its \(1,\tau\) expansion to vanish, and its being purely imaginary makes the remaining coefficient real. Measuring both sets of indices from \(w\), a nonpivot cross edge has squared length \(|a-\nu b|^2\) with \(\nu=\bar\lambda_1\lambda_2\in M\setminus K\) and \(\operatorname{Re}(\nu)\in F\). In the basis \(1,\nu-\bar\nu\), equality to one implies \(a\bar b\) is real. Hence \(a,b\) lie on the same unoriented real ray-line from \(w\), with \(b/a\in F\). On such an index line choose any \(u\in K^\times\) and write \(a=\alpha u,b=\beta u\). The two-side contact relation is the exact scalar equation
\[
 \alpha^2+\beta^2-2\operatorname{Re}(\nu)\alpha\beta=1/N(u),\qquad
 \alpha,\beta\in F .
\]
This permits many total contacts but at most two per point outside the other layer. A third isolated branch is impossible by §1. If the two directions agree, full layers in the common quadratic extension are either equal or parallel disjoint affine \(K\)-lines; the earlier fixed-displacement families occur in the parallel case, not the common-meeting case. Collinear/pure-imaginary limiting phases do not create a third distinct contact.

If \(\eta=(1+\sqrt{-3})/2\in K\), any genuine unit triangle containing an edge \(x,y\) lies on the unique affine \(K\)-line through that edge: its third vertex is \(x+\eta^{\pm1}(y-x)\). Thus a triangle containing an intralayer edge is wholly in that layer, including any vertices at layer intersections; these are not called transversal triangles. In a union of exactly three distinct affine \(K\)-lines in \(M\), a truly transversal unit triangle uses one point of each layer and those three points have unique layer membership: the transversal line meets each carrier in at most one point, so three distinct vertices already require all three incidences. Another transversal triangle sharing an edge would lie on the same transversal line and would have no further point available.

There is also no genuine four-cycle of four distinct points with opposite edges internal to two different layer directions. Given opposite vertices \(x_1,x_3\) of a four-unit-edge cycle, the other two vertices are the two intersections of their unit circles. They reflect in the midpoint of \(x_1,x_3\); thus \(x_1+x_3=x_2+x_4\), even if no assumption about convex ordering was made. The opposite edges are parallel, which forces their affine \(K\)-directions to coincide. This forbids a two-rung bridge with one unit rail in each of two different directions.

## 5. A shared-extension layout genuinely beyond the older additive-coset map

Return to \(K=K_0=\mathbb Q(\sqrt{-3},\sqrt5,\sqrt{-11})\). Take one base layer \(K\), and two more layers at pivots \(p=0,q=1\) with rotations
\[
 w=(1+\sqrt{-19})/2,\qquad
 \lambda_1=w/\sqrt5,\qquad
 \lambda_2=(w-1)/\sqrt5.
\]
Both are actual units. Their three pairwise physical meetings are \(0,1,w\): the common point of the tilted layers has index \(\sqrt5\) in both. Their relative unit is \(\nu=(9+\sqrt{-19})/10\), so the real index ray from \(w\) has true unit conic \(\alpha^2+\beta^2-(9/5)\alpha\beta=1\). To see why the old indexing proof does not transfer, parametrize by \(\beta=t(\alpha-1)\) with
\[
 \alpha-1=\frac{(9/5)t-2}{1+t^2-(9/5)t}.
\]
For \(t=7\), \(\alpha=240/187,\ \beta=371/187\). The points \(w+\lambda_1\alpha,\ w+\lambda_2\beta\) are exactly unit apart. The two relative stock indices from \(w\) each have negative 11-adic valuation, and crucially **their difference** \(-131/187\) also has negative valuation. Adding the common old index \(\sqrt5\) to measure from \(0,1\) does not change that difference. Thus these are edges between distinct additive valuation cosets of the underlying stock field, unlike the earlier three-parallel-layer proof.

The denominator polynomial \(1+t^2-(9/5)t\) reduces to \(t^2-4t+1\) modulo 11; its root \(7\) is simple (derivative \(10\) modulo 11). For any \(m\ge1\) choose an integer lift with rational 11-adic denominator valuation exactly \(m\), normalized by \(v_{11}(11)=1\), by Hensel lifting to \(11^m\) and avoiding the unique further lift to \(11^{m+1}\). The numerator is a unit (reduces to 4), as is \(1-t\). Hence the individual index valuations and the difference valuation are arbitrarily negative. This excludes the **same-coset matching argument**, not all possible nonuniform coset relabellings or six-colourings.

A compact next geometry is a longer rail, not a prohibited unit rhombus. For example put \(g=\sqrt{-7}\) and \(z=(3+g)/4\). The vertices
\[
 0,\quad z,\quad z-z^2,\quad z-z^2+z^3,\quad -z^2+z^3,\quad z^3
\]
are six distinct points whose consecutive cyclic edges are true units and whose other pairs are not unit, as checked exactly below. Assign the alternating intralayer edges to \(zK\), \((2/5)+z^3K\), and \((-2/3)+z^2K\), respectively. These are three distinct directions in the same quadratic extension and each of the six sites belongs only to its assigned layer among these three; the [same exact replay](verify_cm_layer_contacts.py) verifies membership and the unit cycle. This is a realizable small ingredient, not an inequality gadget. A future constructive task is to pin coordinated five-chromatic stocks across several such longer circuits at genuinely different intersection patterns, not to search for a third contact in one affine layer.


## Context and status

[Madore's *Hadwiger–Nelson problem over certain fields*](https://arxiv.org/abs/1509.07023) concerns ordinary colourability of single field planes; [Galán's local-colouring notes](https://github.com/decalion89/chromatic-number-of-the-plane/blob/main/notes/local_colourings.md) give related valuation-coset upper bounds. Those results can supply a stock colouring, whereas the contact bounds above use only the geometry over \(K\) and the linear independence of the two rotation extensions. Using a rotation to bind copies is classical in finite constructions: see [de Grey, §5](https://arxiv.org/pdf/1804.02385) for repeated rotated copies and [Exoo–Ismailescu, Claim 2.1](https://arxiv.org/pdf/1805.00157) for a rotation making a specified new unit edge. Here the question is instead how many *all* cross contacts can exist between entire field layers, and when their interaction can be absorbed by relabelling arbitrary chosen stock five-colourings. The small sharp fixtures certify the former count only, independently of the stock-colouring hypothesis used in the latter. No priority claim for elementary sublemmas is made.

This is AI-assisted exploratory work, checked by a second independent AI pass and the included exact arithmetic verifier, but not peer-reviewed.

