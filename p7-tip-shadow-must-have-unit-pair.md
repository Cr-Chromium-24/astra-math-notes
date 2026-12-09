# An antipodal guard wheel is forced in P7

AI-assisted working manuscript, independently cross-checked but not peer reviewed. In any hypothetical **full-plane weak P7**
coloring, use the two open guard phases \(O_3,O_4\) and the open
\(T=\{1,2\}\)-only tip shadow \(W\), whose connected components are
monochromatic by [the tip purity theorem](p7-tip-components-pure.md).
An actual open 34 unit edge with opposite fine T labels on its two
equilateral tips is called a *different-roof hinge*. The fine labels
of tips are well-defined pointwise as the a.e. label of their
respective open \(W\) components.


**Main result (§7).** In any hypothetical weak P7 coloring, the centers
of the following seven-site pattern form an open dense subset of each
open guard phase. The two antipodal points of a unit regular hexagon are
in the opposite open guard phase. The four remaining vertices belong to
fine tip regions and have labels 1 and 2, alternating in order among those
four vertices. In particular each wheel contains two actual unit edges
with both endpoints open tip sites.

The motivating question is whether the Euclidean plane needs six or seven colors; see the [OpenAI five-color obstruction and transfer theorem](https://github.com/openai/math/blob/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/introduction.tex). The P7 hypothesis is the weak measurable full-plane six-coloring
condition with triangle palette
`123 124 125 126 134 136 145 156 234 235 246 256 356 456`.
The weak law forbids monochromatic unit edges and other triangle
palettes at almost every translated and rotated pose. Its open guards
and tip representatives are established in
[p7-open-guard-phases.md](p7-open-guard-phases.md) and
[p7-fine-opening-double-shadow.md](p7-fine-opening-double-shadow.md).
The result neither excludes P7 nor applies by itself to every proper
six-coloring of the plane.

**Intermediate theorem.** A different-roof hinge forces a genuine unit pair in
\(W\). Equivalently, if \(W\) is unit-free, every actual 34 hinge
has equal fine roofs. Unlike the angular count by itself, the
argument eliminates both finite and infinite different-roof paths.
Sections 5–6 eliminate the unit-free branch altogether: every
hypothetical weak P7 coloring must have a true unit pair in \(W\).
This still does not rule out P7.

Assume throughout the proof that \(W\) has no unit pair.

## 1. Six-angle rule; the missing slots are actual exterior colors

Take \(x\in O_g\) as one endpoint, the other at \(x+u\in O_h\)
(\(\{g,h\}=\{3,4\}\)), and put \(R=R_{\pi/3}\) and
\(s_k=x+R^ku\) for \(k\) modulo six. For almost every rigid pose
of this fixed motif, every site is a density-one phase representative
and all exact triangles obey P7. The statements are also true for a.e.
common translation at each fixed orientation: exact finite poses
on phase-density-one sites obey P7 by the fixed-orientation
weak pose law and local translation continuity. On the open guard
and tip regions we always use their actual representatives.

The same guard \(g\) cannot occur at any shell slot (open-to-support
fixed unit exclusion). Label \(h\) at slot \(0\) also prohibits \(h\)
at slots \(1,5\) by propriety. If slot \(3\) had \(h\), both
\(s_1\) (a tip of \(xs_0\)) and \(s_2\) (a tip of \(xs_3\))
would lie in \(W\), an actual unit pair. Thus all \(h\) slots belong to
\(\{0,2,4\}\). Each actual \(h\) slot has both adjacent tips in \(W\).
If two adjacent shell sites use the residual labels \(S=\{1,2,5,6\}\),
their unit edge with apex \(x\) flips the first S-bit for \(g=3\)
or the second for \(g=4\), using the fine bits
\(1=00,2=11,5=01,6=10\). This follows directly from the two
pruned guard links. Either bit distinguishes the two T labels.

Now suppose the hinge \(xs_0\) has different-roof labels
\(a\ne b\) at \(s_1,s_5\). If neither \(s_2\) nor \(s_4\) has
\(h\), the four-edge residual path \(s_1s_2s_3s_4s_5\) flips the
same bit four times, contradiction. If only \(s_2\) has \(h\),
the two-edge residual path \(s_3s_4s_5\) makes \(s_3\) and
\(s_5\) the same fine T label, so \(xs_2\) has different
roofs and \(xs_4\) is not a hinge. If only \(s_4\) has \(h\),
the symmetric assertion holds. If both occur, \(s_3\) has
one of the two T labels and exactly one of \(xs_2,xs_4\)
has different roofs. In all cases there is exactly one continuation.
It uses \(s_2\) when \(s_3\) has label \(b\), and \(s_4\) when
\(s_3\) has label \(a\). The argument uses the true residual colors
on the missing slots, so is not a condition on partial guard patches.

## 2. The discrete continuation is locally constant and pointwise

The initial exact hinge \((x,u)\) is in an open set of poses having
the same guard status and the same distinct roof labels \((a,b)\);
fix such a small neighborhood. Suppose generic neighboring poses
with both continuation choices approach the same actual center pose
\((x,u)\). Their selected guard sites \(z_{2,n}\), \(z_{4,n}\)
tend to \(s_2,s_4\), and their third roof points \(w_{2,n}\),
\(w_{4,n}\) both tend to \(s_3\). By §1 these two third roof families
lie respectively in fine-\(b\) and fine-\(a\) components of \(W\).
The two unit circles centered at \(z_{2,n},z_{4,n}\) have a common
intersection \(w_n\to s_3\), on the branch through \(s_3\);
it is nondegenerate because the limiting centers are at distance
\(\sqrt3\). Choose the short arc on each circle joining its third
roof to \(w_n\). Each point along either arc has the corresponding
guard source \(z_{2,n}\) or \(z_{4,n}\) in \(O_h\), and an
equilateral apex close to \(x\) in \(O_g\), by continuous
dependence and openness of \(O_g\). Thus both short arcs are in
\(W\). Their common endpoint \(w_n\) puts both third roofs in
one connected \(W\) component, contradiction to their labels.

There is therefore a single generic continuation choice in some
neighborhood of every actual different-roof hinge. It also holds at
the hinge itself: keep its direction \(u\) fixed and vary \(x\)
in the small open neighborhood. For almost every such translation
the selected candidate \(x+R^2u\) or \(x+R^4u\) is phase \(h\).
The maximal open representative \(O_h\) consequently contains the
center candidate. This gives an actual hinge through it. The third
roof now lies in \(W\) at the center pose and retains its nearby
generic fine label by its open pure \(W\) component. Hence the
same selected hinge has different roofs there and is the unique
continuation. This proves genuine pointwise local constancy, not only
an almost-everywhere parity path.

## 3. Uniform return neighborhood and the angular contradiction

Fix an actual different-roof hinge with \(g\)-root
\(x\in O_g\), \(h\)-endpoint \(y\in O_h\), and the unique
continuation \(z\in O_h\) given by §2. Here \(z\) and \(y\)
are at distance \(\sqrt3\); put \(e=z-y\).
The continuation at the same root \(x\) for the different-roof
hinge \(xz\) is \(y\), by uniqueness and the geometric
\(\pm120^\circ\) alternatives.

The following motions can all be made independently within a
fixed sufficiently small angular interval whenever \(x\) is in
a fixed ball deeply inside \(O_g\). If \(g\) moves along a small
arc of the unit circle about a fixed actual \(h\)-endpoint,
the hinge stays actual. Both tip trajectories are continuous in
the open \(W\) and retain their distinct fine labels; hence the
hinge remains different-roof throughout. The continuation choice
from §2 is constant along this path, so the other \(h\)-endpoint
moves by the same rotation about the fixed \(h\)-endpoint.

First keep \(z\) fixed and rotate \(x\) about it by \(\beta_1\).
The returned \(h\)-point is \(y_1=y+(I-R_{\beta_1})e\), and
its continuation vector back to \(z\) is \(R_{\beta_1}e\).
Next keep \(y_1\) fixed and rotate the new \(x\) about it by
a fixed sufficiently small nonzero angle \(\alpha\), moving the
other \(h\)-point to
\(z_1=y_1+R_{\alpha+\beta_1}e\).
Finally keep \(z_1\) fixed and rotate the current \(x\) about
it by \(\beta_2\). The final returned \(h\)-point is
\[
 y_2=y+(I-R_{\beta_1})e
             +(I-R_{\beta_2})R_{\alpha+\beta_1}e .
\]
All these moving \(g\)-points stay within distance
\(|\beta_1|+|\alpha|+|\beta_2|\) of the original \(x\), since
each step rotates about an \(h\)-point at unit distance. Thus the
entire construction uses uniform angular windows depending only
on the interior pure-\(g\) ball, not on the orientation of \(e\)
or on the size of either open \(h\) patch.

At \((\beta_1,\beta_2)=(0,0)\) the returned point is \(y\),
and the two derivatives are \(-Je\) and \(-JR_\alpha e\),
linearly independent. The inverse function theorem makes the
returned points cover an open disk about \(y\), all actually
in \(O_h\). The disk radius can be chosen uniformly for all
initial different-roof hinges at a fixed \(x\): \(|e|=\sqrt3\)
and the return formula is rotation equivariant, so it suffices
to use one reference orientation of \(e\) and the fixed angular
windows already chosen. The \(\beta\)-motions are actual
continuous paths of hinges throughout; no weak law at singular
pose families is being invoked here, since §2 established
pointwise continuation first.

Now fix \(x\in O_g\) and consider the set of unit directions
\(u\) for which \(x,x+u\) is a different-roof hinge. It is
open, by both open guard and fine-tip statuses. It is also
closed: along a sequence of these directions, the \(h\)-endpoints
have a common positive radius of pure open \(h\) balls from
the return construction. Thus their limit is in \(O_h\).
Both limit tips are genuine open \(W\) sites and keep the
different labels by local constancy on \(W\) components.
Hence if the direction set is nonempty it is all of \(S^1\).
This is impossible because two shell sites at \(60^\circ\)
separation would be an actual same-\(h\) open unit pair.
Therefore no actual different-roof hinge exists when \(W\)
is unit-free, as claimed.

No finite-loop or periodicity hypothesis was used. One-way
honeycomb continuation alone would only constrain different-roof
paths; the uniform two-return step is what eliminates the
finite loops as well. Equal-roof hinges, or the existence of
edges in \(W\) but no odd W cycle, remain compatible with the
present argument.

## 4. Full six-slot parity across the omitted guard slots

Under the same unit-free assumption, at any open guard \(g\)
root and any pose-generic six-angle orbit, the actual S-bit
values agree with an alternating bit assignment to all six
angular slots. Indeed either the opposite guard \(h\) does not
occur, in which case six ordinary guarded S edges give the
alternation, or its slots all have one parity by §1. Consecutive
S slots flip the bit. Across each missing \(h\) slot the two
adjacent S sites are the two actual W roofs of a 34 hinge;
the theorem makes their T labels equal and thus gives the
required parity relation across that two-edge gap.
These relations propagate consistently around the six slots.

Consequently S sites at distance \(\sqrt3\) on a unit circle
about an open guard \(g\) agree in the bit corresponding to \(g\).
S sites at distance \(2\) with an open guard midpoint disagree
in that bit. In particular this is an equality or inequality
of fine labels, respectively, if both sites are in \(W\).
The assertion also applies to a specified exact pair of phase
density-one S sites: choose a common small translation keeping
the open guard root and both labels while making all auxiliary
slots generic. This is an additional conditional constraint on the
actual exterior coloring, not a new exclusion.

## 5. Opposite support gaps shrink to 60 degrees, with a forced ghost hexad

Still assume \(W\) unit-free. Let
\(S^\circ=\mathbb R^2\setminus(H_3\cup H_4)\), an open residual-only
region. On \(S^\circ\cap(O_g+S^1)\) the \(g\)-bit is pointwise
locally constant (constant a.e. on a ball about each point).
Indeed pick \(y\) in that region and an open \(g\) unit witness
\(x\). Rotate \(x\) a little about the fixed \(y\), denoting the
adjacent open guard origins by \(x_\alpha\). The five companion arcs
\[
            z_k(\alpha)=x_\alpha+R^k(y-x_\alpha)
                   =y+(I-R^k)(x_\alpha-y),\qquad 1\le k\le5
\]
avoid \(H_g\), by exact unit exclusion from an open \(g\) site.
At least one point on these arcs also avoids \(H_h\).
Otherwise both the \(k=1\) and \(k=2\) arcs belong to \(H_h\);
fix \(z_1(0)\) in the former. The latter crosses its unit circle
transversely at \(z_2(0)\), since \(y,z_1(0),z_2(0)\)
are distinct noncollinear sites of the same original unit circle
and the companion arc rotates about \(y\). That creates strict
near/far witnesses within a connected subset of \(H_h\), putting
\(z_1(0)\) in its open same-guard straddle region, which
cannot meet \(H_h\).

We have thus found a companion point \(z\in S^\circ\) for \(y\),
with both sites in open residual neighborhoods. Their distance
is \(1,\sqrt3\), or \(2\) and §4 supplies a fixed equality or
inequality of their \(g\)-bits for that exact geometric relation.
For nearby pairs of the same distance keep the original
guard-center branch: it is a continuous function of the pair
(one of their two common unit centers, or their midpoint at
distance \(2\)), and stays in the open guard. The two open
residual neighborhoods allow two nearby nonparallel directions
from \(y\) to its partner at the prescribed distance. The
four-step double-backtrack with two independently varying
return angles, as in the open-root arc veto, therefore gives
independent nearby endpoints with equal \(g\)-bit almost
everywhere. Each edge law holds for a.e. path pose by varying
the common translation, or the fixed-phase-density formulation
of §4. This proves local constancy on the stated open region.

If some open guard root had an open angular arc of width
\(>\pi/3\) free of the opposite support, that arc lies entirely
in \(S^\circ\cap(O_g+S^1)\). Its \(g\)-bit would be locally
constant along the connected arc by the previous paragraph.
An internal unit chord about the same guard requires opposite
bits, contradiction (perturb the chord and guard together
within the open local neighborhoods). Thus the maximum
opposite-support angular gap is at most \(\pi/3\) at every
actual open guard root. This conclusion is about support gaps,
not the angular area of actual opposite labels.

A second consequence is that **every open \(g\) point is the
center of a regular unit hexagon in the ghost boundary of
\(H_h\)**. Let \(E\) be the open angular complement of \(H_h\)
on the root's unit circle (the whole circle avoids \(H_g\)).
On the open union \(\bigcup_{k=0}^5 R^{-k}E\), define the bit
of a starting angle to be the locally constant S-bit at any
rotated angle in \(E\), adjusted by the parity of that rotation.
Section 4 ensures this is well-defined on overlaps: exact
S-open endpoint neighborhoods permit a generic perturbation
retaining both locally fixed bits. It is locally constant by
the first paragraph, and toggles under \(R\).
If its domain were the whole circle this would contradict
connectedness. Thus some angle has all six orbit sites in
\(H_h\). None is in \(O_h\) since the orbit includes two
neighbors at unit distance, and an exact unit pair from an
open \(h\) point to \(H_h\) is forbidden. In fact none is
in \(\operatorname{int}H_h\) either: any fixed unit support
partner has nearby actual \(O_h\) points whose unit circles
would then meet this interior neighborhood. Thus all six
sites lie on \(\partial H_h\).

This ghost-hexad condition and 60-degree support net are
necessary for the unit-free branch. We do not claim to have
ruled out such ghost hexads in arbitrary guard supports.

## 6. The ghost-hexad condition contradicts connected pose geometry

We first record an elementary rigidity lemma about support of
an open unit-free set \(O\). Put \(H=\overline O\).
An open point of \(O\) cannot have a unit neighbor in \(H\):
approximate the support neighbor by open points and radially
adjust the initial point inside its open neighborhood.
Thus the open strict unit-straddle set of any connected
\(C\subseteq H\) is disjoint from \(H\), because an exact unit
distance occurs on \(C\) at every strictly straddled target.

For any two connected subsets \(C,D\subseteq H\), their cross
distances are all \(\le1\) or all \(\ge1\). Indeed for each
\(y\in D\) absence of straddle puts it in one of the two
closed alternatives relative to \(C\). If both strict alternatives
occur, connectedness gives a point \(y_0\) satisfying both,
so \(C\subset S(y_0,1)\). For nonsingleton \(C\), choose its
point outside the two unit circles corresponding to a strict
near and a strict far choice in \(D\), since each such circle
cuts \(S(y_0,1)\) in at most two points and connected
nonsingleton \(C\) is infinite. That point would strictly
straddle \(D\), impossible. For singleton \(C\) the same
conclusion is just absence of straddle for \(D\) at that point.
This is the same-support part of the convex-envelope geometry.

**Hexad rigidity.** A connected family of ordered regular
unit hexagon poses whose vertices all belong to \(H\) has
constant ordered vertex tuple. Let \(C_j\subset H\) be the
image of the \(j\)th vertex in a connected family. Each is
connected, so for every adjacent pair \(C_j,C_{j+1}\) fix its
near or far sign as above. Take two poses with corresponding
vertex displacements \(\delta_j\), let
\(\Delta=\max_j|\delta_j|\), and let \(e_j\) be the \(j\)th
directed unit edge in the first pose. If their orientations
differ by \(\alpha\), then
\[
 \delta_{j+1}-\delta_j=(R_\alpha-I)e_j,\qquad
 e_j\cdot(\delta_{j+1}-\delta_j)=\cos\alpha-1.
\]
Here \(c=1-\cos\alpha\le2\Delta^2\), since
\(2(1-\cos\alpha)=|(R_\alpha-I)e_j|^2\le4\Delta^2\).
The two cross squared-distance differences
\[
 2e_j\cdot\delta_{j+1}+|\delta_{j+1}|^2,\qquad
 -2e_j\cdot\delta_j+|\delta_j|^2
\]
have the same prescribed weak sign. Writing
\(a=e_j\cdot\delta_j\), \(b=e_j\cdot\delta_{j+1}=a-c\),
the near sign gives \(0\le a\le c\) and \(-c\le b\le0\).
The far sign gives \(-\Delta^2/2\le b\le a\le\Delta^2/2\).
In either case both absolute projections are at most
\(2\Delta^2\). Each vertex has two incident edge directions
at angle \(60^\circ\) as oriented around the hexagon. The
sum of their squared projections of a vector is at least
half its squared norm. Consequently
\(|\delta_j|\le4\Delta^2\) for all \(j\), so
\(\Delta=0\) or \(\Delta\ge1/4\).
The connected image in ordered vertex space is uniformly discrete
and therefore constant. In an angle interval of length \(<2\pi\),
the center and angle are uniquely determined by the ordered vertices,
so the pose family is a singleton there.

Now apply §5. Choose one actual guard hinge with root \(x_0\in O_g\),
which exists by the positive-pose 34 incidence, and choose a shell
direction \(t_0\) with an S-open site (e.g. a tip on this hinge).
In a small pose rectangle
\[
      x=x_0+s v,\quad |s|\le r,\quad t_0\le t\le t_0+\pi/3
\]
for a fixed unit \(v\), all centers remain in \(O_g\). By decreasing
\(r>0\), both horizontal sides of the rectangle lie in the
open domain of the bit rule from §5, with constant and opposite
bits. The bit rule is locally constant on this domain **in the
two pose variables**: choose an S-open companion slot, where local
\(g\)-bit purity holds in space, and use continuity of that slot’s
position. Let \(B\) be the compact complement of this bit domain
inside the rectangle. It consists of the poses with all six
vertices in \(H_h\), and it misses the top and bottom. No path
in the rectangle from bottom to top can avoid \(B\), because
its continuous locally constant bit would have opposite endpoint
values.

We give the elementary planar grid separation argument. Subdivide
the rectangle into successively finer rectangular cells. Mark
a cell if its closure meets \(B\). A bottom-to-top 4-neighbor
chain of unmarked cells would give a path avoiding \(B\), so
there is none. The 4/8 grid dual gives an 8-neighbor marked
chain left-to-right. Explicitly attach one accessible ghost
row below the rectangle; call an unmarked cell accessible if
reachable from it through 4-neighbor unmarked cells. No top
cell is accessible, and place an inaccessible ghost row above.
The interface of grid edges between accessible and inaccessible
cells has even degree at interior grid vertices. On each vertical
side it has an odd number of endpoints, as the bordering cell
status changes from the accessible bottom ghost row to the
inaccessible top ghost row. Therefore some interface component
connects the two sides. Each interface edge borders a marked
cell on its inaccessible side: any neighboring unmarked cell
would itself be accessible. The marked cells along that
interface path touch successively at least at corners and
give the asserted chain. The chain unions are compact connected,
meet both sides, and lie within one cell diameter of \(B\).
By compactness in Hausdorff distance a subsequence converges
to a compact connected subset of \(B\) meeting both sides.
In particular this subset contains more than one pose.

Take \(H=H_h\), the closed support of the unit-free open
fine phase \(O_h\), in the hexad rigidity lemma. All six vertices
of the connected pose subset just constructed belong to \(H_h\)
by definition of \(B\). This contradicts rigidity. Therefore the
assumption that \(W\) is unit-free is impossible. The resulting
pair is a genuine pair of open tip sites, so its fine labels
are opposite and the relation persists in positive-pose measure.
It does not establish an odd unit cycle in \(W\), nor exclude
arbitrary P7.

## 7. Strengthening: a forced antipodal different-roof wheel

**Stronger theorem.** Every hypothetical weak P7 coloring has
a genuine seven-site wheel with center \(x\) in one open guard
\(O_g\), the two antipodal sites \(x+u,x-u\) in the other open
guard \(O_h\), and the four remaining unit-circle sites in
\(W\) with respective fine labels
\[
 (s_1,s_2,s_4,s_5)=(a,b,a,b),\qquad \{a,b\}=\{1,2\}.
\]
In particular the two antipodal 34 hinges are both different-roof
hinges, the two peripheral T unit edges have opposite fine labels,
and the two T antipodal pairs at distance 2 have the same fine
label along each pair. The pose has a strict open neighborhood
of realizations. This strengthens existence of a unit edge in \(W\)
and requires no assumption on unit pairs in \(W\).

**First, the all-equal-roof alternative is impossible.**
Suppose for contradiction that every actual open 34 hinge
has equal fine roofs. Sections 4–6 then apply without the
unit-free-\(W\) hypothesis. Here are the dependency checks.

* Section 4 only needs that opposite-guard slots \(h\)
  cannot be consecutive: this is just properness, and holds
  even if there are antipodal \(h\) slots. Across any omitted
  \(h\) slot its two T-roof sites have equal fine labels by
  the all-equal hypothesis; this bridges that two-step gap
  with the required parity. All consecutive S slots have
  the ordinary guarded S-bit inequality. Thus the full
  six-slot bit rule and its specified density-one-pair
  consequences remain valid.
* In §5 the impossibility of placing both full companion
  arcs into \(H_h\) uses only that the closed support of an
  open \(h\) phase misses its same-support strict straddle
  set, an unconditional unit independence consequence.
  The four-return use of the bit law from §4, its local
  S-open domain, and the resulting separator are otherwise
  unchanged.
* In §6 both the connected-hexad rigidity and the pose
  separator contradiction use \(H_h\), not \(\overline W\).
  That is the support of the single open fine guard, and
  hence the required independence is unconditional.

This proves the existence of some actual different-roof hinge.

**Second, they cannot all lack an antipodal continuation.**
Assume no open guard root has two different-roof hinges to
antipodal opposite open guards. On a generic six-angle orbit
about an actual different-roof hinge \(xs_0\), its roofs
\(s_1,s_5\) have different T labels, say \(a,b\).
If the antipodal site \(s_3\) is an actual opposite guard,
then \(s_2,s_4\) are genuine W roofs of \(xs_3\).
The two actual unit edges \(s_1s_2,s_4s_5\) force fine
labels \(b,a\) at \(s_2,s_4\), respectively. Thus \(xs_3\)
is itself different-roof, precisely the allegedly absent
antipodal continuation. Hence slot 3 cannot have \(h\) on
any of the generic orbits used in §1.

This is the only use of the unit-free-\(W\) assumption in
§§1–3: it there excluded an opposite guard at slot 3.
That exclusion has now been derived instead from the
absence of an antipodal pair of different-roof hinges.
The missing-slot bit argument, transverse-arc proof of
pointwise locally constant continuation through slot 2 or 4,
and uniform two-return argument then apply without change.
They eliminate **all** actual different-roof hinges, against
their already-proved existence. Therefore the antipodal
wheel occurs. Openness of both guard phases and fine
\(W\) components gives its positive-pose robustness.
No all-P7 exclusion follows here.


### Localization of the wheel

Fix either guard \(g\). Suppose a nonempty open ball contained in
\(O_g\) contains no wheel center. All uses of the center in the
continuation and return proof are local: near any starting hinge
root in the ball, the small pose perturbations, common
translations, and rotations of that root can be chosen within the ball.
The second reduction above therefore eliminates all different-roof
hinges rooted in the ball. For the first reduction, choose a root in the
ball and a direction outside \(H_h\). Such a direction exists since the
whole unit circle is connected of diameter two, whereas connected
subsets of \(H_h\) have diameter at most one by the same-support
no-straddle property. Perform the equal-roof parity and bit arguments
with all guard roots in the ball and take the pose rectangle of §6 in
that ball. The same separator and rigidity contradiction follows.
Consequently every open ball in \(O_g\) contains a wheel center.
Wheel centers are open because the seven conditions concern open
guard or open fine tip phases. This proves the open-dense claim
for each guard, without a lower bound on the sizes of the open patches.
