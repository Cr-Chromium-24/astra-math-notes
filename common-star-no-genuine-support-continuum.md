# A common star forbids a continuum of genuine support contact

Let a weak proper planar coloring have finitely many hues and a dense union $O=\bigcup_i O_i$ of genuine pure opens, with closed genuine supports $F_i=\overline{O_i}$. Its unit equilateral triangle palettes lie almost everywhere in an allowed family $\mathcal M$. Write $L_i$ for the rooted link graph of that family. For a nonempty set of hues $S$ put
$$
J_S=\left(\bigcap_{i\in S}L_i\right)\big|_{[k]\setminus S}.
$$

**Theorem.** If $J_S$ is contained in a star, including the empty graph, then $\bigcap_{i\in S}F_i$ contains no nondegenerate compact continuum. For $S=\{i,j\}$, this strengthens the [old common-star direct-transition rule](three-complementary-palette-pairs.md#1-the-common-link-star-rule-in-a-weak-measurable-coloring): it forbids a genuine closed-support continuum even if actual direct transitions are absent. It supplies a new forbidden pair for the [protected local-list compatibility test](five-pair-243583-full-exclusion.md#1-general-compatibility-rule-for-a-protected-local-list). It does not identify essential supports of an arbitrary sample before normalization, or forbid individual closure contacts.

For planar six-colorings respecting an arbitrary allowed list, the [universal same-profile dense-open theorem](universal-profile-preserving-dense-open.md) supplies a sample to which this applies; no extra marked law has to survive that normalization. The result concerns that sample, not measurable supports of a nonmeasurable ordinary input.

## 1. True wheels on a common continuum

Suppose a nondegenerate compact continuum $C\subseteq\bigcap_{i\in S}F_i$ exists. Let $\kappa=\pi/3$, $u_t=e^{it}$, and write
$$
p_j(x,t)=x+u_{t+j\kappa},\qquad (x,t)\in C\times S^1,\quad j\in\mathbb Z/6.
$$
A pose is true when all six rim sites are in $O$. The true pose set is open dense in $C\times S^1$. Here is the geometric density fact in full. Every sufficiently small relative neighborhood of a point of a nontrivial compact continuum contains a nondegenerate compact subcontinuum of arbitrarily small diameter. Indeed, for a proper closed small ball about the point, the component of its intersection with $C$ through that point meets the sphere by boundary bumping. Equivalently, use nested compact $\varepsilon$-chain components of the closed intersection: each hits its relative boundary by connectedness of $C$, and their intersection is connected. Now choose such a small continuum in a given root box and an interior arc of the angle box. For some oriented secant $d\ne0$ of this small continuum, one of two nonparallel radius vectors $u$ strictly within the specified arc has $|u\cdot d|\ge c|d|$, with $c>0$ fixed by the two directions. The midpoint of the secant plus $u$ has distances respectively below and above one to its two endpoints, since the squared distances are $1+|d|^2/4\pm u\cdot d$. For a sufficiently small continuum these signs are strict, and the vectors to all its points remain inside the angular window in a neighborhood of the midpoint shift. Connectedness gives an exact unit distance to some continuum point at every point of this neighborhood. Thus the sum of the continuum and the prescribed open arc has interior, and meets $O$. This makes each of the six individual genuine preimages dense. Their finite intersection is dense.

At a true pose, no rim hue belongs to $S$: any true same-hue unit neighbor of $x\in F_i$ would persist under small translations taking $x$ into $O_i$, contradicting the unit law on genuine pairs. Each consecutive rim pair is an edge of **every** rooted link in $S$. For each $i\in S$, translate $x$ into $O_i$ and preserve the two true rim hues by their open margins. The resulting wholly true triangle has positive open pose margin, so its palette is allowed. The six rooted edges therefore belong to $J_S$.

An empty $J_S$ is already impossible on any true pose. Otherwise let $a$ be the common star center. Every true rim alternates the literal hue $a$ and hues different from $a$. This gives two disjoint open, nonempty subclasses $P_0,P_1$ of $C\times S^1$, according to the index parity of $a$. Both occur since a change of $t$ by $\kappa$ cyclically shifts the same true wheel.

## 2. Two exact cross-root transfers

Fix either parity class $P=P_b$, and an index $j$ with that parity. With $\sigma=\pm1$, for a nearby $y=x+\Delta\in C$ choose the angle $s=t+\delta_\sigma(\Delta,t)$ close to $t$ such that
$$
                   |p_{j+\sigma}(y,s)-p_j(x,t)|=1.
$$
These are smooth branches in $\Delta,t$, uniform for small $|\Delta|$, and give circle diffeomorphisms $t\mapsto t+\delta_\sigma(\Delta,t)$ at each fixed $\Delta$. In fact for $u=u_{t+j\kappa}$, $R_\sigma=R_{\sigma\kappa}$, and $w_\sigma=(R_\sigma-I)u$, the squared-distance derivative in the angle displacement at zero is $2w_\sigma\cdot iR_\sigma u=2\sin(\sigma\kappa)\ne0$. The implicit branches satisfy
$$
\delta_\sigma(\Delta,t)=-\frac{w_\sigma\cdot\Delta}{\sin(\sigma\kappa)}
                        +O(|\Delta|^2).
$$
Compactness of the angle circle makes the error uniform, and the derivative of the output angle with respect to $t$ is close to 1.

If source and target are both true and source has parity $P$, the target must also have that parity: opposite parity would put hue $a$ at both joined sites, since $j+\sigma$ has the opposite index parity from $j$. Note that this is an **ordinary cross-root unit edge**, not an edge in a same-root decorated rim graph.

Both transfers preserve $\overline P$ in the relative pose space. First start at a true $(x,t)\in P$ and take a small open interval of nearby angles still in $P$ at that fixed $x$. Vary the target $y$ in its relative $C$-neighborhood. The target map $(y,t')\mapsto(y,t'+\delta_\sigma(y-x,t'))$ is a homeomorphism onto an open piece of the target pose space (it is an angular diffeomorphism fiberwise with continuous inverse). Every true target in that open piece has parity $P$; density of true poses puts the entire piece in $\overline P$. Thus a single exact transfer of a true source lands in $\overline P$, whether or not the particular target is true. Next approximate any source in $\overline P$ by true sources with this parity while keeping its target center $y$ fixed. Continuity of the branches and closedness yield the same conclusion for the limiting transfer. All center separations are taken strictly within the small uniform branch range.

The two-step loops from $x$ to $y=x+\Delta$ and back to $x$, in sign orders $+,-$ and $-,+$, therefore preserve $\overline P$. Their final angle displacements are
$$
        \frac{u_{t+j\kappa}\cdot\Delta}{\sin\kappa}+O(|\Delta|^2),
        \qquad
       -\frac{u_{t+j\kappa}\cdot\Delta}{\sin\kappa}+O(|\Delta|^2).
$$
Indeed the two first-order differences are opposite, because $w_++w_-=(2\cos\kappa-2)u=-u$, and evaluating the second increment at the first perturbed angle alters the first-order expression only by $O(|\Delta|^2)$.

## 3. No boundary between the two true parity classes

Take any $(x,t)\in\overline P$. Choose a tiny continuum $C'\subseteq C\cap\overline B(x,r)$ through $x$ and a point $y_0$ at distance $r$, using the boundary-bumping argument in §1. Among the three eligible indices $j$ in parity $P$, choose one with
$|u_{t+j\kappa}\cdot(y_0-x)|\ge r/2$; their directions are spaced by $120^\circ$. For sufficiently small $r$, the two loop displacements for $y=y_0$ have strict opposite signs. As $y$ varies in the **same connected $C'$**, the two displacements are continuous and both vanish at $y=x$. Their images therefore contain a nonempty angular interval on either side of zero. The entire resulting open angle interval at $x$ lies in $\overline P$.

Single transfers of this angle interval from $x$ to all sufficiently nearby $z\in C$ cover one fixed smaller angle interval about $t$, since the maps vary continuously from the identity and are angular diffeomorphisms. These transfers preserve $\overline P$, so a full relative product neighborhood of $(x,t)$ lies in $\overline P$. Hence $\overline P$ is open as well as closed. But $C\times S^1$ is connected, and the other nonempty open genuine parity class is disjoint from $\overline P$, a contradiction.

The crucial feature is the **singleton** bipartition side of a star. A general bipartite common link with two hues per side does not give a repeated literal on the tested cross-root edge, so this proof does not extend to it automatically.

---

AI-assisted working note, independently checked within the project and not peer reviewed. The unrestricted six-versus-seven question remains open; see the [Hadwiger–Nelson background and five-color lower bound](https://github.com/openai/math/blob/main/lean/docs/158.md).
