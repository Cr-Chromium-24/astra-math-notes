# All-center angular palettes for saturated BV partitions

AI-assisted research note by the Astra Math Notes project, 9 December 2026. Independently cross-checked; not peer reviewed. The structural result holds for a **saturated rectifiable Jordan normal form of a weak BV coloring**. A given arbitrary weak measurable coloring need not admit that form without the separate BV hypothesis. No six-color exclusion or guaranteed positive-length triple-support locus is claimed.

We use the [saturated normal form](bv-saturation-jordan-normal-form.md), the [signed component decomposition](bv-component-signed-supports.md), and the [primary definition of maximal palettes](https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/palettes.tex). Write \(\Omega_U\) for each actual rectifiable Jordan domain, \(H_U=\overline{\Omega_U}\), \(H_i\) for the whole closed essential support of label \(i\), and
\[
 M_T=\bigcap_{i\in T}H_i,\qquad M_{\ge m}=\{x:\#\{i:x\in H_i\}\ge m\}.
\]
The interiors partition the plane up to planar null sets. For each bounded window the diameters and boundary lengths of carriers whose closures meet it are summable; each individual diameter is at most one. Use Borel phase indicators equal to the prescribed label on each domain interior.

## 1. Actual-closure incidence on every fixed circle

There is a single exceptional spatial set of **zero \(\mathcal H^1\) measure** so that off it every point is either in exactly one actual interior, or belongs to exactly two actual Jordan boundaries with complementary reduced half-plane blowups. In the second case the two labels differ.

Here are the measure-theoretic inputs. At \(\mathcal H^1\)-almost every point of a finite locally finite-perimeter partition, either one phase has density one or two distinct phases have complementary reduced half-planes. This is the finite partition consequence of the De Giorgi reduced-boundary structure (density zero, one half, or one off an \(\mathcal H^1\)-null set; disjoint half-planes are complementary). The Ambrosio–Caselles–Masnou–Morel [JEMS 2001 paper](https://math.univ-lyon1.fr/homes-www/masnou/fichiers/publications/connected.pdf), Theorem 1(11) and Proposition 3, give the \(\mathcal H^1\)-almost-everywhere coverage of a phase's measure-theoretic interior and essential boundary by actual components with that same density and reduced normal. The bounded-window decomposition stabilizes on compact sets (see the signed component note); apply the theorem on an exhaustion. Rectifiable Jordan boundary length equals perimeter, by their Lemma 4, so each ordinary Jordan boundary differs from its reduced boundary by an \(\mathcal H^1\)-null set. Remove the countable union of these exceptional sets. A density-one component point is then literally an interior point and no extra ordinary boundary can occur there. At a binary point the two closed carriers are reduced there; an extra ordinary boundary would give a third positive half-plane, impossible by disjointness. These facts concern actual closures, not the potentially larger list of ghost closed **label** supports.

The same spatial exceptional set meets every specified circle in arclength zero. At almost every point of the intersection of a rectifiable component boundary and a specified smooth circle, their tangents agree: discard zero-length parts and apply tangent agreement at length-density points of the common subset in the two rectifiable sets. For each fixed center \(x\), it follows that for angular-a.e. \(e\) the actual label incidence \(L_x(e)\) at \(x+e\) is one label at an interior point, or two labels at a reduced seam whose tangent is the circle tangent. Each such pair has one actual carrier on each side in reduced blowup. Also, a typical point in the primary sense (density one of its assigned label) lies in an actual interior except on the global \(\mathcal H^1\)-null set. Thus **every** typical circle sampling of any positive radius is in actual interiors almost everywhere, not just the almost-everywhere family obtained from polar Fubini.

## 2. Equality of maximal palette and actual label incidence

**Theorem.** For every fixed \(x\), the primary maximal palette satisfies
\[
                           P_x(e)=L_x(e)
                \quad\text{for angular-a.e. }e.
\]
In particular \(|P_x|\le2\) angular-a.e. at **all** centers of this normal form, even for six (or more) labels. At a genuine seam the two rim traces are realized by admissible sequences at the same center, with radii tending to one separately from below and above.

*Upper inclusion.* Fix any realizing sequence \((x_n,r_n)\to(x,1)\) of typical samplings with angular weak-* limit \(b\). Its later circles are in one compact window and \(r_n\ge3/4\). For a carrier closure of diameter \(D\), if it meets a circle of radius \(r\), choose one angular direction into it. Any other such direction has principal angular separation \(\alpha\in[0,\pi]\) from this one with \(2r\sin(\alpha/2)\le D\). Using \(\sin(\alpha/2)\ge\alpha/\pi\), the whole direction set has normalized angular measure at most \(D/(2r)\le(2/3)D\). Thus the sum of tail carrier diameters bounds the angular measure in their union uniformly in every permitted perturbed sampling.

For a fixed label \(i\), the set of directions with \(x+e\) in at least one of its actual closures in the window is a countable union of closed angular sets. Let \(F\) be its complement. For a finite head of the carriers, at each \(e\in F\) the perturbed point \(x_n+r_ne\) eventually misses all head carriers of label \(i\), by their closedness. Their angular contribution integrated on \(F\) tends to zero by bounded convergence. Almost every sampled point is in some actual interior by §1, so the remaining contribution is at most \((2/3)\) times the sum of the tail diameters. Weak-* convergence against \(\mathbf1_F\), followed by exhaustion of the head, gives \(\int_F b_i\,d\sigma=0\). This applies separately to every admissible trace, for the same Borel set \(F\) depending only on the fixed center and label. Taking the essential union in the primary definition (or its countable generating trace subfamily) proves \(P_x\subseteq L_x\) angular-a.e. In particular ghost support with no actual closure incidence cannot create positive angular palette mass through arbitrarily small carriers.

*Lower inclusion and common typical radii.* In radial coordinates put
\[
 w_i(t,\theta)=\mathbf1_{A_i}\bigl(x+(1+t)e^{i\theta}\bigr),
 \qquad |t|<1/4.
\]
On this compact annular collar the seam-free polar coordinate charts are smooth with uniformly invertible derivatives; using a finite angular cover gives finite directional BV variation \(|D_t w_i|\) on the cylinder. Equivalently the radial distributional test follows by the planar divergence identity \(\operatorname{div}((\phi/r)e_r)=\partial_r\phi/r\), with \(r=1+t\), so the bound uses only the original local phase perimeter and \(r\ge3/4\). Standard one-dimensional slicing for this directional variation shows that for a.e. \(\theta\), the radial scalar function has bounded variation, with integrated variation given by \(|D_t w_i|\). Take a common full-measure set of radial parameters on which the slices have their ordinary a.e. representatives, by Fubini (also discard the countably many radial atoms of the variation marginal). For any two such \(0<t_1<t_2<h\), the one-dimensional estimate integrated in angle gives
\[
 \|w_i(t_2,\cdot)-w_i(t_1,\cdot)\|_1
 \ \le\ |D_t w_i|((0,h)\times S^1).
\]
The bound tends to zero as \(h\downarrow0\), whether or not there is a jump at \(t=0\). The same holds from the minus side. Thus along the good radial parameters the angular functions have strong \(L^1\) limits \(b_i^+,b_i^-\).

For clarity these limits realize the correct reduced side at angular-a.e. seam point. Take the mean of \(w_i\) on the one-sided coordinate rectangle \(0<t<h,\ |\theta-\theta_0|<h\) (and analogously \(-h<t<0\)). It is a circular averaging approximation of the radial means. The radial means converge in \(L^1\) to \(b_i^\pm\) by the preceding bound; angular approximate identities preserve the \(L^1\) limit. At any reduced seam point with matching tangents, the mapped small rectangles lie, up to relative area \(o(1)\), on their corresponding side of that tangent and in a disk of radius \(O(h)\). This follows by linearizing the smooth coordinate map, whose Jacobian is bounded above and below; its derivative maps \(t\) along the normal and \(\theta-\theta_0\) along the tangent. The reduced half-plane blowup therefore makes the rectangle mean tend to \(1\) for its incident side label and \(0\) for every other label. At an interior point both rectangles eventually have that interior label. Comparing with a common angular a.e. subsequence of the \(L^1\) limits identifies the one-sided traces with these side labels.

Polar Fubini at *this fixed center* gives a conull set of typical radii; intersect it with the finitely many good parameter sets for all the labels and choose a sequence \(r_n\downarrow1\) there and a sequence \(r'_n\uparrow1\) there. The two full vector limits are \(b^+\) and \(b^-\); strong \(L^1\) and uniform boundedness imply the angular weak-* convergence required by the primary definition (truncate any \(L^1\) test). They belong to \(\mathcal W_x\), so both side labels are included in the *same* maximal palette. No sampling shift in \(\theta\), joint measurability of palettes, or interchange of null sets over centers is used. This gives the reverse inclusion.

## 3. Countable centers and original triple-deficient tracks

Let
\[
  X=\{x:\mathcal H^1(S(x,1)\cap\textstyle\bigcup_U\partial\Omega_U)>0\}.
\]
This is countable: restricting centers to a bounded window, each of these intersections is a positive-measure subset of a finite-length boundary union, and distinct unit circles share at most two points. The family of such subsets is pairwise disjoint modulo length null sets, so countable; exhaust the plane. At every center outside \(X\) almost all shell points are actual interiors, and its maximal palette consists of those actual singletons. Whenever \(x\in H_i\), no exact unit neighbor of \(x\) is in the interior of label \(i\): translating a small ball about \(x\) by the fixed unit displacement into that interior would take a positive-area portion of \(A_i\) into \(A_i\), forbidden. The fixed-displacement weak avoidance follows from local \(L^1\) translation continuity, as in the primary density argument.

In six labels, if \(x\in M_{\ge4}\setminus X\), the palette thus has at most two singleton labels. Each occupies at most half the angles by Sixty-degree Exclusion; exactly two occur, both at mass \(1/2\). For a given label such saturation centers are uniformly separated by the [intersecting-family saturation theorem](weak-six-angular-saturation.md#1-uniform-separation-of-saturated-masks). Hence \(M_{\ge4}\setminus X\) is locally finite (a finite union of separated sets), \(M_{\ge4}\) is countable, and \(M_{\ge5}\subseteq X\). These are statements about **closed support** multiplicity, not spatial densities.

At every \(x\in M_T\setminus X\) with \(|T|=3\), the original exact shell has no labels from \(T\), in density-one representatives, angular-a.e. No ranking or optimization is needed. Outside the same locally finite singleton-saturation loci all three complementary labels actually occur at positive angular measure, each at strictly less than \(1/2\). The transition graph on the three source labels need not be a triangle: even a support vertex created by a ghost tree edge is excluded by the interior translation, not by a claim about its upper density. The angular \(60^\circ\) condition alone gives these mass facts; it does not make a three-singleton palette-type graph bipartite.


## 4. A unit-chord restriction at every support center

**Corollary.** Let \(V\) be open and use only the labels of \(U\) a.e., with \(|U|\le3\). If \(y\in M_U\), then \(S(y,1)\cap V\) contains no two points at exact distance one.

Indeed an angular sample in this open set cannot be an actual interior: its label is in \(U\) and \(y\) has that closed support, by the translated-ball argument of §3. No actual carrier of a label outside \(U\) can even have closure at such a point, since \(V\) is open and its phase has zero area in \(V\). Thus for angular-a.e. sample there, its palette is a two-element subset of \(U\) by §2. If two specified samples are a unit chord, their directions differ by \(\pi/3\) in one order. The angular set of samples in \(V\) is open, so the overlap with its \(-\pi/3\) translate contains an open arc. Along almost every paired angle there the two pairs intersect (a three-set cannot contain disjoint pairs), contrary to Sixty-degree Exclusion. In particular the open angular set has mass at most \(1/2\). The proof covers \(y\in X\) and does not require membership in a protected defect set.

As a geometric application, if a compact connected \(C\) is contained in \(M_T\) for a triple \(T\), take its open strict straddling region
\[
 \Delta(C)=\{z:\min_{q\in C}|z-q|<1<\max_{q\in C}|z-q|\}.
\]
Every point of this region is exactly one unit from a point of \(C\) by connectedness. Hence no Jordan interior of the labels of \(T\) can meet \(\Delta(C)\); it uses only the complementary three labels a.e. The corollary rules out **every** center of complementary support whose circle sees a unit chord in this region, including atomic exceptional centers that are not tested by essential-support separation. This does not assert that all centers within distance less than two see such a chord. Also, a binary near tag in the [protected near-lock lemma](bv-binary-near-four-support.md) gives a literal positive-length circular seam at its opposing center, so all such centers belong specifically to \(X\); the all-center palette result controls their possible traces but does not eliminate the locks or the \(\mathcal H^1\)-null stress alternative.
