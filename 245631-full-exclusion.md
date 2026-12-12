# The symmetric pentagon: exclusion of 245631

**Theorem.** Every proper unit-distance coloring of the real plane or of its real-algebraic points by six labels realizes at least one of the following palettes on a unit equilateral triangle:
$$
                         145,\quad246,\quad356,\quad456 .
$$
Arbitrary simultaneous relabeling is allowed. We give a hand proof, including the angular case split.

Assume these four palettes absent. Use the [dense-open representative](closed-list-palette-dense-open.md) with the same allowed list as in [the sixteen-palette census, §§1,3](sixteen-palette-frontier.md); preservation of the exactly realized palettes is unnecessary. Use disjoint genuine opens of dense union, with closures $F_i$, proper on genuine unit pairs and obeying the list on genuine unit equilateral triangles. Write
$$
                     (A,B,C)=(1,2,3),\qquad (a,b,c)=(6,5,4).
$$
Call capitals positive and lower-case letters negative. The forbidden triples are $Abc,Bac,Cab,abc$, invariant under simultaneous permutations of the three matched pairs $Aa,Bb,Cc$.

Let $S(p)$ be the set of labels supported at $p$ and $G_p$ its [connected robust graph](robust-contact-cycles-closed-cover.md). An edge $ij$ means that every neighborhood of $p$ contains a nondegenerate compact continuum in $F_i\cap F_j$, not necessarily through $p$. By the cited census, all distinct pairs except the three matched pairs are possible as graph edges; the only triple that could have a common nondegenerate continuum is $abc$, and no larger set can do so. Write $Z_{ij}$ for the sites where a simple cycle uses $ij$.

We use nonstraddling: distances from a closed hue point to a connected subset of the same hue cannot strictly bracket one. Indeed this would persist after perturbing the point into its genuine open, impossible since genuine-to-closed unit contact of the same hue is excluded by translation. In particular each single-hue component has diameter at most one.

## 1. Angular rows and marks

Take simultaneous generic charts on the unit circle of $p$. On a dense open set of angles the six successive slots at $60^\circ$ separations have locally constant exact support lists: avoid all relative boundary sets of the finitely many closed supports and their shifts. A slot is either a singleton outside $S(p)$, a graph-eligible pair, or $abc$. Indeed a singleton is locally the only possible hue, ruling out that hue at the center by genuine approximation. Adjacent lists $X,Y$ are disjoint by transverse nonstraddling.

For every edge $ij\in G_p$, a row $X:Y$ must admit $x\in X,y\in Y$ with **both** $ixy,jxy$ legal. This follows by [genuine wheels on shrinking robust continua](common-star-no-genuine-support-continuum.md), shifting the center into the two genuine hues separately. The chosen $xy$ can also be completed by a label outside $X\cup Y$ at the [second apex](outside-apex-row.md), and for any fixed $x\in X$ some label in $S(p)$ completes $x$ with **every** member of $Y$, and reciprocally. In particular an exact pair slot cannot be an edge of $G_p$.

The following common choices, written as unordered pairs, will be used repeatedly; the rest follow by simultaneous permutations.
$$
\begin{array}{c|l}
ij&\text{possible }xy\text{ for }ij\\\hline
AB&Ca,Cb,Cc,ab\\
Ab&BC,Ba,Bc,Cc\\
Ac&BC,Ca,Cb,Bb\\
ab&AB,AC,BC,Cc
\end{array}
$$
For example, $Ab$ requires at least one of $B,C$ on every row.

Say $p$ marks a hue if it occurs in every row. By disjointness its membership bit alternates at the $60^\circ$ shift on generic charts. Two different sites marking the same hue are at least one apart by the [one-alternator gap](one-alternating-hue-unit-gap.md). Also the component of that hue at a marking site, if present, cannot have two different limiting secant rays: the two rays would project strictly oppositely on an open interval of bearings and also on its antipodal interval, one of each generic antipodal pair furnishing a same-hue unit witness by alternation. This contradicts nonstraddling, as in [the alternating tangent argument, §1](reciprocal-switch-single-hue.md).

## 2. A mandatory hue outside a shared chord

We will use one variant of [the crescent argument, §1](241663-crescent.md). Let $p,q$ be unit apart and lie on the same component of each hue of $J$, allowing different components for the different hues. If **every** legal triple outside $J$ contains $h$, then $p$ cannot mark $h$.

Normalize $p=0,q=(1,0)$. The open crescent $W=\{x:|x|<1<|x-q|\}$ misses every hue in $J$ by nonstraddling. On the open set of vertices of unit equilateral triangles contained in $W$, the class of a vertex, $h$ or not $h$, is locally fixed. Otherwise a vertex with both classes has a robust edge across classes by connectedness. Genuine wheels on shrinking continua there, retaining the two other vertices in $W$, would give two labels completed by each of those different classes. This is impossible since every allowed triple there has exactly one $h$. Thus exactly one of the three roles is $h$, by genuine approximation.

Use the connected family of triangles in the cited argument: with $e(t)$ the unit vector at angle $t$ in degrees, take
$$
 y=e(t+s),\qquad x=y-e(t),\qquad z=y-e(t+60),
 \qquad120<t<180,\quad 0<s<60 .
$$
Here $x,z$ are strictly in $W$; translate all three by $-\epsilon y$ for sufficiently small $\epsilon>0$, with a continuous positive upper bound given by half the minimum of 1 and the strict margins. The $h$ role is fixed on this connected family. It cannot be $y$, since that role limits to an arc of width $120^\circ$, of diameter greater than one. Either remaining role gives a connected set in $F_h$ whose closure contains 0 with multiple limiting secant rays: for $x$ let $s\to0$, giving limiting directions $t+90$, and for $z$ let $s\to60$, giving $t-30$, taking translations negligible relative to the radius. This contradicts an $h$ mark.

## 3. No positive-pair charge and no active positive-pair slot

Every $p\in Z_{AB}$ marks $C$. Indeed, if a row omits $C$, it must have $a,b$ on opposite sides for the edge $AB$. This choice has no completion except $A,B$, so by the second apex at least one of those is absent from the row. Say $B$ is absent by symmetry. Since neither $Ab$ nor $Ac$ can then be robust at $p$, the other edge at $A$ on the cycle must be $AC$. Its common choice forces $a,c$ on opposite sides. Thus $b,c$ are together on one side and $a$ on the other. The former cannot contain $A$ by the triple list, the latter cannot contain $A$ by the matched-pair veto. Now $Ba,Bc$ both lack their required $A$ or $C$, and $BC$ would need $b,c$ on different sides. There is no second cycle edge at $B$.

Consequently $Z_{AB}$ is locally finite. Two distinct members cannot share both the $A$ component and the $B$ component: their distance would be one by the mark gap and the diameter bound, and every palette outside $AB$ contains $C$ (only $Cac,Cbc$ are allowed). Section 2 contradicts their mark.

Apply [the two-circle bypass, §§1–2](two-circle-bypass.md). Every canonical signed $AB$ coefficient is zero, since a nonzero one would require two such sites on a common continuum. Also **no center supporting both $A,B$ has an exact $AB$ slot**. These conclusions hold for every positive pair.

## 4. The pentagon test

Delete the positive-positive edges from $G_p$ to give $G'_p$. Suppose $G'_p$ has a simple cycle through $A$. It uses $Ab,Ac$ and a path from $b$ to $c$ avoiding $A$. This path is either direct, or goes via $a$; in the latter case the $b$-to-$a$ part is direct or through $C$, and the $a$-to-$c$ part is direct or through $B$.

**Claim.** Either $p$ marks both $B,C$, or after exchanging the two pairs $Bb,Cc$ if necessary,
$$
 \begin{split}
 S(p)&=\{A,C,a,b,c\},\\
 G'_p&=\{Ab,Ac,Cb,Ca,ac\}.
 \end{split}                                                    \tag{1}
$$
In (1) the only optional further edge in $G_p$ is $AC$. The center marks $B,b$ in opposite phases: each generic slot either contains $B$, or is a negative-only slot containing $b$.

We prove the claim by considering a row $X:Y$ omitting $C$. The row table for $Ab,Ac$ requires $B\in X$, say, and $Y$ contains $b$ and at least one of $a,c$. Thus $Y$ is $ab,bc$ or $abc$, and $X$ is $B,AB,Ba$ or $Bc$.

**Case I: $X\ne AB$.** The row omits $A,C$ and has just one positive hue. The edges $ab,bc$ cannot occur at the center: their common choices require either two positives or respectively $Cc,Aa$. The path above must therefore use $Cb,Ca$. Both $A,C$ are supported.

Suppose $B$ is also supported. No generic slot can contain $A$ or $C$: their possible mixed pairs are all central edges, singletons are excluded, and positive pairs are forbidden by §3. Thus $B$ occurs in every row by the requirement for $Ab$. A $B$-slot must be $Ba$ or $Bc$. In particular $Ba,Bc$ cannot both be central edges, so the path from $a$ to $c$ must use $ac$. All six hues are supported. Every non-$B$ slot is negative-only and cannot be a singleton, so **every** slot meets $ac$. This would cover the circle by $F_a\cup F_c$ despite the central edge $ac$, contrary to [the circle-cover obstruction, §1](131067-full-exclusion.md). Hence $B$ is absent, and the path must use $ac$ in this case too. This gives (1).

**Case II: $X=AB$.** Here $B\notin S(p)$ by §3. Also $C\in S(p)$: if $c\in Y$, only $C$ can complete $c$ with **both** $A,B$; if $Y=ab$, a single label completing $A$ with both $a,b$ must be $B$ or $C$. Use the row test of §1.

Both cases have shown, just from a row omitting $C$, that $C\in S(p)$ and $B\notin S(p)$. By symmetry, a row omitting $B$ would require $B\in S(p)$. Thus $B$ is marked. In particular the three slots at even positions starting with $X$ contain $B$; the other three do not.

We detail the remaining angular argument for Case II. Write the six slots as
$$
                    X_0=AB,\quad X_1=Y,\quad X_2,\quad U=X_3,\quad X_4,\quad X_5 .
$$
For a slot $V$ with a neighbor $W$ use
$$
 D(V,W)=\{i:\exists w\in W\ \forall v\in V,\ ivw\text{ legal}\}.
$$
By the [bilateral tangent test, §1](98047-simultaneous-arc-centers.md), the intersection of $S(p)$ with these sets for one slot **and its antipodal slot**, each against both neighbors, is nonempty. If that intersection is a singleton its hue has no unit witness at $p$, in particular cannot occur in this word. This test uses only the local triangle list and dense genuine opens, not special hypotheses on the cited profile. In addition $C$ has a unit witness: otherwise the unit shadows of a neighborhood of $p$ avoid $C$, while the common choices for the robust edge $Ab$ after deleting $C$ are $Ba,Bc$, contained in a star. This is impossible by [the common-star lemma](common-star-no-genuine-support-continuum.md) on a witnessing continuum in that neighborhood.

The tangent intersection for slots 0 and 3 lies in
$$
                    D(AB,Y)\setminus U\ \subseteq\ \{C,a,b\}\setminus U,
$$
since $Y\subseteq abc$ and $c$ has no common completion with $A,B$ there. The only possibilities for $U$, which lacks $B$, are
$$
                      Ca,\ Cb,\ a,\ ab,\ ac,\ bc,\ abc.
$$
Indeed $A$ cannot be a singleton or paired with a negative, nor paired with supported $C$; $C,b,c$ cannot be singletons.

* $U=ab$ or $abc$ leaves at most $C$, and $U=Ca$ leaves at most $b$, impossible by the witnesses. For $U=Cb$ at most $a$ remains. If $a$ is in $Y$, this too is impossible. Otherwise $Y=bc$. Then $bc,Cb$ are excluded as central edges by those slots; $ab$ also cannot be central because the row $AB:bc$ gives it no common choice. This leaves no $b$-to-$c$ path.
* If $U=a$ or $ac$, the common choice for $Ac$ against $U$ needs $C$ on each neighbor. Thus $X_2=X_4=BC$. The slot $X_5$ is adjacent to both $BC,AB$, so omits $C$ and contains $b$ by the initial row test. But $D(BC,U)\subseteq\{A,b\}$; the tangent test at 2 and 5 leaves at most $A$, witnessed in slot 0.
* Thus $U=bc$, excluding the edge $bc$. If $ab$ were a central edge, the choice against $U$ would need $C$ on both neighbors, again $X_2=X_4=BC$. Then $X_5$ must be $bc$ or $abc$: it omits $C$ and cannot be the central edge $ab$. Now $D(BC,bc)\subseteq\{A,b,c\}$, leaving at most $A$ at 2 and 5, again impossible.

So $ab,bc$ are absent from the graph. Since $B$ is absent as well, the only remaining path uses $Cb,Ca,ac$. This proves (1) also in Case II.

Finally in (1), any slot without $B$ has only negatives: $A,C$ cannot be singletons, paired together or paired with a negative. Such a slot cannot be a singleton, and $ac$ itself is a central edge. It is therefore $ab,bc$ or $abc$. Since $Bb$ is not a possible slot, $B,b$ alternate in opposite phases, proving the claim.

## 5. Charged sites and a common partner

Let $Z_+$ be the union of sites with a simple cycle through any positive hue. This is locally finite. Indeed a cycle using a positive pair is covered by §3; any other such cycle is covered by §4 up to permutation. In each case at least one positive hue is marked, giving local finiteness by the gap.

Take the canonical charges of [the two-circle bypass, §1](two-circle-bypass.md) on all edges with a positive end. Their cycle loci are locally finite. At any one site they are simultaneously realized by a circulation on $G_p$: take a sufficiently small positive loop around the site avoiding all other $Z_+$ sites, with edge words in $G_p$ by upper semicontinuity. Only the coefficients with a positive end need be canonical. All positive-pair coefficients vanish by §3. Deleting these zero coefficients leaves a circulation on $G'_p$. Say $p$ is **charged at $A$** when some $A$-incident coefficient is nonzero; then both $Ab,Ac$ are nonzero by conservation and both are on cycles in $G'_p$. Each has a partner of opposite nonzero coefficient on a common continuum by the bypass pairing.

Such a site exists. Take a genuine $A$ point with genuine unit neighbors of all five other hues, using a finite non-five-colorable unit graph translated into the genuine opens. If every $A$-vertex missed a hue among its neighbors, one could recolor them all simultaneously. Apply [the signed paired-contact theorem, §4](two-paired-robust-contacts.md) with $i=A$. Its nonzero coefficient is the loop coefficient just defined: the small star's oriented triangle counts cancel to its boundary count, which is independent of the loop in the punctured neighborhood.

No site charged at $A$ marks both $B,C$. Indeed take its $Ab$ partner. This partner is also charged at $A$, hence by §4 marks at least one of $B,C$. If the first site marked both, the common mark and shared components would force distance one. But all palettes outside $Ab$ contain $C$ (only $BCa,BCc,Cac$ remain), contradicting the first site's $C$ mark by §2. The same reasoning applies for each positive hue.

Call a site of (1) **type $B$**, for its missing positive hue. It is charged at $C$ as well whenever charged at $A$: $G'_p$ is a single pentagon, so every edge has nonzero coefficient. Any two distinct type $B$ sites have distance **greater than one**. Smaller distance is excluded by the $B$ mark. At equality, the second circle near the first site would miss $B$, since that site lacks $B$ in its support. Hence the opposing $b$ mark puts an entire through-arc of $F_b$ at the first site by closedness, impossible by its own $b$ mark and §1.

Now fix a site $p$ charged at $A$, say of type $B$. Its partners on $Ab$ and $Ac$ must both be type $C$, since both are charged at $A$, they are within one of $p$, and type $B$ is excluded. They lie in the same $F_A$ component, hence are within one of **each other**, so by the same separation they are a single site $q_A$. Thus $p,q_A$ share components of $A,b,c$. Similarly $p,q_C$ share components of $C,b,a$ for some $q_C\ne p$.

## 6. No negative slot survives

Choose a generic point $y$ on the unit circle of $p$ supporting $b$, avoiding the two unit circles of $q_A,q_C$. This is possible since the $b$ mark gives open arcs and each excluded circle meets the first in at most two points. Its support is contained in $abc$ by §4.

The distances of $y$ to $q_A,q_C$ are strictly on the **same** side of one by nonstraddling on the $b$ component through all three sites. Move $y$ a sufficiently small distance radially so its distance to $p$ is strictly on the other side. At the moved point $b$ is impossible by that common component. The shared $c$ component of $p,q_A$ excludes $c$, and the shared $a$ component of $p,q_C$ excludes $a$. No other hue is available in a small enough neighborhood of $y$ by closedness of the six supports. This contradiction completes the proof.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
