# Nonlocal component resilience from all-center BV shells

AI-assisted research note by the Astra Math Notes project, 9 December 2026. Independently cross-checked; not peer reviewed. Work with a saturated rectifiable Jordan representative of a finite weak proper BV coloring of the **whole plane**. Nothing below assumes that a general weak measurable coloring has a BV representative. The global one-label-deletion theorem does not require perimeter minimization. No arbitrary two-label-deletion statement or six-color exclusion is asserted.

Use the [all-center palette theorem](bv-all-center-jordan-palettes.md): at any fixed center \(x\), for angular-a.e. \(e\) the maximal palette at \(x+e\) is exactly the labels of the actual Jordan closures there. These are one true interior label, or two distinct true reduced half-plane labels with the tangent of the sampled circle. The saturated representation has conull interiors, locally summable actual component perimeters, and a single spatial \(\mathcal H^1\)-null exception for actual one-/two-carrier structure. Write \(H_i\) for the closed essential support of label \(i\).

## 1. Genuine unit links, including boundary samples

For a subset \(S\) of the labels, let \(\mathcal G_S\) be the graph on its actual Jordan domains; an edge requires an exact unit pair of **interior points** in the two domains. For an actual domain \(U\) put
\[
 W(U)=\{z:\text{some }p,p'\in U\text{ satisfy }|z-p|<1<|z-p'|\}.
\]
This is open. Every actual domain \(V\) with an interior point in \(W(U)\) is joined to \(U\), by continuity of distance on the connected open set \(U\). Interior properness precludes the same label or a self-link in this assertion.

Suppose \(p\in\overline U\), \(|q-p|=1\), and either \(p\in U\) or \(p\) is a genuine reduced point of \(U\) whose normal is **not parallel** to \(q-p\). Then \(q\in W(U)\). In the reduced case a strict open half-plane admits directions \(w\) with both signs of \((q-p)\cdot w\), because the chord is not normal. The reduced half-plane blowup provides interior points at arbitrarily small scales in small open cones of both kinds; the linear term in
\[
 |q-(p+rw)|^2=1-2r(q-p)\cdot w+r^2|w|^2
\]
gives the two strict distance comparisons. In the interior case use a small ball. Consequently every actual \(V\) with \(q\in\overline V\) is linked by real interior points, since \(W(U)\) is a neighborhood of \(q\) and contains some interior point of \(V\). This is a carrier link, not merely a distance between closures.

Call a fixed center \(x\) a **full \(S\)-palette shell** if its maximal palette is contained in \(S\) angular-a.e. (boundary pairs are allowed). Write \(\kappa=\pi/3\) and \(R=e^{i\kappa}\). At a good sample \(x+e\), every incident \(S\)-carrier links to every actual carrier at \(x+Re\) when the latter is also a good sample: the \(60^\circ\) chord is transverse to the radial normal of every source reduced carrier. Thus all incident carriers at either slot are in the same \(\mathcal G_S\) component. Removing finitely many rotation shifts of the angular null sets, one obtains a measurable component mask \(f_x(t)\) with
\[
                       f_x(t+\kappa)=f_x(t)\quad\text{a.e.}
\]
Measurability follows from countable enumeration of the actual closed domains. A graph component is defined by finite paths of interior unit edges; all closed samples here only certify such edges.

## 2. Close full shells, without excluding exceptional circular seams

For two distinct full \(S\)-palette shell centers \(x,y\) with sufficiently small \(d=|x-y|\), rotate coordinates so \(y-x=d>0\). As usual set
\[
 \Theta_d(t)=\arg(d+e^{it}),\qquad
 \alpha_\pm(t)=\Theta_d(t)\pm\arccos(|d+e^{it}|/2)
\]
with smoothly chosen real lifts. Both maps are angular diffeomorphisms for small \(d\), and the two summands in
\[
              y+e^{it}=x+e^{i\alpha_+(t)}+e^{i\alpha_-(t)}
\]
are nonparallel. Thus for each good angular slot the exact unit link from either source \(x+e^{i\alpha_\pm(t)}\) to the sample at \(y+e^{it}\) is transverse to the source radial normal. Section 1 applies even when one or both samples are true seams. The angular null sets remain null under these diffeomorphisms. We obtain
\[
       f_y(t)=f_x(\alpha_+(t))=f_x(\alpha_-(t))\quad\text{a.e.} \tag{1}
\]
In particular if both center masks are already constant a.e., they have the same component.

In fact at any two such close distinct centers both masks are constant a.e., and coincide. Here is the close-shell argument. Let \(H=\alpha_+\circ\alpha_-^{-1}\) and \(F_j(t)=j\kappa+H(t-j\kappa)-2\kappa\), \(j=0,2,4\). The angular mask of any particular component is invariant a.e. under all \(F_j\) by (1) and rotation periodicity. The expansion, uniform in \(C^2\), is
\[
 F_j(t)=t+(2d/\sqrt3)\sin(t-j\kappa-\pi/6)+O(d^2).
\]
For example \(\alpha_\pm=t\pm\kappa+d(-\sin t\mp\cos t/\sqrt3)+O_{C^2}(d^2)\), which gives the displayed formula by inversion and composition. At any argument some \(F_j\) advances it by at least \(c d\), and some \(F_j\) has slope at least \(1+c d\), for an absolute \(c>0\). All displacements and \(C^1,C^2\) perturbations of the identity are \(O(d)\). A small interval about a density point of a positive-measure invariant mask can be expanded by repeatedly taking the derivative-expanding map at its midpoint, until its length reaches a small fixed \(L>0\). The derivative remains \(\ge1+cd/2\) on each intermediate interval of length \(<L\); the terminal length is \(O(L)\) and the sum of the preceding lengths is \(O(L/d)\). The chain rule bounds the oscillation of the composed log derivative by \(O(d)\,O(L/d)=O(1)\). Invariance and change of variables preserve a vanishing missing fraction up to this bounded factor. Passing to a limit of terminal intervals modulo \(2\pi\) gives a conull interval of length at least \(L\). Keep its left endpoint fixed and iteratively advance its right endpoint by the displacement bound: each image overlaps the interval since all individual displacements are \(<L\), so invariance extends conullity. It becomes conull on an entire period. There is at least one positive-measure component mask by countability. Equation (1) then gives the same conull component at \(y\).

For a separate purely geometric fact, two distinct sufficiently close unit circles contain an exact finite odd unit cycle of length \(O(1/d)\). Indeed \(F_0=H-2\kappa\) is realized by an even four-edge walk from the first shell back to itself (two cross-circle links and two successive \(60^\circ\) steps). Its first-order sine displacement is positive with margin on an interval of length strictly greater than \(\kappa\); for small \(d\) an iterate sends the interval's initial point forward by more than \(\kappa\) in \(O(1/d)\) steps. The same \(F_0\) has a fixed point by the sign change of its displacement. An intermediate-value argument for that iterate's continuous real lift gives \(F_0^n(t)-t=\kappa\) at some \(t\). One \(60^\circ\) edge closes the even walk into an odd walk. A finite odd closed walk in this simple graph includes an odd cycle. This assertion is a geometric exact-cycle result; it makes no genericity claim about the selected angles.

## 3. One-shell forcing and angular concentration

Let \(x\) be any full \(S\) shell and \(T\) its complementary labels. For each graph component \(\mathcal C\), set \(W_{\mathcal C}=\bigcup_{U\in\mathcal C}W(U)\). The open set
\[
     V=\bigcup_{\mathcal C\ne\mathcal D} W_{\mathcal C}\cap W_{\mathcal D}
\]
uses only labels \(T\) a.e.: an \(S\)-interior point there would give its carrier an edge to both distinct components. In particular for any two good, nonparallel unit directions \(e,f\) whose shell components differ, \(x+e+f\in V\). Both source chords are nonnormal at a reduced source (their directions are the *other* summands); apply §1.

**One-shell theorem.** If \(|T|\le2\), a full \(S\) shell has a single \(\mathcal G_S\) component angular-a.e., even at an individual exceptional center.

Proof. Let \(\phi=\arccos(-5/6)\). This is an irrational multiple of \(\pi\): otherwise \(2\cos\phi\) is a rational algebraic integer, whereas it equals \(-5/3\). If \(f_x\) is not constant a.e., then \(f_x(t)\ne f_x(t+\phi)\) on a positive measure set. Otherwise the rotation's dense powers would leave all indicator masks invariant, and continuity of angular translations in \(L^1\) would give invariance under all rotations, hence a.e. constancy. Choose a mismatching \(t\) outside the finitely shifted angular exceptions, and take \(e=e^{it}, f=e^{i(t+\phi)}\). Periodicity and the cross-component-sum implication put
\[
               x+R^{2j}(e+f)\ \in V,\qquad j=0,1,2.
\]
Since \(|e+f|=1/\sqrt3\), these are a genuine exact unit equilateral triangle. A small common translation remains in the open region; almost every such translation has actual interior points with a proper \(T\)-labeling. This is impossible in two labels. If instead \(|T|=3\), the same argument shows that a nonconstant shell forces a true open \(T\)-only unit triangle centered at \(x\). It does not prohibit that triangle.

There is also a quantitative bound for \(|T|\le3\). Write \(m_\mathcal C=\sigma(f_x^{-1}(\mathcal C))\). The map \((a,b)\mapsto x+e^{ia}+e^{ib}\) is two-to-one up to interchange on the open punctured radius-two disk, with absolute Jacobian \(|\sin(a-b)|\). Almost every preimage of its points outside \(V\) has matching components; bad angular samples and parallel pairs map to area-null sets by the area formula. Using the \(60^\circ\) periodicity of \(f_x\), replace the Jacobian in the equal-component integral by \(\tfrac16\sum_{j=0}^5|\sin(a-b+j\kappa)|\le2/3\) (on one sector this average is \(\tfrac23\sin(a-b+\kappa)\)). Therefore
\[
                      |B(x,2)\setminus V|\le
                           \frac{4\pi^2}{3}\sum_\mathcal C m_\mathcal C^2.\tag{2}
\]
To bound the left side from below take an exact Moser spindle centered within radius \(R_0=\sqrt{15}/4<1\). For a direct geometry, before centering let \(P=0\), \(Q_1=(\sqrt3,0)\), and \(Q_2\) be its rotation by \(\arccos(5/6)\). For each \(P,Q_j\) use the two unit-circle intersections of these endpoints, which are unit apart, to form a diamond. The diamonds' opposite tips \(Q_1,Q_2\) are unit apart. Their four other wings are distinct, because the rotation is strictly between zero and \(60^\circ\), and each diamond forces its tips equal in a 3-coloring. Center the spindle at \(c=(Q_1+Q_2)/4\). Then \(|P-c|=\sqrt{11}/4\), each \(|Q_j-c|=\sqrt{15}/4\), and a wing is within \(1/2+1/4=3/4\) of \(c\). Every translate of the centered spindle by points in \(B(x,2-R_0)\) has at least one vertex outside \(V\), or else an additional common small translation into actual interiors gives a forbidden proper 3-coloring. Integrating the indicator of this missed-vertex condition and translating each site gives \(7|B(x,2)\setminus V|\ge\pi(2-R_0)^2\). Consequently
\[
               \max_{\mathcal C}m_\mathcal C\ \ge\
               \sum_\mathcal C m_\mathcal C^2\ \ge\
                    \frac{3(2-\sqrt{15}/4)^2}{28\pi}.
\]
The countable probability distribution has a largest atom; no global bound on its small atoms or a positive-length triple-support requirement follows.

**A two-orbit limitation.** For an irrational angular offset \(\phi/\pi\), all exact unit edges among the 36 points \(R^i e+R^j f\), \(0\le i,j<6\), with \(f/e=e^{i\phi}\), admit the explicit 3-coloring \(i+(j\bmod2)\pmod3\). The points are distinct: equality between different indices would compare two equal-length hexagon chords whose directions differ by a rational multiple of \(\pi\). A single nonzero coordinate difference is unit precisely for adjacent hexagon slots, which change the proposed color. For two nonzero coordinate differences their lengths \(a,b\) lie in \(\{1,\sqrt3,2\}\) and their argument difference is \(\pm\phi\) plus a multiple of \(\pi/6\). The unit condition prescribes its cosine to be \((1-a^2-b^2)/(2ab)\). The only values not corresponding to a rational multiple of \(\pi\) in this list are \(-5/6\) when \(a=b=\sqrt3\), and \(-7/8\) when \(a=b=2\). In the former case both indices change by \(\pm2\), changing \(i\bmod3\) but not \(j\) parity; in the latter both change by \(3\), changing \(j\) parity but not \(i\bmod3\). Thus a single irrational mismatch and its rotated grids cannot give a 4-chromatic motif among these sites alone.

## 4. Global graph stays connected after deletion of any one label

**Theorem.** For every label \(i\), the graph \(\mathcal G_{[k]\setminus\{i\}}\) of all other actual carriers in the saturated full-plane coloring is connected (and nonempty). No perimeter minimum is needed.

First note a pointwise source exclusion. At every fixed density-one point \(x\) of \(i\), a positive-density \(i\) sample at exact unit distance contradicts fixed-displacement nonconflict by translating both small balls. At every fixed genuine reduced point \(x\) of phase \(i\), a palette incidence of \(i\) at \(x+e\) would be either an interior point (impossible for the same reason) or a genuine reduced sample with one-sided normal parallel to \(e\), for angular-a.e. \(e\), by the all-center theorem. If the two inward half-plane normals are not opposite, the two rescaled half-planes have common positive-area directions in a unit disk. The reduced blowups imply a positive-area common set of small translations having identical label-\(i\) endpoints with the same exact fixed unit displacement, impossible. Thus only the two directions parallel to the fixed normal at \(x\) can contribute, an angular-null set. We conclude the complement \(S=[k]\setminus\{i\}\) is a full palette shell at all these density-one or reduced points. This uses every fixed unit direction, justified from weak avoidance by local \(L^1\) translation continuity.

For any actual \(i\) domain \(U\), assign its **host component** in \(\mathcal G_S\) by the full \(S\) shell of a center in \(U\). There is just one component by §3. It is independent of the center, because (1) identifies the one component at any two sufficiently close centers and a path in the connected open domain can be subdivided into close steps. For an actual carrier of a label other than \(i\), assign its own graph component.

At a genuine shared reduced interface point \(x\) between an actual \(i\) carrier \(U\) and an actual \(S\) carrier \(Q\), the shell at \(x\) is full \(S\) by source exclusion, and has the same component as that of a center in the **interior of \(U\)** chosen sufficiently near \(x\), by (1). Pick any good shell angle nonparallel to \(Q\)'s normal. Applying §1 with **source \(x\) on \(Q\)** and target its actual \(S\)-carrier shell closure links \(Q\) to the assigned host of \(U\). No membership in an \(S\) domain is assumed at the source \(x\) itself.

At a genuine shared reduced interface between two actual \(S\) carriers, use the shell centered at that interface point (not necessarily a full \(S\) shell). Sixty-degree Exclusion ensures some \(S\) incidence on positive angular measure, since an angular-a.e. singleton \(i\) is impossible. Choose such a good direction nonnormal to the two actual opposite normals. An actual \(S\) carrier at the shell sample links to **both** interface carriers by §1, so their assigned components agree. Same-label distinct actual carriers do not share positive-length reduced interface; in any event at arclength-a.e. point of the entire Jordan boundary union exactly two distinct labels have actual complementary reduced half-planes.

For each component \(\mathcal C\) of \(\mathcal G_S\), now take the union \(E_\mathcal C\) of **all** actual domain interiors assigned to it, including its host-assigned deleted-label domains. Its indicator is locally the \(L^1\) sum of the individual indicators. Local summability of their full boundary lengths gives its derivative as the absolutely convergent sum of their individual vector perimeter measures. At \(\mathcal H^1\)-almost every boundary point of this countable family, exactly two individual vectors occur, opposite, and the preceding interface argument assigns them to the same component. Thus they cancel in that component's derivative and none enter any other; there is no additional variation on the omitted null set. Each \(D\mathbf1_{E_\mathcal C}=0\) on the whole plane. A locally integrable function with zero distributional gradient on a connected region is a.e. constant; each nonempty graph component contains a positive-area domain and hence has indicator identically one a.e. Therefore there can be only one component.

The close-shell pointwise links use geometric unit edges, not an abstract identification of two carrier labels across a genuine nonunit interface. The argument for a host after deleting **two** labels does not follow: inside one deleted phase, the other deleted label may occur in its unit shell, so that shell need not be full for the remaining palette.
