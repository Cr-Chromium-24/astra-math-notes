# One axial label at a five-site: a matching and the low primaries

Working mathematical manuscript. Hand proof; not peer reviewed.

## 1. The row and the switches

Use six disjoint open sets of dense union in the plane, each avoiding unit distance. Denote their closures by Fᵢ, the list at x by S(x), and the unit circle about x by Γₓ. High means order at least four, low means smaller order. Assume a terminal sample for [the preparation, §§2–4](nonfull-edge-preparation.md). We use [the contact tools, §§1–2](equal-four-1-contacts.md), in particular nonstraddling for a closed point against a connected set of its hue, through-arc exclusion of transverse unit witnesses, and the obstruction to a two-label ball on the rim of a center at which that pair is robust. Robust means nondegenerate compact common continua arbitrarily near the center. For labels at a center, active means their **exact pair** occurs on an open arc of its circle. An active pair is nonrobust. At order five the active graph has maximum degree two, since active labels need robust degree at least two.

Let Y=0 have five labels C∪{h}, with C a four-set. Denote the missing label by k. Suppose

* there is no order-four point on Γ_Y;
* every witness of h at Y lies on one fixed diameter of Γ_Y.

At least one h witness exists by terminality. Call a rim point carrying h exceptional. Every nonexceptional high point on the rim has exactly C∪{k}; every exceptional high point misses at most one of C.

Use degrees, e_t the unit direction of bearing t and J positive quarter-turn. At any phase write Wⱼ for the six successive unit directions at spacing 60, indexed modulo six, and uⱼ for their rotations by a common small offset t. Write yⱼ for the list at uⱼ. Use generic offsets, so the positions miss the exceptional diameter and the finitely many moving traces under consideration have locally constant memberships. These offsets are dense open by the finite closed-cover argument, also when excluding finitely many directions of parallelism with specified unit translations. Adjacent slots have disjoint lists by transversality of the chord to their arcs. For positions at adjacent fixed centers, their translates by the same uⱼ have disjoint lists as well: exclude the finitely many parallel directions. Compulsory memberships on whole generic intervals extend throughout by closure. Cofinal means occurring on generic samples arbitrarily near an indicated limit.

A slot **sends** if it carries k; otherwise it is a nonsender. Each nonsender uses at least two of C by the singleton prohibition against Y. Two adjacent nonsenders therefore give disjoint exact pairs of C. At a change of status, called a switch, both types are cofinal. A low switch has exact list k+P with P a pair from C, active at Y; all nearby nonsenders at it have just P.

Two adjacent low switches must have disjoint pairs by [the switch comparison, §4](equal-five-triangle-1-fan.md), used only with their two low lists and the transverse center Y. Indeed if they shared k,i, order the switches r,s so that ki is nonrobust at r or robust at s. Then on Γₛ near r a singleton k or i is impossible, and an exact ki list fails by local absence of robustness at the first end or the two-label ball test at the second. The third letter at r is forced through against its transverse witness Y.

**Every low switch k+P has the complementary active pair C∖P at Y.** Suppose not. At nearby samples with P the two neighboring slots must send. At nearby samples with k neither neighbor sends. Thus both neighbors are switches, and neither can be low by the preceding comparison. We can take the P samples on a whole generic side of such a change: inside the same low-list neighborhood take an interval of the P status and extend it toward an opposite-status point up to its first end, allowing all generic P samples. More explicitly use the interior of the closure of that status. The other status is cofinal at this end, and the same argument makes both neighbors high there. This does not suppose the original switches discrete.

Normalize the low switch to W₁=e₆₀, rotating and reflecting as needed so P occupies the positive generic side. Then W₀+u₂ and W₂+u₀ both tend to W₁ on this side and lack k by their columns with y₂ and y₀. They can use only P. At least one of W₀,W₂ is nonexceptional, since they are not antipodal. At its translate both P members are compulsory against the center. The other high center also has at least one P member, so its translate has a compulsory fixed member: if the center lacks one member, that member is compulsory, and otherwise both are. Hence some one P letter has true arms at W₁ in directions 210 and 90 respectively, along these translated arcs. They give opposite strict comparisons to its unit witness Y in direction 240, a contradiction.

## 2. The matching

**The active graph at Y contains two disjoint pairs**, necessarily a partition of C. Otherwise nonsenders cannot be adjacent, so each generic word alternates sending and nonsending. Both parities occur by shifting the starting phase by 60. At a change all six positions are switches; none is low by §1. Choose a change with one full generic side of one word as before. Thus at that phase all Wⱼ are high and all carry k.

Here is the return comparison, also used later. For a generic nonsender yⱼ suppose Wⱼ₊₃ is a nonexceptional high and, on one side, Wⱼ₊₂ carries k and Wⱼ₊₁ lacks h. Then

                           Wⱼ₊₃ + uⱼ carries h.

Indeed this point is near Y and lacks k. Without h it needs at least two of C against its center. Together with yⱼ this uses all of C by column disjointness. But Wⱼ₊₂+uⱼ tends to Wⱼ₊₁ and avoids both these lists by transverse translation of the three unit edges. It lacks h and would have to be a singleton k against its own center. This proves the comparison, including its version with −2,−1 instead.

In the alternating word take all three nonsenders on the chosen whole side, omitting the one on the exceptional diameter at the limit if any. Each remaining slot has a nonexceptional opposite center and at least one nonexceptional neighbor, so the comparison applies. The translated returns give actual h arms at Y in the directions J Wⱼ for positive offsets, or all reversed for negative. They give strict signs of both sorts relative to an h witness: the three directions are spaced by 120, and any omitted one was perpendicular to the witness. This contradicts nonstraddling and proves the matching. In particular the active graph has no triangle, since all activations lie in C and the maximum degree is two.

## 3. An unequal neighbor and its primaries

Let W be a nonexceptional high point on Γ_Y. Let L be a common unit neighbor of Y,W, one of the two primaries. Suppose L is low and not exceptional. Then

                  S(L)=k+P,       P and C∖P active at Y,

and both pairs from k into P are active at W. In particular two such low primaries of Y,W use the **same** P.

Indeed without k at L the list is contained in C and must have at least two letters. On Γ_Y near L no single C letter can pass through L against the transverse witness W. Two letters cannot suffice. Among three letters this forces each of their three pairs on exact arcs (take a nearby open interval omitting each respective letter), contradicting the absence of an active triangle at Y. With k at L it too cannot pass through against W, forcing the two other letters P on nonsending intervals arbitrarily near L. Nor can these letters pass through, giving a low switch. Now apply §1. On Γ_W near L the list is within k+P and cannot be a singleton against W. Each of the P letters faces the transverse witness Y, so the two pairs from k are separately forced on exact arcs. The degree bound at W gives the last assertion.

**Consequence.** On a unit edge between two different five-lists without four-neighbors, the two labels private to the respective endpoints cannot both pass through their own endpoint on the circle centered at the other one. Indeed such a passage at Y gives the axial hypothesis: h can have only the witness opposite W since W lacks h. Both primaries then lack h by transversality. If k also passes at W, they lack k as well, so each primary has list in C, is low by hypothesis, and contradicts the preceding paragraph. This does not exclude a single passage.
