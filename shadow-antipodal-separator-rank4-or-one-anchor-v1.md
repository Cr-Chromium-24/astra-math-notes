# A shadow-terminal antipodal separator either carries one anchor throughout or reaches order four

Working mathematical manuscript prepared with GPT-6.2 Astra Ultra. Independently checked in a separate review; not peer reviewed.

Work in one **fixed** relay-free dense-open proper six-hue sample. Take the original mixed four–five edge \(Y,X\) with exact lists \(C+h,C+t+r\), \(|C|=3\), two shared hues aligned and the third \(o\) outward. Closed short-distance classes have diameter at most one and different classes of one hue have separation at least one. Denote the three remaining anchors at \(X\) by \(o_X,t_X,r_X\).

Assume *in this same sample* the exact-triple supported-interface leaf rule: a label at an exact triple which has degree one in its robust graph cannot have two closed unit witnesses of nonparallel radii. The [ordinary interface and leaf argument, §3](nonfull-edge-preparation.md#3-witnesses-interfaces-and-active-pairs) proves the rule by a one-target supported-interface move; the last paragraph before the corollary of [the prepared triple rule](prepared-triple-rule.md) explicitly includes this leaf case. [Shadow-anchored preparation, §2](relay-shadow-preparation.md#2-which-ordinary-moves-are-available-simultaneously) explicitly licenses finite supported-interface transfers **including the leaf argument at exact triples** in its selected relay-free representative. This note does not assert that a prior mixed edge or separator survives selection. It also does not require a general witness fill at an unwitnessed rank-three label.

Consider the open region \(D_*\) of points \(z\) with \(0<u=|z-X|<1\), and \(X\)-bearing \(\phi\) measured from \(Y-X\) satisfying
\[
\operatorname{dist}_{\rm ang}(\phi,180^\circ)<120^\circ-\arccos(u/2).
\]
In particular \(\phi\) within the closed 30° antipodal sector suffices. This whole region is strictly exterior to the closed Y disk (its bearings lie strictly between \(120^\circ\) and \(240^\circ\)). Thus at every point of \(D_*\), only the labels \(h,o,t,r\) can occur; the two aligned common hues are barred by simultaneous anchoring at X and strict distance from Y.

## No exact triple with two robust h-pairs

Suppose \(z\in D_*\) is exact \(hab\), where \(a,b\) are two of \(\{o,t,r\}\), and \(h,a\) and \(h,b\) are robust. Let \(c\) be the remaining label of \(\{o,t,r\}\). Both a,b belong at \(z\) to their X classes by strict proximity to \(X\). The strict cap geometry and the robust two-label-ball test of the [antipodal two-pair lemma](relay-free-antipodal-two-robust-pairs-h-unwitnessed-v1.md) apply with names \(a,b,c\) in place of \(t,r,o\). Explicitly, take two short germs of \(\Gamma_z\) strictly inside X and strictly outside Y near the endpoints of its X-cap. They may be chosen so that every point of one is farther than one from every point of the other. At a point of these germs without c, ridding it of a would give a ball meeting \(\Gamma_z\) covered only by \(h,b\), and ridding it of b likewise would leave only \(h,a\); both violate robust-pair exclusion. Thus the germs are covered by \(c_X\) and \(a_X\cap b_X\). Each of those two types can occur on at most one germ, by individual class diameters and the strict cross-germ distances. One whole germ therefore lies in \(a_X\cap b_X\), and the other wholly in \(c_X\).

This has two consequences. First every point in the paired germ is a unit witness at \(z\) in both a and b, so each has two witnesses of nonparallel radii. Second, \(a,b\) cannot be robust in addition to the two h-pairs: otherwise \(z\) would be an exact fully robust \(hab\) triple, with complementary coverage on \(\Gamma_z\) by the two aligned common hues and c. The aligned hues are strictly excluded on the inward germs in question, so c would have to occur on the entire paired germ, contrary to its being restricted to the other germ.

Consequently a and b would be robust leaves with two nonparallel unit witnesses at this exact triple. The fixed-sample leaf rule excludes them. Concretely its one-target move here uses tamed data: by closedness of robust edge loci, near \(z\) any nonsingleton a-list already contains h, since a point of exact \(ab\) would make the missing a–b edge robust there. Hence a can be assigned solely to h under the supported-interface criterion. The rank-three cut avoids the totally disconnected local \(F_a\cap F_b\); absence of a robust pair gives total disconnection on a small compact disk. The two nonparallel a witnesses give the required clearance for that one-target transfer by the ordinary interface lemma, and its shadow-anchored proof is the allowed finite supported-interface move. One can also see direct h clearance here: the paired germ supplies true h-through arcs about \(z\) on the unit circles of two nonparallel points of the germ, so h has no closed unit witness at \(z\) by strict straddling. That latter observation is not used to assume generalized rank-three witness saturation. The contradiction is to the already-available leaf prohibition, not to an unlicensed fill.

## An actual rank-four alternative on an attached continuum

Let \(M\subset D_*\) be any nondegenerate compact connected subset of an actual h class such that
\[
M\subset o_X\cup t_X\cup r_X .
\]
For instance \(M\) can be the attached interior separator under an antipodal-sector collar, provided it lies in \(D_*\). Then either
* one of \(o_X,t_X,r_X\) contains **all** of \(M\), or
* \(M\) contains an actual exact-four point with closed list \(hotr\).

To prove this, for each anchor \(a_X\) define a closed locus in \(M\) where nondegenerate compact continua of \(M\cap a_X\) occur arbitrarily near the point. The three loci cover \(M\): compact boundary bumping gives a nondegenerate subcontinuum of \(M\) in every neighborhood; a finite closed cover of it by the three anchors and a second boundary-bumping step give a nondegenerate subcontinuum in one anchor, and a repeated anchor along shrinking neighborhoods suffices. Each such locus is contained in \(h\cap a_X\) and certifies a robust \(h,a\) pair there. If the loci were pairwise disjoint, connectedness of \(M\) would force one of them to contain all of \(M\), which is the first outcome. Otherwise their overlap gives a point with h and two robust h-pairs in different anchors. Its local palette is a subset of \(\{h,o,t,r\}\); the exact-three option was just excluded, so it is exact four.

In particular, an attached separator with disjoint side-label sets must reach an exact-four point, and a separator avoiding \(o_X\) cannot carry a t-only point and an r-only point in this geometry. This is an actual closed high point **strictly inside** \(B(X,1)\), not a high unit neighbor of X or a new mixed 4–5 edge. No such side-label disjointness or existence of an antipodal separator is assumed automatically; the confinement results on their own do not guarantee it.
