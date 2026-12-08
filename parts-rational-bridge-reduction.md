# Exact rational projection of open planar two-list unit-distance constraints

Research note developed and independently checked with OpenAI GPT-6.2 Astra Ultra; not peer reviewed. This is a reduction, not a SAT or UNSAT result for arbitrary Parts-type labels.

## The theorem

Let $D$ be an open subset of the Euclidean plane. Suppose each point in $D$ offers two ordered slots, whose output labels are locally constant (for example, two parent tile labels on each strict overlap chart). Slots may output the same label. A selector is proper when it never produces equal output labels at distance one.

There is an exact Boolean constraint system using **only the variables at rational points** $D\cap\mathbb Q^2$. Besides original unit-edge comparisons between these variables it uses the following virtual binary constraints:

* For distinct rational points $r,s\in D$ with $0<|r-s|<2$, consider either of the two intersections $z$ of their unit circles whenever $z\in D$.
* For each choice of slots at $r,s$ with respective labels $c,e$, forbid that combination if both offered labels at $z$ lie in $\{c,e\}$.

Then **every solution of this rational system extends to a proper selector on all of $D$, preserving every rational slot choice**. Conversely every proper selector restricts to a solution of these rational constraints. No periodicity, match of layer palettes, or regularity of the selector is assumed. The extension statement is on the strict domain $D$; it does not impose or preserve specific seam choices.

The virtual condition simply says that $z$ must have some offered label different from both selected endpoint labels. Each forbidden combination is one binary Boolean clause. For general open charts this theorem is set-theoretic, not a claim that arbitrary chart membership or arbitrary output labels are computable.

## 1. Repairing one walk with exact rational endpoints

The Boolean implication graph has vertices given by the two literals at each point. Equal offered labels at unit-separated literal choices $u,v$ give the implication $u\to\bar v$ and its contrapositive $v\to\bar u$. Thus every implication walk has an underlying unit-step geometric walk. The points at any finitely many occurrences may be perturbed within their respective old open charts without changing the slot labels.

Consider a finite such walk whose endpoints $r,s$ are already rational. We can preserve its prescribed chart/slot sequence, preserve $r,s$ exactly, and change the intermediate locations so that **at most one** is not rational. In the nonrational case that occurrence is between two distinct rational neighbors at distances one, and is exactly one of their circle intersections with center distance strictly between zero and two.

If the original walk is collinear, all its steps are signs of one unit axis $u$. If $r\ne s$, their net signed count is a nonzero integer $m$, so $u=(s-r)/m$ is rational already. If $r=s$, the signs have net sum zero, and approximating the single common axis $u$ by a rational unit axis while retaining every sign keeps the walk closed. A length-zero walk is unchanged. Rational unit vectors are dense on the unit circle by the usual rational parametrization.

If the walk is not collinear, some two **consecutive** step vectors $u,v$ are nonparallel (otherwise all step lines would agree). Rationally approximate every other unit step. To keep the exact rational displacement $s-r$, the sum of the two reserved steps must now be the rational vector $w$ obtained by subtracting all other steps from $s-r$. It is as close to $u+v$ as desired. The original nonparallel condition implies $0<|u+v|<2$, so $0<|w|<2$ for close approximation. The exact two steps are
$$
\frac{w}{2}\ \pm\ Jw\sqrt{\frac1{|w|^2}-\frac14},
\qquad J(x,y)=(-y,x).
$$
Each has length one, and their ordered signs can be chosen to match the original ordered pair continuously. Their sum is rational. The only possibly nonrational location is their shared intermediate vertex. All other prefixes sum rational increments, treating the reserved consecutive pair as a single rational displacement. Since the walk is finite and all old chart memberships are strict, the approximation can be close enough to preserve every chart and slot. Revisited coordinates need not remain identified as nonconsecutive occurrences: being a walk requires just the consecutive implications and the stipulated endpoint literals. Any coincidental identifications that remain are harmless.

For a closed walk with a nonrational base point, first translate the entire walk by a small vector to make its base rational, and then use the same repair. A pair of closed walks sharing a base can be translated by one common small vector before repairing each separately. When endpoints coincide or a two-edge step simply backtracks, the procedure does **not** need a virtual bridge with identical centers: a reserved nonparallel adjacent pair necessarily has nonzero displacement, while a fully collinear walk was handled separately.

## 2. Why eliminating a bridge transmits its implication

Suppose a repaired path has its one nonrational intermediary $z$ between rational points $r,s$. Along that piece write the implications as $a(r)\to b(z)\to c(s)$. When $a(r)$ and the complement of $c(s)$ hold, the first conflict forbids the complement of $b(z)$ and the second forbids $b(z)$. Hence both options at $z$ conflict. This includes duplicate output slots: if both slots have the same label, an endpoint color equal to that label forbids both, and the same two comparisons remain valid for the two choices. The virtual clause forbids precisely this simultaneous endpoint choice (possibly also others), so it implies $a(r)\to c(s)$ in the rational system. If the shared intermediate itself happens to be rational, both original unit implications are already in that system.

There is no need to match choices at the two repaired walk intermediaries, even if they coincide or acquire an extra unit edge to each other or to some other location. Each virtual clause alone implies the corresponding compressed directed piece. All additional geometric edges could only further restrict a continuum selection, and are unnecessary for these proofs. In fact a nonrational bridge point $z=c+u\sqrt q$ with rational vectors $c,u$, $u\ne0$, and positive nonsquare rational $q$ has at most two rational unit neighbors: rationality of the squared distance requires $u\cdot(c-r)=0$, so they all lie on one line. The known two centers are exactly these two. This observation is not needed for the projection proof.

## 3. Completeness, including prescribed rational choices

Necessity is immediate: any proper selector supplies an available compatible slot at every bridge center.

For sufficiency, first suppose the full strict 2-CNF is unsatisfiable. Compactness provides a finite unsatisfiable subformula. The ordinary implication graph criterion then provides two finite directed paths from a literal to its own complement and back. Geometrically these are two unit-step closed walks based at the same point. Translate their common base to a nearby rational point within the same chart, repair them as in Section 1, and compress the possibly nonrational step in each as in Section 2. The rational system now has contradictory paths at the same rational variable. This contradicts rational satisfiability. Thus rational satisfiability implies strict satisfiability.

Now fix a specific solution of the rational system and ask to preserve **all** its rational slot choices. For a satisfiable 2-CNF family, any set $T$ of stipulated true literals is compatible exactly if the original implication graph has no path from a member of $T$ to the complement of a member of $T$. Indeed take the forward closure of $T$ under implications. If it contains a literal and its complement, paths from two members of $T$ plus contraposition produce just such a path. Otherwise set the closure true and its complements false; use any previous satisfying solution on the remaining variables. A clause with a newly false literal has its other literal made true by an implication, so the result is proper. This argument also works for infinite sets of variables.

If the stipulated rational solution failed to extend, this criterion would give an original path from one of its chosen rational literals to the complement of another. Both endpoint points are exactly rational even if distinct. Repair this path leaving both endpoints fixed, and compress its bridge as before. The rational assignment would violate a rational implication, a contradiction. This proves the exact projection theorem.

## 4. Finite consequences for arbitrary Parts tile labels

For fixed labels on the rational Parts double cover, use its strict overlap charts as $D$. The candidate rational sample
$$
Q_m=D\cap[-m,m]^2\cap (m!)^{-1}\mathbb Z^2
$$
is finite and nested, and the union is all strict rational points. Include every direct rational unit edge and, for each eligible pair of endpoints in $Q_m$, both virtual constraints whose centers lie in the full strict domain $D$. The centers need **not** themselves be sample variables. Their parents can be found by exact arithmetic on rational coordinates plus a single square root, using the polygon inequalities of the Parts geometry. Fixed tile labels then give a finite ordinary 2-SAT instance. If all these systems are satisfiable, compactness gives one rational solution and hence an exact continuum selector. Any actual failure has a rational finite section carrying a contradiction; there is no asserted uniform sufficient $m$.

The tile labels may also be completely unspecified. For each finite section introduce finite-domain output variables on the actual parent tiles of its rational points and all its admissible bridges, and encode each finite relation using those labels. For example, a rational endpoint's chosen color is one of its two parent tile labels; a bridge forbids a pair exactly when each of its two parent labels equals at least one of the two chosen endpoint labels. Each section is an exact finite CSP, not necessarily itself 2-SAT with unknown tile labels. Across sections retain the same variable for the same physical tile. All the constraints together are countable and each is finite; compactness over the joint tile labels and rational choices gives an actual, possibly nonperiodic label assignment if every finite section passes. For that assignment the exact projection theorem applies. Conversely a global strict selector clearly passes them all. Thus a failure for every assignment eventually has a finite contradiction, and finite acceptance alone does not certify existence.

For a concrete bridge in the [rational Parts double cover](parts-double-cover-compression.md), take $r=(0,1/25)$ and $s=r+d$, with $d=(B-A)/2$. They have no direct unit edge. Their strict parent pairs in staggered tile indices are $\{(0,0),(0,1)\}$ and $\{(0,1),(0,2)\}$. One unit-circle intersection has parents $\{(-2,-1),(-1,0)\}$. If all three of these lists equal the same two distinct colors (e.g. by assigning their tiles respectively $a,b,a$ and $b,a$), the virtual relation forces the two rational choices to use the **same** color despite their non-unit separation. This works in an arbitrary surrounding nonperiodic assignment.

For a full-plane coloring from a successful strict assignment, [the earlier selector regularization and closure-list extension](parts-selector-regularization.md) applies, but it need not preserve every specific rational choice used as input. The exact generator [parts_rational_bridge_clauses.py](parts_rational_bridge_clauses.py) takes explicit finite rational point lists, finds strict parent indices for ordinary edges and both bridges, and encodes the forbidden endpoint choices when a tile-label function is supplied. Its built-in test is a two-bond arithmetic sanity check, not a palette search. Computability extends to explicitly given rational polygonal chart families whenever all charts in a bounded box can be effectively listed with certified completeness. It says nothing about effective descriptions of arbitrary charts, and gives no bound on a contradiction's diameter, number of edges, or required denominators.

Nothing here decides the six-color case for this cover; it provides a complete, finitely checkable obstruction language separating exact unit geometry and arbitrary physical tile labels.

