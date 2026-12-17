# No dual site in the absence of approaching shared arcs

Working mathematical manuscript. Hand proof, not peer reviewed.

Use the prepared six-hue sample of [the dual-pair test](two-shared-dual-pair.md). Assume (T), every high edge sharing just two labels, and (R), no open exact shared-pair arcs approaching the opposite endpoint of any high edge. We do **not** assume that the shared pair is inactive.

**Claim.** There are no partners and no dual sites. Here partners are complementary robust exact triples at distance strictly between zero and two. A dual site is a four-label site with two active pairs.

## 1. Replacing the stronger nonactivation hypothesis

We give the precise modifications to [the earlier dual argument](two-shared-dual-entry.md), whose hypothesis (N) is stronger than (R).

* Its §1 through the true cross contacts uses just duality and the prepared contact rules. For the final transverse-cover prohibition, restrict to edges sharing a **cross pair** at the dual end. The projection there would force a genuine exact shared-pair subarc on the other center's circle approaching the dual end, which contradicts (R). No such test on a shared diagonal is asserted.
* In §2, nonrepetition of exterior doubles now follows from [the dual-pair test](two-shared-dual-pair.md), including the case where one is high. The consequent gap bounds are identical.
* The opposed-pair primary states in §2 have no high points. Indeed a high point X on the unit circle of the dual C retaining a whole diagonal ij must share exactly ij by (T). Then cd, the other diagonal at C, is private and active. By [private-pair translation](two-shared-private-pairs.md) and the [unmixed rule](two-shared-unmixed-edges.md), ij activates at X. It is therefore nonrobust at X: even common ij continua, whether or not some third hue occurs on them, cannot approach X. The closure of opposed-pair interval interiors cannot contain it. This checks the larger primary states of the earlier proof; we do not equate them to closures of exact intervals.
* The radial roles, low endpoint triples, antipode exclusion, cell and unit-spacing tests in §2 now follow as there. The first four paragraphs of its §3 use just these tests, the low rim at five-sites supplied by (T), and the unchanged partial-pole and contact results. In particular the sparse count and middle-pole conclusion apply as described there.
* In its final check at the two intersection points W, a high W would have list iajb as before. The pairs ia at A (with activations im,ak) and jb at D (with activations jk,bm) are both cross pairs. The ia-cover near W on \(\Gamma_D\) follows by (R), and it is forbidden by the transverse test at A just checked. Thus W is low at both intersections. The remaining closed-side and quadrant test of §3 is unchanged.

This proves absence of partners. In particular all primary boundaries for any given dual C have the same exterior label h: a different exterior on the other diagonal would give a partner pair by the nonantipodal endpoint test, and each diagonal has interval ends.

## 2. Ordering without requiring a high cross neighbor

Write the two activated pairs at a proposed dual C as \(A=ij,\ B=cd\). Use the same primary states. Take interior radii of exact arcs for A and B, of bearings 0 and b with \(0<b<180\) degrees, after choosing coordinates. At C choose names so i has positive strict horizontal projection and c has positive strict projection on \(e_b\). Here \(e_\theta=(\cos\theta,\sin\theta)\). The tangent sectors supply true i and j directions \(-Je_b,Je_b\) and true c and d directions \(Je_0,-Je_0\), with J the positive quarter-turn.

The primary projections modulo 180 are closed and disjoint by the antipode exclusion and absence of high primary points. When a direction is represented by its antipode one reverses both its strict comparison signs and its first-order projections. Thus for a bearing represented by \(0<\theta<b\), an A primary gives i the positive sign on \(e_\theta\), and a B primary gives d the negative sign. More precisely the displayed tangent directions force these signs by nonstraddling, so every limiting true i direction has nonnegative projection in the A case, every limiting true d direction nonpositive in the B case. For \(b<\theta<180\), A gives i the negative sign and B gives c the positive sign.

Take a limiting true id contact bearing \(\alpha\). The strict activation signs give \(-90<\alpha<b-90\). On \((0,b)\) the A test therefore implies \(\theta\le\alpha+90\) and the B test \(\theta\ge\alpha+90\). Similarly a true ic contact bearing \(\delta\) lies in \((b-90,90)\); on \((b,180)\) the B test implies \(\theta\le\delta+90\) and the A test \(\theta\ge\delta+90\). The two separating bearings can be moved into open gaps if necessary by disjointness and compactness. Together they split the projective circle into an A sector and a B sector.

Lifting those two sectors back to the full circle gives at most four nonempty spans, taking the extreme primary points within each occupied sector. Each such span has positive length since the primary states are closures of interval interiors, and their ends are actual primary boundaries. Now the last two paragraphs of [the earlier argument, §4](two-shared-dual-entry.md) apply: the three-rank comparison makes each span strictly shorter than 60, each intervening gap at most 60, and each span together with at least one of its adjacent gaps at most 60. This is insufficient for a full circle. Thus there is no dual site.

In particular under (T),(R) the shared pair cannot be active at both ends of a high edge: [the unmixed rule](two-shared-unmixed-edges.md) would give one of them a private activation as well. The single-activation hypotheses are consequently available without assuming (S) separately.
