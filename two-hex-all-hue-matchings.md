# All hue matchings fail in the equal-scale, same-chirality hex overlay

AI-assisted research note, independently checked; not peer reviewed. We strengthen the [two-partial-layer construction test](two-hex-partial-layer-selector.md): overlay two standard same-chirality regular-hexagonal seven-colorings, make one color unavailable in each, allow any bijection between their remaining six colors, and select either available color separately at every point. With the common circumradius \(1/2\), **no translation, no one of the \(6!\) bijections, and no arbitrary choice within the resulting pieces gives a proper selector**. There is a strict joint hole or a genuine finite directed unit walk from one forced layer to the other. A uniform numerical margin and room for nonperiodic changes of the actual boundaries are retained. The opposite-chirality overlay, other smaller scales away from the specified neighborhood, and nonhexagonal partial layers are not settled by this note.

## 1. Actual selector problem and local geometry

Independently proper partial layers \(f_0,f_1\) have statuses \(0,1,\ldots,6\) on the open chart domain, with zero meaning a hole. With no joint hole, an actual unit edge \(x\to y\) with a matching nonzero \(f_0(x)=f_1(y)\) imposes the implication "choose layer 0 at \(x\) \(\Rightarrow\) choose layer 0 at \(y\)." A finite directed walk from a strict layer-1 hole to a strict layer-0 hole therefore forbids any selector. With open status margins it forbids weak measurable selectors as well; an arbitrary common small translation of the witness preserves each unit direction and all statuses, while a.e. monochromatic conflict remains null for each fixed direction by local \(L^1\) translation continuity. See the earlier note for the complete criterion and a Borel forward-saturation construction if no forbidden walk exists.

Take nearest base center vectors \(a,b\) at angle \(60^\circ\), \(|a|=|b|=s=\sqrt3/2\); write \((u,v)\) for the vector \(u a+v b\). The signed normal coordinates are
\[
 L(u,v)=(2u+v,\ u+2v,\ v-u)=(X,Y,Z),\qquad Z=Y-X .
\]
The closed base hexagon \(P\) is defined by \(|X|,|Y|,|Z|\le1\), has circumradius \(1/2\), and a normalized normal margin \(\eta\) is physical distance \(\eta s/2\). Hues of old base centers are \(\ell(i,j)=i+3j\bmod7\). In increasing residue order the representative of each nonzero residue is one of the six distinct nearest vectors:
\[
 C_0=(0,0),\ C_1=(1,0),\ C_2=(-1,1),\ C_3=(0,1),\
 C_4=(0,-1),\ C_5=(1,-1),\ C_6=(-1,0).
\]
The second layer is the same-chirality copy translated by \(t\); rotating such a copy by an allowable \(60^\circ\) multiple can be absorbed in the hue matching. Translate the deletions so both are zero in their own bases. A hue bijection is a permutation \(F\) of \(\{0,\ldots,6\}\) fixing zero, meaning a layer-0 hue \(r>0\) matches layer-1 original hue \(F(r)\). We first work formally with zero also matching zero, then trim any path as below.

For each lattice vector \(d\), set \(w=t-d\). If a site has the form \(\lambda+p\) with \(p\in P^\circ\cap(w+P^\circ)\), its layer statuses are the original hues \(\ell(\lambda)\) and \(\ell(\lambda-d)\). Put \(k=\ell(d)\). If \(k=0\), the offset \(w\in\operatorname{int}(P-P)\) gives an open joint hole, taking \(\lambda\) of residue zero. If \(k\ne0\), the formal hue permutation for directed steps confined to this common relative chart is
\[
 T_k(r)=F(r)+k \pmod 7 .
\]
Start in old hue \(k=T_k(0)\), a second-layer hole, and follow the cycle up to its first return to \(0\). There are \(m\in\{1,\ldots,6\}\) steps of distinct consecutive hues. The center step for transition \(r_i\to r_{i+1}\) is taken to be \(C_{r_{i+1}-r_i\bmod7}\). Its endpoints belong to tiles of the claimed old hues, and directed match follows because \(r_{i+1}-k=F(r_i)\). Thus to implement the chain it suffices to replace these center steps by actual unit vectors, with every relative drift position in the same chart. If holes overlap, coverage fails already. Otherwise the formal walk has a true directed obstruction: truncate at its first layer-0 hole and start at the last layer-1 hole before that. No remaining edge matches zero because its source has a nonzero layer-0 hue and its target a nonzero layer-1 hue (in this fixed-chart chain the truncation is in fact unnecessary).

## 2. Exact displacement modules

Write \(s=\sqrt3/2\). A one-step module for intended center step \(d\) uses physical unit vector \(d/s\), leaving a relative displacement \((1/s-1)d\). A two-step module for intended successive nearest steps \(d,e\) uses two unit steps summing exactly to \(d+e\); thus it leaves **zero total relative drift**, with only one intermediate excursion.

* If \(d,e\) make an angle of \(60^\circ\) or \(120^\circ\), the intermediate relative displacement from the module's initial drift is \(\beta(d-e)\). In fact, since \(d+e\perp d-e\), choose first unit vector
\[
 (d+e)/2+\sqrt{1-|d+e|^2/4}\,(d-e)/|d-e|,
\]
and choose the other unit vector with the negative last term. Subtracting \(d\) from the first vector gives \(\beta=\sqrt{1-|d+e|^2/4}/|d-e|-1/2\). This equals \((\sqrt{21}-3)/6\) or \((\sqrt{13}-3)/6\), respectively.
* For \(e=-d\), choose first unit vector \(d/s\) and second its negative. The intermediate displacement is \((1/s-1)d\).
* For \(e=d\), use physical vectors \(d\pm \tfrac12 J(d/s)\), in either order, where \(J\) is the quarter-turn. Their lengths are exactly one, and their sum is \(2d\). For \(d=(i,j)\) the intermediate normal coordinates are exactly either sign of \((-j,i,i+j)\): the clockwise/anticlockwise labeling is immaterial, and in axial coordinates \(\tfrac12 J(d/s)=(-(i+2j)/3,(2i+j)/3)\).

Enumerate every composition of the chain into runs of length one or two, trying both duplicate bounce orders. There is no search over approximate unit lengths, and no tile adjacency is treated as a realizable edge. Each module's true excursion uses the exact radicals above. For the bound on its locations we use rational lower and upper enclosures (scale \(10^6\)):
\[
\begin{array}{c|rr}
 & \text{lower} & \text{upper}\\\hline
 1/s-1 & 154700 &154701\\
 (\sqrt{21}-3)/6&263762&263763\\
 (\sqrt{13}-3)/6&100925&100926
\end{array}
\]
Each enclosure is validated by integer squaring in the checker. Each module contributes an additive interval bound on each signed coordinate of its intermediate or final error. For a two-step module the actual final error is precisely its starting error; it is not rounded or updated. For the whole chosen composition, let \(m_j\) be the minimum of the lower error bounds and \(M_j\) the maximum of the upper error bounds for coordinate \(j\), including zero. No correlations between the coordinate intervals are assumed.

## 3. Complete open-cover check in slide space

Choose normalized tile inset \(\eta=2000/10^6\), let \(R=1-\eta\), and fix a chain module composition. The closed polygon
\[
 A=\{z:-R-m_j\le L_j(z)\le R-M_j,\ j=1,2,3\}
\]
conservatively consists of starting relative positions whose whole exact walks lie in the \(R\) inset of the old open tile (strict if started in \(\operatorname{int}A\)). It has signed side normals from the given three axes. The checker computes \(A\)'s vertices by pairwise line intersections in \((X,Y)\), checks nonempty interior, and finds \(\operatorname{width}_j(A)\) exactly. The offsets \(t\) certified by this module composition include
\[
 t\ \in\ d+\operatorname{int}(A-A)
 =d+\{w: |L_j(w)|<\operatorname{width}_j(A),\ j=1,2,3\}.
\]
Indeed every outward edge normal of the Minkowski difference is an edge normal of \(A\) or \(-A\), since all support faces of a sum are sums of support faces. Thus the three paired widths give its exact facets, with redundant inequalities allowed. Moreover \(\operatorname{int}(A-A)=\operatorname{int}A-\operatorname{int}A\): if \(w\) is interior, dilate \(w\) slightly about zero and represent the result as \(x-y\) with \(x,y\in A\); contracting both points towards any interior point by the inverse factor gives an interior pair of difference \(w\). Therefore this open offset criterion gives a starting relative site \(z\) with \(z,z-w\in\operatorname{int}A\), and all actual walk points lie strictly in the inset tiles of **both** layers. If \(k=0\) we use the witness polygon with widths \(2R\), corresponding instead to a joint hole with midpoint margin at least \(\eta\).

Each hull \(A\) is contained in \(RP\), since its error bounds include zero. Hence \(A-A\subseteq2P\). To check all phase offsets modulo the index-seven period lattice, take one closed old-base hexagon \(d_r+P\) for each of the seven residues \(r\); these seven hexagons cover all offsets modulo that period. For \(t=d_r+w\) in this closed hexagon, \(|w|\le1/2\). Any open witness polygon centered at \(d'\) has \(|t-d'|<1\), so \(|d'-d_r|<3/2\). In the triangular base lattice with spacing \(s=\sqrt3/2\) this leaves only \(d_r\) and its six nearest neighbors: the next shell has length exactly \(3/2\), not strictly smaller. The checker therefore considers all possible witness polygons centered at these seven representative positions. For a given center it discards only strips contained in a stronger strip of the same center. All computations use rational normal coordinates with denominator \(10^6\).

Every membership predicate is strict and constant on each relatively open face of the common arrangement of the witness strip lines and the six old-hexagon sides. It suffices to check that every arrangement vertex lying in the **closed** old hexagon is covered by at least one **open** witness polygon. Otherwise take an uncovered face. Its closure in the compact old hexagon has an arrangement vertex; if an open witness contains that vertex, its neighborhood intersects the original face, contradicting the face's uncovered status. The statement includes one- and zero-dimensional faces. All vertices in normal coordinates arise by intersecting different normal-axis lines, exactly the verifier's list.

## 4. Replay and final scope

Run the standalone certificate verifier (no inputs or solver):
    
    g++ -O2 -std=c++17 verify_two_hex_all_hues.cpp -o /tmp/twohex
    /tmp/twohex

The executable checks all 720 permutations (fixing zero). With singleton modules and no inset it finds 649 complete slide covers. With both module types and inset \(2000/10^6\) it proves **all 719 nonidentity** permutations covered. The sole atlas exception is the identity, treated in [the standalone exact geometric argument, §§4 and 7](two-hex-partial-layer-selector.md). There an explicit bounce or a two-edge offset return supplies all slides, including corner and edge poses, and every witness site has physical margin at least \(1/2000\). No unproved interpolation is used between the arrangement vertices; the open-face argument above gives exact continuum coverage for the other 719.

For these other 719 matchings the true unit walk has at most six steps, and its physical inset margin is greater than \(\eta s/2=\sqrt3/2000>1/2000\). The identity walk has at most twelve. All matchings therefore share the exact uniform radius-14 statement, stability under independently chosen possibly nonperiodic geometry changes of pointwise displacement \(<1/4000\), and the explicit edit-or-defect bound from the earlier note's §7. This relies on the common hole-center lattice of the translated, same-chirality family. It does not assert a local radius bound for mismatched rotations where global open hole overlap is shown by the summed lattice.

The contradiction also holds for every common scale factor \(99999/100000\le\lambda\le1\) relative to maximal size. Normalize the translated phase by dividing physical coordinates by \(\lambda\). Use one of the unscaled witnesses \(x_0,\ldots,x_m\) established above, and at the smaller scale use \(\lambda x_0+(x_i-x_0)\). The unit steps have been kept exactly, while each new witness point moves from its scaled intended site by at most \(12(1-\lambda)\le.00012\); the scaled intended sites have margin \(\lambda/2000>.00049\). They therefore retain their required statuses with physical margin greater than \(1/4000\). Joint holes scale directly. This is still a class-specific exclusion, not a proof about unrestricted plane six-colorings.

