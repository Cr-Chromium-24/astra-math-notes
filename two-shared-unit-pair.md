# A unit pair of robust cycle sites with two common supported labels

Let \(O_1,\ldots,O_6\) be disjoint open sets of dense union in the plane, each avoiding unit distance, \(F_i=\overline O_i\) and \(S(p)=\{i:p\in F_i\}\). In the [local robust graph](robust-contact-cycles-closed-cover.md) on \(S(p)\), put \(ij\) when every neighborhood of \(p\) contains a nondegenerate compact connected subset of \(F_i\cap F_j\). Let \(Z\) be the closed set of points where this graph contains a cycle.

**Theorem.** There are \(p,q\in Z\) with
\[
                      |p-q|=1,\qquad |S(p)\cap S(q)|\ge2 .
\]
The shared labels are closed supports. We do not assert that they form a robust edge at either site, nor that the sites are in the same connected components of those supports.

## 1. The three-group obstruction in a closed disk

Suppose no such pair exists. By [the one-cluster switch, §§1–3](one-shared-annulus-switch.md), every site in \(Z\) supports exactly a triple called its type, and complementary types are at least two apart. By [the switched sign comparisons, §4](switched-equal-type-signs.md), among sites of a fixed type the relation of distance strictly below one is an equivalence relation. Each class is compact of diameter strictly below one. A closed unit disk **centered at a site of \(Z\)** meets at most two classes of a given type. The number of classes meeting a disk of radius \(R\) is uniformly \(O((R+1)^2)\), by separation of representatives of each type.

Fix \(p\in Z\), write \(A=S(p)\), \(B=A^c\), and use [degree transport, §2](switched-degree-transport.md) with whole-disk clusters, followed by the limiting angular trace. Every pair \(ij\) in \(B\) occurs in **at least two different types** on \(Z\) in the closed unit disk at \(p\).

Indeed to each point of \(W_{ij}\) associate an inside terminal of the indicated pair in this disk. To do so, take a sequence of event bearings converging to that point, along the stages \(\tau,\epsilon\to0\). Each event has a selected radial representative tending to the designated unit-circle point and a terminal in the same two clusters in \(Z\) of radius at most \(1+\tau\), as in the cited construction. Pass to limits of the terminals and of the compact cluster closures. Thus the unit-circle point and the limiting terminal are on the same actual \(F_i\) component, and likewise for \(j\). The terminal carries \(ij\), since the graph on its three labels is a triangle.

If there were just one type for this pair, the terminals would lie in at most two proximity classes of it. Within each class the closed \(i\) components through these terminals have all cross distances at most one by [the component sign lemma](short-lifted-cycle-barrier.md). Thus each class's unit-circle event points lie in a single closed arc of length at most \(60^\circ\), by the chord bound (unwrap from any member). This contradicts [the strict event-group count, §3](switched-degree-transport.md). In particular an empty event set is excluded. The third label of each of the two types is in \(A\), by the complementary gap.

## 2. No fork and a private pair

Use cyclically ordered triples \(A=(a_1,a_2,a_3)\) and \(B=(b_1,b_2,b_3)\). For each \(z\), at least two types \([a_j,b_{z+1},b_{z+2}]\) occur in the **closed** unit disk. Each excludes its complementary type \([b_z,a_{j+1},a_{j+2}]\) in the **open** unit disk: the sum of distances to \(p\) would be strictly below two. Thus for each \(z\) at most one of the latter types occurs there. This gives the **no-fork rule**: \(p\) cannot have two sites of \(Z\) in its open unit disk whose types together with its own are three distinct triples on four labels.

Also some pair of \(A\) is **private** at \(p\): all sites of \(Z\) in the open unit disk containing it have type \(A\). For this use an arbitrarily late finite switched circulation with odd literal degree \(d\) from [degree transport, §2](switched-degree-transport.md) and [the degree theorem](switched-three-hue-degree.md). It is the sum of mesh triangle circulations in the inner disk of radius \(1-\delta\) and in the selected cells of the annulus. Each nonzero contribution is an integer times the boundary on its center type. The selected annular centers have radius at most \(1+\tau\) for \(\tau<\delta\), and exactly one label of \(A\). There is no type \(B\). Write \(L\) for the total coefficient on type \(A\) and \(U_{jz},V_{jz}\) for the totals on
\[
                    [a_j,b_{z+1},b_{z+2}],\qquad
                    [b_z,a_{j+1},a_{j+2}]
\]
with orientations as displayed. Comparing \(B,B\), \(A,A\) and mixed edges in the total boundary \(d\,\partial B\) yields
\[
 {\bf1}^{t}U=d{\bf1}^{t},\qquad V{\bf1}=-L{\bf1},\qquad
 UR=-RV,\qquad
 R=\begin{pmatrix}0&-1&1\\1&0&-1\\-1&1&0\end{pmatrix}.
\]
For instance the \(a_j\to b_x\) coefficient is \(U_{j,x-1}-U_{j,x+1}+V_{j+1,x}-V_{j-1,x}\).

If no pair is private, every \(V\) row contains some occurring type in the open disk, regardless of its net coefficient. There is at most one per column by no-fork, hence these occurrences form a permutation matrix. Order the triples to make it diagonal, readjusting orientations (the degree stays odd). Each of these occurring types has radius at most \(1-\delta\), since it uses two labels in \(A\). It therefore excludes its complementary type even among all selected cells up to \(1+\tau\). Hence \(U_{jj}=0\) and \(V=-LI\). It follows that \((U-LI)R=0\), so \(U-LI\) has constant rows. Its diagonal makes every entry \(-L\), giving \(d=-2L\), impossible.

## 3. The bounded-degree graph

Build a graph \(G\) on the proximity classes, with an edge when their types are distinct, share two labels, and some pair of sites in the two classes share an actual component of one of those two hues. Choose representative points \(z_P\in P\). All edge lengths are below three. The graph has maximum degree three: if a neighbor witness \(q\) shares a component with a member \(p_0\in P\), it is at distance at most one from **every** member of \(P\) by the component sign lemma, using the shared hue and the nearness to \(p_0\) within \(P\). Equality is impossible since these types share two labels. For each possible added label, no-fork permits only one neighbor type. Two witnesses for the same neighbor type are near each other by applying the sign lemma in the hue through which the second shares a component with a member of \(P\); the first is near that member and also supports this hue. Hence the adjacent class of that type is unique.

For any actual component \(v\) of hue \(i\), take its link graph on the five other hues, with edge \(jk\) when a site of type \(ijk\) belongs to \(v\). The classes represented on \(v\) induce the line graph of this link: two sites of one type on \(v\) are strictly near, and distinct types there share two labels just when the link edges meet. The link is triangle-free since each pair of the three sites of a link triangle would share **two** labels, be strictly near, and violate no-fork. Distances between sites on \(v\) sharing only \(i\) need not be strict, and we make no such assumption.

Every chordless cycle of length at least four in this line graph corresponds to a simple cycle of the same length in the link, since consecutive shared endpoints must change to avoid a chord, and nonconsecutive edges are disjoint. Thus its length is at most five. A pentagon gives an isolated finite component of \(G\). Indeed the link is then exactly the five-cycle since an extra chord makes a triangle. At a represented site of type \(ijk\), both pairs \(ij,ik\) are retained by some neighbor in that component, so \(jk\) must be private. Every neighbor witness \(q\) is near that site and consequently has label \(i\). The sign lemma makes it at distance at most one from every site on \(v\). It cannot add a chord of the link: the two old edges making a triangle with such a chord would give sites sharing two labels with \(q\), hence strictly near it and violating no-fork. So its class is already represented on \(v\), proving isolation.

## 4. Parity gives a contradiction

Apply the finite-window construction of [the unit-pair proof, §§4–5](unrestricted-unit-pair.md). Its inputs are exactly: trivalence on \(Z\); compact proximity classes of diameter below one with polynomial local counts; the graph defined in §3 with bounded degrees and lengths; and the induced line graphs and isolated pentagon conclusion of §3. In particular it uses no strictness for sites on a component sharing just one label. To recall the transfer, at each large fixed radius sufficiently small clusters meeting any list of classes in their own hue represent that whole list on a common actual component by Hausdorff convergence. Lifting the disk mesh gives odd type triangles whose boundary winds once modulo two; coning to class representatives and pairing cluster edges turns them into even families of cycles in the induced line graphs except for boundary errors escaping the disk. Splitting chords, discarding isolated pentagon components and taking a diagonal limit yields a set of triangles and chordless squares in \(G\) with every edge incidence even and total winding odd.

This contradicts [short-face parity in degree three](cubic-short-face-parity.md), proving the theorem.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
