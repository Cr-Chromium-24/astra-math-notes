# Two shared labels force a mixed edge between two dual sites

Working mathematical manuscript. Hand proof, not peer reviewed.

Use a fixed [simultaneously prepared](nonfull-edge-preparation.md) six-hue sample with a nonempty set of high edges. Assume (T): each high edge has exactly two shared labels.

**Theorem.** Some unit neighbors C and X satisfy
\[
\begin{array}{c|c|c}
 &\text{exact support list}&\text{active pairs}\\\hline
 C&ijcd&ij,\ cd\\
 X&ijhg&ih,\ jg .
\end{array}
\]
Here all six letters are distinct. The common ij contact through X contains an actual one-sided arc on \(\Gamma_C\) with exact list ij off X. Thus in particular the [dual translated-tip table](two-shared-mixed-order.md) applies. Neither all possible tables nor (T) itself are excluded by this theorem.

Use [the mixed receiver theorem](two-shared-forces-mixed.md) to choose a dual site C with a **high primary point** X on one diagonal A, in the [opposed-primary convention](two-shared-primary-boundary.md). Indeed the approaching exact intervals there give just this. Write \(C=0,\ A=ij,\ B=cd,\ S(X)=ijhg\), labeling h,g as C's two exterior hues. We show that a mixed edge between dual sites is incident to this same C, possibly not through the original X.

## 1. A single exterior at low boundaries

Assume no such dual–dual mixed edge at C. Every high primary on either diagonal is then a single mixed receiver, by the primary boundary test. Name ih the sole activation of X. Every nondegenerate B interval translates by X to an ih interval on \(\Gamma_X\), in the sense that both labels persist throughout. At any low boundary point of B the exterior letter is therefore g. Indeed the translation proof rules out h at every low interval endpoint; any other low boundary is approached by such endpoints, by the closure-of-interior definition and openness of low order.

If B has a high primary point Y, denote its sole activation by ck, exchanging c,d if necessary, with \(k\in\{h,g\}\). The point \(X+Y\) retains ih and ck: the two translations apply also to limits of interval interiors. Were \(k=g\), this high point would share three labels with X against (T). Thus \(k=h\). Applying the preceding low-boundary test with A,B interchanged shows that every low A boundary has exterior g as well.

If B has no high primary, it has at least four different low boundary points. In fact both positions 60 degrees to either side of X are B primaries by the translation test, even interior points by [the single receiver result](two-shared-mixed-bare.md). They are 120 apart. Each maximal B interval has length at most 60 by transversality, so there are at least two distinct such intervals with four distinct ends. A low A boundary carrying h would be partnered with all four, since these exact triples are robust and different primary types cannot be antipodal. This contradicts the [partner bound, §2](equal-four-1-contacts.md), using C as a partial pole. Hence again all low primary boundaries have exterior g.

## 2. Ordered comparisons in the presence of high primary points

Exterior doubles on \(\Gamma_C\) cannot repeat at spacing 60. The argument is item 2 of [the mixed receiver proof](two-shared-forces-mixed.md): one would be a pure dual emitter to mixed C. This is precisely an excluded incident edge. In particular on two open exterior portions matched by a shift of 60, the exterior choices are unique, opposite and locally constant. A single available exterior on such a portion is through there and excludes its presence at the shifted position. This gives the assertions together with nonrepetition.

The A and B projections remain separated into projective sectors by the calculation of [no dual §2](two-shared-no-dual.md). Indeed that calculation uses only true cross contacts and the disjointness of the two closed states modulo 180. Both hold here, including at high primary points, by [primary boundary §1](two-shared-primary-boundary.md). Lift the two sectors to take up to four nonempty positive-length spans, from first to last primary occurrence within each lift. Their ends are actual primary boundaries.

On a B-free open interval containing an A span use the ordered ranks
\[
                               A<g<h ,
\]
taking the exterior traces from outside A with their closures. A high A position cannot enter **any** comparison in this interval at spacing 60: both shifted positions are in B. Thus at both positions of every comparison only adjacent rank intersections are possible, because all low boundaries use g. The A,g intersection cannot repeat at spacing 60 by complementary triple coverage, and the exterior intersection cannot repeat by the preceding paragraph. The [ordered comparison](equal-four-2-entry.md) applies: at a reversal, two opposite strict comparisons in the limit would require both ranks of the same consecutive pair at both positions. This is impossible. The extreme A is thus confined to a first or last part of length at most 60. The same holds for a B span. Equality of a span length with 60 fails if its two ends are low by the identical-triple test, and if either is high by its opposite primary shifts.

Each external gap has length at most 60. A high end puts a primary at distance 60 into the gap if it were longer. With both ends low the gap would have the same exterior g at both, impossible for length above 60 by comparing the initial and final portions spaced by 60, where the exterior letters are opposite and constant.

For a span of length b with neighboring gaps r,s, at least one of
\[
                              r+b\le60,\qquad b+s\le60
\]
holds. A high left end puts the opposite primary 60 to its right, giving the second inequality; a high right end gives the first. For two low ends, failure of both would match open portions of the preceding and following gaps at spacing 60, extending to the corresponding span endpoints. The matched portions have constant opposite exteriors, yet both must take g at their respective ends.

Three or fewer spans cannot cover the full turn with their gaps by the strict span bound. With four take two nonadjacent spans and combine each with one short neighboring gap as just proved, using different gaps. The two remaining spans are each strictly shorter than 60 and the remaining two gaps at most 60, again totaling strictly below 360. This contradiction proves the incident-edge assertion.

Finally on the selected dual–dual edge the shared cross at the mixed receiver has a true common continuum. It lies near that receiver on the emitting circle by the opposed closed sides supplied by the other dual site's active diagonal, and its punctured lists there are exactly the shared pair by the dual signs. This supplies the claimed actual arm.

*Independently checked AI-assisted working proof; not peer reviewed.*
