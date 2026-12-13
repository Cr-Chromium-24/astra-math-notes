# The opposite-45 alternative in 229119 cannot support 5 at its source

Use the relabeling of [the projected start](229119-projected-start.md), so the missing palettes are \(156,256,346,456\). Make the preparation below **before** choosing any signed blocks or applying any other angular tests.

**Claim.** At a signed \(12\) site \(q\) as in [the contracted alternative](229119-contracted-alternative.md), suppose 3 is not an actual mark and every generic slot contains precisely one of \(4,5\). Then \(5\notin S(q)\). This does not itself eliminate the opposite-45 alternative.

## 1. A finite preparation

For each ordered pair \(a\in\{4,5,6\},\ h\in\{1,2,3\}\), once, use the current genuine opens and their closures. Set
\[
        X=\{x\in O_a:(x+S^1)\cap F_h=\varnothing\}.
\]
This is open. Replace \(O_a\) by \(O_a\setminus\overline X\) and \(O_h\) by \(O_h\cup X\). The genuinely labeled opens remain disjoint with dense union, since at worst part of the boundary of \(X\) is lost. They still avoid monochromatic units, by construction. No genuine unit triangle uses two changed vertices. If \(a=6\), a changed triangle becomes a legal nonguard triangle. For \(a=4\), the only old triangles using 6 and 4 are \(146,246\); changing 4 to any of \(123\) different from the other nonguard label remains legal. For \(a=5\) the only possibility is \(356\), and the same check works.

Every final \(F_a\) point sees \(F_h\) at distance one for each of these pairs. Indeed \(O_h\) only grows, \(O_a\) only shrinks, and any remaining genuine \(a\) had such a closed witness at the sweep. Pass to closures by compactness. One may then take interiors of the final closures as the genuine opens, without changing the closures or the genuine laws: on any finite configuration of these enlarged opens a tiny common translation realizes the earlier genuine labels by density. All subsequent results here use just these dense-open laws; none of the old individual signed quantities need survive the sweeps. The finite non-five obstruction still supplies a guard open as in [the windmill opening, §1](241663-active-start.md).

## 2. Two cuts at 5

Suppose \(q\) as in the claim supports 5. Write \(G=G_q\), and let \(B\) be the component of \(G-h\) containing 5 for some \(h\in123\).

The [cut-block argument](98047-cut-block.md) supplies a bilateral circular arc through \(q\) in \(F_B=\bigcup_{b\in B} F_b\). Indeed take genuine 5 points tending to \(q\) with genuine unit neighbors of hue \(h\), available by a small translation of each closed witness keeping the genuine 5 margin. Pass to a convergent subsequence of the neighbors. In a fixed sufficiently small ball about \(q\), each robust graph is contained in \(G\). The circle of each genuine \(h\) neighbor misses \(F_h\), so across a fixed short arc about the corresponding genuine 5 point the support stays in \(B\): distinct components give disjoint closed covers there by connectivity of the robust graph at every point. Pass to the limit.

Thus \(B=\{5\}\) is impossible, as an alternating center cannot have a two-sided through-arc in its marked hue by [reciprocity, §1](reciprocal-switch-single-hue.md). We will also exclude \(B\subseteq\{5,6\}\) whenever each 5-bearing slot at \(q\) is \(15\) or \(25\). Since 3 does not alternate, some two adjacent slots both omit 3. One of these contains 5 and hence is \(i5\) for \(i=1\) or \(2\). Take a short open interval \(I\) of unit vectors compactly inside this slot. For \(y\) sufficiently close to \(q\), the indicated translates \(y+I\) have support contained in \(i5\), and the neighboring translates omit 3. If \(y\) is genuine 5, noncontact forces \(y+I\subset F_i\). If \(y\) is genuine 6, a 5 support at a translated point would require 3 at its neighbor, since \(356\) is the only palette through \(56\). Indeed translate the whole triangle first to realize 5 genuinely while keeping 6, then to make the last vertex genuine inside the neighborhood omitting 3. Thus \(y+I\subset F_i\) still, and the same holds on \(F_B\) near \(q\) by closure. The sum of the bilateral arc through \(q\) and \(I\) has rank two at \((q,u)\) for all but at most two \(u\in I\). This makes \(q+u\) interior to \(F_i\), contrary to its exact \(i5\) support.

## 3. Source records and incoming terminals

Use [the verifier](verify-229119-complementary-five.js), whose first part reproduces the unpruned signed families of [signed activation, §1](229119-signed-activation.md). In its family `B` keep sites supporting 5, restrict to words with precisely one of \(4,5\) in each slot, require avoidance for every central robust edge, and discard records forcing 3. No robust \(45\) is possible within distance strictly below 2 from \(q\) by the circle-cover argument of [signed activation, §2](229119-signed-activation.md), since \(F_4\cup F_5\) covers its whole unit circle. Thus not only \(G_q\) but the graph at any unit neighbor \(r\) omits \(45\). No slot about \(r\) can contain \(45\) either: within the slot take points at distance strictly below 2 from \(q\).

There are 258 source records on 105 graphs. The first cut of §2 removes 98 records. In each remaining record **every** 5-bearing slot is \(15\) or \(25\). The second cut thus removes 32 more. For the remaining 128 records on 56 graphs, a single hub \(i\) is forced as a third mark, and the only slots are
\[
                           i5,\qquad 4,\qquad 34,\qquad 46 .
\]
Take \(i=1\) by symmetry. This leaves 64 records, or 28 distinct keys consisting of the graph and the collection of all oriented words up to no further equivalence. The union of these oriented collections has 18 words.

Take a full seam containing an exact \(15\) slot. Its ends \(r\) are distinct and strictly less than one apart by [strict chords](229119-strict-chords.md), since the center has nontrivial \(F_1\) component from its signed \(12\). At either end the [clopen endpoint theorem](clopen-two-sided-charge.md) gives a signed \(15\) port with at least one other signed port at 1. If this other port is 2, use also the signed transfer to 2. Hence `primary` with port 5 is applicable, **without** any no-activity hypothesis. After the \(45\) restrictions and ordinary edge avoidance it has 767 records on 282 graphs.

## 4. Matching the two circles

At any common generic absolute bearing, the two lists \(X,Y\) on the circles of \(q,r\) are disjoint by transversality. Moreover for each \(x\in X\) some single label completes a legal triangle with \(x\) and **each** label of \(Y\); require this in both orders. To see this, start with the \(Y\) point \(r+n(t)\) and the other at \(r+n(t)+v(s)\) with \(v\) initially \(q-r\), using varying unit directions \(n,v\). Complete with \(r+n(t)+R_{60}v(s)\). The maps to the latter two vertices are locally open after avoiding the finitely many parallelisms of the direction vectors, by their two derivatives. Make the \(X\) vertex genuine \(x\), then the last vertex genuine while retaining that first open condition. Translate the whole triangle to realize any label of the open \(Y\) arc at its current point while keeping both genuine margins. This proves the test, including at exceptional bearings inside fixed open charts by moving the initial bearing slightly.

Keep only words compatible with some word from the opposite family on all six absolute bearings, allowing every rotation. Every actual word survives, since one can vary its angle in its open chart to meet the other site's dense open charts. Recompute edge avoidance, forced marks and coverage. Apply each site's circle-cover veto against the other's graph and require any common mark to have the same support status by [reciprocity](reciprocal-switch-single-hue.md). As before \(q\) must not force 3.

On common charts approaching the reciprocal bearings, the first slot at each center must use only labels and robust edges of the opposite site by closedness, with every pair in a slot a robust edge there. When indexed starting toward one another, equal absolute bearings differ by three indices. Require these matches with first slot \(15\) at \(q\), and also with a different first slot there, one of \(4,34,46\): otherwise the full seam would extend past \(r\) by closedness. The two witnesses need not use identical words. The test can use the untrimmed terminal family in these matches, because any compatible word automatically survived the trimming.

All 33 remaining source-key and terminal-record pairs force \(r\) to mark 3. This holds at **both** ends, impossible by the [one-mark gap](one-alternating-hue-unit-gap.md) at strict distance below one. This proves the claim.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
