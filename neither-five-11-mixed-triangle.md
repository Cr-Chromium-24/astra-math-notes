# Three five-sites cannot have mixed sender parities

Working mathematical manuscript. Hand proof; not peer reviewed. Keep [Part 6 §1](neither-five-6-three-axes.md) and [the isolated phase rules](neither-five-10-isolation.md). Thus there is no matched endpoint of a different five–five edge in the component and no four–five edge. At a switched ring we speak of agreement and opposition using identical angular coordinates at all centers. They are unchanged on exchanging the two whole sides of the phase.

**Claim.** If three order-five sites form a unit triangle with at least two different lists, the three sender parities agree near the phase of that triangle.

Indeed all three lists differ by [Part 5](neither-five-5-repeated.md). Every edge is a switch direction in the common switch set, isolated by Part 10. If the parities do not all agree take the two agreeing centers Y,X and the opposing center D. Orient the agreeing edge as Y=0, X=e₀ so that, on positive offsets t, Y and X send at the even positions and D at the odd ones. This is possible since reversing the agreeing edge rotates coordinates by 180° and exchanges even and odd. There are two cases D=e₆₀ or D=e₃₀₀. Write k,h,c for the three missing labels at Y,X,D respectively and T for the other three letters. Use uⱼ=e_(60j+t), and yⱼ,xⱼ,dⱼ for the corresponding translated lists.

## 1. The forced central pairs

All generic nonsenders of Y or X sufficiently near this phase exclude c by the sending position in D's column. At negative offsets y₀ is a nonsender near X, hence contained in T. Then x₀ must use two of T+k disjoint from y₀. This gives a partition into exact pairs

                     y₀=P,     x₀=k+(T∖P).

At positive offsets the same argument gives

                     x₃=Q,     y₃=h+(T∖Q).

Every cofinal P and Q here are different. Indeed P is robust at X via its arcs tending to X, whereas Q is active at X. For any such choices write T=iab, P=ia, Q=ib. Then y₃=ha and x₀=kb at the corresponding occurrences.

These pairs are fixed on sufficiently short whole generic sides. In fact a second choice of P would have to be ab, raising a's active degree at Y to three via ia,ha,ab. The degree bound is [Part 1 §1](neither-five-1-primaries.md). The same argument for b at X fixes Q. Therefore

                   t<0:  y₀=ia,   x₀=kb;
                   t>0:  x₃=ib,   y₃=ha.

## 2. The strict sign at Y

At Y there is a true h ray of bearing 90° on Γ_X, using the sending side t<0 of x₃, and a true i ray of bearing 270° by the ib side t>0. Every limiting unit direction v of the full support F_a at Y satisfies

                            vₓ<0.

Indeed use the [active-arc sign rule](five-six-edges-1-rules.md), §1: one true ray in one label forces the full secants of the other label to have opposite strict projection on an interior activation radius. Against the i ray, the y₀=ia arcs give v·e_t<0 for generic t<0 close to zero. Against the h ray, the y₃=ha arcs give v·e_(180+t)>0 for generic t>0 close to zero. Thus vₓ≤0, and a vertical v would have to point both up and down. This argument needs no prior true a ray.

## 3. The two chiralities

If D=e₆₀, use d₅ on the negative side, tending to X. It is a nonsender and cannot use k,h because both Y and X send in that column. It uses at least two letters of T. It cannot contain ib, an active pair at X, since such an occurrence cofinally on its generic arcs would give robustness there. Hence a is compulsory, giving a true a ray at X on Γ_D of bearing 210°. This points strictly toward Y. By nonstraddling, F_a near Y is confined to the closed unit disk of X. Its limiting directions have nonnegative x projection, contradicting §2.

If D=e₃₀₀, use the sending d₁ on the positive side, tending to X. This gives a true c ray at X on Γ_D of bearing 150°, also strictly toward Y. Thus every limiting c direction at Y has nonnegative x projection. By §2 no limiting direction is common to a and c there, so ac is not robust. As ia and ha are active, a can then have only b as robust neighbor in S(Y)=iabch. This contradicts robust degree at least two for each activated label by [the terminal preparation](nonfull-edge-preparation.md).

Both chiralities are impossible, proving the claim. In particular every opposite-parity edge of different five-sites has two full common unit neighbors.