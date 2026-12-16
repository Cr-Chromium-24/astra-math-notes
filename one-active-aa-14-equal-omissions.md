# Repeated low singles: a hexagon of three K sites

Continue [Part 1](one-active-aa-1-partners.md) with m not passing through X on Γ_Y. In this part assume C=K as a list and neither A nor B full. We show this impossible.

## 1. Three pairs of opposite slots

By [Part 13](one-active-aa-13-low-shoulders.md) at least one of A,B is four. Use as odd positions D₁,D₂,D₃ the three sites A,Y,B in any order. Denote their respective antipodes on Γ_X by E₁,E₂,E₃. These even positions all have list K. In particular Eᵢ is adjacent on the hexagon to both Dⱼ with j≠i.

Each four-site Dᵢ has two low primaries K with X. Its list is

                   Pᵢ Rᵢ,     Pᵢ=K∖{dᵢ},    Rᵢ=L∖{νᵢ},

with sole active pair Pᵢ by [the classification in Part 1 §1](one-active-aa-1-partners.md). A low Dᵢ instead has list Pᵢ Rᵢ with Pᵢ a singleton in K and again Rᵢ=L∖{νᵢ}, by [Part 11 §1](one-active-aa-11-gates.md). A fixed νᵢ witness at X is transverse to the Dᵢ,Eᵢ axis as both sites lack νᵢ. In particular νᵢ cannot pass through X on Γ_{Dᵢ}.

Use small generic offsets t on Γ_X; write Dᵢ(t),Eᵢ(t) for the rotated sites and their lists. Let aᵢ be the omitted K letter in Eᵢ(t), or 0 for a triple. Each aᵢ takes at least two different nonzero values cofinally, since Eᵢ is adjacent to a four-site Dⱼ and the two k-pair requirements of Part 1 in that frame give both members of Pⱼ as omissions.

For **each four-site** Dᵢ, the omission aᵢ=dᵢ is cofinal as well. Indeed on Γ_{Dᵢ} near X, a generic slot without outsiders would be Pᵢ, impossible since it is active at X by the K clique of [Part 10](one-active-aa-10-fixed-shoulder.md). As νᵢ does not pass through, dᵢ occurs cofinally. Translating the slot by X−Dᵢ bars dᵢ in the corresponding Eᵢ(t) by transverse chords.

The same last argument applies at an interior parameter s if all three even sites have actual list K there and Dᵢ(s) has the same four-list as Dᵢ. Use its own edge with X, the K clique at the unchanged X, and the same transverse witness, shortening the window once. Thus aᵢ=dᵢ must occur cofinally at such s. This argument does not require transporting any hypothesis to a new sample.

## 2. Pure gates and equal omissions

Call Dᵢ(t) a pure gate when it is exactly Rᵢ. Otherwise its slot contains a letter h∈Pᵢ and both the other omissions must be h by adjacency. As in [Part 12 §1](one-active-aa-12-three-locks.md), on an interval of pure gate i, aᵢ is fixed and nonzero. Choose a continuation direction pᵢ such that at any interior end of such an interval in that direction aᵢ persists across the end. Indeed failure means a robust K at the end by the low shift, hence a true arm of νᵢ at X via the gate. Oppositely directed failures contradict the same transverse witness. Reverse the offset order if necessary so at least two of the three pᵢ point right.

Suppose aᵢ=aⱼ=h for distinct i,j and h∈K, with the remaining omission not h. The gates i,j are then pure. On a maximal open interval of aᵢ=aⱼ=h containing this sample, both gates stay pure. Indeed on this interval Dᵢ(t) even at exceptional parameters has list contained in hRᵢ since the neighboring Eⱼ(t) has the K∖{h} through-arcs. A change or triple interval would give a robust hRᵢ, impossible against the opposite K∖{h} gate through the change, by the transverse νᵢ witness. Likewise for j.

At an interior end in direction pᵢ the omission aᵢ would persist, leaving only aⱼ to change. Then the actual Eⱼ at the end is robust K. The gate j must change too, since otherwise it would give νⱼ through X. But the persisting aᵢ keeps Dⱼ low, so this change gives robust hRⱼ. Thus the pure gate j and its opposite K∖{h} gate on the initial interval now supply opposite true νⱼ rays at X against the same witness, impossible. Consequently the equal pair aᵢ=aⱼ=h continues to the outer boundary in both directions pᵢ,pⱼ. These signs must agree, as the omissions vary at zero.

A sample where all three omissions are different has three pure gates, and all omissions are nonzero. At a right end of its interval at least two omissions continue, since at least two pᵢ point right. The remaining gate stays pure by inequality of those two omissions and thus the third omission stays fixed too. Hence such a sample continues rightward to the boundary.

## 3. A side with only equal triples

Call an omission word constant if a₁=a₂=a₃=h. Then h∈K: three zeroes would force pure gates opposite triples, violating the opposite-union bound. On any open interval where all generic words are constant, we claim that on a sufficiently short punctured side at zero contained in that interval, the letter h itself is fixed. Precisely, apply the following argument to either whole punctured side where only constant words occur.

On any open interval with letter h fixed each Dᵢ slot is fixed: it is low by the neighboring K∖{h} through-arcs and cannot vary by the opposite gate, exactly as in §2. If one of the gates is pure, the interval of h extends to a boundary of the side in the corresponding continuation direction: at an interior end the corresponding aᵢ persists and all omissions agree. Hence if such occurrences are cofinal on the side then a whole shortened side has a single letter, by finiteness of the gates and letters.

Otherwise shorten so all three odd slots always carry h, which therefore lies in all three Pᵢ. A change of h would require all three Dᵢ to be four with identical Pᵢ. At an interior end with two different letters cofinal, all three even sites have actual list K and all three odd sites contain both of the common Pᵢ letters. They also contain an L letter. They cannot be low by the adjacent low triple prohibition, and so are four with their respective original lists. Now §1 requires aᵢ=dᵢ cofinally there, contrary to h∈Pᵢ throughout. This proves the claim.

## 4. Contradiction

On the left side at zero every sufficiently near word is constant. Otherwise §2 gives either three fixed omissions or a fixed equal pair extending to the right across zero, since at most one continuation sign points left. This contradicts cofinal variation. Thus on that side all three omissions have one fixed value by §3.

On the right side either §3 applies again or §2 fixes at least two omissions on a sufficiently short side. Indeed any nonconstant sample there extends the specified two or three choices rightward, and a cofinal sequence admits a common choice of the indices and values.

Hence there are two indices i,j such that aᵢ,aⱼ each take at most two values cofinally at zero. For any neighboring four-site both members of its retained K pair occur as omissions by §1. If the remaining odd position Dₖ is four (k outside i,j), both aᵢ and aⱼ therefore realize just Pₖ. But [Part 10](one-active-aa-10-fixed-shoulder.md) applied to DₖX requires at least one of its two primary k passages to fail, here meaning omission of dₖ at Eᵢ or Eⱼ. This is impossible.

Thus Dₖ is low and Dᵢ,Dⱼ are four. The two values of aᵢ are precisely Pⱼ and the two values of aⱼ precisely Pᵢ. In the equal-pair continuation of §2 they are the same two values, since both sides have equal pairs. If instead the right side has three fixed omissions, all three even positions have at most two choices, which was just contradicted using any four-site. So Pᵢ=Pⱼ, yet §1 forces aᵢ=dᵢ outside this identical pair. Contradiction.

Therefore C cannot have list K when neither shoulder is full.