# Measurable unit-period macro partitions automatically have genuine opens

Research note, 11 December 2026. Developed with GPT-6.2 Astra Ultra and independently checked within the project; not peer reviewed.

Let $A_0,A_1$ be a Lebesgue-measurable binary partition of the plane. Suppose almost every rigid unit-equilateral pose is nonmonochromatic, and that translation by one unit vector $e$ preserves the binary label almost everywhere. **The essential pure open representatives have conull union.** In particular, after the regular-open completion of those genuine opens, the [common-unit-period classification](shared-unit-period-full-zebra-classification.md) makes this measurable binary partition an exact zebra modulo null sets. No density of genuine opens or interface regularity is assumed at the start.

As a consequence no weak measurable six-coloring into $3+3$ labels can have both binary monochromatic triangle palettes forbidden and an a.e. shared unit macro period. The separate ordinary fine-color corollary uses measurable aggregate masks; no direct transfer of an arbitrary nonmeasurable macro period is used here.

## 1. Fixed directions and the swapped unit directions

Write $u=R_{\pi/3}e$, so $u-e=R_{2\pi/3}e$, both unit. The weak triangle law holds for every **fixed** angle and almost every translated base: on finite spatial windows its violation integral is continuous in the angle, by strong local $L^1$ continuity of translations and finite product telescoping, and zero for almost every angle. In particular the unit triangle $x,x+e,x+u$, together with the period, makes translation by $u$ swap the two binary labels a.e. Translation by $u-e$ also swaps. These a.e. relations act exactly on density-one points: if $z$ is a density-one point of $A_b$, both $z+u$ and $z+u-e$ are density-one for $A_{1-b}$.

Let $O_b$ be the union of balls whose intersections with $A_{1-b}$ are null. These are the essential pure opens. Let $F$ be the complement of $O_0\cup O_1$.

## 2. A non-axis density singleton forces an open ball

Suppose a fixed unit triangle with vertices $p,p+a_1,p+a_2$, where $a_2=R_{\pi/3}a_1$, has density-one label $b$ at $p$ and density-one label $1-b$ at its two other sites. Assume the angle of $a_1$ relative to $e$ is not a multiple of $\pi/3$. Then $p\in O_b$.

Indeed each of the four sites $p+a_j+d_\ell$, with
$
                         d_1=u,\qquad d_2=u-e,
$
has density-one label $b$ by the anti-periods. Around a proposed target $x$ near $p$, rotate the first triangle by a small angle $t$ and the two child triangles on bases $x+R_ta_j$ by the same independent small angle $s$. Their four peripheral leaves are
$
                         x+R_ta_j+R_sd_\ell .
$
For each $j,\ell$, the map $(t,s)\mapsto R_ta_j+R_sd_\ell$ has nonzero Jacobian at $(0,0)$ because $a_j$ and $d_\ell$ are nonparallel. Thus on a common sufficiently small parameter box it is injective with Jacobian bounded away from zero. Restrict to $|t|,|s|<r$ and $x\in B(p,r)$. Each image lies in a ball of radius $O(r)$ about its density-one leaf. By change of variables, for each such $x$ the bad parameter area for that leaf is $o(r^2)$, uniformly in $x$. Summing over four leaves leaves a positive area of parameters with all four labels $b$, for sufficiently small $r$.

For almost every $x$, the weak law holds for almost every pair $(t,s)$ in these three triangles. For the first triangle apply Fubini in its pose and the unused angle $s$; for the child triangles fix $t$ and translate the spatial base by $R_ta_j$, using Fubini in $x,s$. Choose allowable angles with all four good leaves. Each child center is forced to $1-b$; the first triangle then forces its center $x$ to $b$. Hence $A_b$ fills $B(p,r)$ a.e. as claimed. This is a two-angle argument on an actual open parameter square, and does not assert a weak law at point evaluations of an arbitrary representative.

## 3. The nongenuine set is null

For almost every $(p,\theta)$ with $p\in F$, all three vertices of the rooted unit triangle are density-one points of their labels (the exceptional spatial set is null and each site map is a translation at fixed angle). Almost every such pose also satisfies the NAE law and has non-axis angle. If its two peripheral sites had the same label, that label must be opposite to the root by NAE. Section 2 would then put $p$ in its essential pure open, contradiction. It follows that on $F$ the two adjacent angular sites are opposite at almost every pose.

On each bounded spatial window $K$, the integral of equality of those peripheral labels, **weighted by the fixed spatial marker $1_{F\cap K}(p)$**, is continuous in the angle by local $L^1$ translation continuity and bounded products. It is zero for almost every angle by the preceding argument and therefore zero for every angle. At the angle $\pi/3$ from $e$, the two peripherals are $p+u$ and $p+(u-e)$; the assumed period makes their labels equal almost everywhere. The integral is then $|F\cap K|$. Exhaustion by windows proves $|F|=0$.

The pure opens thus agree with the original macro classes modulo null sets, are disjoint and have dense union, and have an actual shared period $e$. Neither contains a monochromatic exact unit triangle: its open vertex marks would persist on an open pose patch of positive measure, violating the weak law. The regular-open completion only fills a subset of the null $F$. The shared-period zebra classification now applies. If weak fine labels existed within three each on these macros, finite-coordinate compactness would give an ordinary three-label refinement on the pure macro bands: each finite exact unit framework can be jointly translated a little while staying in its indicated macro opens, meeting the list law and fixed-direction unit law at almost every such translation. The [exact-lens refinement theorem](all-lipschitz-zebra-no-three-refinement.md) forbids this.
