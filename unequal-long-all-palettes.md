# No orthogonal three-column Cartesian six-color template works at any period

*Research note developed with GPT-6.2 Astra Ultra; independently checked within the project and not peer reviewed.*

This completes the exclusion of the model studied in [the short-period note](unequal-short-all-palettes.md), including the threshold and all larger periods. For context, see the [five-color lower bound](https://github.com/openai/math/blob/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/introduction.tex) and the geometrically distinct bounded-height strip-coloring problem studied by [Oostema, Martins, and Heule](https://www.cs.cmu.edu/~mheule/publications/LPAR23-CNP.pdf).

Take three arbitrary positive widths \(w_0,w_1,w_2\) per horizontal period \(P=w_0+w_1+w_2\), in orthogonal Euclidean coordinates. Each recurring open column type offers a fixed triple from six hues. Each height offers an arbitrary triple, with no measurability requirement. At a site off the column seams only the intersection of its two lists is allowed, and every exact unit edge between such sites must be proper.

**Theorem.** This architecture has no selector for \(P\ge P_0=1/2+\sqrt{13}/4\). Together with the [short and medium period proof](unequal-short-all-palettes.md), this excludes the whole three-column Cartesian template for arbitrary unequal positive widths and all periods. The proof concerns this imposed architecture, not unrestricted plane colorings. No period is assumed in the chosen hues or in the row masks. For a.e. or weak variants, and nearby nonorthogonal geometries at any fixed width triple, use the finite strict consequence in §5.

## 1. Geometric bounds from individual triples

Put \(s=\sqrt3/2\). Each single type family is ordinarily three-colorable, taken separately. The [ordinary band theorem and its duty-cycle consequence](three-column-universal-guard-no-six.md#1-each-prescribed-column-type-has-duty-cycle-below-one-half) therefore give
\[
                         w_i\le s,\qquad w_i<P/2 .
\]
For \(P_0\le P<2\), let \(w=\max_i w_i\). If \(P-w\ge1\) then \(w\le P-1\le W(P)\), where
\[
                         W(P)=\frac{4P-\sqrt{4P^2+9}}3.
\]
The latter inequality is equivalent to \(\sqrt{4P^2+9}\le P+3\), true for \(P\le2\). If \(P-w<1\), two adjacent copies have total transverse span \(P+w>1\); the [exact two-band bound](exact-horizontal-three-band-criterion.md#exact-special-case-two-bands-whose-total-span-reaches-one) gives \(P-w\ge\frac12\sqrt{3+w^2}\), hence \(w\le W(P)\) again. (The smaller quadratic root is the relevant one since \(w<P/2\).) Thus every width \(b\) satisfies
\[
                b\ge P-2W(P)>1-\frac P2 .
\tag{1}
\]
For the strict inequality, squaring the positive quantities in \(2\sqrt{4P^2+9}>3+7P/2\) reduces to \((P-2)(5P-18)>0\). If \(P\ge2\), (1) holds immediately from \(b>0\). Hence (1) is strict at *all* long parameters, including the lower endpoint \(P_0\) and \(P=2\).

## 2. A non-bipartite shadow of every single shared hue

We prove a geometry lemma which supersedes the earlier balanced-width shadow. Suppose a label is forced throughout one recurring column type at one row height \(z\), and is allowed by a different column type. Translate \(z\) to zero and translate or reflect horizontally so a target column is \(0<x<a\) and the source columns with their forced hue at height zero are
\[
                      ((a,a+b)+P\mathbb Z)\times\{0\}.
\]
Here \(a,b,c\) are the target/source/remaining widths, respectively, summing to \(P\). A point of the target column at a unit distance from these source segments cannot use that hue. Let \(E\) be this open shadow. At \(|y|<1\) write \(r=R(y)=\sqrt{1-y^2}\). The two source copies adjacent around the target already give the shadow subset
\[
           \big((a-r,a+b-r)\ \cup\ (r-b-c,r-c)\big)\cap(0,a)
\tag{2}
\]
in horizontal coordinate. We only use these sufficient branches, not a claim that no others occur. At every site we select, its actual unit neighbor on the source row is strictly interior horizontally; the relevant branch is locally open.

Put \(s_a=R(a)\ge1/2\). Choose
\[
\max(0,1-b-c)<x_0<\min\{a,b,(a+b-c)/2\}.
\tag{3}
\]
This interval is nonempty: \(a+b-c=P-2c>0\) by duty; if the lower bound \(1-b-c=1-P+a\) is positive, it is \(<a\) since \(P>1\), \(<b\) since \(a<P/2\) and (1) gives \(a-b<P-1\), and \(<(a+b-c)/2\) since \(P+2b>2\). At \(x_0\), the \(r\)-ranges placing a source mate in (2) are
\[
 (a-x_0,a+b-x_0)\quad\hbox{and}\quad(c+x_0,b+c+x_0).
\]
They overlap, the first starts below \(a\), and the second ends above 1, by (3). Thus the vertical segment of \(x_0\) with \(|y|\le s_a\) is entirely in \(E\). At height \(s_a\), the first branch also puts every \(x\in(0,\min(a,b))\) in \(E\).

Choose any \(0<k<\min(a-x_0,b)\), put \(u=(a+x_0+k)/2\in(x_0,a)\), and let
\[
 p=(x_0,0),\qquad q=(u,R(u-x_0)).
\]
They are exactly a unit apart. We connect them by a path of **active** sites of \(E\), where active means having a unit neighbor in \(E\). The path goes up at \(x_0\) to \(s_a\), horizontally at height \(s_a\) to \(x=k\), then along
\[
                        x(y)=a+k-R(y)
\]
up to the height of \(q\). The last path has a constant source mate at horizontal coordinate \(a+k\). It ends at \(x=a+k-(u-x_0)=u\) by the definition of \(u\). Its x-coordinates range from \(k\) to \(u\), strictly inside \((0,a)\); hence the whole path is in \(E\).

Here are active partners for every point. If the path point is at height \(y\ge1-s_a\), use the neighbor
\[
                       (x_0,y-R(x-x_0)).
\]
Its height belongs to \([-s_a,s_a]\), because \(y<1,\ |x-x_0|<a,\ R(x-x_0)>s_a\) and \(s_a\ge1/2\). This uses the central \(x_0\)-segment of the shadow. For \(0\le y<1-s_a\), the path point is \((x_0,y)\). Put \(h=R(s_a+y)>0\), and vary \(u'\) in
\[
                 [x_0,\min(a,x_0+h)] .
\]
The unit partner at \(u'\) below it would have height \(v=y-R(u'-x_0)\in[-1,-s_a]\). The continuous expression \(u'+R(v)\) starts strictly below \(a+b\), since initially it is at most \(x_0+a<a+b\); at the other endpoint it exceeds \(a\). Indeed at \(u'=x_0+h\) we have \(R(v)=a\), and at \(u'=a\) we have \(v>-1\), hence \(R(v)>0\). Some interior \(u'\) therefore has \(a<u'+R(v)<a+b\). This is a strict source mate for the candidate neighbor, with \(v>-1\), so that neighbor is in \(E\). The activity verification includes overlap and endpoint cases and never uses a column seam.

In an open set, every proper 2-coloring is locally constant on its active set. At an active site pick two nonparallel outgoing unit directions (openness at one unit neighbor supplies an angular interval). In the two consecutive out-and-back walks of combined length 4, vary the two return angles independently. Their endpoint derivatives are independent, and all intermediate points remain in the open set for small variations. Therefore an entire neighborhood of the initial site is reached by even walks, so has the same hue. This argument is ordinary, not measurable. Applied to the active path in \(E\), it would give \(p,q\) the same hue, contrary to their unit edge. Thus \(E\) is non-bipartite.

In a selector, the target column originally offered only three hues. On \(E\) the claimed shared hue has been forbidden by the source row, leaving at most two. This is impossible. We conclude that **a singleton whose hue also belongs to another column type cannot occur at any actual row**, for all the long widths covered by (1). Unlike the earlier one-column shadow, the last active segment here is curved; it does not require the source width to exceed half the target width or the adjacent pair widths to sum to at least 1.

## 3. All column-overlap patterns except the universal column guard

If the column lists omit any of the six names, a five-coloring of the entire plane follows by generic horizontal translations of finite graphs off the column seams and compactness, contrary to the known lower bound six. Otherwise, if there is no universal column hue, three of the names occur twice and the other three once, so the unordered column overlap counts are \((3,0,0),(2,1,0),(1,1,1)\).

* **\((3,0,0)\).** Two column masks are the same triple. Their cyclically adjacent columns combine to a periodic band family of width \(P-w_k>P/2\) (move finite test graphs off their internal seam by a small horizontal translation). The ordinary band duty-cycle obstruction applies.
* **\((2,1,0)\).** Write \(T_0=\{a,b,c\},T_1=\{a,b,d\},T_2=\{c,e,f\}\). The complementary triples \(T_1,T_2\) both meet each row, so one has a singleton. If \(T_1\) is singleton, it must be \(d\), or a shared singleton is present. Then \(T_0\) is either empty or shared singleton \(c\), impossible. Hence \(T_2\) is singleton, necessarily \(e\) or \(f\), and the other two names must be \(a,b\) to keep \(T_0\) from being empty or a shared singleton. This omits \(c,d\) on every row, impossible.
* **\((1,1,1)\).** Name private \(d_i\) and shared \(s_i\) absent from column \(i\). A row with one shared name must include its opposite column's private and leaves a shared singleton in a remaining column. A row with two shared names leaves one of their opposite columns singleton shared. Thus all rows use either the all-private triple \(Q\) or the all-shared triple \(N\), disjoint. To avoid assuming any row measurability, let \(U=\operatorname{int}\overline Q\), \(V=\mathbb R\setminus\overline Q\). These are two open height charts with dense union. On \(U\), give each strict column \(i\) its fixed private \(d_i\). If two such sites were a forbidden unit pair, approximate their heights by actual \(Q\) heights and adjust horizontal separation continuously while keeping the strict column memberships. For vertical separation exactly 1, take the approximating heights from the closer sides within the open chart \(U\), where \(Q\) is dense. Thus the invented private coloring on \(U\) is proper. On \(V\) use the original all-shared coloring. By generic horizontal translations of finite graphs off the seams, each of these two open height charts has an ordinary three-coloring on its full line union. This is impossible by the [dense-open height split theorem](height-only-palette-split-and-alternating-strips.md#4-dense-open-cores-and-robustness), starting from its full-line chart stage, which needs no open hue sets. This is the same arbitrary-row completion as in [the equal-width pointwise upgrade](equal-three-columns-pointwise-finite-stability.md#2-the-arbitrary-triangular-nq-residual).

## 4. Universal column hue, possibly omitted in some rows

If there is a universal column hue \(g\), the remaining incidences give, after renaming, the three private pairs \(12,34,15\) in cyclic order. The singleton-shadow veto leaves exactly the following row palettes:
\[
              N_j=\{g,1,j\}, \qquad F_j=\{2,5,j\},\qquad j=3,4.
\]
Indeed with \(g\) present, keeping \(g\) from being singleton requires the other two names meet all three private pairs, which gives \(N_j\). Without \(g\), including 1 would require including both \(2,5\) to prevent a shared singleton 1 in an outer column, leaving the middle list empty. Thus without \(g\) and 1, exactly \(2,5\) and one middle name are required. No assumption that the row masks contain the guard was made.

The \(F_j\) rows consist of three **full singleton columns**. If any width \(w_i>P-1\), adjacent copies of that same type admit a horizontal unit displacement in the open interval \(P+(-w_i,w_i)\), so no \(F\) row can occur. Then the \(N\) palettes alone omit 2 and 5; impossible. We may therefore suppose an \(F\) row exists, in particular the middle width \(b\le P-1\). The two outer column types then have **joined width \(P-b\ge1\)** across their cyclic seam.

Take any fixed nonempty open interval \(D\) strictly inside \((R(w_0),1)\), where \(w_0>0\) is the width of the outer type with fixed private name 2 in the \(F\) rows. Two \(F\) heights cannot be separated by a member of \(D\): their unit horizontal projection is less than \(w_0\), giving a same-type monochromatic pair. From any \(F\) height \(z\), therefore, both \(z+D\) and \(z-D\) consist entirely of \(N\) heights.

On \(N\) heights the joined outer columns offer only \(g,1\). Choose an equilateral unit triangle with its apex below its base and a nonzero sufficiently small positive base angle \(\theta\). It has horizontal span \(\cos\theta<1\), since the apex abscissa is strictly between the two base endpoints for small \(\theta\). The two base height offsets \(h_-<h_+\) above its apex are \(s\cos\theta\pm\sin\theta/2\). Choose \(\sin\theta<|D|\), so the interval
\[
                    I=(\inf D-h_-,\ \sup D-h_+)
\]
is nonempty. Horizontally translate the triangle to fit strictly in the joined outer columns and avoid their internal seam, possible because their width is \(\ge1\); no actual selector periodicity is used. For any apex height in \(z+I\) both base heights are in \(z+D\), so this apex cannot be \(N\) (otherwise two-list triangle). Thus \(z+I\) is \(F\), and by reflecting the triangle \(z-I\) is also \(F\). The \(F\) height set is stable under \(I-I\), a neighborhood of zero, hence if nonempty fills the line by iteration. This contradicts its forbidden differences in \(D\). The contradiction works for arbitrary pointwise row masks.

## 5. Scope, seam transfer, and finite stability

The present long proof plus the [short and medium unequal result](unequal-short-all-palettes.md) covers every \(P>0\), with arbitrary positive widths. The model has **exactly three** open column types per period, each with a fixed triple; it does not forbid a general six-coloring or more elaborate column masks.

All arguments used the strict interiors of columns. When the known plane lower bound or a 3-color band test needs full lines, any finite test graph can be generically horizontally translated off all seams of the relevant same-palette union; compactness then restores the full lines. The mode and shadow arguments are pointwise for arbitrary row triples. Thus joint finite-coordinate compactness over color variables and one triple variable per physical height supplies a finite strict list obstruction at any fixed geometry, as in [the equal-width pointwise finite-stability proof](equal-three-columns-pointwise-finite-stability.md#4-finite-strict-extraction-and-perturbation-of-the-axes). A small common translate of this finite graph applies to weak selectors as well: each fixed-direction unit violation is null by \(L^1\)-translation continuity, and the list-adherence exceptions can be simultaneously missed. Small perturbations of the width triple or an oblique shear of the column direction preserving the row axis preserve the finite graph's strict column memberships and equality of physical row heights. No explicit certificate size or parameter radius is asserted.
