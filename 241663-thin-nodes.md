# The 22 thin windmill graphs and indefinite succession

Use [signed starts](241663-component-lifts.md) and [large-component literal endpoint charges](large-component-literal-endpoint-charge.md). An oriented incoming literal edge at the hub is called $1a$, where $a$ is a leaf. Consider a site with a signed circulation nonzero on $1a$ and with the signed-contact conclusions of those notes, including the indicated local transfer in the bare-square case. The initial pair from a guard projection qualifies, as do both endpoints of every full hub seam from such a site.

A mark is an actual alternating membership under the $60^\circ$ shift on generic angular charts. A site is **heavy relative to $1a$** if at least two of the other three leaves are marks. Among the other sites distinguish the bare square $1a,1a',6a,6a'$ with $a'$ the mate of $a$, and call all remaining sites **thin**. In these definitions use the actual graph and actual angular charts, not the upper tests below.

**Proposition.** Each initial pair and each full outgoing hub seam has at least one thin end relative to its shared edge. Every thin site has a hub activation, and has the following properties for a permutation $(a,c,j,b)$ of the four leaves.
* Exactly $1,a,c,j$ of the non-6 hues are supported, and the hub neighbors are exactly $a,c$. Nondegenerate common $1a,1c$ continua pass through the site. The only possible hub-active slot is $I=1j$, and such a slot occurs. Write $J=ac$; neither $I$ nor $J$ is a robust edge at the site.
* A generic slot is $I$, $J$, $J\cup\{6\}$, or contains $b$, with just the following exceptional **word** allowed in addition: $(1b,j6)^3$ up to rotation. Some slot contains $J$. An exact $J$ must occur unless $a,c$ are mates and 6 is not supported.
* The only possible mark is $b$. Call the site **marked** in that case and **plain** otherwise. A word not marking $b$ has exactly two $I$-slots, two slots containing $J$, and two slots containing $b$. At least one of the two $J$-slots is exact $J$. Such a word occurs at each plain site.
* At a plain site all limiting secants of each supported non-6 hue lie in an open half-plane for that hue. In particular no regular through-arc in any such hue can occur there.

We use a **thin arrow** $p\to q$ if both are thin and $q$ is an end of a full outgoing hub seam at $p$, using that seam's edge as incoming at $q$. Every outgoing seam from a thin site has an end giving such an arrow. If two thin sites on an arrow have the **same** missing non-6 label, then they are both marked. In particular a plain-to-plain arrow changes the missing label. This is a reduction to an indefinite forward family, not an exclusion of the list.

## 1. The family check

Relabel $a=2$. Use the [standalone replay](verify-241663-thin-nodes.js). It uses all the tests of [hub activation, §1](241663-hub-activation.md), except that **no active slots are prohibited** at the outset. It tests exactly the following additional restrictions.

For a prospective second nonzero signed edge $1c$ use every $c\in345$ for which $1c$ is on a cycle. The limiting secants from the two signed continua were compared in §2 of the hub activation proof. Their projections have the same strict sign on a slot containing 1 and opposite strict signs on an exact $J=2c$ slot. In particular:
1. No $J$ slot is opposite a slot containing 1.
2. If any actual word has three $J$ slots, no actual word can mark 1 by the $120^\circ$-versus-$60^\circ$ argument there. Otherwise every actual word has fewer than three $J$ slots. Use the two corresponding upper families, namely words not marking 1, or words with fewer than three $J$ slots.
3. In either family, if all surviving words mark 1 then no exact $J$ slot occurs, by the same proof. Apply the robust-edge avoidance and the heavy tests on the remaining words.

For clarity, a family fails avoidance if some edge of the center graph is not avoided by any slot of any word. Otherwise the intersection of all the word marks supplies the guaranteed marks. For any necessity test that restricts to a subfamily, if this subfamily fails avoidance or already guarantees two of $345$, it cannot contain all actual words of a thin center. The family test never assumes that every retained word is realized.

The counts are:
$$
\begin{array}{l|r}
 \text{graphs with rows} &5757\\
 \text{distinct cached support/row inputs} &838\\
 \text{graphs surviving words and avoidance} &1225\\
 \text{not already guaranteed heavy} &577\\
 \text{graphs with a surviving second edge and branch} &23\\
 \text{bare square, graph/edge/branch records} &2\\
 \text{remaining graph/edge/branch records} &44\\
 \text{exceptional word records among the latter} &8
\end{array}
$$
The 23 graphs include the single bare square, leaving 22 graphs. On the 44 remaining records the replay checks the support and hub-neighbor assertions and absence of $J$ as an edge. It checks the word descriptions directly, and applies the subfamily test on excluding $I$, excluding all slots containing $J$, excluding exact $J$, or requiring any proposed mark other than $b$. This proves every angular assertion. The counts of word records may retain duplicates due to different first positions of equal minimum bit mask.

The strict half-planes at plain sites follow separately: for $I$, [double-arc isolation, §§1–2](98047-double-arc-center-isolation.md)) applies with hub hue 1, by large-component finiteness for that hue. In that proof the only non-elementary input for this use is the large-component bound for sites with cycles through the chosen hue, together with the general two-site barrier argument. For $J$, the two signed continua through the center give nontrivial components of both labels, so [one-component literal-pair isolation](one-component-literal-pair.md) gives the two strict half-planes using an exact $J$ slot. In particular the possible $J\cup\{6\}$ slot does not cause a loss of strictness at a plain site.

## 2. Indefinite succession

At the two ends of a shared signed bridge the distance is strictly between zero and one, by [the crescent lemma](241663-crescent.md). If neither end is thin, the three impossible cases are the two heavy ends, a heavy end and the bare square, and two bare squares. These are the same three exclusions as in [hub activation, §3](241663-hub-activation.md), by the one-hue, one-sector and paired-square gaps. There is therefore a thin end. Since each thin site has an exact $I$ arc, this applies again at every full outgoing seam, by the endpoint charge theorem. No global finiteness assumption is needed.

## 3. Equal missing labels on an arrow

Suppose the missing label $b$ agrees. At $p$ the two pairs $I_p,J_p$ partition the four non-6 supported labels. At $q$ they are partitioned differently: $I_q$ contains 1 but cannot contain $j$, since $1j$ is robust at $q$, and $J_q$ contains $j$. Thus each of the two pairs at one site meets both pairs at the other.

Compare simultaneous generic charts using the same **absolute** bearings at these two unit neighbors. Corresponding slots are disjoint by transverse unit contact off the parallel bearings. If a word at $p$ fails to mark $b$, choose the chart also generic at $q$, avoiding the parallel exceptions. Four slots at $p$ contain $I_p$ or $J_p$. At these slots $q$ can use neither of its two pairs. Unless its word is exceptional, it must therefore use $b$ in four positions, impossible by adjacent disjointness. In an exceptional word at $q$ the three $1b$ slots avoid both the $I_p$ slots and the $b$-bearing slots, leaving just two positions. This too is impossible. The argument interchanges the sites, so both must mark $b$.

In particular a plain site has at least two distinct outgoing seams: two $I$ slots on one unmarked word lie at angular distance at least 120, and each seam has length strictly less than 60. Their ends are distinct since full seams are distinct components of the same closed pair. Each of these seams has a thin successor. No claim of orbit nonrepetition is made.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
