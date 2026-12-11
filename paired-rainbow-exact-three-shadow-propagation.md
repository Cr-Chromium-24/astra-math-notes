# An exact three-support mate contact inherits a full shadow

*Research note, 12 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

Use the two complementary rainbow coface (canonical 245724): fine mates $a,\bar a;\ b,\bar b;\ c,\bar c$, allowed unit triangle palettes all twelve mate-pair triples and $abc,\bar a\bar b\bar c$. The result applies also to the one-rainbow coface (241501), since we only use the larger allowed list.

**Theorem.** Suppose $p$ has exact fine support $S(p)=\{a,\bar a,b\}$, where $b$ is a single literal of a second axis. If there is **any** $w\in F_b$ with $|p-w|=1$, then $S(p,1)\subset F_c\cup F_{\bar c}$, the remaining axis. The hypothesis requires the very same literal $b$, not just its axis. In particular it holds if $p$ is a mate of an inherited axis-$A$ circle centered at $w$ and $w$ has both full outside mate axes, as in the intended circle propagation. It does not apply if $w$ only supports $\bar b$ of that axis.

Use the genuine conull fine representatives, angular charts, and robust graph as in [paired cofaces circle rigidity](paired-rainbow-cofaces-circle-separation.md). The local robust graph must be connected and has no mate edge. Because the local support list is exactly these three literals, both $ab$ and $\bar a b$ are robust. Therefore on every full six-slot angular chart there is a legal rim word for each of these two common links retaining all chart lists. This is the continuum true-wheel transfer in that note, not a claim of fixed-center angular density at $p$. We also use the [two-apex forcing rule and ghost adjacency table](paired-rainbow-exceptional-ghost-rotors.md), including its bilateral pure sectors. The signs $+$ in $a,b,c$ may be chosen so that the singleton at $p$ is called $b$: if its original sign is negative, switch all six signs simultaneously in the **upper two-rainbow profile**, which is invariant under this relabeling. Thus the proof treats both initial signs even in a one-rainbow sample without asserting that a single realized rainbow has been preserved under that sign switch.

## 1. A pure $b$ tangent sector rules out each transverse $F_b$ neighbor

A bilateral genuine $b$ punctured sector through $p$ includes a short straight segment through $p$ in $F_b$ (including its center by closure). If a unit joining vector $w-p$ has nonzero dot product with this line's direction, the two halves of the segment strictly straddle the unit sphere about $w$. The brackets persist around $w$, so any genuine $b$ point sufficiently close to $w$ would have an exact unit neighbor on the segment. This contradicts genuine-to-closed same-hue noncontact. In particular two nonparallel such lines exclude **every** $F_b$ unit neighbor of $p$; whenever a line-direction argument below is available on an open angular chart one may instead choose an interior angle with transverse dot product for the particular fixed $w$.

## 2. No genuine $\bar b$ on the rim

Because $p$ supports $a,\bar a,b$, the only possible genuinely fine rim labels are $h\in\{\bar b,c,\bar c\}$. The common link of the three supported roots is just the edge $c\bar c$. Thus if $\bar b$ genuinely occurs in an angular interval, both its adjacent sites lie on nongenuine circular arcs. On a subinterval take the full chart of exact support lists.

The two codegrees from root pairs $a\bar b,\bar a\bar b$ are $\{\bar a,b\}$ and $\{a,b,\bar c\}$. More decisively, mandatory robust $ab$ has the exact common matching $\{\bar a\bar b,c\bar c\}$, so its rim partner of a genuine $\bar b$ is $\bar a$. Mandatory robust $\bar a b$ has the common graph
$
    \{a\bar b,\ c\bar c,\ a c,\ \bar b\bar c\};
$
the only possible neighbors of $\bar b$ are $a,\bar c$. Thus each exact two-list at either adjacent slot contains $\bar a$ and at least one of $a,\bar c$. The mate pair $a\bar a$ cannot support a circular arc. Both adjacent ghost lists are therefore $Q=\{\bar a,\bar c\}$.

This $Q$ mixes the first and third retained probes. On these two coordinates $\bar b$ has signs $(- ,+)$. A circular ghost arc of $Q$ with this genuine neighboring $\bar b$ forces the **opposite** signs $(+,-)$ at the tangents to the arc through $p$, by the two-apex/one-neighbor sector argument. Among $a,\bar a,b$ those joint signs pick only $b$. Both directions from the $+60^\circ$ and $-60^\circ$ ghost slots give bilateral pure $b$ sectors (the sign conclusion uses the adjacent $\bar b$ with the respective opposite apex branch in each case). Their tangent lines are nonparallel, contradicting the $F_b$ neighbor by §1. Consequently every genuinely fine rim label belongs to $C$.

## 3. Every ghost angular list meets $C$

A ghost pair avoiding $C$ is a nonmate $A,B$ pair. If its signs agree in the $abc\mid\bar a\bar b\bar c$ split it cannot be adjacent to another ghost slot by the exact ghost adjacency table. Its adjacent genuine $h\in C$ would force $\bar h$ in the nominated list via the robust $ab$ common matching, impossible. Hence only the opposite-sign pairs $P=a\bar b$ and $P=\bar a b$ need be considered.

Neither such $P$ can be adjacent to any genuine $h\in C$. Check the full codegrees against $a$ and $\bar a$:
$
\begin{array}{c|cc}
h&N(ah)&N(\bar a h)\\ \hline
c&\{\bar a,\bar c,b\}&\{a,\bar c\}\\
\bar c&\{\bar a,c\}&\{a,c,\bar b\}.
\end{array}
$
In each column row combination at least one of the two root tests misses each opposite-sign $P$ avoiding $C$.

Its ghost neighbors must lie in the same ghost-pair triangle as $P$; either possible neighboring list $Q$ meets $C$ in exactly one literal $h_Q$. On the unique probe mixed by $Q$, its other neighbor must have the same sign as $P$, equal on that probe to $h_Q$'s sign. If that other neighbor were genuinely in $C$, it would therefore have to be $h_Q$, which is impossible by true-to-support unit noncontact from $Q$. The exact four cases are:
$
\begin{array}{c|c|c|c|c}
P&Q & \text{mixed probe of }Q & P\text{'s sign there}&h_Q\\\hline
a\bar b&\bar a c&2&+&c\\
a\bar b&b\bar c&3&+&\bar c\\
\bar a b&a\bar c&2&-&\bar c\\
\bar a b&\bar b c&3&-&c.
\end{array}
$
Thus both $\pm1$ and $\pm2$ neighbors of $P$ are ghosts. At each slot $\pm1$, its two neighboring ghosts must be the same list (two different other pair types have opposite signs on its mixed probe). Hence slots $\pm2$ are $P$ again, and their adjacency excludes a genuine antipode. The whole chart is therefore ghost, alternating $P,Q$.

We can now list all four surviving **combinatorial** possibilities before imposing the two robust edges and the sector lists:
$
\begin{array}{c|c|c|l}
P&Q&\text{third pair }R& \text{outcome}\\\hline
a\bar b&\bar a c&b\bar c& R\cap S(p)=\{b\}\\
a\bar b&b\bar c&\bar a c& \text{the common word for }ab\text{ is impossible}\\
\bar a b&a\bar c&\bar b c& R\cap S(p)=\varnothing\\
\bar a b&\bar b c&a\bar c& P\text{ is itself the mandatory robust pair }\bar a b.
\end{array}
$
For the second row, $ab$ excludes $a$ at $P$, forcing $\bar b$, and its matching then requires $\bar a\notin Q$ at each neighbor. For the last row, a peripheral list containing exactly the two tested root hues is impossible in their common residual word. The empty sector in the third row is impossible by the inherited-sector lemma. Both alternating starting parities have the same analysis. The first row forces bilateral genuine $b$ sectors in three distinct unoriented directions, again contradicting §1 for the stated literal neighbor $w\in F_b$.

Thus dense angular charts at $p$ all consist of fine singletons or ghost lists meeting $C$. Their sites belong to $F_c\cup F_{\bar c}$ and closedness gives the entire circle. In particular this removes every exact-three bad contact from the propagation of a full two-outside-axis center. Neither the one-full-pair four-literal lists nor the five-/six-literal cases have been treated here; a higher-support exception cannot be replaced by an exact-three contact without a separate theorem.

## 4. Four supports with the two singleton signs equal also propagate

Assume instead $S(p)=\{a,\bar a,b,c\}$ where the two outsider singletons have equal signs in the allowed rainbow split (rename all signs to make them positive). If $p$ has a unit neighbor $w\in F_b\cap F_c$, its entire circle lies in **one** of the two outside axes. This holds for both cofaces. A genuine rim point is either $B=\bar b$ or $C=\bar c$ in the table below; these capitals denote literals only in this section. To save table space write $A=\bar a$, and still call the axes $A$-axis, $B$-axis, $C$-axis.

If $B$ is genuine, both neighbors have ghost intervals (the common link of the four roots is empty). For an adjacent ghost list $Q$, the three codegrees from $a,A,c$ require meeting respectively $\{A,b\},\{a,b,C\},\{C,b\}$. Thus the only way to avoid $b$ is $Q=AC$. Its mixed probes and the genuine $B$ then force a pure $b$ tangent sector just as in §2; choosing an interior angle transverse to the fixed $w$ contradicts $w\in F_b$. Hence $Q=bx$. The possible robust pair edges incident to $b$ must have the following partners among the single slot $x$:
$
 ba:\ A,\qquad bA:\ a\text{ or }C,\qquad bc:\ C.
$
These read from the same-sign common matching for $ba,bc$ and the opposite-sign common four-cycle for $bA$. Similarly at a genuine $C$ chart the neighboring list is $cx'$, and its possible robust edges are $ca:x'=A$, $cA:x'=a$ or $B$, $cb:x'=B$. If both true literals occur, the resulting maximal edge graph is disconnected: if $x=C,x'=B$ then $a$ has no edge; if just one equality holds then $bc$ is absent and to connect $a$ forces two disjoint singleton edges; if neither holds then each of $b,c$ has degree at most one and $aA$ is forbidden. Thus the rim's genuinely fine labels cannot use both axes.

A chart with a genuine $B$ has every slot list meeting the $B$-axis. If a ghost pair avoids that axis, it cannot be next to $B$ by the preceding codegree/sector test. A same-sign ghost pair cannot neighbor another ghost either, so the avoiding pair must be one of the opposite-sign $A,C$ cross pairs. The argument of §3 with $B,C$ exchanged shows that such an avoiding pair forces a wholly ghost alternating chart: the two arc partners contain one $B$-axis literal, and the no-opposite-sign rule precludes their having a genuine $B$ as the other neighbor. Since there are no true $C$ labels by the previous paragraph, there can then be no genuine slot in that chart, a contradiction. The statement for a true $C$ chart is symmetric.

For wholly ghost charts, among the six alternating pairs of lists on the two ghost triangles, the pairings $(aB,Ac)$ and $(aC,Ab)$ are excluded because their omitted-pair sectors reduce respectively to pure $b$ and pure $c$, forbidden by $w$. The four surviving possibilities and their exact maximal robust graph rows are
$
\begin{array}{c|c|l}
\text{alternating lists}&\text{axis meeting both}&\text{possible robust edges}\\\hline
aB,\ bC & B\text{-axis}& ac,\ Ab,\ Ac,\ bc\\
Ab,\ Bc & B\text{-axis}& ab,\ ac,\ Ac\\
Ac,\ bC & C\text{-axis}& ab,\ ac,\ Ab\\
aC,\ Bc & C\text{-axis}& ab,\ Ab,\ Ac,\ bc .
\end{array}
$
To verify each edge, take $J_{ij}$, the matching of the unused mates and the third full pair when the root signs agree, or the four-cycle adding the two lawful cross edges when they disagree. Retain the edge exactly when $J_{ij}$ contains at least one edge joining the two indicated rim lists; repeating that edge is sufficient for the alternating word. No common graph intersection between a $B$-axis row and a $C$-axis row is connected on $a,A,b,c$. In addition, neither $C$-axis row can coexist with a true $B$ somewhere: in its first row $ab,Ab$ are both needed but incompatible choices of $x$; in its second row $ac$ is absent, and connecting $a$ forces $ab$, hence $x=A$, which leaves only $ab,Ac$. The comparison of $B$-axis rows with true $C$ is symmetric. Consequently every possible chart in the single actual local robust graph must have the same chosen axis. Dense charts plus closedness give its complete unit circle.

This does not cover opposite-sign outsider singletons. For example the list $S=\{a,\bar a,\bar b,c\}$ still admits the necessary local data of a wholly ghost alternating chart $\{a,\bar c\},\{\bar a,b\}$ with forced tangent-sector list $\{\bar b,c\}$. Both labels then belong to $S$ and to $S(w)$, but no individual label is forced purely in the sector. In the single-rainbow list its compatible robust graph contains the edges $ac,\bar a\bar b,\bar a c,\bar b c$ and is connected, so the two-apex test and the exact-three segment argument do not remove it. This last statement is local chart feasibility, not existence of a whole geometric fixture with the higher-support center.
