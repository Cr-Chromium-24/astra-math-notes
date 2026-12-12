# The windmill: exclusion of 241663

**Theorem.** Every proper unit-distance coloring of the real plane or of its real-algebraic points by six labels realizes at least one of the palettes
$$
                           236,\quad246,\quad356,\quad456
$$
on a unit equilateral triangle. Arbitrary simultaneous relabeling is allowed.

Assume otherwise. Take the dense-open sample of [the windmill opening](241663-active-start.md). The link at 6 is the two triangles $125,134$; the four leaves form the two mate pairs $25,34$. Use the signed initial pair and all outgoing hub seams of the [thin-node theorem](241663-thin-nodes.md), with the strengthened angular conclusion of [opposite J slots](241663-antipodal-J.md). All these are in the same sample. There is at least one thin site, and **every** full outgoing hub seam has at least one thin end. An arrow $p\to q$ below means a thin site and a thin end of such a seam, with the corresponding incoming edge at $q$.

Use $a,c,j,b$ for the four leaves at $p$, with $b$ the missing non-6 label, $I=1j$ the active pair and $J=ac$ the complementary pair; neither pair is robust there. Write $B$ for a slot carrying $b$; a $J$ slot may contain 6 in addition. An ordinary word has these letters only; the exceptional word is $(1b,j6)^3$ up to rotation. There are both $I$ and $J$ slots somewhere in the actual charts. Each outgoing full seam lies on the unit circle, has positive length strictly below $60^\circ$, and is a separate component of the common $1j$ support with exact $I$ pieces dense.

## 1. All thin sites are marked

For an arrow $p\to q$ write $I'=1k$ and $J'=jd$ at $q$, since $1j$ is robust there. On simultaneous generic charts at the same absolute bearings lists are disjoint, off the parallel exceptions, by transverse nonstraddling.

If $p$ is plain, take its failing chart. Its two $I$ slots are antipodal by the opposite-J proposition. At these positions $q$ can use neither $I'$ nor $J'$. It cannot be exceptional since one antipodal position would carry 1. In an ordinary word it would have to put $B'$ at both positions, also impossible: a word marking $b'$ puts it on one parity, and a failing word of form (C) likewise has both $B'$'s on one parity. An arrow exists since $p$ has an active slot. This proves the assertion.

Thus ordinary words alternate $B$ with slots $I$ or $J$. Call a thin site **mixed** if some ordinary word uses both $I$ and $J$, and **pure** if none does.

## 2. Pure words and changing the missing leaf

At a pure site there is a word with three $I$'s and one with three $J$'s. Thus $a,c$ must be mates: otherwise all three $J$ slots are exact, forcing the two limiting secants from the signed $1a,1c$ continua to make an angle greater than $120^\circ$, whereas the three $I$'s give an angle below $60^\circ$, by [hub activation, §2](241663-hub-activation.md). Consequently $b,j$ are mates as well. There is then **no exceptional word**: in the row $1b:j6$, the label 6 on the second side requires a common completion with both 1 and $b$ outside the union of the slots by [the second-apex test](outside-apex-row.md). The only possible common completion is $j$, in that union.

Suppose now $p\to q$ has different missing leaves. Then $b'\in\{a,c\}$; write $\ell$ for the other member. We have $\{k,d\}=\{b,\ell\}$.

If $k=b$, then $q$ must be pure. Indeed, an $I'=1b$ slot at $q$ is opposite a slot **not** carrying $b$ at $p$, where here and below comparison is at the same absolute bearing. A $J'=j\ell$ slot requires a slot **carrying** $b$ at $p$: every non-$b$ slot there is $I,J$ or the exceptional $j6$, all forbidden against $j\ell$. But on a mixed word at $q$ the $I',J'$ positions have equal parity, contradicting the $b$ alternation at $p$.

If $p$ is mixed, take a simultaneous chart of its mixed word. The word at $q$ cannot be ordinary: its $B'$ slots would be required against $I$, hence also against $J$ by parity, impossible since $b'\in J$. Thus $q$ is exceptional. Its $k6$ slots are required against $I$, so also against $J$, forcing $k=b$. As just proved, $q$ is then pure and has no exceptional word. This contradiction gives:
$$
                 \text{Every arrow from a mixed site preserves }b.
$$

## 3. The other end excludes every mixed site

Take a mixed $p$. Its thin successors all mark $b$, and $p$ marks $b$ but does not support it. By [the same-phase diameter theorem, §4](same-phase-alternator-diameter.md), at most one unit neighbor of $p$ can mark $b$. Thus $p$ has exactly one outgoing full seam: each has a thin successor and distinct seams have disjoint ends. Let $q$ be its unique thin end and $r$ the other end. These ends are distinct at distance strictly below one. In particular $r$ is not thin.

Take simultaneous generic charts at $p,r$ with position zero at $p$ approaching $r$ from the interior of the seam. We may take slot zero to be $I$ by density. There is no other $I$ on the word, since the only seam is shorter than $60^\circ$. Thus by alternation of $b$ the slots 2 and 4 both contain $a,c$.

If $r$ is heavy relative to $1j$, it must mark both $a,c$: it cannot mark $b$ by the [one-hue gap](one-alternating-hue-unit-gap.md) against $q$. By comparison at absolute indices 2 and 4, both those marks occur at **all odd positions** at $r$. In particular slot 3 carries $a,c$ together. As the offsets approach zero this slot describes open arcs arbitrarily near $p$ on the unit circle of $r$. Hence $ac$ is robust at $p$, impossible.

If $r$ is the bare square, its two repair hues cannot include $b$, by the [one-sector gap](one-sector-alternator-unit-gap.md) against $q$. They are therefore $a,c$. By [the square strip](241663-square-strip.md) all but at most one position of this word at $r$ have one of these hues, whereas **both** positions 2 and 4 must omit them. This too is impossible. The thin-node trichotomy leaves no further case for $r$, so there are no mixed sites.

## 4. Three pure returns are impossible

Only pure sites remain. On an arrow $p\to q$, the pairs $a,c$ and $j,b$ are mates at $p$, and $j,d$ are mates at $q$. Thus $d=b$, the missing leaves differ, and $k=\ell$ as in §2.

For any exact interior $I$ chart of the seam from $p$ ending at $q$, the three slots of its parity are $I$. On simultaneous charts $q$ must put $B'$ on these slots, since neither $I'$ nor $J'$ can meet them and pure sites have no exceptional word. On the other parity, $p$ uses $b$, so $q$ cannot use $J'=jb$; it must use $I'=1k$. In particular the antipodal bearing from $q$ gives a return arc in 1 through $p$: more explicitly for unit $u$ with $p+u$ in the seam approaching $q$ from the interior, $q-u\in F_1$, by the dense comparisons and closedness.

The three $I$'s in a word at $p$ are on three distinct seams. Each has such a thin end returning in 1. But there are at most two returns in this fixed hue, by [the return calculation, §3](98047-arrival-contacts.md). For this single-hue bound one needs only nonstraddling and the absence of opposite limiting secants of $F_1$ at $p$, the latter supplied by the active $I$ slot and [double-arc isolation](98047-double-arc-center-isolation.md)) as in the thin-node theorem. Indeed distances from each returning end to the component through $p$ have a sign relative to one, and the product of this sign with the return's angular sense is pairwise opposite for any two returning ends, by differentiation or the antipodal formula. This contradiction excludes the windmill.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
