# Thirteen arrangement cells force seven colors on the triangular lattice of unit circles

AI-assisted working manuscript, 26 December 2026. Independently cross-checked by two separate mathematical reviewers; not peer reviewed.

**Theorem.** Draw every circle of radius one centered at a point of the triangular lattice of nearest-neighbor distance one. Let the open arrangement cells be the connected components of the complement of these circles. No proper six-coloring of the plane can be constant on each open arrangement cell. This holds without any periodicity or symmetry assumption, and regardless of how the circle points themselves are colored. It gives an exact finite obstruction in a particular nontrivalent unit-circle-map architecture, not a general plane chromatic bound: the thirteen graph vertices below are *regions*, not thirteen points of a unit-distance graph.

We exhibit thirteen distinct actual cells, forty-one verified conflict edges, and a short combinatorial contradiction. All edge pairs are witnessed by rational triangular-lattice coordinates of denominators 3, 7 or 13, with explicit straight-segment certificates that the points lie in the claimed connected arrangement cells. The accompanying `verify-triangular-unitcircle-13cells.js` uses exact integer arithmetic only and checks the human contradiction, not a solver output.

## 1. Coordinates and five basic cell references

Use the triangular lattice basis (1,0),(1/2,√3/2). A point having coefficients (x,y) in this basis has squared Euclidean norm

    Q(x,y)=x²+xy+y².

Every lattice point has integer coefficients. The following five reference points R_a lie strictly inside precisely the unit disks centered at the indicated finite sets of lattice coordinate pairs:

    type a | reference R_a | member disk centers
    0 | (2,-1)/2 | (0,0),(1,-1),(1,0),(2,-1)
    1 | (1,1)/2  | (0,0),(0,1),(1,0),(1,1)
    2 | (1,0)/2  | (0,0),(0,1),(1,-1),(1,0)
    3 | (1,1)/3  | (0,0),(0,1),(1,0)
    4 | (2,-1)/3 | (0,0),(1,-1),(1,0).

Write C(i,j,a) for the connected open arrangement cell containing (i,j)+R_a. Different listed triples identify distinct cells: the disk membership sets are translated copies of the five lists above, each with lexicographically smallest center (i,j), and are pairwise different. Membership is constant on a connected cell because any path changing membership crosses a circle. We do not need to prove that all points with a given membership lie in one cell or classify every arrangement cell.

## 2. Exact conflict witness table

Each row (a,b;dx,dy;p,q) of the following table represents a unit pair between C(i,j,a) and C(i+dx,j+dy,b) for every i,j∈Z. The triples p=(x,y,d) and q=(x',y',d') represent local coefficients (x/d,y/d) and (x'/d',y'/d') relative to the respective cell anchors. The geometric checks for each row are described after the table.

    a,b | dx,dy | p local | q local
    3,4 | 0,0 | (1,11,13) | (8,-4,13)
    3,4 | 0,1 | (1,1,13) | (8,-4,13)
    3,3 | 1,-1 | (1,1,3) | (1,1,3)
    3,3 | 1,0 | (1,1,3) | (1,1,3)
    4,4 | 0,1 | (2,-1,3) | (2,-1,3)
    3,4 | -1,1 | (4,4,13) | (2,-1,13)
    3,4 | -1,0 | (2,3,13) | (8,-5,13)
    3,4 | -1,2 | (2,7,13) | (7,-4,13)
    3,3 | 0,1 | (1,1,3) | (1,1,3)
    0,3 | -1,0 | (13,-7,13) | (11,1,13)
    3,4 | 1,0 | (3,4,13) | (5,-3,13)
    0,4 | -1,0 | (7,-6,7) | (6,-1,7)
    4,4 | 1,0 | (2,-1,3) | (2,-1,3)
    0,4 | -1,1 | (7,-3,7) | (6,-5,7)
    4,4 | 1,-1 | (2,-1,3) | (2,-1,3)
    0,3 | 0,-1 | (6,-3,7) | (1,1,7)
    0,3 | 0,0 | (6,-3,7) | (1,5,7)
    1,3 | 0,1 | (4,4,7) | (1,5,7)
    1,4 | 0,2 | (1,6,7) | (6,-5,7)
    1,3 | 1,0 | (1,6,7) | (2,3,7)
    1,3 | 1,1 | (7,6,13) | (1,1,13)
    1,4 | 1,1 | (4,3,7) | (2,-1,7)
    0,1 | 1,-2 | (7,-3,7) | (3,3,7)
    0,4 | 1,0 | (7,-6,7) | (5,-3,7)
    0,3 | 2,-2 | (7,-6,7) | (1,5,7)
    0,3 | 2,-1 | (7,-3,7) | (1,1,7)
    0,4 | 2,-1 | (13,-6,13) | (2,-1,13)

We must establish two facts: the endpoints actually belong to the named connected cells, and their distance is exactly one. The latter is direct rational substitution:

    Q((dx,dy)+q−p)=1.

For connectedness, the segment from R_a to its witness p must remain strictly inside every member disk of type a and strictly outside every other lattice disk. The analogous condition holds from R_b to q. We verify this with a finite exact procedure, including the references themselves:

- Each member disk is convex; strict inclusion at both endpoints ensures strict inclusion on the entire segment.
- Clear denominators to represent the segment as (A+t X,B+t Y)/H relative to a given lattice center, 0≤t≤1, with integer A,B,X,Y,H. Strict exterior is equivalent to positivity of
     
      f(t)=Q(A+tX,B+tY)−H².
     
  This convex quadratic is checked at both endpoints and, if its minimum is attained in the open interval, at that minimum. For f(t)=f0+f1 t+f2 t² with f2>0 and 0<−f1<2f2, the interior minimum is positive exactly when 4f2 f0−f1²>0. All these are integer inequalities.
- Only finitely many lattice centers need be checked: take the coordinate bounding box of the segment, extend its integer floor-coordinate bounds by two in each direction. A center outside this box differs from every segment point in at least one coordinate by more than two, hence Q≥3/4 times the square of that coordinate difference >3>1. The inequality follows by completing the square Q(x,y)=(y+x/2)²+3x²/4, and symmetrically for y. Thus omitted centers are strictly outside.

The script verifies these inequalities for the two segments per row; the unused type-2 reference was also checked independently. Both reviewers independently recomputed the entire set of required geometric inequalities from the manuscript, rather than assuming the connectivity of equal membership cells. The script also verifies all twenty-seven exact unit distance equations. Every certified segment stays in the complement of the entire circle arrangement, so it lies in one connected cell. This is why the proof does not assume connectedness of arbitrary equal-membership sets.

## 3. Thirteen named cells and the combinatorial contradiction

Use the following identifiers, with their anchors and types:

    cell | anchor (i,j) | type a
    0 | 0,2 | 3
    1 | 0,2 | 4
    2 | 0,3 | 4
    3 | 1,1 | 3
    4 | 1,2 | 0
    5 | 1,2 | 3
    6 | 1,2 | 4
    7 | 2,0 | 1
    8 | 2,1 | 3
    9 | 2,2 | 4
    10 | 3,0 | 3
    11 | 3,1 | 3
    12 | 3,1 | 4

Using the table above and translation symmetry of the lattice's geometry (not any assumption of color symmetry), the following conflict edges hold:

1. Cells {0,1,2,3,5} form a K5.
2. Both cell 4 and cell 6 are adjacent to every one of those five cells.
3. Cells {7,8,9,10,11,12} form a K6.
4. Cell 4 is adjacent to each of cells {7,9,10,11,12}.
5. Cells 6 and 8 are adjacent.

These are exactly 10+10+15+5+1=41 required conflict edges. The script verifies that every pair in this list is a translated row of the exact witness table, reversing its orientation where necessary.

If each cell receives only one of six hues, the first clique uses five different hues, so both cells 4 and 6 must have the sole unused hue and thus share a hue. The K6 uses every hue, and cell 4 is adjacent to five of its members, so it must have exactly the hue of cell 8. Therefore cell 6 has the hue of cell 8, contradicting their conflict edge. Every conflict edge is an actual unit-distance pair of interior points in the respective cells. This completes the proof.

No search or solver is needed to check this argument; the exact geometric witness table plus the clique reasoning suffices. We do not claim thirteen-cell minimality or an upper bound of seven for this arrangement. An earlier exploratory larger witness consisted of 80 cells with 838 edges; this compact proof supersedes that computation.

## Context and limits

The Sokolov–Voronov map-type work (arXiv:2502.01958v1, Theorem 1 and §9 Question 2, https://arxiv.org/pdf/2502.01958; DOI 10.1016/j.disc.2026.115321) does not directly exclude this architecture, because it contains unit-circle arcs and high-valence junctions. The companion concentric-stack theorem developed in this research excludes cubic circular-map architectures with bounded radii but leaves high-degree arrangements open. This explicit thirteen-cell argument rules out the specific spacing-one triangular unit-circle arrangement even with completely nonperiodic cell labels. See the previously checked [square unit-circle arrangement obstruction](square-circle-arrangement-obstruction.md); the [nonresonant unit-circle arrangement theorem](nonresonant-unit-circle-arrangement.md) does not cover spacing one. The broad strategy of testing monochromatic tilings via finite conflict graphs is standard in the Hadwiger–Nelson literature (for example Polymath16's tiling discussion, https://dustingmixon.wordpress.com/2018/09/14/polymath16-eleventh-thread-chromatic-numbers-of-planar-sets/); we claim no novelty for that general method. A targeted literature search did not find this particular arrangement restriction, but no absolute priority claim is made.

The result excludes neither refined subdivisions of its cells nor other circle locations, radii, or arbitrary proper colorings. The thirteen cells are not a thirteen-vertex seven-chromatic unit-distance graph.
