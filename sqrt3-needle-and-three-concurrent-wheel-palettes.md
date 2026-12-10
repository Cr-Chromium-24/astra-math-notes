# Three simultaneous triangle palettes and a strict square-root-three needle bound

See also the [ordinary invariant-mean result and finite scaffold](ordinary-three-wheel-palettes-and-fifty-four-site-scaffold.md). Results concern actual fixed geometric motifs in a weak proper planar coloring. A finite unit-edge gadget valid in every proper six-coloring transfers its conclusions to the weak problem, but none of the conditions below says that such a contrary gadget exists.

## 1. Exact parity span of a fixed collection of triangles

Let \(T_1,\dots,T_m\) be genuine unit equilateral triangles, with distinct physical sites \(Z=\bigcup_i T_i\). Let \(B\) be their \(m\times |Z|\) incidence matrix over \(\mathbb F_2\), and let \(r=\operatorname{rank}_{\mathbb F_2} B\). In a weak proper six-coloring the palette-incidence vectors of these triangles, jointly under translation and rotation, have affine span of dimension exactly \(5r\). On identifying a palette with its complement coordinate by coordinate, their simultaneous complementary IDs span affine dimension \(4r\).

Here and below positive pose support means that a word occurs on a set of positive planar–angular measure. The affine span is taken over exactly that support. Since there are finitely many words, a relation on this support holds at almost every pose.

The needed separable-mask fact is valid with a **different** binary mask at each site. Suppose distinct fixed offsets \(z_j\) and measurable \(q_j:\mathbb R^2\to\{-1,1\}\) satisfy
\[
              \prod_j q_j(x+R_\theta z_j)=\kappa
\]
at almost every \((x,\theta)\), for a fixed sign \(\kappa\). Each \(q_j\) is constant a.e. For one site this is immediate. Otherwise fix a target index \(j_0\), reanchor by a translation in \(x\) at each angle, and express \(q_{j_0}(x)\) as the product of the other masks sampled at \(x+R_\theta(z_j-z_{j_0})\) (times the constant sign). Substitute the same law at each of these other masks, with a second angle \(\phi_j\) independent of the first angle and the other substitutions. Each final factor has an offset of the form \(R_\theta(z_j-z_{j_0})+R_{\phi_j}(z_\ell-z_j)\) with both vectors nonzero. Its two-angle map has rank two off the null parallel-direction lines, hence its marginal law has an integrable density by countably many inverse charts. Fubini justifies the substitutions because a shift of the root at fixed angles preserves planar null sets.

Average the final product over its angles. It is continuous in \(x\): telescope the difference of two products at \(x,x+h\), then bound each term by the integral of the corresponding translated mask difference against its \(L^1\) marginal density. Approximate that density in \(L^1\) by a bounded compactly supported function and use local \(L^1\) translation continuity. The average agrees a.e. with \(q_{j_0}\), so it is a continuous \(\{-1,1\}\)-valued function on the plane and is constant. This works separately for each target index.

Now write the observed palette matrix as \(P=BE\), where the rows of \(E\) are the six-coordinate one-hot hue vectors at the sites. Let \(H=\{h\in\mathbb F_2^6:\sum_a h_a=0\}\), of dimension five. All observations lie in the image \(\mathcal A\) of the product of the per-site affine spaces \(e_6+H\) under \(B\), which has dimension \(5r\). Any affine binary equality on all observations is a product-sign law, with the mask at site \(z\) equal to \((-1)^{\sum_{i:z\in T_i}\ell_i(C(x))}\) for the corresponding palette coefficients \(\ell_i(a)\). The fact just proved makes this mask constant. Every hue has positive area in a weak proper six-coloring: an absent hue would allow each finite plane graph to be translated into a proper five-coloring (all fixed unit directions hold a.e.), and compactness contradicts the known ordinary no-five theorem. Thus the site's mask is constant on **all six labels**; the supposed equality is already trivial on \(\mathcal A\). A proper affine subspace strictly smaller than \(\mathcal A\) would admit a nontrivial affine equality, proving the claim. Passing to complementary IDs is quotienting \(H\) by its all-ones vector, and gives dimension \(4r\).

In particular, any three distinct triangles are row-independent (a three-row dependence would have odd total coordinate sum \(9\); two distinct rows cannot cancel). Thus there are at least sixteen concurrent ordinary palette words and thirteen complementary-ID words, all occurring at positive pose measure, for any specified triple. For the six faces of a unit wheel, \(r=5\): vanishing rim incidences require all six face coefficients equal, and their full sum also vanishes at the hub. This gives at least twenty-six ordinary words and twenty-one ID words. These span facts alone do not exclude a union of several affine constraints, or force all combinations.

## 2. A strict Bessel certificate

For \(t\ge0\), let \(J_0(t)=(2\pi)^{-1}\int_0^{2\pi}\cos(t\cos\theta)\,d\theta\). Then
\[
 F(t):=1+J_0(t)-2J_0(\sqrt3\,t)>0\quad(t>0),\qquad
 F(t)\ge 1/300\quad(t\ge1). \tag{1}
\]
For \(t\le5\), put \(x=t^2/4\). The usual series (from expanding the angular integral) is
\[
 F(t)=\sum_{k\ge1}\frac{(-1)^{k+1}(2\cdot3^k-1)x^k}{(k!)^2}.
\]
The magnitude ratio from \(k\) to \(k+1\) is at most \(17x/[5(k+1)^2]\), less than one for \(k\ge4\) on \(x\le25/4\). The first ten terms give a lower bound \(P(x)\). On the quarter-unit intervals \([j/4,(j+1)/4]\), \(0\le j\le24\), all Bernstein coefficients of \(P(x)/x\) are positive; their exact overall minimum is \(26142661/28934010000\). On the intervals with \(1\le j\le24\), all Bernstein coefficients of \(P(x)\) exceed \(1/300\); the exact minimum is \(5921663/1607445000\). This is a finite rational certificate. Explicitly, if \(P(x)=\sum_k c_kx^k\) (or use the coefficients of \(P/x\)), its power coefficients after \(x=(j+u)/4\) are \(a_\ell=\sum_{k\ge\ell}c_k\binom k\ell(j/4)^{k-\ell}4^{-\ell}\), and its degree-\(d\) Bernstein coefficients are \(\sum_{\ell\le i} a_\ell\binom i\ell/\binom d\ell\). See the companion [exact checker](verify_sqrt3_needle_bernstein.py).

For \(t\ge5\) an elementary tail works. Set \(u(t)=\sqrt t\,J_0(t)\), \(q(t)=1+1/(4t^2)\); the Bessel equation gives \(u''+qu=0\). The energy \(E=u'^2+qu^2\) is decreasing because \(E'=q'u^2\le0\). At \(t=1\), the alternating series bounds \(3/4\le J_0(1)\le49/64\) and \(-169/384\le J_0'(1)\le-7/16\) give \(|u'(1)|\le25/384<1/15\), so \(E(1)<3/4\). Thus \(|J_0(t)|\le\sqrt{3/(4t)}\) for \(t\ge1\). Since \(3^{1/4}>13/10\), for \(t\ge5\) we have
\[
   |J_0(t)|+2|J_0(\sqrt3t)|<\sqrt{3267/3380}<299/300.
\]
This proves (1) without asymptotic error estimates.

The radial Bessel–Fourier LP framework is classical; see [Oliveira Filho and Vallentin, JEMS](https://ems.press/journals/jems/articles/1944). The prior [two-forbidden-distance result](https://github.com/decalion89/chromatic-number-of-the-plane) for \(\{1,\sqrt3\}\) concerns excluding simultaneous *absence* of distance-\(\sqrt3\) coincidences with six hues. This is instead a strict universal *upper* coincidence bound, using no assumption on the number of colors other than finiteness and no forbidden-distance condition at \(\sqrt3\). The elementary angle between two \(\sqrt3\) vectors with endpoints one apart gives the non-strict bound \(1/2\) by a two-event exclusion; the uniform strict margin is what is used here.

## 3. Uniform finite-window consequence and the three distinct consecutive faces

Let \(f_i\) be the hue indicators. Write \(D=B_R(a)\), \(\sigma\) for normalized uniform unit directions, and
\[
   m_D(r)=\frac1{|D|}\int_D\int_{S^1}\sum_i f_i(x)f_i(x+ru)\,d\sigma(u)\,dx .
\]
Set \(g_i=1_D f_i\). With Fourier convention \(e^{-2\pi i x\cdot\xi}\), Plancherel gives the relative frequency with both endpoints in \(D\) by integrating \(J_0(2\pi r|\xi|)\sum_i|\widehat g_i(\xi)|^2/|D|\). For \(r=1\) this is exactly zero by weak propriety. Since \(J_0(t)\ge1/2\) on \(t\le1\) and \(J_0(t)\ge-1\) everywhere, at least one third of the total spectral energy lies in \(2\pi|\xi|\ge1\). The total energy summed over \(i\) is \(|D|\) because the hues partition the plane. Equation (1) therefore gives the two-endpoint cutoff bound \(1/2-1/1800\) at \(r=\sqrt3\). Removing the second cutoff changes the relative frequency by at most \(2r/R\) for \(R\ge r\), since the relevant boundary area is at most \(|D|-|B_{R-r}(a)|\). Hence
\[
                 m_D(\sqrt3)\le \frac12-\frac1{1800}+\frac{2\sqrt3}{R},
\tag{2}
\]
uniformly in the disk center.

Place a unit wheel at \(x\) with rim positions \(x+u_{\theta+j\pi/3}\), \(j\bmod6\), bearing hues \(c_j\). Write \(P_j\) for its consecutive unit triangle palettes (hub and rim sites \(j,j+1\)). At a proper pose, the three palettes \(P_j,P_{j+1},P_{j+2}\) are not pairwise distinct iff \(c_j=c_{j+2}\) or \(c_{j+1}=c_{j+3}\). Indeed equality of neighboring palettes is exactly one of these respective equalities; equality of the first and last without either is impossible since it would identify two adjacent rim hues. If all six such tests fail, the zeros in the binary sequence \(1_{c_j=c_{j+2}}\) are independent on the 6-cycle, so there are at most three. If neither alternating triple of rim hues were monochromatic, its three within-parity equality tests would each contribute at least two zeros, contradiction. Thus one of the two alternate side-\(\sqrt3\) triangles is monochromatic, which in turn requires equality of one designated pair of each parity.

When integrating each designated \(\sqrt3\) pair, reanchor at its first rim site, moving the base disk by a unit translation depending on angle. Replacing that shifted disk by \(D\) costs at most \(4/R\) relative measure (its symmetric difference lies in the annular region \(R-1\le|x-a|\le R+1\)). Its displacement direction is a fixed angle shift of \(\theta\), preserving normalized angular measure. The union bound and (2) then show that the all-failing event has proportion at most \(1-1/900+(4\sqrt3+8)/R\). The six possible starting faces give exactly coincident measures by shifting \(\theta\) by multiples of \(\pi/3\) while keeping \(x\) fixed. Therefore the fixed three consecutive faces \(P_0,P_1,P_2\) are pairwise different on pose proportion at least
\[
                  \frac1{5400}-\frac{4\sqrt3+8}{6R}. \tag{3}
\]
They also have pairwise distinct complementary IDs because all contain the same hub hue. This is a genuinely concurrent fixed physical statement; it is not a comparison of three unrelated pair marginals.

## 4. Limits of the linkage criterion

A host that would force the negation of (3) in **all** its proper six-colorings cannot be 5-colorable. In the motif write \(a,b,c,d\) for the four consecutive rim sites. In a 5-coloring, repaint both \(a,d\) to the spare sixth hue; they are antipodal and not adjacent, and this makes \(a\ne c\), \(b\ne d\). The same proves a conditional variant for any 4-colorable host in a profile allowing all triangles in some five-hue palette, using that palette's spare fifth hue.

Even a vertex-critical 6-chromatic host cannot work. There is a vertex \(v\) distinct from and nonadjacent to both \(a,d\). Otherwise the whole host lies on their two unit circles and the two centers. Each circle is bipartite (unit edges advance by \(60^\circ\)); color the two circles with disjoint two-hue palettes, counting their shared tangent point just once, and both centers with a fifth hue. This contradicts six-chromaticity. The hub and the other rim sites of the named motif lie on those circles, so \(v\) is outside it. Five-coloring \(G-v\) and giving \(a,d,v\) the spare sixth hue is now legal, again realizing the positive branch.

In a palette-restricted direction, any rooted link containing a triangle already permits a formal wheel realizing this branch, by alternating the three link vertices in the order \(a,b,c,a,b,c\) around the physical rim. The remaining profiles already pass that basic rooted-link condition. Thus the seven-point motif by itself is not an orbit exclusion. The new requirement is an actual positive-frequency concurrent witness that a further linkage would have to obstruct, not evidence that such a linkage currently exists.


A single triangular-lattice host is insufficient even after adding all its actual links. Every family of at least fifteen of the twenty six-hue triangles contains all four faces of some four-hue tetrahedron. Otherwise at most five missing triples would cover all fifteen four-sets, and each missing triple covers three. Equality would force the five missing triangles to have disjoint pair sets covering all fifteen hue pairs. At each hue there are five incident pairs, whereas every missing triangle through that hue contributes two, impossible. Every completed profile with at least five complementary pairs has at least fifteen allowed palettes. In its full tetrahedron, color a single standard triangular lattice by the two coordinate parities in \(\mathbb F_2^2\). The six unit directions cycle through the three nonzero increments twice, so all lattice unit triangles are legal and every lattice wheel realizes the three-distinct branch. A contrary stock-based linkage would need genuinely additional point geometry or narrower actual palette restrictions.

*AI-assisted research; not peer-reviewed.*
