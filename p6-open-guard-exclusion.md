# An open 4-phase and a one-guard slice exclude profile P6

AI-assisted working manuscript, independently cross-checked but not peer reviewed. There is no weak proper
measurable six-coloring whose actual unit-triangle palettes
are contained in the completed P6 list
\[
 123,\ 124,\ 125,\ 126,\ 134,\ 135,\ 136,\ 146,\ 156,\
 234,\ 236,\ 256,\ 356,\ 456 .
\]
This eliminates only that allowed-list class. Ordinary P6
is also excluded using the established
[palette-preserving transfer](universal-six-palette-transfer.md).
The proof is specific to P6 and does not assert the lower bound
seven for unrestricted colorings.

## 1. Priority normalization and exact shell conventions

Use the [monotone profile-preserving priority](profile-preserving-monotone-priority.md) with
\(1\prec6\prec4\) and \(3,5\prec2\), for instance
\(1\prec6\prec4\prec3\prec5\prec2\). At almost every site \(y\)
the selected label is the earliest among its single-site
candidates \(\mathcal C(y)\). A name \(j\) is a single-site
candidate if replacing the label at \(y\) by \(j\) in its
exact rooted angular triangle tests introduces no forbidden
palette except on an angular null set. This normalization
preserves the allowed list and weak properness. We do not
claim that arbitrary unnormalized P6 phases already have
the openness below.

By the [fractional common-link candidate test](fractional-common-links.md), the only possible
candidate overlaps of two names are
\[
                16,\ 23,\ 25,\ 35,\ 46 .
\]
The applicability to candidates is the exact-candidate
argument: if two candidates coexisted on a positive area
patch, choose a positive-area piece of diameter below one
and rapidly alternate the two choices there; every tested
triangle changes at most one site. Its weak limit would
produce precisely that candidate overlap, requiring the
common-triangle test. It follows that a candidate set lies
in one of the two macro groups \(\{1,4,6\}\), \(\{2,3,5\}\).
The [exact-shell admissibility bridge](profile-priority-exact-shell-bridge.md) places
all maximal angular palette labels in \(\mathcal C(y)\) at
angular-a.e. sample \(y\) of a typical root. Thus, in any
weak-* trace from typical centers approaching a fixed such
root, the limiting possible labels at the sampled site lie
within the macro of its actual label. Moreover an actual
site of label 2 or 4 on that shell has singleton maximal
palette: its only possible alternatives in the table have
earlier priority and hence are not candidates at that site.

We work with a fixed planar conull set of roots which has
these shell-genericity conclusions, angular-a.e. weak pose
legality for rooted triangles and unit-neighbor edges, and
typical angular samples for all finitely many planar conull
properties needed below. Restricting further by Fubini for
the open tip regions constructed below is harmless.
Whenever all limiting shell traces restrict a fixed measurable
angular set to the same singleton labels, the corresponding
indicator converges strongly in angular \(L^1\) on that set:
every subsequence admits a weak-* further subsequence, and
a limit equal to an indicator gives \(L^1\) convergence by
testing against its zero and one sets.

## 2. An open 24-tip region and the open 4-phase

At a typical center \(z\) let \(F_{24}(z)\) be the angular
mass of its equilateral periphery pairs with unordered
labels \(\{2,4\}\). If this is positive, select an ordered
witness family of positive mass. Both corresponding sites
of each angular pair have singleton maximal palettes by §1.
Under approaching typical centers both indicators converge
to one on the two respective angular parts of this family,
including the fixed \(60^\circ\) shift of the second slot.
The product therefore still has positive mass at all
sufficiently nearby typical centers. Every such center has
label in \(N(24)=\{1,3\}\), where \(N(ij)\) denotes the
possible apex labels of a unit edge with labels \(i,j\).
Let \(W_{24}\) be the union of these open balls about
positive-score typical centers. It is a.e. \(\{1,3\}\)-only,
by a countable subcover. At pose-a.e. occurrence of 124 or
234 its \(\{1,3\}\) tip lies in \(W_{24}\), by reanchoring
the pose to that tip and the fact \(F_{24}>0\) vanishes
a.e. outside \(W_{24}\).

On any measurable family of directions for which shell sites
are a fixed positive distance inside \(W_{24}\), the fine
labels 1 and 3 are strongly angular-continuous along
approaching typical centers. Indeed all nearby traces there
use only \(\{1,3\}\), and each limiting maximal palette
lies in the actual macro group of its exact sample. The
two possible names belong to different macros; hence an
actual 1 (resp. 3) site can only have 1 (resp. 3) in the
restricted limiting trace. The singleton observation of
§1 gives the stated strong convergence. This does not
assert strong fine continuity outside this open host.

The link at 4 consists of the triangle on 1,2,3 and the
tail \(1\!-\!6\!-\!5\):
\[
                         L_4=\{12,13,16,23,56\}.
\]
At almost every actual 4 root, each of 124 and 234 has
positive angular mass separately. Otherwise mark a
positive-area subset of actual 4 roots on which one
of those edge types is absent angular-a.e. Removing
either edge from \(L_4\) gives a bipartite link; this
contradicts the [marked density-root odd-link theorem](density-root-odd-triangle-links.md), which applies to
any such positive-area root mark. Choose typical roots
where the \(\{1,3\}\) peripheral tips of these two
families lie in \(W_{24}\) for a.e. witness, by the
reanchoring already proved. In each family retain a
positive-measure ordered subset where the tip lies a
fixed positive distance inside \(W_{24}\), using its
countable exhaustion by interior distances. On approaching
typical centers these tip labels persist by the preceding
hard fine traces, and the actual 2 peripheral label
persists by its singleton support. Thus nearby typical
centers still have positive angular families of both 12 and
23 peripheral pairs. Their actual label must lie in
\[
             N(12)\cap N(23)
             = \{3,4,5,6\}\cap\{1,4,6\}
             = \{4,6\}.
\]

At a.e. actual 4 root \(x\), label 6 is earlier in priority
and is therefore not a candidate. There must be positive
angular mass of triangles broken if \(x\) changes to 6.
The edges 12,13,23 of \(L_4\) all allow apex 6;
only 16 and 56 break, because they repeat 6.
Consequently such an \(x\) has a positive angular mass of
actual 6 neighbors.

At angular-a.e. such 6 neighbor \(y\) of a.e. actual 4
root \(x\), the maximal palette at \(y\) is singleton 6
in the rooted shell. The candidate table allows only
1 or 4 as its possible other name. The earlier label
1 is excluded at an actual 6 site by priority. To
exclude 4, note that for a.e. \(y\) with
\(4\in\mathcal C(y)\), angular-a.e. unit neighbor of \(y\)
does **not** have actual label 4: whenever one did, its
completion to an equilateral triangle would make the candidate
4 repeat. Reanchor \((y,u)\) at that unit neighbor
\(x=y+u\) and apply Fubini. For a.e. actual 4 root \(x\),
angular-a.e. paired \(y\) cannot have candidate 4.
Now exact-shell admissibility gives the stated singleton.

The positive angular mass of these actual 6 neighbors
therefore persists along all sufficiently nearby typical
centers, by §1. Their actual root label cannot be 6 by
unit propriety on their shell. Combined with the
\(\{4,6\}\) restriction above, it is 4. Thus a.e.
actual 4 site belongs to an a.e. pure open ball. Taking
their union gives an open representative \(O_4\) equal
to phase 4 modulo null sets. We may take the maximal
such representative. It is nonempty by the established
weak no-five theorem (otherwise phase 4 can be dropped).

## 3. The open guard shadow removes the only active cut

Put \(U_4=O_4+S^1\), an open region. Write \(\Lambda_{ij}\)
for the direct transition locus. We use the primary common
avoiding trace at a \(\Lambda_{ij}\)-root: the two limiting
root-label shell samplings have identical angular single-site
marginals, they avoid \(i,j\), and their respective adjacent
pair laws are supported on the two pruned links.
In particular, at angles where one marginal is singleton,
pairing it with any label in the adjacent marginal support
must be a common pruned-link edge. This is the same
common-trace singleton principle used in
[the common-star theorem](three-complementary-palette-pairs.md).

In P6 the common pruned link for \(1,6\) is the triangle
on \(2,3,5\) plus isolated 4. If \(x\in U_4\), its exact
unit circle contains an open angular arc sampling a fixed
open ball of pure 4 (shrink to a compact positive-width
subarc). Every defining nearby typical angular sample has
4 a.e. on this subarc for all sufficiently close samplings.
Hence if \(x\in\Lambda_{16}\), the common avoiding trace
is singleton 4 on almost all of this subarc. At an adjacent
slot it has a nonempty residual support and gives a common
edge incident to 4, impossible. This uses the actual open
ball rather than any assertion of generic exact traces at
this possibly exceptional center. Thus
\[
                              \Lambda_{16}\cap U_4=\varnothing.
\]

For the other relevant pairs,
\[
 C_{26}=\{13,14,15\},\qquad
 C_{36}=\{12,14,15\},\qquad
 C_{56}=\{12,13\}
\]
are stars, so their transition loci are locally finite.
At a.e. actual open 4 root we can apply the
[one-guard angular slice](guarded-transition-cuts.md#1-direct-transitions-and-exact-single-guard-slices)
locally to the bit \(1_{A_6}\). For completeness, test its
angular distributional derivative on compact pose sets with
\(w\in O_4\) and \(w+u_t\) outside the three star loci.
Their spatial images are compact in \(U_4\), so also avoid
\(\Lambda_{16}\). At both endpoints of a fixed small angular
shift, the labels exclude 4 by properness at the actual
4 root and pose Fubini. Any difference in the 6 bit
must therefore cross one of the four pairs \(16,26,36,56\).
For each fixed \(t\) change spatial anchors to \(y=w+u_t\);
the difference displacement is \(u_{t+\epsilon}-u_t\)
of length at most \(|\epsilon|\). Away from the four
transition loci the total crossing area on the indicated
compact spatial set is \(o(|\epsilon|)\) uniformly over
directions, by the finite-cover estimate in the definition
of the direct loci. This proves zero distributional angular
derivative on the open pose domain, as in the one-guard proof.

For a.e. \(w\in O_4\), its entire unit circle misses the
three locally finite (thus countable) exceptional spatial
sets: centers hitting any prescribed point lie on one null
circle. The sliced angular bit of 6 is then a.e. constant
on the whole circle. It cannot be one, because consecutive
\(60^\circ\) peripheral slots must be proper at a.e. pose.
Therefore almost every actual 4 root has zero actual 6
angular mass. This contradicts the strictly positive 6
neighbor mass at a.e. 4 root from its earlier rejected
candidate in §2. Hence weak P6 is impossible.

