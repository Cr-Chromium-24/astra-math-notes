# Opposite singles sharing a letter: high transitions between two columns

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Keep the two spanning active paths and all hypotheses of [Part 9](five-path-9-opposite.md), with the conclusions of [Part 10](five-path-10-low-rim.md). We use the middle-column method of [the cyclic argument](matched-five-7-F-events.md) (see its [switch clarification](matched-five-7a-switch.md)), but **not** a cyclicity assumption or the other component alternatives in that argument. Here the paths may have no closing edge. In particular a genuine direction of the middle label a is not assumed.

## 1. Two contact directions

Recall
                   
          Y=0:abcdh,    X=e₀:abcdk,    U=e₆₀:kab,    V=e₃₀₀:hac,
          active at Y: d-b-a-h-c,     active at X: d-c-a-k-b.

Use degrees. Write Iᵢ for the shortest closed arc enclosing the full limiting directions of i at Y, of length below 180°. At Y we have
                   
                 I_b ⊆ [330°,450°],     b true at 30°,
                 I_c ⊆ [270°,390°),     c true at 270°,330°,
                 I_d ⊆ [90°,270°],      d true at 210°,
                 I_h ⊂ (30°,210°),      h true at 90°,
                 Iₐ  ⊆ [210°,330°),     270° in Iₐ.

Here true directions use the component through Y. The true rays and the weak horizontal, U and V signs are from Parts 9–10. In particular Iₐ has weakly positive projection toward V by the cofinal ha activations and 270° in Iₐ. Likewise I_c has that weak sign by hc and 270° in I_c. The direction 390° is barred for c by the actual hc at y₂ on small negative offsets, since 390° and 270° project oppositely on those radii. Similarly y₁=ab on small negative offsets bars 330° for a. This proves the bounds.

Fix actual common contact directions at Y
                   
                  bc: 330°+B,          0°≤B<60°,
                  hd: 150°+D,        −60°<D<60°.

Indeed from 330° through 390° only b,c can occur as limiting directions, and from just above 90° to just below 210° only h,d can. At 330° there is an actual c arm and at 390° a b arm as in Part 9 and Part 10. In the second range only d is possible just before 210°, and there is an actual h arm or ray strictly between 90° and 210°. For the latter assertion in pattern II use the bd activation through Z with [active-pair deletion](active-pair-deletion.md) at Y: h is isolated among a,h,c, so a perpendicular has a genuine h sector. It is the 90° lift. In pattern I, 150° is a true h direction by Part 10. Thus in either pattern we can make the two required crossings inside the indicated ranges. More explicitly for bc the small closed angular sector may be enlarged slightly at 330° to contain the c arm, since all other labels besides b,c are excluded on a neighborhood of that direction. Use the [binary crossing argument, §1](equal-four-1-contacts.md) in closed annular sectors between the indicated arms or rays, truncate toward Y and take a compact connected limit through Y. The crossing sets can use the prescribed letters on the two boundary arms. The presence of 330° and 390° as boundary bearings is harmless: take the original limiting bearings for the resulting contact. The exclusion above at 390° makes the upper bound for B strict.

## 2. The two groups

Use 0<t<60°, θ=60°+t, η=+1 or −1, with
                   
           n=ηe_θ,    W=Y+n,    T=X+n.

These are positions 1 (upper) and 4 (lower) in the simultaneous generic samples of Part 9. Exchange by the half-turn of Part 9 reverses η and interchanges the centers. Use B′,D′ for the thresholds in that exchanged frame. On these columns we have the following signs for η positive; reverse them when η is negative:
                   
                           positive           negative
            Y toward W       b,h                a,c,d
            X toward T       a,b,d              c,k .

For every label other than a the indicated sign is supplied by a **true** ray independent of t, from §1 and its exchange. Thus if the label occurs at the indicated site, its support there is restricted to the corresponding closed radial side. For a, all directions of its full arc have the indicated strict sign. Consequently if a is present at W, no true arm of a from W can approach Y on the opposite strict side: radial comparison would impose the wrong weak sign on Iₐ at Y. Likewise at T. This is not an assertion about the side of all detached a points.

Exact active pairs besides those of the indicated paths could only be cd at Y or bd at X. Neither is available on its middle column since the signs are the same. Represent each sender just by the required letter (k at W or h at T); otherwise use its exact active pair by Part 9. Then the possible ordered entries at W,T separate as
                   
         ordinary:   (ab,cd), (bd,ac), (ab,h), (bd,h),
                     (k,ac), (k,cd), (k,h);
         cross:      (ha,kb), (hc,ka), (hc,kb).

This follows by disjointness and the requirement at U+n and V+n of a remaining letter of hcd and of kbd respectively. Both columns are ordinary near 0° because y₁ sends and x₄ sends there by Parts 9–10. Both are cross near 60° by Part 9 §3 with the shift of one index.

At any phase where the two groups are cofinal in one column, there is an **event**:
                   
             W high with hc cofinal, or T high with kb cofinal.

Indeed on some cofinal cross record one of these pairs occurs. Take hc at W, the other case following by exchange. If the cofinal ordinary record has ab or bd at W this proves high order. Otherwise W contains k,h,c. If it is low this is a robust triple: the ordinary T representative contains c or h, so one of those labels has the two transverse witnesses Y,T at W. Apply the [prepared triple rule](prepared-triple-rule.md). Then Γ_W near T is covered by a,b,d. On the open arm crossing to the side of Γ_X forbidden to b,d, only a remains. But that would give an actual a arm at T on the forbidden side, contradicting the full sign at X as explained above. Thus W is high.

## 3. Locating an event

Put E=max(B,D), and define E′ by exchange. Every W event has t=E; every T event has t=E′.

Indeed on the Y middle columns, c is absent for t<B and b absent for t>B: compare the common bc ray with the 270° and 30° rays respectively. Similarly h is absent for t<D and d absent for t>D by the hd ray, the 90° ray of h and the 210° ray of d. Since a high site on Γ_Y retains all but at most one label of Y, a high W retaining h,c must therefore have t=E.

When W retains b,c at t=B it gives an actual common bc arm on Γ_W through Y with tangent 330°+t. Only b,c can occur near Y in that direction by §1; each is required against W. Likewise retaining h,d at t=D gives the common hd arm of direction 150°+t. At a W event at least one of these arms occurs. If W retains b it requires t=B, and if it retains d it requires t=D. The antipodal site about Y must omit the label of each such arm which has a true direction toward that antipode: off Y the arm is strictly exterior to its disk. In particular an upper W event retaining b bars c opposite, and a lower W event retaining d bars h opposite.

There must be an event in each column by connectedness and the endpoint records of §2. A column has constant group on generic samples of each open interval avoiding E,E′: otherwise the closures of the two generic groups would meet there. This leaves the high events to analyze; their occurrence alone is not a contradiction.