# The path at X: incompatibility of two alignments

Working mathematical manuscript. Hand proof; not peer reviewed. Keep the extra **component assumptions** of [Part 15 §2](unequal-five-15-orientation.md) and the site, row and local rules of [Part 17](unequal-five-17-matching.md). We exclude its first graph type at X, the three-edge path.

Use the physical 0<t<60 strip, xⱼ=S(X+e_(60j+t)), yⱼ=S(e_(60j+t)). On Γ_X the sender notation H means a list containing h. A nonsender has at least two of S=S(X)=C+k. A low switch has h plus an end pair by Part 17 §1, since the middle edge has no disjoint active mate. Write the path in order as

                b – k – p – q,     {p,b}={a,d},     pq∈{ag,dg,dr}.

Thus the end pairs are kb,pq and the middle is D=kp. The isolated letter ℓ is the remaining member of C. By [Part 2 §1](unequal-five-2-detached.md) no true ℓ arm at X can go strictly inside the disk of Y.

## 1. End states of the strip

Near t=0 index 3 sends by the original passage at Y. The class cannot be a diameter. Otherwise 2,4 have k by Part 17 §2, and 1,5 are nonsenders without k, so both are pq. But 2, avoiding pq, retains at least one shared letter outside it, impossible opposite 5 by [Part 14 §3](unequal-five-14-quadratic.md). Thus the initial parity is odd, and near 60 the parity is even by shift.

## 2. The full-position comparison

We detail the inputs from [Five–six, Part 12 §§1–2](five-six-edges-12-short-path.md) on our open strip. Fix any interior phase; for local comparisons take X as vector origin, rotate and renumber to use Wⱼ=e_(60j), uⱼ=R_sWⱼ with small offset s. The angular bounds, low flank tests, and lists at high flanks of a full position are exactly as proved in Part 17. In the localized notation xⱼ means the list at uⱼ. Every translated column from adjacent full positions needs two labels in each translate, so in that event all generic nonsenders on Γ_X are exact pairs.

Suppose W₀ is full and W₅ low with switched end P, complementary end Q. If W₁ is high it contains S. In the column of x₄, W₀+u₄ near W₅, W₁+u₄ near X, the last two each need two labels, and the return near X lacks h. When x₄ sends the middle translate has P, so the return has ℓ by local nonrobustness of Q. If x₄ nonsends it uses an exact pair, not P since the middle translate needs one of P. With Q or D the return again needs ℓ: the middle translate uses h and a P member outside x₄, so the three disjoint lists need all six labels. Thus ℓ passes through X on Γ_(W₁) against W₀, impossible.

Both flanks must therefore be low with the same switched end P, since the two ends are disjoint. A sender at 0 gives P at 1,5, and 2,4 then send by adjacency and opposition. Also a sender at 2 forces 4 to send: otherwise x₁=P and W₀+u₂ has P, so W₀+u₃ near X needs ℓ by local nonrobustness of Q. Against W₀+u₄ near W₅, x₄ cannot contain P. Opposite P this leaves only D (a triple opposite P would contain P), and the adjacent nonsender x₃ would need to avoid D and ℓ, impossible. Reflect for 4. Consequently no diameter is cofinal here.

If both parities are cofinal and the parity containing 0 occupies a whole generic side, 2,4 send on that side while 1,5 have P. At 2 we have either a low switch with Q by the adjacent switches, or a full point. In the first case the [one-sided slit, §4](equal-five-edges-1-rules.md) across 5 and 2 gives a true ℓ ray at X in the tangent direction at 5 with the side's sign. In the second, W₂+u₅ near X avoids h,P and cannot use Q together, giving the same ray. Similarly we get the ray for index 1. They straddle W₀, impossible.

The other cases with full positions are as follows.

* An isolated full position with two S flanks forces the slots at offsets ±120° to send throughout. Otherwise the slot and both translates by the full position and the appropriate high flank need six labels from S.
* A maximal block of two to five full positions has S flanks by the one-low-flank test. Apply the proper-block comparison of [Five–six, Part 8 §3](five-six-edges-8-fork-words.md): it needs only the full block, its S flanks, the two-label minima and the disjoint columns. More explicitly start the block at 0; position 4 must send since W₀+u₄ near W₅ and W₁+u₄ near X lack h. This fixes parity if there is a parity word. Length two forces 3 to send also; length four puts 4 at S; length five forces h through at 4 against 3. For length three, a diameter on a whole side must send at 1,4. Reflect about that axis to take positive offsets. The column of x₀ with translates from W₂ and W₃ forces h at W₂+u₀ since W₃+u₀ returns to X. Likewise x₃ with translates from W₁ and W₀ forces h at W₁+u₃. The true h rays 90,150 at W₁ from W₂+u₀ and x₁ straddle that last h witness of bearing just above 180.
* With six full positions a parity change with a whole side is impossible by [Five–six, Part 1 §4](five-six-edges-1-rules.md). On a whole diameter side every nonsender has an end pair, by the exact pair requirement and adjacency. Take two nonsenders at j,j+2. For either such i the return Wᵢ₊₃+uᵢ has ℓ since it lacks h and the column end and cannot use the complementary end together. These true ℓ rays straddle Wⱼ₊₁.

This verification uses no other classification at auxiliary five-sites.

## 3. No-full changes

At a change of classes without a full position, some sender trades with an adjacent one. Both are low switches, so both end pairs have switched somewhere. Thus neither complementary triple (an end plus ℓ) can occur anywhere on Γ_X, by Part 17 §1. **Adjacent nonsenders are always the complementary ends**: one must omit k, hence is pq by Part 14, and the other can only be kb by the complementary-triple ban.

A cofinal diameter with senders 2,5 therefore reads P Q H P Q H for the two ends in some order. As in [Part 16 §1](unequal-five-16-alignment.md), an exchange with another diameter (say 1,4) or a parity (say 2,4) forces 5 to P and 0 to Q. Position 0 thus retains four central labels and has S by Part 17 §3. But W₀+u₄ near the low switch W₅ must have P on the new samples, since h is excluded by x₄. This activates P at W₀ where it is robust by the old samples. Thus no such change is possible.

There is now no diameter anywhere in the strip: otherwise extend its generic interval toward a different class up to a first end, contradicting §2 or the preceding comparison.

For a parity change without full positions, with one whole generic side, the comparisons of Part 16 §2 apply to the two ends and H. Three switches against three on the two parities give three true ℓ rays, at least one inward. Two senders against three, or two against two with adjacent omissions, fail by the same adjacency and opposite tests. For opposite omissions the two slits give true ℓ rays in directions φ−30,φ−150, with φ the bearing of the lower-side omission. Neither ray points strictly toward Y. Hence φ∈[60,120] and the old omission in physical indices is 1. Both sites of omission lack ℓ since the rays would straddle either one. By Part 17 §3 both are therefore low. The remaining argument of Part 16 §2 applies on the four path letters there, forcing the middle edge at the two changing nonsender sites. In physical indexing, some ordering P,Q of the ends gives the words immediately below and above the change:

```
          Q   P   Q   H   D   H
          H   D   H   P   Q   P  .
```

## 4. Comparing the two alignments

This last boundary cannot occur. Reflect across XY if needed so Q=pq and P=kb: reflection replaces t by 60−t and reverses the six slots, swapping the roles of the ends as well as the two sides. The y alignment of Part 16 keeps its stated form.

On the upper side x₁,x₃,x₅ contain k, so the y parity is even. If the y parity changes at this same phase, the lower-side y₁ must be rg since it is an end disjoint from kb. Then y₀=ad there meets x₀=pq, impossible. Hence the y parity is even on both sides.

On the lower side y₄ is a nonsender by x₄=kp. So are y₃,y₅ by parity. Their adjacent nonsending rule and the exclusion of p at 4 force y₄=rg and y₃=y₅=ad. On the upper side y₃ and y₅ are again nonsenders but avoid kb. At each site they must fit with the old ad in a low list by Part 15 §2; thus they are exact pairs containing p. The only possibility is ar, so p=a, b=d. This forces q=g by the path list in Part 17. Hence upper-side x₄=ag and y₄ must send (no nonsender lies in dr).

At the changing phase let w denote position 4 on Γ_Y. The lists at w and X+w are therefore krg and kag respectively: the latter site is low by the no-full analysis in §3. It is a robust triple by the two cofinal pairs ka,ag and the short shift at their common label a ([Part 17 §1](unequal-five-17-matching.md); X carries a). On Γ_(X+w) near w its complementary coverage forces r through w, impossible against Y by transversality. This proves the boundary obstruction.

## 5. Finishing the path

By §1 there is a parity boundary in the open strip. Every boundary has a full position: otherwise in a neighborhood without full positions take a first-end change with a whole side, contrary to §§3–4. Select a boundary with the smallest number of full positions. All sufficiently nearby boundaries have precisely the same full indices, by closedness and minimality. Fix one such index. Take a nearby boundary with its parity on a whole generic side, by the first-end construction. This contradicts §2 in every case and excludes the path.