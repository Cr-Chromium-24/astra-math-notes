# Two positive equal ends: high changes and a unique retaining site

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use [Part 23](five-path-23-outer.md) and [Part 24](five-path-24-events.md). At an interior phase 0°<t<60° write

             θ=60°+t,    n=e_θ,    H=δn,    δ=+1 or −1.

The upper and lower middle slots have signs δ=+1 and −1 respectively. Their common tangent line at Y on the circles centered there has right bearing 330°+t and left bearing 150°+t. The full direction arc I_h at Y is

                      I_h=[150°+p,150°+q],    0°≤p≤q≤60°.

A high H will be called retaining if it retains the entire list of Y, including the possibility that H is full. We analyze phases at which A or C is cofinal, using the generic classes of Part 24. A class being cofinal means an exact nonsender pair of that class occurs on generic samples arbitrarily near this phase.

## 1. Retention

There is **at most one retaining site among both middle tracks** on this open phase interval.

In fact at a retaining H the arm of Γ_H at Y with right bearing must carry both a,c. Only these two are possible by the horizontal signs and neither can be singleton against H. If there were two such phases t₁<t₂, the first arm's tangent has strictly negative projection on the upper radius of the second phase, while the true a direction 90° at Y has positive projection. The projections reverse together for a lower radius. This contradicts nonstraddling against the second site. Equivalently, on the upper radius of phase t₂ the projection of the first right tangent is −sin(t₂−t₁).

At the same phase a retaining lower site precludes a at the upper site: the right ac arm is strictly exterior to the disk of the upper site off Y, but a has a true direction 90° toward that site. Similarly a retaining upper site precludes c at the lower site by 270°. This proves the assertion.

## 2. The two primary lists of a nonretaining high

Suppose H is high but not retaining, so it is a five-list with k and without one label m of Y. The two primaries for YH are the low outer sites

                      D=δe_t,      G=δe_(120°+t).

Any such primary that carries k has list k plus a pair activated cofinally by Y there, by [the primary table](neither-five-1-primaries.md). If it lacks k, its triple consists of m and the two members activated with m cofinally there at Y: each of the two shared letters must be omitted cofinally against H. Consequently by Part 24 §2 the possible central letters are within a,d,h at D and b,c,h at G. Here we use the **cofinal activations**, not an assertion that arbitrary isolated extra labels are absent on the outer tracks.

The edge YH belongs to 𝒟 by Part 24 §1. Indeed if m=h, absence of k at a primary would require hac there by the two mates of h, impossible on either outer track. If both primaries are double-private then m must be h since it is common to both central triples of possibilities. The other two common letters in the primaries must be a,c by [Part 20](five-path-20-horizontal.md) and the activations at h. By [Part 22](five-path-22-one-split.md) these a,c directions at Y must then both have weakly positive projection toward H on their whole arcs. This contradicts the true directions 90°,270°.

Thus the primary lists are disjoint, with one single-private k triple and one central triple. The central triple is adh with m=a or bch with m=c: m has to be activated with both other letters of the triple, and only a or c respectively has that property. If A is cofinal at H then a is present there, so m=c. If C is cofinal then m=a.

## 3. Timing a nonretaining high

We prove the rules

           A cofinal:   m=c,    t=p,    left arm on Γ_H at Y carries b;
           C cofinal:   m=a,    t=q,    left arm on Γ_H at Y carries d.

It suffices to prove the first, since horizontal reflection exchanges a,c and b,d and sends p,q to 60°−q,60°−p.

Here G=bch. Use the disjoint frame [Part 14 §§2–3](five-path-14-disjoint.md) for YH, keeping Y as its first center. Its upper primary (the one with k) is D, and its private letter at Y is our c. Thus the local positive horizontal direction is H, and the local positive vertical direction is −JH, with J positive quarter-turn in physical coordinates. The two letters called C,E in that frame are our h,b in some order. To avoid ambiguity call them C₀,E₀ and denote the frame's sign by r.

Part 14 §3 gives an actual c arm at Y in local direction r e₉₀, namely physical direction −r JH. The rightward restriction on c at Y implies r=δ. The same comparison gives an actual E₀ arm on Γ_H through Y in the opposite direction, of physical bearing 150°+t; that direction belongs to the **full arc** of C₀ also. These are the true E and private arms and the inclusion of normalized 270° in I_C in Part 14. Toward H the full sign of E₀ is weak r, that of C₀ weak −r. Since b has true direction 90° in the original coordinates, it has strict sign δ toward H. Therefore E₀=b and C₀=h.

In particular I_h contains 150°+t and is confined to nonpositive projection on n. In its range [150°,210°] this says exactly that its lower endpoint is 150°+t, giving t=p. The proof only asserts a true arm for b here, not necessarily for h.

For later use, a nonretaining **lower** high with A cofinal excludes b at its upper antipode. The actual b arm just proved on the lower circle is exterior to the disk of that upper site off Y, and b has a true direction 90° toward the upper site. Likewise a nonretaining **upper** high with C cofinal excludes d at its lower antipode.

## 4. The extra restriction when B is available

If the active graph at Y is a cycle, choose true contact directions of hb and hd at Y as in [the five-ray fan, §1](neither-five-3-contact-fan.md), and denote their bearings by

                         150°+p₀,     150°+q₀.

Here p≤p₀<q₀≤q: both belong to I_h, and I_b,I_d are disjoint arcs within [90°,270°] containing 90° and 270° respectively. The following assertions are only for this cyclic case.

* Any high middle change involving A or C must have t=p₀ or q₀. Indeed H retains b,d,h by §§1–2. If t<p₀ the two true b directions at 90° and 150°+p₀ straddle; if p₀<t<q₀ the selected true h directions straddle; if t>q₀ the analogous d directions straddle.
* A generic occurrence of B requires p₀<t<q₀. Indeed the active bd needs b and d each to have a single strict full sign on the radius. Use the same two true directions for b and for d, with zero projections precluding equality.

No such choice of two true contacts with h is assumed when the active graph at Y is an open path.