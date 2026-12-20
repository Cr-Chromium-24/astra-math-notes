# Six colors suffice for 186 parallel lines, and for 186 sufficiently large concentric circles

The complete distance-one graph on any union of at most 186 parallel lines in the plane is six-colorable. In fact the same coloring forbids every monochromatic distance in [0.999999,1.000001]. Consequently a finite seven-chromatic unit-distance graph must have at least 187 distinct orthogonal projections onto **every** axis. Moreover, a union of at most 186 concentric circles whose minimum radius is at least 10^9 is six-colorable, including its optional center. The restriction on the radii in the second statement matters; no sharpness or whole-plane result is claimed.

**1. Slit template.** Start with the classical staggered pentagon stacks of D. Pritikin, *All unit-distance graphs of order 6197 are 6-colorable*, JCTB 73 (1998), 159–163. For the layout see [Axenovich et al., Fig. 2](https://www.math.kit.edu/iag6/~axenovich/media/euclid-submitted-4-2011.pdf) or [Parts, §2.3](https://arxiv.org/abs/2010.12668). We use a different criterion from area coverage: only the widths of the **projections** of the omitted set and a strict forbidden distance margin matter.

Put X=.922084, Y=.500001, Z=.051110, R=.004955. In the slab 0<=x<=2X stack the closed convex pentagons P+(0,jY) for j integer, where P has vertices in cyclic order
```
(R,0), (X-Z,0), (X+Z,Y/2), (X-Z,Y), (R,Y).
```
The complementary stack uses Q+(0,jY), with Q the reflection of P in x=X followed by translation (0,Y/2). Reproduce both in slab k by translating by (2kX,kY/2). Color each P with residue j-k mod 3 and use the same residue order but three different colors for Q. All points outside the vertical slits dist(x,2X Z)<=R are covered: for R=0 there is a complete tiling, since the two complementary sawtooth profiles half a period apart sum to 2X; setting R>0 simply deletes the flat strips. Here 2X Z denotes the lattice of integer multiples of 2X. Break boundary ties deterministically, e.g. lexicographically by (slab,orientation,row); translation in y by 3Y preserves colors.

Let δ=10^-6. The diameter of P is strictly below 1-δ by the 25 pairwise vertex inequalities. In a given stack, distinct pentagons of the same color have gap >=2Y>1+δ. Different slabs with index difference at least 2 give horizontal separation >=3X-Z>1+δ. For adjacent slabs, same-colored pentagons of the same orientation have relative displacement (2X,(3/2+3j)Y). If the vertical component has absolute value >=9Y/2 the vertical gap suffices. For the two offsets ±3Y/2 an exact vertex-to-edge check proves distance >1+δ. The polygons are disjoint with disjoint x intervals, so endpoints and orthogonal projections onto sides suffice. The reflection for Q gives the same two tests. See the companion exact BigInt checker. Therefore any equally colored surviving points have distance outside the entire closed interval [1-δ,1+δ].

For arbitrary vertical offsets x_i of up to 186 parallel lines, translate the template horizontally. Modulo 2X each line forbids a closed interval of translations of length 2R. Their total length is at most 372R<2X; choose one common allowed shift. Every point of every selected line is colored. Rotation gives all line directions, and the projection condition on a finite witness is the contrapositive.

**2. Bending the template.** Split a list of at most 186 radii at every successive gap >1; different clusters have no unit edges between them. Any cluster has all its radii in [a,a+185] with a>=10^9. Choose a positive integer n nearest 2πa/(3Y) and put ρ=3Yn/(2π), so |ρ-a|<1. In cylindrical coordinates apply the straight template with x=r plus a common horizontal shift that avoids every slit, and y=ρθ where θ is polar angle. Going around the circle changes y by 3Yn, preserving the coloring, including tie choices.

To check correctness, suppose radii r,s in this cluster and points on them have Euclidean distance 1. Choose an angular difference with absolute value t<=π. Then 1=(r-s)^2+4rs sin²(t/2), so sin(t/2)<=1/(2a) and t<=π/(2a)<2/a, using sin u>=2u/π on [0,π/2]. The squared distance of the corresponding unrolled points is (r-s)^2+ρ²t². If t=0 these distances agree. Otherwise the ratio of the tangential lengths is
```
ρ / sqrt(rs) · t / (2 sin(t/2)).
```
It is greater than or equal to (a-1)/(a+185)>1-δ, and less than or equal to (1+1/a)/(1-1/(6a²))<1+δ, by sin u>=u-u³/6. The radial difference is identical, so the full unrolled distance belongs to [1-δ,1+δ]. The robust template thus assigns different colors. One can always choose angular lifts giving this small t by longitudinal periodicity. The common center is at distance >1 from every colored circle. This proves the annular statement.

Run `node verify_projection_slit_186.js`; no external dependencies.

AI-assisted working manuscript, independently checked, not peer reviewed.
