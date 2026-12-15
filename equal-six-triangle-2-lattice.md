# 2. Excluding the full triangular tessellation

Part of [the full-six triangle argument](equal-six-triangle.md). By [Part 1](equal-six-triangle-1-reflections.md), every vertex of a triangular tessellation is full. Condition 1 still applies: every site at distance one from such a vertex is either low or full.

## 1. A change with a full old side

Use the three row classes of the lattice as in the cluster argument. For generic unit u=e_t the three translated lists form a partition into exact pairs, identical in row class on any finite part. We can use this description even over the whole lattice: compare a fixed reference triangle with each further vertex by a finite chain, on a dense open subset of an original constant interval. By closedness its corresponding pair persists on the whole interval. A third label cannot occupy a subinterval, by the original partition argument on the finite chain.

If the partition changes at an interior angle between two consecutive lattice directions, take an endpoint of a maximal open interval with fixed generic partition. One side is therefore full in the old partition, the other has a different cofinal partition. Reverse orientation if necessary so the old side approaches from smaller angles. Write u for the limiting unit vector and X′=X+u for each shifted lattice vertex. The old pair at any X′ has a true arm −Ju along Γ_X. A cofinal new pair at any such row also belongs to the limiting list, by sampling its intervals along that finite chain and applying closedness.

No X′ can be full. In fact take a neighboring vertex Y of X. For any hue h outside Y's old pair, one of the two other classes carries h on its old slots. Three neighbors of Y belong to that class, spaced by 120°. Their shifted sites all have true arms −Ju in h. For each such neighbor Z, comparison to that arm at Z′ gives the following restriction on all limiting secants v of h at Y′, whenever present:
                   
                        (v·(Z−Y))(Ju·(Z−Y)) ≥ 0 .

Indeed with d=Z−Y the old arm points toward Y′ if Ju·d>0, forcing membership near Y′ inside the disk of Z′; the other sign reverses. Projectively the three axes are the three lattice directions, independent of the class used. Thus all four non-old hues at Y′ are confined in angle to the same closed sector of width 60 between consecutive perpendiculars to lattice axes containing Ju in its interior.

Choose Y relative to X so the tangents to Γ_{X′} at Y′ are on the remaining perpendicular axis, neither ray belonging to this sector. This is possible as X has all six lattice neighbors. Near Y′ on both punctured sides of Γ_{X′} only Y's old pair remains. If X′ were full, the singleton prohibition would force both throughout and the original full Y would be a transverse unit witness, a contradiction.

## 2. No low switch

Thus every position is low. Two shifted neighbors cannot share two labels: if they did, either this edge is not robust at the first or it is robust at the second, after ordering them. Near the first on the second's circle, the two labels alone would give a forbidden singleton or an impossible pair by local robust connectedness or the ball test. This either leaves nothing or forces the third hue through the first site on that circle against its transverse original full center. This is impossible as well.

Consequently any change of the partition must move one label in each of the three rows in a cyclic exchange. Indeed disjoint old and new pairs would make a high site, and a two-row swap gives two shared labels between low sites. In each row the union of the old and new pairs now equals the limiting list, three labels. The retained label of the row is unique to that class among these three lists. It is therefore carried through its slot: on any sufficiently close generic angle the three rows again partition the labels, with neither other row able to use that label.

Consider a central class at R, old pair a,b, new pair a,c. Let S be a neighbor of the class giving c to R, and T of the class receiving b from R, with S,T adjacent. At R′ on Γ_{T′} every close list must carry a or c because b alone is impossible against T′. The old c arm −Ju at S′ excludes c on one whole punctured side of this arc. Indeed put s=R−T and r=R−S. The arm's projection toward R′ has sign −sgn det(u,r), hence the tangent
                   
                     h=−sgn(det(u,r)det(s,r)) Js
                   
at R′ on Γ_{T′} has a displacement sign excluding c, since h·r is opposite in sign to det(u,r). Thus a has a true ray h through R′. Its projection toward R has sign
                   
                     −sgn(det(u,s)det(u,r)det(s,r)).
                   
This confines all limiting a-secants at R to the corresponding weak projection sign on u. The sign is strict by the through-arc at R′ on Γ_R.

Now use the antipodal lattice neighbors, exchanging the two roles since antipodes belong to opposite classes. The same computation replaces (s,r) by (−r,−s), reversing the sign. This is impossible.

## 3. Constant intervals

Thus on each open 60° interval between consecutive lattice directions every class carries a fixed pair. In particular on the two short circular arcs of radius one joining the endpoints of any lattice edge (centered at its two common neighbor vertices), each has a constant pair extending to its endpoints. The two labels are compulsory throughout; no absence of isolated extras is needed.

Fix a vertex O. The twelve arcs from O to its six neighbors supply 24 label incidences. A single label can participate toward at most two neighbors, and if two, they must be adjacent: all of that label's arcs incident at O are connected together, and a connected set in one closed hue has diameter at most one by nonstraddling against one of its own points. Thus each label contributes at most four incidences and equality is needed for all six. Each label therefore occupies both arcs to each of two adjacent neighbors.

Take these neighbors at bearings 0 and 60 about O. The outgoing tangents at O of the two arcs toward the first are ±30, and toward the second they are 30,90. Thus in that same hue there are true rays −30 and 90, pointing strictly away from and toward the full neighbor at bearing 120. This straddles distance one, the final contradiction.
