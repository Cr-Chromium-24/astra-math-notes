# Arbitrarily large connected closed axis traces are mandatory in 241500

*Research note, 12 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

In a conull genuine weak normal form of palette profile 241500, write the three closed axis supports
$
             A_i=F_{+i}\cup F_{-i},\qquad i=1,2,3.
$
Then **every closed disk of radius $R>0$** contains a compact connected subset of one $A_i$ of diameter at least $\sqrt3 R$. Every closed square of side $L>0$, with any orientation, contains one of diameter at least $L$. In particular the component diameters of this merged closed cover are not uniformly bounded. This does not assert a single actual unbounded component, a true-open axis of comparable extent, or impossibility of the profile.

## 1. The merged local contact graph is always a forest

Use robust edges of the [closed-cover cycle theorem](robust-contact-cycles-closed-cover.md), so the edge at a given point means continua arbitrarily near it in the corresponding pair intersection. A merged edge $ij$ is robust at $p$ iff one of its four fine cross pairs is robust at $p$. For necessity, every nondegenerate continuum in $A_i\cap A_j$ is covered by the four closed fine pair intersections. Baire gives one pair condition on a nonempty relatively open part of this continuum, and a small subcontinuum there by boundary bumping. On shrinking neighborhoods at least one of the finitely many fine pair types recurs arbitrarily close. Sufficiency is immediate.

If the three macro edges were robust at $p$, $S(p)$ would meet all three axes. With exactly three supports the [unique-sector junction theorem](241500-three-axis-junction-separator-and-sectors.md) prevents all three required fine edges. With four supports on all three axes, write $S(p)=\{a,\bar a,b,c\}$. The [four-support partner table](241500-robust-cross-axis-four-cycles.md) shows, after some choice of labels with the same axis structure, that the singleton $b$ has at most one robust fine edge. It cannot provide both required macro contacts of its axis to the other two axes. The five-support table with $S(p)=\{a,\bar a,b,\bar b,c\}$ likewise leaves only one possible robust edge at $c$. Six supports are impossible by the no consecutive ghost arcs rule. Thus there is no macro triangle in the robust graph. With only three vertices available, this is exactly the forest condition everywhere.

## 2. Local diameter consequence, with both thresholds exact

For any closed disk $K$ of radius $R$, choose arbitrarily small concentric compact working boxes or enlarged disks $W_n$ with $K\subset\operatorname{int}W_n$ and $\bigcap_n W_n=K$, choosing the latter shape if needed for convergence exactly to the disk. Fix numbers $D_n<\sqrt3 R$ exhausting $\sqrt3 R$ from below. Some component of $A_i\cap W_n$, for one of the three indices, has diameter $>D_n$. Otherwise the winding proof in §§1–3 of the closed-cover cycle theorem applies directly with $K_i=A_i\cap W_n$, maximum component diameter $D_n$, and a polygon strictly inside $K$ with inradius $>D_n/\sqrt3$. Its only uses of the diameter bound are on components of these compact restrictions, and all chart closures, covers and forbidden intersections lie in the interior of $W_n$. All local justified edges are forest edges by §1, so this is exactly the already proved impossible map into a finite graph. If one insists on a rectangular working region in that proof, replace it by the compact $W_n$; the construction requires merely the stated chart margins and clopen partitions of the $K_i$, which are unchanged.

Choose one such compact connected component for each $n$. Pass to a subsequence with fixed $i$ and a compact Hausdorff limit in bounded $W_1$. The nonempty limit is connected, contained in $K\cap A_i$ and has diameter at least $\sqrt3 R$ by continuity of diameter. For a closed square of side $L$, take $D_n<L$ tending to $L$, use a slightly smaller square of side $>D_n$, and apply the square winding subproof on the compact restrictions. The same limit gives diameter at least $L$ in the exact square.

## 3. Why this is not yet a contradiction

The genuine open axis components are pure single fine colors of diameter at most one, by absence of any mate continuum and the local compact zero-dimensional detour. That does **not** bound the merged closed components: they can travel across isolated mate contacts. An exact geometry-only partial model is given by open diamonds
$
             O_n=\{(x,y):|x-n|+2|y|<1/2\},\qquad n\in\mathbb Z,
$
assigned alternating fine mates along one axis. Each true diamond has diameter at most one, with no unit pair inside it; distinct same-literal diamonds have strict horizontal point separation $>1$. Opposite mates meet in the closures only at tips, and each tip of either fixed closed component sees that component in an acute secant cone. Nevertheless the two closed unions share the contiguous line of touching diamonds after merging and have an unbounded component. This example is merely a partial proper fine domain and does not obey a global six-color palette on its exterior. The missing step to a profile exclusion is a genuine obstruction to the long merged closed continua **under the simultaneous unit-triangle laws in the full exterior**, not a claim that individual fine components are large.
