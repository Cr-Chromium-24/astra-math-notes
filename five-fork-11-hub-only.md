# No parity change on an interval of hub-only phases

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use the exact fork in the fixed sample of [Part 9](five-fork-9-open-span.md). The active pairs of the five-site Y=0 are pi,pj,de, its missing letter is k, and the high component containing Y has no four–five edge. Put Wᵣ=e_(60r), where e denotes unit vectors by degree bearing, and uᵣ(t)=R_t Wᵣ with R_t rotation through t degrees. Allow a common initial rotation of the frame. Take simultaneous generic offsets with locally constant lists around all six positions, a dense open set. A position sends if it carries k.

**Theorem.** Let an open interval of phases have no generic position with the exact list de, at any of the six indices. Then on it there is one fixed parity of sending indices on all generic phases.

Indeed every nonsender on such phases has a hub edge as exact list, by [Part 2](five-fork-2-triples.md). Adjacent lists are disjoint by transversality to their arcs. Two hub edges share p and two senders share k, so each individual word alternates. We prove the constancy.

## 1. A switch between two flanks

At a common limit of both parities all six sites retain p,k and at least one leaf. All six must be high.

Suppose one were low. Work in a neighborhood retaining only its three labels, say p,i,k. One can take such a parity change in this neighborhood with a whole generic side on which this index has pi. Indeed take a pi interval and extend the interior of the closure of the pi status toward an opposite-status sample up to the first end. Both parities are cofinal there; this step does not require isolated changes.

Normalize this end to t=0 and the indicated index to 1. Then the flanks W₀,W₂ both retain p. On the whole pi side, at generic offsets, the translated points
                   
                              W₀+u₂(t),    W₂+u₀(t)

tend to W₁ and miss k by disjointness from their respective unit translates u₂(t), u₀(t), which send. The translations are transverse to the moving arcs for small generic offsets. Both points must retain i since p alone cannot face either center. This gives two true i arms through W₁ by closure. They point in directions 210° and 90° or their simultaneous negatives. The projections on Y−W₁, of bearing 240°, have opposite strict signs, contradicting [nonstraddling](equal-four-1-contacts.md) against Y. This is the flank comparison of [the deficiency argument, §2](neither-five-2-deficiency.md); no deficiency assumption is used here.

## 2. Three positive projections

If the parity changes at all, take a common limit with one whole generic side of one parity, as in §1. Normalize its phase to zero. On a sequence from each side take the respective two opposite parity words, choosing fixed leaf names at the nonsenders by passing to subsequences.

Write P for the shortest closed arc containing the full limiting directions of p at Y. It has positive length less than 180° by [Part 1](five-fork-1-projection.md), and all these directions have the same strict projection sign toward any interior radius of a hub activation. The directions of the activated leaf have the opposite strict sign. At the six limiting radii Wᵣ the full p directions have a common weak sign at each, by taking limits. In fact none can be tangent to any of the six. Fix an axis. There is a hub edge on one lift on one sequence and on the opposite lift on the other sequence. After reversing the radii on the second lift, the tests use the same fixed sign for p (use any nontangent p direction), at offsets of opposite signs. A direction tangent at the limit cannot satisfy both.

Relabel cyclically and rotate so the positive signs for p occur toward W₀,W₁,W₂. Then P is strictly inside the angle interval (30°,90°). We can also assume that on the sequence of positive offsets the even indices are the hub edges. If necessary reflect the bearings by θ↦120°−θ, which preserves the three positive signs as a set and preserves index parity, while exchanging the offset signs.

## 3. Two necessary leaf directions

At each bearing only one of d,e can be present as a full limiting direction at Y, by their strict opposite projections on a fixed de activation. At opposite bearings the same one of d,e cannot occur twice. Both labels have genuine sectors at Y by [Part 1 §3](five-fork-1-projection.md).

We claim that **each** of 30° and 90° must be a full direction of a leaf. Suppose 30° has neither leaf. Since p is absent there, a small punctured sector is a singleton in one of d,e, say d. This forces both W₂ and W₅ to lack d by the true directions bracketing their common axis. Thus by §1 each retains all five other letters.

At 210° there can be no p or d, and there is at most one leaf. Indeed the leaf of the positive-offset hub edge at W₂ has strictly negative projection toward e_(120°+t), whereas e₂₁₀ has strictly positive projection there. Hence only e and at most one leaf are possible sufficiently near Y in this direction. On each of Γ_(W₂) and Γ_(W₅) the short arm at Y with this tangent must carry e. On either arm a singleton in the other available letter cannot face its center. But the genuine sector of e at Y supplies a true e direction projecting strictly positively on one of W₂,W₅. Against that witness the arm through Y on the other circle is strictly exterior off Y, by external tangency. This is a contradiction.

For 90° use W₀,W₃. The opposite bearing 270° cannot belong to the leaf on the negative-offset sequence at W₃: its projection toward e_(180°−t) for small t>0 is negative, whereas the leaf needs a positive projection. The same proof applies.

## 4. Incompatibility

A leaf with direction 30° cannot occur in any of the chosen six hub-edge slots except at W₂. Indeed 30° has positive projection on W₀,W₁, so that leaf cannot be used there or on their opposite lifts. At W₅ on the negative-offset sequence the leaf would need a positive projection, whereas 30° projects negatively on e_(300°−t) for small t>0.

Likewise a leaf with direction 90° can occur only at W₃. It projects positively on W₁,W₂, ruling out both axes, and also positively on e_t for the small positive offsets at W₀, where a leaf needs the negative sign.

They must be distinct leaves. A single leaf containing both directions in its full direction set would have a short containing arc including the interval [30°,90°], hence meeting P, contrary to [Part 1 §3](five-fork-1-projection.md). Thus neither leaf is available at W₁, a contradiction. The two parity closures cannot meet. Since they cover the connected phase interval, this proves the theorem.
