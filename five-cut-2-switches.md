# A matched five-site facing another five-list has no robust cut vertex

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

**Theorem.** In an [ordinary terminal sample](nonfull-edge-preparation.md), let Y have order five and two disjoint active pairs. Assume there is no order-four point on its unit circle, and that some point there has a different list of order five. Then the robust graph at Y has no cut vertex. No private-passage condition or order restriction on the rest of the high component is needed.

Suppose otherwise. Use [Part 1](five-cut-1-arms.md) with its notation. At Y=0 the central letters are abcdh, h has just the two horizontal witnesses and only vertical true directions, and the robust groups after removing h are {a,c},{b,d}. With the active pairs P=ab and Q=cd we have
                   
             true up: a,d,       true down: b,c,
             0°<φ<ψ<180°   for every P angle φ and Q angle ψ.

The angles here and below are reduced modulo 180° into the upper half-plane. At nonhorizontal positions on Γ_Y a generic slot either sends (contains k) or is exactly P or Q. At a low switch between sending and nonsending, the list must therefore be k+P or k+Q. Adjacent low switches (positions 60° apart) require disjoint nonsending pairs by [the low comparison, §1](unequal-five-1-axial.md).

## 1. Nonhorizontal high sites

Such a site H on Γ_Y necessarily has list abcdk. Write H=ε e_θ with ε=±1 and 0°<θ<180°. On each tangent side of Y on Γ_H there are cofinal generic samples without h; otherwise closure would give a true h direction perpendicular to H, not vertical. At those samples the list is ac or bd: it lacks k by proximity to Y; without h only one of the two robust groups can be represented by robust connectedness, and a singleton fails against H.

It follows that
                   
                    φ<θ<ψ   for all activation angles above.

In fact on the side of tangent e_(θ−90°), ac requires φ<θ<ψ by the strict signs of [Part 1 §3](five-cut-1-arms.md): the comparison with e_φ is sin(θ−φ), required positive by a, while that with e_ψ must be negative by c. The alternative bd would require the reverse order, impossible. Thus on this side the h-free returns are ac and on the opposite side bd. Both pairs are active at H.

Also, **at the antipode −H the sender k is cofinal on each side** of Γ_Y. To see this choose the h-free samples on Γ_H at Y just used, writing them as H+u where u rotates through −H. The corresponding u on Γ_Y avoids ac or bd respectively by transverse translation. Since each return pair meets both P and Q, u sends. This does not require h to be absent throughout either side.

## 2. The two neighboring slots

Suppose θ+60°<180°. The site H₊=ε e_(θ+60°) is low. Indeed at the antipodal slot −H, take cofinal sending samples approaching with *negative* angular offsets. The positions advanced by 60° cannot send by adjacency and must be Q by §1, as their reduced angles are strictly between θ and θ+60°. This gives a Q angle smaller than θ+60°, excluding a high site at that latter angle by §1. In precisely the same way, if θ−60°>0°, the site H₋=ε e_(θ−60°) is low: take positive offsets and step back 60°, finding P strictly above θ−60°.

Every such low H₊ has exact list k+Q, and H₋ has k+P. Indeed they are nonexceptional low common neighbors of H and Y, so [the axial comparison, §3](unequal-five-1-axial.md) gives k plus a cofinal active pair at Y and activates both edges from k into this pair at H. Only Q is possible at H₊ and P at H₋ by §1. For 60°<θ<120° this gives four active mates of k at H, contrary to the degree bound.

Whenever the H₊ test applies, **there is no nonhorizontal high angle larger than θ**. At H the four pairs ac,bd,kc,kd are active. Deleting bd from the robust graph, meaning deletion of both labels, leaves c isolated from a,k. Thus c has an actual open sector at H by [active-pair deletion](active-pair-deletion.md), available by ordinary terminality. In particular it has a strict true comparison to Y. This comparison must be negative if ε=+1 and positive if ε=−1: the c arm at Y points down, strictly outside or inside the disk of H respectively, so the opposite choice at H is impossible by [the radial comparison, §1](equal-four-1-contacts.md). Hence near Y all c points must be on that same closed side of Γ_H. But a high angle θ′>θ would give the ac returns of §1 at Y with direction e_(θ′−90°), whose dot product with H is ε sin(θ′−θ), contradicting that side.

## 3. Elimination of all nonhorizontal highs

We can assume 0°<θ≤60°, since reflecting in the vertical axis and interchanging a,d and b,c takes an angle ≥120° into this range while preserving the conventions. Thus H₊ exists as above.

Move in the two positions
                   
                       −ε e_s,   −ε e_(s+60°),
                       θ<s<θ+60°.

Both angles exceed θ and are below 180°, so both slots are low and generically either Q or sending. They must have opposite statuses by adjacency. No change is possible: the two slots would be adjacent low switches with the same pair Q. Formally, the relative closures of the two generic words cover the interval, so if both occur they meet.

Yet near s=θ the first slot sends cofinally from the right by §1. Near s=θ+60° the first slot is Q cofinally from the left by the negative samples at −H advanced by 60°, as in §2. This contradiction proves the assertion.

## 4. A different horizontal five-list

Take the stipulated different five-neighbor H, now necessarily horizontal. It carries h by Part 1 and hence k and three letters of abcd. By rotating by 180° and interchanging the two letters in each of P,Q if necessary, put H=e₀, preserving the true-direction and angle conventions. We may assume its omitted letter m belongs to Q. Otherwise reflect in the horizontal axis, interchanging a,c and b,d: this reverses both angular order and the names of the two pairs, preserving the conventions.

The two positions U=e₆₀,V=e₃₀₀ are low by §3. Both are switches on Γ_Y. If all nearby generic positions sent, k would pass through against H. If all were nonsenders, only one of P and Q could occur by low order, giving a through-arc of a letter also at H. Both contradict transversality. Thus each low list is k plus a pair.

These pairs must be the same. Indeed at an upper or lower primary with list k+P, both ka,kb are active at H. On Γ_H neither a nor b can pass there against Y; omitting either forces the other together with k, since H retains all three. At a primary with k+Q, omission of m on Γ_H similarly activates k with the other Q letter. Together these would exceed active degree two.

At H on Γ_Y the negative-offset side sends: Q is barred by m and P is impossible at reduced angles sufficiently close to 180° by any fixed Q activation. Therefore both U,V have their common nonsending pair at all sufficiently small generic negative offsets.

* If this pair is P, the offsets at V give a P angle just below 120°. Thus near 240° only P and sending are possible by the angle order, since the reduced angle there is near 60°. On the negative samples at V the neighbor at 240° sends, and when V sends cofinally that neighbor takes P. This gives adjacent low switches sharing P.
* If this pair is Q, the offsets at U give a Q angle just below 60°. Near 120° only Q and sending are possible. The same comparison with U gives adjacent low switches sharing Q.

Both fail, completing the proof. A different-list edge has not itself been excluded.
