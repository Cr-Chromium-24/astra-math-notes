# Excluding 245695: the arrival endgame

Use the prepared $M_+$ sample of [strict seams](245695-strict.md) and all arrivals for the choice of carrier furnished by [signed succession](245695-signed-arrivals.md); write it as 1. Use that note's seventeen indices, its notation $I=1j,\ J=kl,\ b$, and the [standalone endgame replay](verify-245695-endgame.js). This note applies the geometric arguments of the 98047 endgame with **new finite tests**. In particular no universal 3-witness at a 4 or 5 site and no general prohibition of $456$ arcs is used.

**Result.** The prepared sample is impossible. By the complete-non-guard ordinary transfer, closed-admission minimization, opening and purification used in [core local finiteness](245695-core-local.md) and [strict seams, §1](245695-strict.md), an ordinary six-coloring of the real or real-algebraic plane cannot have every unit-equilateral-triangle palette in 245695, or in any permuted copy.

## 1. Plain charts give exact complementary slots where needed

Write $M$ for an arrival alternating its missing non-6 label $b$ on every generic chart, and $U$ otherwise. We call these marked and plain. For an inactive end use any guaranteed projected alternator as a mark. The replay checks that every state with a nonempty family of zero-count words has such a mark. These definitions suffice for the one-hue packing and reciprocal results; they do not require detecting hidden 6 occurrences in projected $45$ slots.

The columns give all words (including rotations) and those failing to alternate $b$.
$$
\begin{array}{r|rr@{\qquad}r|rr}
 6&150&54&10&62&18\\
 14&166&54&25&62&18\\
 28&150&54&32&166&54\\
 41&54&18&44&54&18\\
 48&56&18&57&56&18\\
 61&56&18&66&254&24\\
 104&54&18&107&54&18\\
 114&70&18&118&56&18\\
 122&218&0&&&
\end{array}
$$
Every word failing that alternation has two active slots, empty intersection of its projected adjacent unions, a $J$ slot and all five non-6 hues. Moreover it has an **exact** $J$ slot. The only concern is $J=45$; here the replay checks that one $45$ is adjacent to $I$ in each such word, and $S\cap D(I,\{6\})=\varnothing$. Indeed at 48 the unique common guard neighbor of $I=12$ is the missing 3, and at 66 the unique common guard neighbor of $I=13$ is the missing 2; 122 has no such word. An actual 6 in that adjacent slot therefore violates the transverse row test *before* projection.

Consequently all limiting secants at a plain site in each of the four supported non-6 hues separately lie in a strict open half-plane. For $I$ this is double-arc isolation. For $J$, use [the charged-arrival collar argument, §2](98047-arrival-states.md). In detail, for an interior bearing $u$ of an exact $J$ arc the two continua in $F_1\cap F_k,F_1\cap F_l$ through the site have strict opposite projection signs by [charged polarity](245695-charged-polar.md). Fixed short points on them exclude one closed hue on the outer collar and the other on the inner collar by strict straddling. There are only these two hues near the exact arc, so the collars are genuine in opposite hues. A contrary limiting secant of either full support would, after genuine approximation, translate by $u$ into the genuine collar of its own hue. Zero projections are excluded by bracketing on the arc. This proves the four half-plane properties. In later sign arguments any projected $J$ slot, even a $456$ slot, still separates the two charged secants by charged polarity.

## 2. Contact tests and packing

For each ordered pair of arrival rows $p,q$ with a target cycle through $I_p$, try each inside omission $h\in I_p$. Apply [the signed-arrival one-end reduction](245695-signed-arrivals.md) with the corresponding families, restricting $M$ to words alternating $b$, requiring a word failing this alternation in a $U$ role, and requiring some active target word to survive. The following counts are before and after the equilateral-apex deletion:
$$
 \begin{array}{c|rr} UU&168&168\\ UM&10&9\\ MU&9&8\\ MM&104&104\end{array}.
$$
At $6\leftrightarrow66$ simultaneous words must agree on whether each alternates its own missing label. As checked by the replay, any disagreement has $23$ and projected $45$ at one equal absolute bearing. At each equilateral apex of the arrow, the simultaneous slot there must avoid both sets by translation, and must avoid 6 by the guard veto against $45$. So it is genuinely 1 and neither apex can support 1. Yet in the fitted exterior alternatives with the exterior omission, some slot 1 or 5 at one end contains 1, forcing at least one apex to support it. This is the argument of [98047 contacts, §1](98047-arrival-contacts.md); a possible extra 6 at the projected $45$ only strengthens the first exclusion.

On $MM$ the missing hues agree; on $UU$ they differ. The only $MU$ arrows are
$$
                 \{66,122\}\longrightarrow\{61,118\}
$$
and the only $UM$ arrows are the reversals or $66\to14$. At each site of index 61 or 118 every word contains 2. Thus at most one unit neighbor can alternate 2: two such neighbors would have identical absolute phases because they both omit 2 at that common chart index. The [same-phase diameter gap](same-phase-alternator-diameter.md) would put 2 at the midpoint, this very site, which lacks it.

For clarity we give the remaining finite and geometric inputs for [the two-step packing argument, §§2–4](98047-arrival-contacts.md). On a $UU$ arrow, one entire short side of the reciprocal circle at $p$ about $q$ omits $b_q$, because $p$ supports $b_q$ and has its strict half-plane. At $q$ the exterior of the incoming seam omits both labels of $I_p$ for the same reason. Retain the fitted simultaneous pairs on that possible side:
$$
 \begin{cases}
 W_0=I_p,\quad h\notin V_0,&\text{inside},\\
 W_0\cap I_p=\varnothing,\quad V_0\cap (I_p\setminus\{h\})=\varnothing,&\text{outside},
 \end{cases}
 \qquad b_q\notin V_0 .
$$
For each retained state and omission the replay verifies that the nonempty list of such $V_0$'s has a common hue in $I_p$, and $1\in V_0$ implies $V_0=I_q$. This gives a one-sided return arc at $p$ in one of the two hues.

If all ends at a plain site are plain, there are at least four ends, since the two active slots lie on different disjoint seams. The geometry of the cited §§3–4 gives at most two returns in each hue, exactly four ends and two antipodal seams. To recall the argument, write $p=0$; a return from unit $e_i$ has tangent $d_i=-\beta_i R e_i$, with $R$ positive quarter-turn and $\beta_i=\pm1$. In a fixed hue nonstraddling gives each end a distance sign $\sigma_i$ against the component through zero. For two nonparallel ends returning in that hue, differentiation gives $\sigma_l\beta_i\det(e_i,e_l)>0$ and its reverse, so $\sigma_i\beta_i,\sigma_l\beta_l$ are opposite. For antipodes both distance signs are positive by the circular formula, and opposite secants are excluded by the half-plane property, giving the same conclusion. Thus at most two. Correct the tangent by a sign reversal on returns in $j$, writing it as $-\eta_i R e_i$. Every corrected tangent has the same strict projection sign against any interior exact direction of a given seam by the opposite cones. If $a_i$ denotes the inward angular sense at end $i$, comparison near end $l$ gives $\eta_l a_l\eta_i\det(e_i,e_l)>0$ for nonparallel ends; hence $a_i=-a_l$. The two left ends and the two right ends are therefore antipodal pairs.

Take a return in 1, so $V_0=I_q$. Inside one would have $W_0=W_3=I_p$, incompatible with this return by translation. Sufficiently near on the outside the chart would have zero active slots because there are just the two antipodal seams of length below $60^\circ$. The replay checks that the only index pair permitting either returning alternative is $10\to32$. That child cannot itself have all ends plain. Thus each arrival is marked or has a marked end within at most two steps, allowing an inactive last end. A given end has at most four origins by uniqueness for each literal pair. The one-hue unit gap now gives at most $126(2R_0+5)^2$ arrivals in any disk of radius $R_0$ by the cited packing argument.

## 3. The marked attachments

Here are the full replacements for the finite inputs to [the marked-attachments proof](98047-marked-attachments.md). Call an arrival sparse if no chart has two active slots, otherwise branching. A plain arrival is branching by §1. Test a sparse source and a sparse active end, with the other end sparse active or inactive. On sparse roles restrict to words of count at most one and still require an active word; on inactive roles allow every zero-count family in the signed-state enumeration. Apply the one-end reductions at the common $h$, requiring disjoint end marks, the cross-end through-arc exclusions, and then a common retained source word displaying $I$. The counts are $3064,135,92,92$ for individual tests, passing individual ends, compatible ordered choices and common-word choices. Every second end is inactive. The only sparse-to-sparse index pairs under these hypotheses are
$$
 28\to\{25,32\},\quad
 \{44,107\}\to\{41,48,104\},\quad
 \{66,122\}\to\{57,61,114,118\}.
$$
No two such steps concatenate.

For missing label $3,4,5$ a marked site cannot send to a plain one by §2. All descendants would stay marked with the same missing label. At most one unit neighbor can alternate that label by the same-phase diameter gap and the missing label at the center. Thus all descendants are sparse, with the other end of each outgoing seam inactive. This contradicts the sparse test. So all marked arrivals miss 2. In particular the $66\to14$ mixed possibility is gone.

Every remaining mixed arrow is reciprocal, joining a marked $A$ of type 66 or 122 and a plain $C$ of type 61 or 118. Indeed in either direction the one-end replay has 16 state-and-omission choices, with 2408 interior and 2548 exterior fitted compatible pairs. If $h=1$ then every exterior pair has $V_0=I_q$ and the interior omits 1 there by the omission. If $h\ne1$ the interior has $V_0=I_q$ and the exterior omits 1. This is a reverse seam ending at the first site. Each $C$ has at most one such $A$ by the all-word 2 property; each $A$ has at most one $C$ by uniqueness of the incoming 14.

The remaining reasoning of the cited §§2–3 is unchanged. A marked arrival not of type $A$ has no plain successor, hence is sparse with just one marked successor, necessarily branching by the sparse table. Only $A$ can be branching among marked sites. An $A$ must have a plain successor: if it had none its unique marked successor would have to send back to it by the missing-mark rule, forcing $A$ to be branching. Here a marked successor of $A$ cannot itself be of type $A$, since 13 is not robust there. Thus each $A$ has its reciprocal $C$. Its incoming 14 is taken; an incoming marked neighbor must use 15, since $J_A=45$. The only possible further attachment is a reciprocal marked $B$ of type 57 or 114. Hence plain sites exist, and on deleting the marked sites an unmatched plain site has indegree at most two and outdegree at least two. A matched plain $C$ has indegree at most one and outdegree at least one; its removed parent used 13.

## 4. No balanced patch

Use [the balanced-patch proof](98047-no-plain-patch.md). The following specifies the full transfer, including the changed tables. In common absolute bearings let $A_p$ denote the active indices, $B_p$ the indices carrying $b_p$. Classify a word as $0$ if alternating $b_p$, otherwise $N$ or $A$ according as its two active slots are nonantipodal or antipodal. Enumerate all plain-capable rows and their compatible word pairs for different missing labels, with a target cycle through the source pair, discarding the mismatch at $6\leftrightarrow66$ from §2. The counts are
$$
 \begin{array}{c|rrrrrr}
     &00&AA&NA&NN&0N&N0\\\hline
     &3352&1260&414&396&216&48
 \end{array}
$$
All $0N$ cases are $66\to32$, and all $N0$ cases $66\to14$. Whenever neither word has type 0, $A_p=B_q$ disjoint from $A_q$, and an $N$ target requires $A_p=A_q+3$ and an $N$ source. In particular an $A$ source always gives an $A$ target. The code shifts the second word by three to restore absolute indices. This is a subset of the transfer alternatives of the cited §2 under the role correspondence in [the signed arrival table](245695-signed-arrivals.md); no new exceptional transition is introduced.

Suppose an unoriented graph ball of radius eight in the plain graph consists of balanced sites, where indegree equals outdegree. By §3 every site there has two parents and two successors before deleting marked sites. It has exactly two disjoint outgoing seams with one active end each. At a matched $C$ the sole plain parent uses 15 since $J_C=35$.

The signs and tangent-gap argument of the cited §3 apply: use the sign of distances minus one between the two $F_1$ components on each arrow as in [signed arrivals, §3](245695-signed-arrivals.md). Against an exact interior direction $u$, a limiting $F_1$ secant $d$ has $\sigma u\cdot d<0$ for that sign $\sigma$. On either an $A$ or an $N$ chart the two seams have opposite signs. For antipodes this is immediate; for slots 0 and 2 the exact $J$ slot guaranteed in §1 is on the third axis by charged polarity. The two charged secants through 1 project with opposite signs on that axis, whereas equal signs on the active slots would force the same sign by $e_0+e_2=e_1$. At a site with two nonparallel parent displacements, the incoming tangents cannot lie in the same open gap of the grid of rays $Re_m$. The two parent distance comparisons would confine all component secants to the cone between those tangents, incompatible with the opposite projections.

For explicitness the remaining deductions in the cited §§4–5 specialize as follows.

* For a type $N$ chart at an unmatched target other than 32 within radius seven, both parents must have type $N$ with active sets shifted by three from the target. Each parent's displayed slot on the incoming seam gives $q-p_i=-e(t+m_i\kappa+\delta_i)$, $\kappa=\pi/3,\ 0<|\delta_i|<\kappa$, $m_i\in A_q$. Its inward tangent $d_i=\operatorname{sgn}(\delta_i)R e(t+m_i\kappa+\delta_i)$ projects negatively on $e_{m_i}$. Both $m_i$ are the same positive-sign index. The other index is two steps away modulo six in one sense, so requiring positive projection on it makes the two offsets have the same sign. They are distinct, giving the forbidden common open grid gap. At type 32 or a matched site within radius six there is a plain parent of pair 15, neither exceptional nor matched. It cannot send a $0N$ arrow, hence would be the excluded $N$ site. Thus within radius six every chart failing $b$-alternation is of type $A$.
* At any unmatched site within radius four choose an $A$ chart and its positive seam. If the active target is unmatched, it and both parents have type $A$ on that chart, by the table and the preceding paragraph. Their parent active pairs of indices are the same $B_q=\{m,m+3\}$, disjoint from $A_q$. Write $q-p_i=\eta_i e(t+m\kappa+\delta_i)$, $\eta_i=\pm1,\ 0<|\delta_i|<\kappa$. The inward tangents $-\eta_i\operatorname{sgn}(\delta_i)R e(t+m\kappa+\delta_i)$ must have the same strict projection sign on an index of $A_q$, so $\eta_i\operatorname{sgn}(\delta_i)$ agree. Equal $\eta_i$ give the forbidden tangent gap. Opposite $\eta_i$ and opposite offset signs give, after reordering and a possible index shift by three, $p_1=q-e(a),\ p_2=q+e(b),\ d_1=Re(a),\ d_2=Re(b)$ with $0<b-a<2\kappa$. Differentiating squared distance to the other parent along each tangent gives $-2\sin(b-a)<0$. Both incoming arrows would be negative, contradicting the chosen positive seam.
* Thus every unmatched site within radius four sends its positive arrow to a matched $C$, so has pair 15. Take the ball center if unmatched, otherwise its unique plain parent, necessarily unmatched of pair 15. Its two distinct plain parents cannot use 15 because that edge is not robust there. Thus both are matched and both use 14, contradicting uniqueness of a parent for a given literal pair.

Finally [the cited §6](98047-no-plain-patch.md) gives a balanced radius-eight ball. The nonempty plain graph has everywhere nonnegative outdegree minus indegree and the uniform quadratic packing bound of §2. In a finite graph sum directly. Otherwise disk counts $N(r)$ have $N(r+10)-N(r-10)=o(N(r))$ on some integer sequence, since the contrary gives geometric growth. Unit edges and bounded degree make the sum of the degree differences $o(N(r))$ in those disks. Thus the unbalanced sites and their radius-eight graph balls cannot cover the radius-$(r-8)$ disk's sites. This contradiction finishes the exclusion.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
