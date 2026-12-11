# Uniform genuine macro balls, with a local defect estimate

Research note, 11 December 2026. Developed with GPT-6.2 Astra Ultra and independently checked within the project; not peer reviewed.

Let $A_0,A_1$ be any measurable binary partition of $B(0,4)$. Let $\tau$ be the area-times-normalized-angle measure of its monochromatic unit-equilateral triangles with all sites inside $B(0,4)$. **There exist universal $\rho,\eta,C>0$** such that if $\tau\le\eta$, then for each label $b$ there is a ball $B_b\subset B(0,1)$ of radius $\rho$ with
$
                        |B_b\setminus A_b|\le C\tau .
$
In particular in any exact measurable binary NAE plane partition, every unit-radius disk contains a genuinely pure ball of a fixed universal positive radius of **each** macro. There is no period assumption, and no explicit values of the universal constants are asserted here.

## 1. A fixed density tree is robust

Consider the depth-two singleton tree from [symmetry-free genuine macro regularization](arbitrary-measurable-binary-nae-genuine-opens.md#2-two-independent-rotations-give-an-entire-pure-ball): a target center $p$, opposite child centers $p+a_j$, and four leaves $p+a_j+b_{j,k}$ of its own label $b$. The parent and each child triangle are unit, and $a_j,b_{j,k}$ are nonparallel. For a sufficiently small fixed $r>0$, use $x\in B(p,r)$, independent angle perturbations $t,s\in(-r,r)$, and child leaves $x+R_ta_j+R_sb_{j,k}$. If the four $O(r)$-balls about the nominal leaves have sufficiently small **absolute** loss of label $b$ compared with $r^2$, then for each such $x$ at least $2r^2$ of angle area has all four leaves of label $b$. This is the same separate inverse-function plus area estimate as in that proof; the constants depend on the chosen angles but are positive. Assume all tested configurations lie inside $B(0,4)$.

If $x$ is wrongly labeled on one of those good angle pairs, at least one of its three triangles is monochromatic: otherwise the two child centers are forced opposite $b$, making the parent center $b$. Integrate the good-angle measure over wrong $x$. The parent defect uses pose parameters $(x,t)$, with the unused $s$-interval of length $2r$; for each child, fix $t$ and use $(x+R_ta_j,s)$ as its rigid pose, with the base translation preserving area. Thus the combined volume of possible bad triangle poses in the $(x,t,s)$ box is at most $3(2r)(2\pi)\tau$. Dividing by $2r^2$ gives
$
                          |B(p,r)\setminus A_b|\le 6\pi\tau/r. \tag{1}
$
The hypothesis on the four leaf balls persists under local strong $L^1$ perturbation of the partition when their original losses had slack.

## 2. Compactness gives uniform parameters

Suppose no common constants existed. For each $n$ take a counterexample with radius $1/n$, coefficient $n$, and $\tau_n\le1/n$. Pass to local weak-* macro marginals on $B(0,4)$ and finite triangle pose laws, using [weighted circle pair compactness](uniform-complementary-triangle-windows.md#1-concentrated-pair-tests-remain-products-in-weak-limits). Binary products for both monochromatic corners of the fractional marginals vanish a.e. on triangle poses inside $B(0,4)$, by the pair-product cancellation. The marked alternating four-return proof in [binary hardness](pair-product-binary-macro-hardness.md) localizes to roots strictly inside $B(0,3)$: all its shell sites and perturbed root tests then stay in $B(0,4)$ for sufficiently small perturbations. Hence the limiting macro is deterministic a.e. on $B(0,3)$, and the original macro indicators converge strongly locally there by the usual indicator identity. On $B(0,3)$ the limit satisfies exact binary NAE in pose measure.

In $B(0,1)$ both limiting macro labels have positive area: otherwise an interior equilateral triangle there, with an open pose neighborhood, would be monochromatic a.e. The regularization proof localizes to target centers strictly inside $B(0,1)$, with child centers inside $B(0,2)$ and the four leaf positions strictly inside $B(0,3)$. In more detail, the singleton-incidence argument applies to all roots strictly inside $B(0,2)$ (their entire rim is inside $B(0,3)$); generic parents in $B(0,1)$ see typical children in $B(0,2)$, whose leaf choices are density sites inside $B(0,3)$. For each label choose such a density tree in the limit with a target ball $B(p,r_b)\subset B(0,1)$. Take $r_b$ sufficiently small for its four leaf losses to satisfy the bounds of §1 with slack (indeed they are $o(r_b^2)$ by density). All three pose families per tree fit the stated larger windows with margin.

For all sufficiently large $n$, strong convergence retains the slack in the four fixed leaf balls for each label. The original partitions then satisfy (1) in the two fixed target balls, with constants $6\pi/r_0,6\pi/r_1$ independent of $n$. Restrict each to its concentric radius-$1/n$ ball once $1/n<\min(r_0,r_1)$ and $n>\max(6\pi/r_0,6\pi/r_1)$. This contradicts the stipulated failure. The assertion with common $\rho,\eta,C$ follows.

This controls the existence of genuine macro seed disks without any symmetry; it does not classify their intervening boundaries or force a complementary palette omission in an arbitrary six-coloring.
