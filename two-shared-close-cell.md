# A close two-by-two cell cannot have both effective differences

Working mathematical manuscript. Hand proof, not peer reviewed.

Assume the [two-shared edge hypotheses](two-shared-edge-types.md), including (T). Take a dual site O, as origin, with diagonals \(12,34\) and exteriors k,m. Use the [opposed primary states](two-shared-primary-boundary.md). Suppose \(p,p'\) are two low boundary points of type \(12k\), \(q,q'\) two of type \(34m\). They are robust triples, and each p-type point partners each q-type point. Their four bearings are distinct modulo 180 by [the contact tests, §§3–4](equal-four-1-contacts.md), using O as a dual pole.

Choose axes such that the upper representatives modulo 180 are all interior and the p representatives all precede the q representatives. Such a cut exists by the projective sector calculation of [no dual §2](two-shared-no-dual.md): only the disjoint closed primary projections and true cross directions are used there. At each point let its effective sign be the sign of its vertical coordinate times \(+1\) if its exterior arm leaves in the increasing angular direction, or times \(-1\) if decreasing. The arms exist by the [partner splitting rule](partner-partial-poles.md).

**Claim.** If \(p,p'\) have projective separation at most 60 degrees and \(q,q'\) also do, the effective signs cannot be opposite in **both** pairs.

Use the signed four-corner test [in the capacity argument, §§1–2](equal-four-7-capacity.md). We specify the two replacements for its edge hypotheses.

## 1. Signs and corners

Each \(D_{pq}=p+q\) and its three analogues is dual with activated diagonals \(\alpha k,\beta m\), for \(\alpha\in12,\ \beta\in34\), by the two partners of each original triple and the contact tests §4. For fixed p the two choices of \(\alpha\) differ; for fixed q the two choices of \(\beta\) differ.

At a p-bearing represented in the upper semicircle the role of either given member of 12 is fixed; it reverses for an actual lower bearing. Indeed use the pure opposite tangent sectors perpendicular to any interior exact radius for 34: the signs of their projections on all upper p representatives agree by projective order. The same holds on interchanging the pairs. This supplies exactly the radial-role convention needed in the effective-sign calculation. In detail the \(\alpha k\) arm at p on \(\Gamma_{D_{pq}}\) has direction \(\sigma Rq\), R the positive quarter-turn. Comparing its k direction with the exterior direction \(\epsilon_p Rp\) on \(\Gamma_O\) against the other pole \(p+q'\) gives
\[
 \sigma=\epsilon_p\operatorname{sgn}(\det(p,q')\det(q,q')) .
\]
Its inward test at p is \(\sigma\det(p,q)>0\). The sign of \(\det(p,q)\det(p,q')\) does not depend on p, by the order. Therefore opposite effective signs at \(p,p'\) give different \(\alpha\)'s for each fixed q-type point. Similarly the opposite signs at \(q,q'\) give different \(\beta\)'s for each fixed p-type point.

## 2. Why all four new intersections are low

Fix q. Write \(D=D_{pq},D'=D_{p'q}\); these have only k,m in common. Their second common unit neighbor besides q is
\[
                               W=p+p'+q .
\]
If high, W has exactly the four private colors of D and \(D'\) by (T). Each retaining center shares a cross pair with W. Denote the two exclusive pairs by U at D and V at \(D'\). Near W on \(\Gamma_{D'}\) the pair U must cover, since a gap would activate the cross V at \(D'\). Thus the true cross continuum of U at D pins to \(\Gamma_W\) and activates U at W by [the transverse projection](two-shared-dual-entry.md), §1, without its nonactivation assumption. Likewise V activates at W. Both D and \(D'\) are high primary points at W, on different diagonals. Indeed the pinned continua give actual arcs with exact lists off their dual centers.

Two such high primary points must have projective separation **strictly above 60**. Put the first bearing at 0. Its two 60-neighbors are low primaries of the other diagonal by [primary boundary §2](two-shared-primary-boundary.md). This second diagonal's projected sector therefore includes the whole interval \([60,120]\) since it avoids 0. At any second-diagonal high primary outside \((60,120)\) modulo 180, at least one of its own 60-neighbors would lie in \([60,120]\) modulo 180, contrary to the first-diagonal shift requirement. This proves the separation. Here the two bearings from W are \(-p',-p\), impossible. Thus W is low. The same argument works for all four intersections.

## 3. The count

Now [the capacity test §1](equal-four-7-capacity.md) applies verbatim after its low-order step. For clarity, at W opposite radial restrictions at the two retaining centers, their robust cross contacts and the transverse singleton test force a triple of type \(12k\) or \(34m\); the three signed quadrants and a two-label crossing give all robust edges. The two new triples for fixed q and fixed \(q'\) are distinct and not original points by uniqueness of nonzero sums of two unit vectors and absence of antipodes. A \(12k\) result partners its corresponding q-type point, and a \(34m\) result partners **both** p-type points. Thus by the three-partner bound and the [projective interlacing test §5](equal-four-1-contacts.md), which requires at least two degree-two points in the original cell, both new triples must have type \(12k\), and the two q-type points have degree three while the p-type points have degree two. The role-reversed application gives the contradictory conclusion.

*Independently checked AI-assisted working proof; not peer reviewed.*
