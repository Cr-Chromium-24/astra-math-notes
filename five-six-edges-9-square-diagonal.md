# 9. Four-cycle: a diagonal forced by angular crossings

Part of [Five–six edges](five-six-edges.md). Use [Part 1](five-six-edges-1-rules.md). Set Y=0 with a full unit neighbor X. Let S=1234z and k the missing label. Suppose H_Y consists of all four cross pairs between 13 and 24. We call these groups the two diagonals.

## 1. Crossing paths

Work in a small punctured neighborhood of Y where k is absent and all four cross edges are nonrobust. Use the closed barrier

                 F_z ∪ ((F₁∪F₃) ∩ (F₂∪F₄)).

Every nondegenerate compact continuum in this barrier here lies in F_z. Otherwise a relative open part avoiding F_z has a relative open subpart in one cross intersection, giving a nondegenerate subcontinuum there by [boundary bumping, §1](equal-four-1-contacts.md), impossible.

Let D_z be the closure of all true z arm directions at Y, possibly empty. In any closed angular interval of aperture less than 360° missing D_z there are paths between the two angular sides, avoiding the barrier and shrinking to Y. Indeed fix a sufficiently small outer radius. If every smaller inner radius permits a barrier continuum joining the two radial levels within the closed annular sector, let these inner radii decrease to zero. A Hausdorff limit would give a true z arm through Y in that angular interval, impossible. Choose an inner radius with no such continuum. Rectangle crossing gives the desired path in the complement. For example straighten to a rectangle and label vertices on fine triangulations according to membership in the closed barrier; the elementary two-color crossing alternative gives either a path of nonbarrier vertices across the angular sides or a barrier path across the levels. To ensure the first path misses the barrier on edges too, classify also vertices within twice the mesh as barrier. Infinitely fine barrier paths would yield a continuum in the actual barrier by compactness. For the crossing alternative, append four outer vertices with alternating labels in cyclic order, each joined to every mesh vertex of its corresponding side; complete the four corner triangles and outer cycle. Assign the two barrier-colored outer vertices to the radial levels. Inside every mixed triangle join the midpoints of the two mixed edges. The four outer mixed edges are paired without crossings, hence some two consecutive ones are joined. The triangle chain along this interface, taking the label opposite that of their shared outer vertex, gives a vertex path between the two opposite outer vertices of that label, hence across the corresponding mesh sides. Each resulting complementary path lies in an open region allowing just one of the two diagonal groups by connectedness.

## 2. The global omission

The true z directions lie in a common closed semicircle by nonstraddling with the witness X. If z has witnesses on two nonparallel lines, the intersection of the two corresponding semicircles has width strictly less than 180°. In that case choose an open angular interval I of length **greater** than 180° and less than 360° avoiding D_z. Otherwise take I to be an open semicircle opposite the closed one specified by X; its ends are the tangent lifts to the XY axis.

Take increasing compact subintervals exhausting I and the crossing paths of §1 tending to Y. Pass to a subsequence using the same group A; write B for the other diagonal, and rename so A=13, B=24. For every generic radius q, the combined lists at q and −q omit at least one of A. Indeed one tangent lift ±Jq lies inside I (except possibly one projective radius, handled by a neighboring generic offset). Having both members of A in these lists would bar both in a short open sector around this lift, impossible for the late paths. This applies to sending positions too.

More generally if a unit neighbor W has a tangent lift ±JW in I, these paths cross Γ_W in open A-only regions arbitrarily near Y. For the crossing use a short angular bracket about that lift within I. If W is high, both letters are compulsory against W, so A activates there. A robust triple W containing both members of A is impossible, since its complementary coverage excludes such a crossing. The latter test in particular works away from the XY axis; it is not asserted on the exceptional axis for the semicircle case.

## 3. Nonsenders and marks

A two-label nonsender is a cross pair with exactly one member of A. A three-label nonsender containing z and a cross pair is impossible. Its opposite tangent sectors would each allow only the two remaining letters, one in each diagonal. By the local robust-graph test each sector is pure, in different hues by the full witness (take a nonexceptional radius). But all true z directions lie in one of the strict semicircles specified by this radius, by nonstraddling at its z witness and the open tangent exclusions, with a margin even for D_z. Thus a closed angular interval slightly wider than 180° containing both tangent lifts misses D_z. The crossing of §1 would use the same group in both sectors, impossible.

Consequently the possible triples are B+z or a single member of A with both B letters. Neither can neighbor a nonsender: the remaining pair is not active. Thus neighboring nonsenders are exact complementary cross pairs. Mark a nonsender by its A member when present. Opposite marks agree whenever both defined. A slot B+z opposite a nonsender would require the same triple at both by the union bound, hence four sending neighbors, impossible.

## 4. No six full positions

Suppose all W_j=e_{60j} are full. All true directions of z arms at Y lie in a single closed angular interval of length at most 60°. In fact each of the three nonparallel witness axes W₀,W₁,W₂ imposes one closed semicircle by nonstraddling. If the true-direction set is nonempty, choose one member. A nontangent member determines a chamber, and a tangent member has only two incident chambers, one selected by that axis's sign (choose either if all projections vanish). Thus all directions are in one chamber. This also follows directly by intersecting the three selected semicircles.

Choose a closed sector of aperture less than 180° missing all such directions and containing two consecutive tangents JW_j and JW_{j+1} strictly inside. Use §1 in this sector and choose a subsequence of paths in the same diagonal, naming it A locally in this paragraph (the other one B). The global choice in §2 is immaterial here.

Each path crosses Γ_{W_{j+3}} and Γ_{W_{j+4}} since these are the circles through Y tangent respectively to JW_j,JW_{j+1} and the sector sides strictly bracket those tangents. Thus for each s=j,j+1 there are arbitrarily small generic positive offsets t, not necessarily the same for the two, such that W_{s+3}+u_s (u_i=e_{60i+t}) is exact A. This point lies in a binary A region and neither label can disappear against its full center.

Consider all columns y_i=u_i and W_l+u_i simultaneously. Any nonsending y_i has exact cross pair: two adjacent full translates also need two labels each. Those full translates alternate around the hexagon between the complementary pairs of the remaining four labels. At the translate W_{i+3}+u_i near Y, k is absent and the other cross pair is locally nonrobust; thus this returning pair must contain z.

For our selected s, y_s must send (a cross pair would meet the returning A). Hence y_{s−1} nonsends. The previous paragraph shows that both rows W_{s±2}, of the same parity as the return for column s−1, have z in column s−1. Thus both rows avoid z in column s. They also avoid A by adjacency to the returning translate W_{s+3}+u_s, and avoid k by y_s. Consequently

                      W_{s±2}+u_s = B

as exact lists. With s=j and translate index s+2 this gives B active at W_{j+2}; with s=j+1 and translate index s+2 it gives B on open arcs arbitrarily close to W_{j+2}, since W_{j+3}+W_{j+1}=W_{j+2}. This is impossible.

## 5. A mismatch eliminates robust edges

Suppose on some open generic samples opposite nonsenders are *different* cross pairs, say 12,14. Opposite tangent sectors near Y then admit only 3,z. This makes 3z **nonrobust at every unit neighbor of Y**. In a diameter with opposing pairs 12,14 the other opposition is 34,23, so 1z is likewise globally nonrobust at every unit neighbor of Y.

Indeed no open arc of Γ_Y carries z and any letter of A. If it did, its two opposite tangent sectors near Y would both lack z. Nonrobustness of all cross edges makes each of these sectors use only A or only B (a point in both groups would have disconnected robust graph). Both must use only A, by the following detail. All true z directions are confined by a radius in the interior of this arc to one of its two strict semicircles, since the tangent sectors omit z. Choose a slightly larger-than-semicircle annular sector missing D_z and containing both tangent lifts strictly inside. It can be chosen also to meet one of the two tangent sectors forced to lie in 3,z by the given 12,14 opposition; any angular interval of length >180° contains at least one of those two antipodal lifts, after a small inward choice of the 12,14 radius. The crossing path then uses A throughout. Thus both z-free sectors must allow only the remaining A letter, impossible against a nonparallel full witness. This argument uses the mismatched opposition as an anchor, not just the existence of a diagonal chosen by one exhaustion.

Now apply the binary projection comparison [full-row tools, §4](full-six-edges-1-rules.md). At any unit neighbor W of Y, choose two distinct lines through Y in the two opposite 3,z sectors transverse to Γ_W. Any nondegenerate common 3z continuum sufficiently near W off Γ_Y would have constant projection onto each line by the strict intermediate-value veto; the two constants are distinct away from Y, placing the continuum on two distinct circles, impossible. Boundary bumping reduces a continuum not contained in Γ_Y to this case. But a continuum in Γ_Y would supply the forbidden 3z arc. This proves the assertion.

In particular if both 1z and 3z are removed, at each high neighbor U where A activates, either member i of A must have both B members as robust neighbors if U has S, or if U is full and ki is active there. This is just the robust-degree bound at the activated i.