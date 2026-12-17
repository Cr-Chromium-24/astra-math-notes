# In the absence of mixed doubles, exterior ownership cycles

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Hypotheses and first rotation

Use a dense-open sample jointly terminal as in [witnessed-triple preparation](witnessed-triple-preparation.md) including [binary-component preparation](binary-component-preparation.md) and [the ordinary rules](nonfull-edge-preparation.md). Lists are closed support memberships; high means order at least four. In a component of the high unit graph **without four–five edges**, retain just the different-five-list edges with neither private passage. Fix a component 𝒟 of the retained graph. A private passage means that an end's exclusive label covers a whole arc through that end on the circle of the other end. The two primaries of an edge are its common unit neighbors. Say an edge is mixed if one primary is low and one high, and a mixed double if the low primary contains both private letters. A single-private low primary has a unique owner, the endpoint whose private letter it contains.

Assume:

1. Every matched vertex of 𝒟 has a spanning active path. Active pairs occur as exact lists on open arcs of the site's unit circle; matched means two disjoint active pairs.
2. **No edge of 𝒟 is a mixed double.** We do not assume absence of edges having two low double-private primaries.

Take any mixed edge in 𝒟, directed toward the owner of its low primary. Use [the single-primary order](five-spanning-single-order.md) with all its notation, including angles in degrees, uⱼ=e_(60j+t), and simultaneous generic short offsets t. Thus

    Y=0:efCDh,   X=e₀:efCDk,    U=e₆₀:kef,    V=e₃₀₀ missing m in {e,f},
    L=e₁₂₀,  Z=e₁₈₀,  M=e₂₄₀,   N=X+U,  R=2X,   T=X+V.

Write n for the other member of e,f. All three edges of the triangle YXV are in 𝒟 with spanning active paths at each vertex; T is low by [the opposite primary result](five-spanning-single-pins.md). We use true directions from closed components and short arcs Iᵢ of full directions as in [the path comparisons](five-path-1-projection.md).

In fact T lacks both C,D. For negative s this was shown in the opposite primary result. For positive s the [same tangent argument, §2](five-spanning-single-triangle.md) bars both e,f on Γ_T near X off X: the ef arm on Γ_Y at U points toward X, so their supports near X lie in the closed disk of U, exterior to which lie these punctured arms of Γ_T. The tangent test there therefore forces two singletons, one each of C,D. It follows in either case from [the primary table](neither-five-1-primaries.md) that T must have list hkn. Indeed XV has exclusive letters m,h, and the two shared letters at a single-private T must be k,n. X cannot own T since that would activate mn=ef at X, impossible with ke,kf there.

Thus the next edge XV is directed toward V. Its normalization is a rotation of the angular frame by 240° and translation of the origin to X, with the sign of offsets unchanged. Its high primary is Y. Reapplying the same argument successively gives the directed cycle

                           Y → X → V → Y.

Every step is on this same triangle in 𝒟. In particular M is low too.

## 2. The complementary pair and the sign

Use primes for the XV frame. The unordered pair e′f′ is kn, the low primary is T, the omitted letter at the high primary Y is m′=k, and the remaining member of e′f′ is n. In the pin table of [the single-primary order, §1](five-spanning-single-order.md), applied in this frame, the two short arms on Γ_Y at X have lists k and ng′. Here g′ is the one label in mCD not in the fixed complementary pair Q′. These arms give exactly the old y₀ offsets. Since y₀(s)=ef cofinally by §2 there, g′=m, Q′=CD and

                         y₀(s)=ef,     y₀(−s)=k

on the whole short generic sides. This also shows that the two letters C′,D′ are C,D in some order: m is the first endpoint's private letter h′. Applying the argument around the cycle gives Q=CD in every frame (each frame has a predecessor).

Now x₃(−s′) is the next frame's y′₅(−s′), an exact nonsender avoiding C′ by [the pin argument, §1](five-spanning-single-pins.md). It avoids k too since it tends to Y. Hence it uses one of e,f, the only other possible letter being D′. On a subsequence let that member be fixed. Its full direction arc at Y therefore contains s′ e₉₀.

At Y the selected member has the same weak sign toward U and X: s for e and −s for f. Indeed these are the signs at U and the horizontal activation of ef at y₀(s) gives the signs toward X using the known true directions s e₃₀ and s e₂₁₀. The new direction s′ e₉₀ has sign s′ toward U and sign s′s on the y₀(s) radii. The two signs must agree by the strict activation test. Thus s is positive, in each of the three frames.

The old k has true direction 270° at X by y₀(−). The next frame gives true directions 270°,90° there for e′,f′ respectively, so shortness gives e′=k and f′=n. In particular m′=e′ in each rotated frame and thus m=e and n=f. Also at X the true directions of C,D are respectively 210°,30°, pointing toward and away from V. As C′ has weakly positive horizontal comparison at X toward V by the true direction at V, C′=C and D′=D. Our successive substitution is therefore

               (e,f,C,D,h,k) ↦ (k,f,C,D,e,h),

with every angular index increased by four to use the old coordinates.

## 3. Exact starting data

In all three frames the active graph of the first center is contained in

                             e-f-C-D-h-e

and only fC can be missing. The low primaries exterior to the triangle are U=kef, T=hkf and M=ehf. In the original frame the short generic lists at Y are

| offsets | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| + | ef | sends | CD | sends | eh | sends |
| − | k | ef | CD | sends | ef | Dh |

Sending means compulsory k, not excluding extras. To verify this, the order follows by reading Y as owner in the preceding frame and using [the owner order, §2](five-spanning-single-order.md). The x₂ lists are exactly ke,kf respectively on positive and negative offsets: both contain k with one of e,f, while the column from V on these offsets uses fh,e respectively by the pin table at Y. This gives y₄ by the preceding frame. The first three columns follow from §2 and [the flank table](five-spanning-single-flanks.md). Position 3 must send since both neighbors are pairs leaving only one central letter. On positive offsets position 5 avoids ef,eh and also D by the U column; on negative offsets it is a nonsender avoiding ef and C by the same tests. This proves the table and the asserted four activations.

Finally the true directions at Y include

                e: 30°,90°;     f: 210°;        h: 210°,270°;
                D: 90°,150°;    C: 330°.

The pin table gives e at 30° and f,h at 210°. The two x₃ arms are the next frame's position 5, giving h at 270° and e,D at 90°. The two remaining directions are the owner directions in the preceding frame. No fifth active edge and no five-contact fan are assumed.