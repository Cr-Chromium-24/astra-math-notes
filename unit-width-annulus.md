# Six colors on every annulus of radial width 21/20 and on any five rational-self concentric circles

Fix a center O. The closed annulus A(a)={x : a≤|x−O|≤a+21/20}, for every a≥0, admits a proper six-coloring for Euclidean distance one, even if O is adjoined. There is no angular regularity or restriction on the directions tested. Consequently every finite non-six-colorable unit-distance graph has radial span strictly greater than 21/20 about **every** center even after discarding the center itself. The width is not claimed optimal.

More discretely, any five distinct positive concentric radii whose individual unit chords have rational angular steps in turns form a six-colorable union of **full circles**, optionally with their common center. All cross edges are included, including those at irrational angles. Thus a finite graph on the center and at most five such circles cannot witness that seven colors are necessary. Neither result colors the entire plane.

## An angular three-palette

For a band [l,h], l>0, take n equal half-open angular sectors with n a multiple of 3, n≥6, and color by the sector index modulo 3. Put u=sin(π/n). This works if

* 2hu<1 and (h−l)²+4lh u²<1,
* 2l sin(2π/n)>1.

Indeed the largest squared distance within one sector is bounded by the maximum of the squared distances at endpoint radii and opening angle 2π/n: for fixed angular difference it is separately convex in the two radial variables. Across distinct same-colored sectors the smaller angular distance is at least 4π/n, so the squared distance is at least 4l²sin²(2π/n). Disjoint three-palettes on two bands therefore suffice. Allocate the interface circle to just one band.

## Uniform coverage of all radii

If a≤0.78, the annulus including its center lies in a disk of radius at most 1.83, hence an infinite strip of width 3.66. Use the six-color strip of width √3+√15/2>3.66 by Axenovich, Choi, Lastrina, McKay, Smith and Stanton, [Theorem 4.2 and Figure 4](https://iag.math.kit.edu/downloads/discrete-math/MA-papers/a-choi-lastrina-mckay-smith-stanton-eucl.pdf). The strict inequality allows a disk sitting in its interior.

For the next three ranges it suffices to color the two *enclosing* bands in the table; restrict their colors to A(a). All decimals below are exact rationals.

|Inner radius a|Inner enclosing band (l,h,n)|Outer enclosing band (l,h,n)|
|---|---|---|
|[0.78,1.05]|(0.78,1.44,9)|(1.44,2.10,15)|
|[1.05,1.45]|(1.05,1.75,12)|(1.75,2.50,21)|
|[1.45,1.80]|(1.45,2.09,15)|(2.09,2.85,24)|

The [exact integer replay](verify_unit_width_annulus.js) checks the three strict inequalities for each band. It uses 333/106<π<355/113, bounds sin x above by x−x³/6+x⁵/120 and below by x−x³/6, and monotonicity of sine on the argument ranges (all are less than 0.7).

For a≥1.80 split at a+21/40, so each band has h=l+21/40 with l≥1.80. Set n=3 ceil(8h/3). Then n≥8h, n≤8l+7.2≤12l, and 2π/n<1/2. Now 2hu≤2πh/n≤π/4<1, and the mixed squared distance is at most (21/40)²+π²/16<1. Also sin x≥(23/24)x on [0,1/2], so 2l sin(2π/n)≥(23π/6)l/n≥23π/72>1. This closes the annulus proof. The optional center sees only radius 1, which uses just one of the two palettes.

## Five concentric circles

If the extremal radii differ by at most 21/20, use the annulus result. Otherwise those two circles have no cross unit edge since their radial gap exceeds 1. Take them and any third circle, and apply the [three rational-self rings path theorem](all-torsion-self-three-paths.md), using the third as the middle in the path. If either cross type is absent too, a disconnected pair and singleton are three-colorable by the [two-circle theorem](two-concentric-circles-three-coloring.md); the singleton has maximum degree two. Give the remaining two circles a disjoint three-palette by that same theorem. The center, when adjoined, uses a palette disjoint from the one assigned to radius 1. Fewer than five circles are handled by two pairs or by restriction.

**Prior work and scope.** The narrow-strip input above is published. Radial sector colorings are classical; compare Chybowska-Sokół, Junosza-Szaniawski and Węsek, [Coloring distance graphs on the plane, Section 4](https://arxiv.org/abs/2201.04499), whose listed radius and forbidden-distance intervals differ. Here the uniform band split is used specifically to clear the complete-cross possibility for all five rational-self radii. No priority or sharp-width claim. These are AI-assisted research notes, not peer-reviewed.

AI-assisted working manuscript, independently checked, not peer reviewed.
