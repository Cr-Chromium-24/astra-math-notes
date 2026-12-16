# Full centers: three-class windings

Working mathematical manuscript. Hand proof. Not peer reviewed.

Use [the edgeless full-center setting](edgeless-full-graph.md) and the row names of [the ten-graph table](full-center-ten-graphs.md). We exclude bipartite active graphs E and types 1881,5948. We also record an odd winding for use at type 1749. All angles below are measured in degrees, except ordinary arguments of trigonometric functions in the displacement calculation where we use radians.

## 1. Chambers

Take generic uniform grids of 6N rim positions at step 60/N. At each select any available active pair state. Consecutive different selections meet somewhere for every sufficiently fine grid, by positive separation of disjoint members of the finite closed cover. At a limit of such transitions as the mesh step tends to zero the corresponding triple is present.

Group states into three classes within each of which any two pairs intersect. For each pair of classes require that any two possible meeting triples share at least two labels. Thus equal classes cannot occur at generic positions 60° apart; and the same two classes cannot meet at two positions 60° apart by [the shared-pair test, §1](edgeless-full-graph.md). Use the chamber proof of [entry, §2](equal-four-2-entry.md): lift selected classes modulo three to integers bⱼ by successive differences 0,±1. The N-step differences bⱼ₊ₙ−bⱼ (subscript n denoting N) lie in one set {3L+1,3L+2}, since crossing a multiple of three would force a swap at spacing 60 on arbitrarily fine grids, impossible by the meeting condition. Summing six such differences, the winding w (total increment divided by three) thus lies in

                           {6L+2, 6L+3, 6L+4}.

In particular |w|≥2. The signed count of crossings of any fixed oriented edge in the class cycle equals w, by flow balance.

The same proof applies to selecting one of three labels covering the rim, using their closed traces for the no-swap test. In particular if B is an independent triple in E and A its complement, choose any A member of each selected edge state. We next show

                          w ≡ 3 (mod 6)

for this projection on all sufficiently fine grids.

## 2. Excluding the extremes

An extreme would make every N-step difference identical: the sum along each hexagon attains one chamber bound multiplied by six. Thus shifting 60° acts on the choices by a fixed cyclic step. If there is any active pair contained in A, both neighbors of a grid point in its exact interval have to select the same third label of A, immediately impossible. Otherwise E is bipartite with sides A,B.

Suppose extremes occur on arbitrarily fine grids in this bipartite case. Take a change of A letter and all its 60° translates, passing to a limiting regular hexagon of radii rᵢ, i modulo six. Since the two choices propagate by a three-cycle, we may write, after cyclic relabeling,

                  S(rᵢ)={aᵢ,aᵢ₊₁,cᵢ},     aᵢ∈A indexed mod 3, cᵢ∈B.

Indeed the two A choices at any spoke persist in the limit, a B label is compulsory by the cover, and there are at most three labels. The change may be a forward or backward step; the sets of two A labels rotate by the same three-cycle, giving the indicated names in either case. We have cᵢ≠cᵢ₊₁ by the shared-pair test. Each cᵢ has a through-arc there since no other B label is nearby.

For short simultaneous angular offsets all generic lists at the six spokes therefore have one common phase: either aᵢ everywhere (phase 0), or aᵢ₊₁ everywhere (phase 1). In fact the shifted choice forces the shifted choice next, and excludes any double choice. Both open phase sets occur arbitrarily near zero, by the translated changes used above, or by through-arc exclusion against adjacent witnesses. At least one order of the phases occurs arbitrarily near zero, with no assumption that either phase has an interval reaching zero.

**Displacement test.** If 0 then 1 occurs arbitrarily near zero, every full ray v of cᵢ at C obeys v·rᵢ≤0. Suppose otherwise. Use genuine displacements y→0 in cᵢ with y·rᵢ≥γ|y| for some γ>0, possible by approximation. In radians put κ=π/3, rᵢ=e_{iκ} after rotation, and for a small offset t set

                   x=y+e_{iκ+t},   ρ=|x|,   ψ=arg(x)−iκ

in the local lift. Near rᵢ only the displayed triple is available and cᵢ is excluded at x. Here ρ−1 is bounded above and below by positive multiples of |y| on a fixed small offset interval. The two points of the original rim unit from x lie on the next and preceding spokes with offsets

               t₊=ψ+arccos(ρ/2)−κ,     t₋=ψ−arccos(ρ/2)+κ.

Both are strictly increasing functions of t converging in first derivative and value to the identity, and t₋−t₊ is bounded above and below by positive multiples of |y|.

There is a t with t₊ in phase 0 and t₋ in phase 1. Indeed choose two fixed short intervals of those phases in that order well inside the offset interval. For y small the increasing map taking t₊ to t₋ has positive minimum step and maximum step shorter than the second phase interval. Iterating from the first reaches the second after finitely many steps. Preserve this entrance by varying the start in a small open interval, then intersect finitely many inverse images of the dense open generic set under the iterates, so every step is at generic positions. The first 0-to-1 step gives the assertion. But the next spoke then excludes aᵢ₊₁ at x and the preceding one excludes aᵢ by transverse incidence. This is impossible. If instead 1 then 0 occurs arbitrarily near zero, exclude negative projections by the same argument with ρ<1 and the map taking t₋ to t₊. Thus one common weak sign holds at all six spokes.

Three occurrences of the same c would be alternating, giving three equal-sign constraints on directions spaced 120° apart and hence no unit full ray, impossible. Each B label must therefore occur twice. At least one such pair is antipodal: otherwise every pair would use positions of the same parity and there are three of each parity. For that antipodal pair both sign constraints force every ray of c at C to be tangent. But c has a through-arc on Γ_C there, excluding its tangent sectors at C by transversality as in the full-center setting §1. This contradiction proves the odd winding assertion.

## 3. Bipartite parity count

If E is bipartite, the two sides each have size three since four independent labels would make a forbidden diamond in H. Name them A,B. Use the same chosen pairs on each sufficiently fine grid as a walk on A×B. A change alters just one coordinate by low order and compactness. The winding in each coordinate is odd by §§1–2.

For i∈A,j∈B let hᵢⱼ count modulo two the grid steps between the two rows other than i in column j, and vᵢⱼ those between the columns other than j in row i. By the crossing counts,

                   ∑ⱼ hᵢⱼ=1 for every i,   ∑ᵢ vᵢⱼ=1 for every j.

Put Hⱼ=∑ᵢ hᵢⱼ and Vᵢ=∑ⱼ vᵢⱼ in the field of two elements. Even valence at (i,j) gives hᵢⱼ+vᵢⱼ=Hⱼ+Vᵢ. Therefore

        ∑ᵢⱼ hᵢⱼvᵢⱼ = ∑ᵢⱼ hᵢⱼ + ∑ⱼ Hⱼ² + ∑ᵢ Vᵢ ∑ⱼ hᵢⱼ = 1,

the first two terms cancelling. Some i,j thus have both types of steps.

They give complementary triples (A∖{i})∪{j} and {i}∪(B∖{j}) on the rim. By [complementary switches, §3](edgeless-full-graph.md) their sites are unique antipodes, with exact different pairs on the two sides of each. Their through labels are j and i respectively by bipartiteness, and the two cusp contacts there give two disjoint **nonedges** of E matching the other two rows to the other two columns. Hence no column besides j allows a change between those two rows. In column j there is at most one such step on a sufficiently fine grid: changes must concentrate at the unique triple by compactness, and the punctured sides there are constant and different. Avoid the finitely many such sites in the grid. The absolute row winding is therefore at most one, impossible. This excludes the bipartite rows.

## 4. Two further rows

In each partition below write three classes separated by semicolons, with possible meeting triples in the same order 1–2, 1–3, 2–3 on the right. The class hypotheses of §1 hold by inspection. Whenever an entry consists of just one triple and that triple contains only two active pairs, that triple must occur at least twice. Indeed a unique meeting would force a constant one of those two pair states on each punctured side locally and hence at most one such grid change by compactness, whereas |w|≥2. Its complementary triple must then be absent by the antipodal uniqueness of complementary switches.

For 1881 use

          01,04,05 ; 13,15 ; 23,24     |   013,015 ; 024 ; 123
          01,05,15 ; 04,24 ; 13,23     |   014,045 ; 013,135 ; 234.

Thus 024,123,234 each occur at least twice. Their complements 135,045,015 are all absent. But the nonempty state 05 can meet other states only through 015,045, impossible by connectedness.

For 5948 use

          03,04,05 ; 12,15 ; 23,24,34  |   015 ; 023,024,034 ; 123,124
          03,04,34 ; 05,15 ; 12,23,24  |   035,045 ; 023,024,234 ; 125.

Thus 015,125 each occur at least twice, excluding 234,034. This isolates 34 from every other state in the cover, again impossible.

The remaining rows are 1749,5941 and 7100.