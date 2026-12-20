# Six colors on any five concentric circles (including the center)

**Theorem.** For arbitrary positive real radii, the complete unit-distance graph on the union of at most five circles with one center is six-colorable, even with the center adjoined. Thus any finite planar unit-distance graph of chromatic number at least seven must have vertices at at least six distinct **positive** distances from every center. There are no rational-angle or generic-position restrictions. This is not a coloring of the whole plane. Fewer than five circles can be augmented by dummy circles.

Use the previously established lemma [Two concentric circles are three-colorable](two-concentric-circles-three-coloring.md). No stronger three-circle lemma, or positive-width annulus theorem, is assumed. In geometric partitions using two disjoint three-color palettes, assign whole circles to one group (a shared band endpoint is assigned to just one), so that only the group containing radius 1 can forbid any colors at the center.

## 1. A covered range of small radii

**Lemma.** Given any five radii in [0, 2.28], there is a translate of a partially six-colored heptagonal tiling where every one of these full circles and their center is colored.

We use the classical Pritikin heptagon-with-small-holes idea, not a new claim of priority for a tiling. See D. Pritikin, *All unit-distance graphs of order 6197 are 6-colorable*, J. Combin. Theory B 73 (1998), 159–163; and J. Parts, [heptagonal-tiling discussion, Section 2.3](https://arxiv.org/abs/2010.12668). The following dimensions, verification and five-circle avoidance test are specified here independently; neither an area bound nor a random placement suffices.

Let X=.922, Y=.50002, Z=.049, R=.014. Start with the convex pentagon with left-edge endpoints (0,0),(0,Y), two shoulder points (X-Z,0),(X-Z,Y), and nose (X+Z,Y/2). Cut both left right-angled corners at distance R along both sides. The resulting closed convex heptagon P has boundary vertices
```
(R,0), (X-Z,0), (X+Z,Y/2), (X-Z,Y), (R,Y), (0,Y-R), (0,R).
```
In slab 2kX <= x <= 2(k+1)X put P+j(0,Y) and its right-facing complement Q+j(0,Y), where Q={(2X-x,y+Y/2):(x,y) in P}; translate them all by (2kX,kY/2). Here k,j run over all integers. Color the P tiles with j-k mod 3 and the Q tiles with a disjoint three colors in the same residue order. Before cutting, the pentagons tile: at a fixed ordinate the nose/shoulder x coordinate of one stack complements that of the other translated by half a period, since the two triangular waves sum to 2X. The only missing regions after cutting are contained in the closed radius-R disks centered at the lattice points (2kX,(j+k/2)Y). At each slab boundary the two stacks' rows of flat corners coincide. Boundary ties between surviving tiles can be resolved arbitrarily.

Within P, all vertex-pair squared distances are strictly below 1, so its diameter is strictly below 1. Identically colored tiles of one orientation in the same slab are separated by at least 2Y>1. In slabs with index difference at least two the horizontal gap is at least 3X-Z>1. For adjacent slabs the translation of P to another P of the same hue has horizontal component 2X and vertical component (3/2+3j)Y. For absolute vertical offset >=9Y/2 the vertical gap alone suffices. For the two offsets ±3Y/2 the polygons are disjoint by their x ranges and their minimum distance exceeds 1: check each vertex against every segment of the other polygon in both directions. Reflection yields the same two tests for Q. These strict tests use only exact integers in the companion verifier (coordinate unit 10^-5); the endpoint/projection/cross-product test includes all closed segment endpoints. Thus all surviving same-color pairs avoid unit distance.

To avoid the missing disks simultaneously, divide [0,2.28] into 228 closed bins I_i=[i/100,(i+1)/100]. In integer units 10^-5 take probe centers (a,b) at
```
a=610,2710,... <92200  (step 2100)
b=350,1650,... <24900  (step 1300).
```
Discard any probe within .014 of a lattice point (so the center itself is colored). For each remaining probe and each bin flag it if the distance from the probe to any lattice point belongs to [max(0,inf(I_i)-.014),sup(I_i)+.014]. All bins are checked by squared integers. In the lattice formula it suffices to use |k|<=3, and, writing the ordinate as (j+(k%2)/2)Y with signed remainder, |j|<=8: all omitted points have horizontal distance >=7X or vertical distance >=8Y, both greater than 2.294. The reverse triangle inequality ensures that an unflagged bin cannot have *any* circle in it meeting a hole disk.

The verifier proves no set of at most five bins flags all 835 remaining probes. It branches on an unflagged-so-far probe and tries every bin flagging that probe, removing all probes it flags; if five choices could cover the set, such a branch exists inductively. The last choice is checked by direct bit-set containment. This finite exhaustive calculation visits 1,412,702 recursion nodes. Consequently there is a single good probe for any five selected bins, proving the lemma including the optional center.

## 2. Large and intermediate radii

On an annular band [l,h] use N equal half-open angular sectors with colors cyclic mod 3, N>=6 divisible by 3. With u=sin(pi/N), the following suffice for three colors:
```
2hu < 1,  (h-l)^2 + 4lh u^2 < 1,  2l sin(2pi/N) > 1.
```
The maximum squared distance in one sector occurs at endpoints of the two radial intervals by separate convexity. Between different same-colored sectors the smaller angular separation is at least 4pi/N, giving chord distance at least 2l sin(2pi/N) (use the law of cosines).

Let a,b be the least and greatest among five radii. When b-a>1 the extremes are nonadjacent. If an extreme has no cross edge to one of the three middle circles, partition that extreme together with the opposite extreme and this middle circle: the first extreme has no edges to the other two, the latter two use only three colors together, and the isolated circle uses those same colors. The complementary two circles use a fresh three colors. Otherwise both extremes have cross edges to all three inner circles, containing the latter in [b-1,a+1]. This argument tests possible cross edges, not a converse about realized distances. The two extreme circles themselves always use at most three colors together.

For a<=3.25 use the integers in this table, in hundredths for s,S,H,t; Ns are counts:
```
s    S   H    t  N1 N2 N3
  0 102 228   0   -  - 15
102 128 252 174  12 21 18
128 156 280 202  15 24 21
156 185 308 230  18 27 24
185 215 338 260  21 30 27
215 251 370 288  24 36 33
251 289 410 330  30 39 36
289 325 443 360  30 45 42
```
Choose a row with s<=a<=S, reading these four columns as actual lengths after dividing by 100. If b<=H, the first row uses the small-radii lemma; the other rows use disjoint palettes on [s,t] and [t,H] via N1,N2. If b>H, every row has H>S+1, so the extreme-pair reduction applies. The three middle radii, when all their necessary adjacencies are present, belong to [H-1,S+1], a three-colorable band via N3, and the extremes use the second palette. The checker proves all 22 strict sector certificates in rational integer arithmetic, sandwiching pi by 333/106 and 355/113 and using the degree-7/9 alternating Taylor enclosures for sin on [0,pi/3].

For l>=3.25 and h-l<=.7, choose N=3 ceil(3h). Then 9h<=N<=9l+9.3<=12l. Thus 2hu<=2pi/9<1, and the mixed squared distance is at most .49+4pi^2/81<1. Since 2pi/N<1/2, sin(2pi/N)>=(23/24)(2pi/N), giving 2l sin(2pi/N)>=23pi/72>1. If a>=3.25 and b-a<=1.4 split midway into two such bands. Otherwise b-a>1.4, and the middle interval, if nonempty and needed, has width 2-(b-a)<.6 with lower endpoint b-1>a. The extreme-pair reduction finishes. 

Run `node verify_five_arbitrary_circles.js` with no external dependencies.

AI-assisted working manuscript, independently checked, not peer reviewed.
