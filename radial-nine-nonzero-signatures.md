# At least nine distinct nonzero radial signatures at every center

Let N be the number of distinct nonzero columns of the binary cycle–radial-type parity matrix M at a specified center; h=rank M and d is the shortest syndrome expression. Every finite unit-distance graph on distinct planar sites that is not six-colorable must have N≥9 at every center. This counts distinct signatures, not distinct radii, types, or the linear rank.

Indeed h≤7 was settled earlier. If h≥8 and N≤8, then h=N=8 and all signatures are independent. Write the syndrome in this unique basis; its support has d≤8 members. For any selected basis signature, its entire type class has odd size (the syndrome equals M1) and all its cross-degrees are even (its indicator is a row combination of M, hence has zero boundary in radius coordinates). Each selected class thus supplies either a fixed loop or a simple odd cycle of crosses. Unselected classes need no choices. The independent-product results through sizes 5,6,7,8 successively show six-colorability. At eight use [radial eight independent signatures](radial-eight-independent-signatures.md). Therefore N≤8 suffices for six colors. It does not prove h≥9; N≥9 vectors can still have rank eight.

A tight census at the next size N=9 follows. At h=9 the same basis argument settles d≤8, leaving d=9. At h=8, d≤5 is known, d=8 is settled by the new theorem, and d=6 when N≤9 is settled by the earlier single-circuit theorem. Thus d=7 is the only open option there. No realizability of either remaining case is asserted.

In the h=8,N=9,d=7 option, the unique circuit of the nine distinct nonzero columns has either three or four elements and its shared radial boundary is nonzero. To see this, fix a shortest set I of seven basis terms. Let q=|I∩C|, t=|C minus I|≤2 for the unique circuit C. Since I is independent and exchanging C preserves the syndrome, 1≤q≤t; here q=0 would give the impossible simple circuit of at most two columns. A simple circuit has at least three elements, so (q,t)=(1,2) or (2,2). As in the single-circuit moment theorem, p_c=[c∈I]u+[c∈C]μ for each class c, with u indicating only the type-count parity. If the radial part of μ vanishes, μ is 0 or u; respectively I or I△C then gives only classes of odd cardinality and zero radial boundary. This supplies independent choices of fixed loops/odd cross cycles of total size seven or eight, already settled. Hence the radial part of μ must be nonzero; it has even weight, forcing the three or four circuit classes all to supply a cross incident to each of at least two common distinct radii. This is a necessary pattern, not an example.

Related inputs and checks: [arbitrary-rank independent-selector cases](radial-shortest-six-single-circuit.md) and [five-type support](radial-five-type-support-six-coloring.md).

---

AI-assisted research, independently rechecked by a separate AI agent; not peer reviewed. See the [project index](README.md).
