# Three radial exclusions bar a pure missing-hue collar behind the two-inward edge

Working mathematical manuscript prepared with GPT-6.2 Astra Ultra. Independently checked in a separate review; not peer reviewed.

Use the same fixed two-aligned mixed edge and notation of the antipodal robust-private-triple veto: \(X,Y\) are unit neighbors with exact lists \(C+t+r,C+h\); two shared hues share their classes at \(X,Y\) and \(o\) is the other shared hue. Bearings around \(X\) are measured from \(Y-X\). Let \(K\) be an actual h class whose inward genuine trace contains a compact nondegenerate subarc \(J\) with bearings in \([150^\circ,210^\circ]\), disjoint from all five X-anchored traces. This condition is not inferred from the whole-rim trace theorem.

As in the attached interior separator lemma, those five anchored traces equal the actual anchored members of \(\Gamma_X\). Their compact disjointness from \(J\) gives positive clearance, and other h classes are separated from \(K\). Thus there is a uniform inward collar of \(J\) with only \(K\) among the closed supports for points strictly inside the X disk. Choose \(0<\rho<1\) well inside the h-free neighborhood of \(X\) and below the collar. Form the compact polar rectangle \(D\) under \(J\), with radii \([\rho,1]\), left and right radial sides and inner and outer circular sides. All its points of positive radius are strictly outside the closed Y disk, because \(1+v^2-2v\cos s>1\) when \(v>0\) and \(s\in[150^\circ,210^\circ]\).

Assume these three **additional** class-exclusion tests:
1. Throughout \(D\) strictly inside the X disk, \(o_X\) is excluded.
2. On the left radial side strictly inside the X disk, \(t_X\) is excluded.
3. On the right radial side strictly inside the X disk, \(r_X\) is excluded.

One sufficient concrete test for each is an actual unit witness \(W\) in the indicated X class, whose direction \(W-X\) has nonpositive projection on all relevant rays (the whole angular interval for \(o_X\), or the corresponding endpoint ray for \(t_X,r_X\)). Then
\[
|X+v e_s-W|^2=1+v^2-2v\, e_s\cdot(W-X)>1 \qquad(v>0)
\]
on those tested rays. More generally a strict superunit comparison to an actual same-class unit witness at \(v=\rho\) persists for all \(v\ge\rho\) on that ray, by the same inequality.

For any point at radius \(v\in[\rho,1)\) in this polar rectangle, any h there belongs to \(K\): its rim point on the same ray is in \(K\) and is strictly subunit. All other supported hues are in their X-anchored classes by strict proximity to \(X\). The two aligned shared hues are impossible strictly outside the closed Y disk, and the first radial test excludes \(o_X\). Thus its closed cover strictly inside radius one is precisely by the three candidate classes \(K,t_X,r_X\) in the sense of union coverage.

Take an outer subradius within the pure \(K\) collar and below one. Regard the resulting closed polar rectangle as a topological closed triangle, by selecting the two bottom corners and a point in the middle of the top arc as vertices. Each of the two sides leading to the top vertex runs along a radial side and then a piece of the pure h top arc. These sides lack t and r respectively by the side tests; the inner arc, which is the third side, lacks h. The robust closed-cover Sperner lemma yields an exact fully robust \(htr\) triple in the strict interior of the sector. This contradicts the antipodal cap veto.

Therefore the three radial exclusions cannot coexist with the stated antipodal pure missing-hue collar at a two-inward mixed edge. This is a conditional interior-topology obstruction, not a proof that the extra radial tests or an antipodal trace occur. It does not rely on cofinal contacts becoming true through-arcs at any rim extreme or on a change of representatives.
