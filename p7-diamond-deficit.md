# A P7 diamond deficit and forced flanks of a 34 edge

Research note developed and independently checked with OpenAI GPT-6.2 Astra Ultra; not peer reviewed. The palette-specific penalty below is separate from the classical circular Fourier method for [unit-distance coloring](https://doi.org/10.4171/JEMS/236). P7 admits exact palette restrictions beyond the current transition geometry: its asymptotic rainbow triangle fraction is bounded above by \(4369/6250\) minus an explicit multiple of the 34 unit-edge fraction. A reflected diamond additionally gives conditional exact \(\sqrt3\) relations and a finite flank test. This is a necessary condition only; it does not exclude P7 or show that its pose densities are near the bound.

## 1. Coarse groups and their fine bits

Use the [published P7 representative](four-pair-profile-catalog.md). Put \(T=\{1,2\}\), \(R=\{3,4\}\), \(V=\{5,6\}\), coding the smaller name in each pair as fine bit zero. A permitted unit triangle cannot be monochromatic in these three coarse groups. The sole forbidden *repeated* coarse type is \(R,R,V\); every other coarse type with exactly two equal groups is allowed whenever the fine colors are proper. For a rainbow triangle, the three fine bits must have odd parity. These assertions follow directly from the fourteen listed faces: the ten repeated-type fine faces and
\[
                           136,\quad145,\quad235,\quad246 .
\]
Thus for a fixed coarse labeling the remaining fine-label constraints reduce exactly to XOR=1 on same-group unit edges and XOR=1 on rainbow unit triangles. In particular two rainbow faces of a unit diamond (two equilateral faces sharing a unit base) have exactly the same fine color on their opposite tips, whose distance is \(\sqrt3\).

More generally if a unit diamond's base joins different coarse groups, it prescribes a unique fine label for each possible tip coarse group: either it is the mate of the corresponding same-group base label or the forced third-group rainbow bit. Therefore if opposite tips have the same coarse group but different fine colors, then the base has repeated coarse group. For the particular tips \(\{5,6\}\) at distance \(\sqrt3\), the unit base must consist of \(\{1,2\}\), since a repeated \(R\) base would give forbidden \(R,R,V\), and a repeated \(V\) base would violate fine propriety at a tip. Conversely, if the unit base is \(\{3,4\}\), its two tips must both be in \(T\), not necessarily different fine labels.

All fixed finite motif assertions are pointwise under ordinary P7, and hold on product-a.e. common rigid pose under weak P7. Reanchoring any fixed edge or triangle inside the motif amounts to a constant angular shift and an angle-dependent spatial shift, preserving pose null sets. There are finitely many edges/faces in each use.

## 2. An exact deficit identity for random diamonds

First use translation- and rotation-invariant pose averages for notation; the same equalities below have \(O(1/L)\) errors for center root uniformly in \(B(0,L)\), as detailed at the end. Let \(p\) be the rainbow unit-triangle fraction, \(f\) the identical fine-color fraction for a pair at distance \(\sqrt3\), and \(s_R\) the unit RR edge fraction. Let \(Q_2\) be the probability both faces of a random diamond are rainbow. Let \(B\) be the probability that its base is cross-group and neither face is rainbow. Let \(A\) be the probability that its opposite tips have identical fine color but the diamond is not both-rainbow.

Every nonrainbow unit triangle has exactly one same-group edge. Consequently the cross-group unit edge fraction is \(1-(1-p)/3=(2+p)/3\), by symmetry of the three pose edges. Let \(Q_1\) be the probability exactly one face of a diamond is rainbow. A repeated base cannot have a rainbow face, so
\[
                 2p=Q_1+2Q_2
                     =\frac{2+p}{3}+Q_2-B .
\]
The reflected rainbow XOR gives \(Q_2=f-A\). In particular the exact profile-wide identity is
\[
                      p=\frac25+\frac35 f-\frac35(A+B).
\tag{1}
\]
It needs no search and uses joint diamond geometry, not an independent approximation of its face laws.

## 3. A local forced defect at every 34 edge

Fix a unit 34 edge with \(x=(0,0),y=(1,0)\) and opposite tips \(z_\pm=(1/2,\pm\sqrt3/2)\). They are in \(T\). If their fine labels are identical, it contributes to \(A\). Otherwise their fine labels are opposite.

Consider the two flanking unit faces \(x,z_+,u_+\) and \(x,z_-,u_-\), where \(u_\pm=(-1/2,\pm\sqrt3/2)\). If both these faces were rainbow, the flanking apices \(u_+,u_-\) would be in \(V\). Their fine bits would be opposite by the fixed \(R\) bit of \(x\) and the opposite \(T\) bits of \(z_+,z_-\). They are distance \(\sqrt3\) apart, so by §1 their two common unit neighbors must both be in \(T\). Include both faces of the unit base joining those common neighbors (here \(x\) and the continuation \((-1,0)\)). One of those neighbors is \(x\in R\). Thus at least one flanking face is nonrainbow. The edge it shares with its inner RRT face is cross-group, hence supports a defect \(B\). The same argument at \(y\) yields at least one more defect \(B\) among the other two flanks.

Write \(A_R\le A\) for the probability the base is a 34 edge and the two tips have identical fine label. The four flank diamonds are fixed pose transforms of the original, each distributed as a diamond after recentering. The preceding pointwise incidence inequality gives \(4B\ge2(s_R-A_R)\). Thus
\[
 A+B\ge s_R/2,\qquad
             p\le \frac25+\frac35 f-\frac3{10}s_R .
\tag{2}
\]
In particular even perfect fine-tip spectral control alone cannot make the deficit vanish; the P7 missing \(R,R,V\) type gives a separate global penalty.

There is a related exact propagation on \(T,T\) hinges. Suppose a unit base is \(T,T\), its tips are both in the *same* other coarse group and their fine bits differ, and the two exterior faces at one endpoint of this hinge are both rainbow. Their flanking apices are then in the remaining third group with opposite fine bits. Their common unit base must be repeated by §1, and one of its sites is already the \(T\) endpoint of the original hinge. The other site is the unit continuation of the hinge in its straight line, and is the opposite \(T\) fine color. This new \(T,T\) hinge has the two flanking apices as its tips, again the same coarse group and opposite fine bits. The conclusion iterates wherever the subsequently required exterior faces are rainbow. No arbitrarily long such favorable run is asserted.

## 4. Exact constants and finite-window scope

For every weak proper coloring, \(f\le1/2\) follows by comparing a unit pair \(x,y\) to a shared vertex \(z\) at distance \(\sqrt3\) from each: \(z\) cannot match both fine colors. An exact scalar Fourier certificate gives the slightly stronger
\[
                             f\le c_*=2492/5000.
\tag{3}
\]
For detail, define \(J_0(t)\) as the angular mean of \(\cos(t\cos\theta)\). The claim is
\[
                   J_0(\sqrt3 t)-sJ_0(t)\le c_*,\qquad
                   s=2508/5000=1-c_*,\quad t\ge0.
\]
For \(0\le t\le2\) use the global quadratic lower and quartic upper cosine bounds to get
\[
 J_0(\sqrt3 t)-sJ_0(t)\le
     1-s+\left(-\frac34+\frac{s}4\right)t^2+\frac9{64}t^4
     \le 1-s.
\]
For \(t\ge1\), write \(u(t)=\sqrt t J_0(t)\). The Bessel ODE gives
\(u''+(1+1/(4t^2))u=0\), so \(u'^2+(1+1/(4t^2))u^2\) is decreasing. The alternating series bounds at 1 are \(3/4\le J_0(1)\le49/64\) and \(7/16\le -J_0'(1)\le169/384\). Hence \(|u'(1)|\le25/384\) and its energy is at most \((25/384)^2+(5/4)(49/64)^2<(43/50)^2\). This gives \(|J_0(t)|\le43/(50\sqrt t)\) for \(t\ge1\). For \(t\ge5\) use \(3^{-1/4}<77/100\), \(\sqrt5>223/100\) and
\[
          (43/50)(77/100+s)/(223/100)<c_* .
\]
For the 121 nodes \(t=i/40,\ 80\le i\le200\), expand \(J_0(r)=\sum_{k\ge0}(-1)^k(r^2/4)^k/(k!)^2\). The alternating tails decrease after degree four because \(r^2/4\le75/4\). Upper index 24 and lower index 25 give an exact rational upper bound \(1993/4000\) on \(J_0(\sqrt3 t)-sJ_0(t)\) at every node; see the [integer replay](verify_p7_diamond_deficit.py). The angular formula gives \(|J_0''|\le1/2\). Interpolating between nodes gives error at most \(((3+s)/2)/(8\cdot40^2)\), and adding this to \(1993/4000\) stays below \(c_*\).

For a disk \(B_L\), truncate each fine label indicator to \(B_L\). The sum of their circular autocorrelations divided by \(|B_L|\) is a radial nonnegative spectral mixture of \(J_0(rt)\) with total spectral mass 1, by Plancherel. Its value at unit radius is exactly zero by properness; applying the majorant and averaging yields (3) for the truncated \(\sqrt3\) pair statistic. The lost pairs compared with anchoring the first site in \(B_L\) have first endpoint in the radius-\(\sqrt3\) inner collar, of relative area \(O(1/L)\). Every finite pose identity in §§2–3 similarly changes by \(O(1/L)\) when using different sites of the same rigid motif as anchor: at fixed angle these are translates by bounded distance of \(B_L\), with relative symmetric-difference area \(O(1/L)\). This proves for actual disk averages
\[
          p_L \le \frac{4369}{6250}-\frac3{10}s_{R,L}+O(L^{-1}).
\tag{4}
\]

In addition \(s_{R,L}\) has a positive asymptotic floor, uniformly over plane colorings. By the established no-five theorem and graph compactness, choose any finite exact unit graph \(H\) of chromatic number at least six with \(m\) edges, recentered with its vertices in \(B(0,R_0)\). Merge just labels 3 and 4. At any generic pose of \(H\) with anchor in \(B(0,1)\), a bad merged edge must have original endpoints \(\{3,4\}\), as all original edges are proper. Sum the defect measures by reanchoring at each edge to obtain RR unit mass at least \(\pi/m\) in \(B(0,R_0+1)\). This holds at every translated disk. Integrate over centers in \(B(0,L-R_0-1)\) and swap integrals: each first endpoint is counted over centers of area at most \(\pi(R_0+1)^2\). It follows that
\[
       \liminf_{L\to\infty} s_{R,L}\ \ge\
                        1/\bigl(m(R_0+1)^2\bigr)>0 .
\]
This is nonconstructive unless a suitable finite witness is supplied; no explicit large graph is claimed. The proof does not contradict the existence of P7 colorings with rainbow fraction below (4).
