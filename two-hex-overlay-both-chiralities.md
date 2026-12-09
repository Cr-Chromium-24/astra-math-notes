# Exact obstruction for both chiralities of the two-partial-hex overlay

AI-assisted research note, independently checked; not peer reviewed. Take two standard regular-hexagonal seven-color maps, delete one hue in each, and identify the remaining six hues by an arbitrary bijection. At any point choose either available layer label, allowing the choices to vary arbitrarily even in the interior of a single overlap cell. **This cannot make a six-coloring if both original hexagon circumradii lie in \([197/400,\;1/2]\).** In particular the opposite-chirality placement with coinciding hole lattices now fails for every translation and every one of the \(720\) matchings. The verification partitions the entire continuous phase parallelogram into closed cells with strict witnesses. It is not sampling phase points or using a polygon adjacency graph instead of true unit edges.

This is an obstruction to a specific overlay architecture. It does not exclude other partial layers or settle unrestricted six versus seven.

## 1. Geometric reduction and exact coordinates

For the directed selector rule, see [the two-partial-layer note](two-hex-partial-layer-selector.md), §1. An open joint hole gives an immediate failure of coverage. Otherwise a true directed unit walk from a strict layer-1 hole to a strict layer-0 hole forces a monochromatic edge: if at step \(x\to y\) the layer-0 hue of \(x\) is matched to the layer-1 original hue of \(y\), choosing layer 0 at \(x\) forces layer 0 at \(y\). Only nonzero matching statuses are used for the edges. Such a witness also excludes weak measurable selectors, because a common small translation of its sites preserves all statuses and all edge directions, and local \(L^1\) translation continuity gives zero defect for each fixed unit direction if it is zero for almost all directions.

Use the cited note's §2: two such stock partial layers with no open overlap between their holes necessarily have equal scale and the same hole-center lattice up to translation. That theorem is global; it does **not** supply the uniform local radius used below for this aligned family. Relative rotation with a common hole lattice and same chirality is absorbed by a \(60^\circ\) rotation and hue matching. There is a second case with opposite chirality, given explicitly as follows.

First normalize to maximum tile scale: \(a,b\) are unit axes times \(s=\sqrt3/2\), at angle \(60^\circ\), and a point \((u,v)\) means \(u a+v b\). The first lattice is \(\Lambda=\mathbb Za+\mathbb Zb\) and
\[
 |(u,v)|^2=\tfrac34(u^2+uv+v^2),\qquad
 L(u,v)=(2u+v,\ u+2v,\ v-u).
\]
The Voronoi hexagon \(P\) is given by \(|L_j|\le1\), and \(|L_j|<1-\eta\) for every \(j\) gives physical distance \(>\eta\sqrt3/4\) from its boundary. The stock color hues of tile anchors are \(r_+(i,j)=i+3j\bmod7\); zero is the hole. The hole lattice \(\Gamma=\ker r_+\) has basis \(c=(1,2)\), \(d=(-2,3)\). In complex notation after factoring out \(s\), write \(\omega=e^{i\pi/3}\) and \(p=1+2\omega\), so \(\Gamma=p\Lambda\). The reflected base grid is again \(\Lambda\), with reflected hue function \(r_-(i,j)=i+5j\bmod7\) and hole lattice \(\bar p\Lambda\), since reflection sends \((i,j)\) to \((i+j,-j)\). Its unique stock orientation with \(\Gamma\) as hole lattice, modulo \(60^\circ\) rotations, is
\[
 R=p/\bar p=(-3+8\omega)/7,\qquad
 R=\tfrac17\begin{pmatrix}-3&-8\\8&5\end{pmatrix},\qquad
 R^{-1}=\tfrac17\begin{pmatrix}5&8\\-8&-3\end{pmatrix}.
\]
Thus layer 1 is either the same grid translated by \(t\), using \(r_+\), or the reflected-hue grid rotated by \(R\) then translated by \(t\), using \(r_-\) in its own coordinates \(R^{-1}(x-t)\). Both layers are \(\Gamma\)-periodic. The family of phase parameters is \(t=u c+v d,\ (u,v)\in[0,1]^2\), altogether covering every translation modulo \(\Gamma\). Using a closed phase square retains its seams.

## 2. Exact lifted finite walks

The finite test points are the entire torus subgroup \((\Lambda/21)/\Gamma\), where \(\Lambda/21\) means the lattice with axial denominator \(21\). The checker represents each of its \(7\cdot21^2=3087\) points by the unique axial pair of this lattice in the half-open period parallelogram of \(c,d\). The inverse basis matrix has numerator
\[
 C^{-1}7=\begin{pmatrix}3&2\\-2&1\end{pmatrix}.
\]
So representatives and reduction of the addition of any vector in \(\Lambda/21\) are exact integer operations, reducing these numerator coordinates modulo \(7\cdot21\).

Use twelve physical unit directions: the six \(60^\circ\) rotations of the axial vector \((2/3,2/3)\), and their six further rotations by \(R\). Their axial denominators divide \(21\). The code asserts \(3(i^2+ij+j^2)=4\cdot21^2\) for every direction \((i,j)/21\), so quotient transitions come only from **actual** unit steps. A walk in this finite graph lifts: keep the first representative and add the indicated exact physical vectors in sequence. The new physical site after each step may differ from its quotient representative by an element of \(\Gamma\), which preserves both layer statuses for the whole phase domain in question. This establishes every edge, not only the connectivity of the sampled chart class.

## 3. Entire closed phase cells, with strict status bounds

A box of depth \(k\) is \([i/2^k,(i+1)/2^k]\times[j/2^k,(j+1)/2^k]\) in phase coordinates \(u,v\). To use a torus vertex \(x\), the first layer's strict inset status is checked exactly and independent of the phase; outside the three strict inset inequalities the vertex is discarded. For the second layer, compute the own-grid relative midpoint between \(x\) and the box's phase midpoint. In the opposite case apply \(R^{-1}\), and in the same case use the original coordinates. Check candidate tile anchors using the four axial integer component floors/ceilings: in its own frame each coordinate of a point of the hexagon is between \(-2/3\) and \(2/3\), so these include every possible strictly containing anchor. For a candidate anchor the absolute value of each normalized normal over the **entire closed box** has maximum equal to its absolute value at the midpoint plus
\[
 \frac{|L_\ell(Qc)|+|L_\ell(Qd)|}{2^{k+1}},\qquad
 Q=I\ \text{in the same case},\quad Q=R^{-1}\ \text{in the opposite case}.
\]
The bound follows from independent coordinate intervals of the box, so equality or a seam cannot be hidden by only testing the midpoint. The vertex is used only when all three maxima are strictly less than \(1-\eta\) for the same candidate anchor. All values have rational axial denominators; the code clears them exactly. E.g. in the opposite case \(R^{-1}c=(3,-2)\), \(R^{-1}d=(2,1)\) both have reflected hue zero, as required for the quotient, and the code takes corresponding numerator normal bounds for \(7R^{-1}\).

With these stable statuses, a vertex with both statuses zero covers the entire box by a joint-hole witness. Otherwise for every hue permutation \(F\) fixing zero, start a directed search at every stable \((r_0,r_1)\) with \(r_0>0,r_1=0\). Keep only actual unit steps \(x\to y\) with \(r_1(y)=F(r_0(x))>0\). Stop successfully upon reaching a stable vertex of old hue zero; earlier sources have strictly positive old hue. Direct forced edges are recorded before breadth-first search as a shortcut. Every successful case certifies its **whole closed phase box** for that permutation. Uncertified permutations are passed to all four closed children, while certificated ones persist throughout all descendants. If a depth or work cap leaves an uncertified leaf, nothing is asserted about those offsets. In the runs below there are none, and all terminal boxes cover the initial closed square. Adjacent boxes intentionally share their entire boundaries. This is a finite, exact constructive obstruction in all phases, not a witness that depends on uncountably many tested samples.

## 4. Replay, verified margins, and precise scale interval

Standalone C++17 code, no external inputs, optimizer only for speed:
    
    g++ -O2 -std=c++17 verify_two_hex_opposite.cpp -o /tmp/twohex_chiral
    /tmp/twohex_chiral 21 8 1600 120000 opposite
    /tmp/twohex_chiral 21 8 1600 140000 same

The particular phase \(t=(c+d)/3\) (an optional exact isolated pose) has no joint hole and gives 684 direct matching obstructions and 36 longer matching obstructions in both modes.

| Relative chirality | Normalized inset \(\eta\) | Visited boxes | Joint-hole leaves | Directed leaves | Unresolved | Max unit steps | Lifted enclosing radius squared |
|---|---:|---:|---:|---:|---:|---:|---:|
| Opposite | .12 | 861 | 94 | 552 | 0 | 9 | \(254016/28224=9\) |
| Same | .14 | 1149 | 106 | 756 | 0 | 10 | \(439488/28224=109/7\) |

Visited boxes include internal subdivisions, not just the 646 and 862 covering leaves. In every closed box, any still-needed hue matching is ruled out; when a phase is certified at an ancestor its certificate is inherited. The rotation and maximum-length bounds apply also to those ancestor witnesses. Standalone replay currently takes about \(0.3\) seconds per mode on an ordinary single CPU. The earlier less inset opposite replay at \(1\%\) checks 245 visited boxes, 184 covering leaves; it is a weaker alternative, not needed for the scale statement. The same-chirality branch is also an independent method from [the earlier certified module atlas plus analytic identity proof](two-hex-all-hue-matchings.md).

For scale robustness the verifier records predecessor vertices **and the actual step direction** in every successful directed walk. Starting with final physical site zero, it reconstructs all axial integer positions by subtracting the corresponding unit-step numerators. In each of the first three \(60^\circ\) rotations, let \(D_X\) be the range of \(2i+j\) and \(D_j\) the range of \(j\) along the numerator walk. Its rotated Cartesian bounding rectangle lies in a ball around the center of that rectangle with radius squared
\[
 (3D_X^2+9D_j^2)/(64\cdot21^2).
\]
This follows from \(x=\sqrt3(2i+j)/(4\cdot21)\), \(y=3j/(4\cdot21)\). The code takes the smallest of the three exact squared bounds, and the largest bound across all used witnesses. The direct witness radius is \(1/2\). The numerator and denominator in the table include a check over all relevant cases, not only the longest path.

Now uniformly scale both stock grids and the translated phase by \(\lambda\in[197/200,1]\). For a unit walk of original sites \(x_i\) enclosed in a ball of center \(z\) and radius \(A\), keep the actual unit steps by using sites
\[
 x_i'=\lambda z+(x_i-z).
\]
The intended scaled position \(\lambda x_i\) differs by \((1-\lambda)|x_i-z|\le(1-\lambda)A\). For each mode the new site therefore has physical margin greater than \(\lambda\eta\sqrt3/4-(1-\lambda)A\), since the original intended chart site has inset margin strictly greater than \(\eta\sqrt3/4\). For the opposite case \(A\le3\) and \(\eta=.12\), this lower bound exceeds .006 at \(\lambda=.985\). For the same case \(A\le\sqrt{109/7}<3.947\) and \(\eta=.14\), it exceeds .0005 even using \(\sqrt3>1.732\):
\[
 .985\cdot .14\cdot 1.732/4-.015\cdot3.947 > 1/2000 .
\]
The bounds increase with \(\lambda\); joint holes scale directly. Thus at either chirality and throughout this interval the strict open obstruction is maintained. Taken with necessary equal scale and coinciding hole lattices from §1, this rules out the full stated stock overlay family with both circumradii at least \(197/400\), even when the two radii were not assumed equal initially.

Directly in the aligned-stock family, the whole witness can be translated by \(\Gamma\) (or \(\lambda\Gamma\)) to put its first site within the hole-center covering radius, \(\lambda\sqrt7/2<1.33\), of any prescribed point. The rest of the walk stays within ten units. Every radius-12 disk thus has a strict witness with physical margin \(>1/2000\) throughout \([197/200,1]\). This allows separately chosen nonperiodic tile perturbations with displacement \(<1/4000\) as in the earlier note; at \(\lambda=1\) the stronger margin \(>.05\) permits displacement \(<1/40\). The same edit-or-defect proof (uniform root jitter and independent angular jitter) gives
\[
 1\le \frac{176M}{\pi\varepsilon^2}+\frac{6400D}{\varepsilon^3}
\]
in each radius-12 disk, where \(M\) is area assigned outside both layer lists and \(D\) is unnormalized source-area integral of monochromatic unit defect with normalized angular measure, both endpoints in the disk. Use \(\varepsilon=1/4000\) throughout the interval, or \(\varepsilon=1/40\) at maximal scale. The location marginal is at most \(16/(\pi\varepsilon^2)\), the location-angle marginal at most \(64m/\varepsilon^3\) for \(m\le10\); each walk needs a list error or edge error. Thus the constants are \(16\cdot11\), \(64\cdot10^2\). This quantitative local conclusion is specifically for aligned stock geometries and their indicated perturbations; global joint-hole overlap at an unaligned pose does not guarantee one in a prescribed radius-12 disk.

