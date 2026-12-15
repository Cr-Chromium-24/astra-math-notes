# 8. The fork: sender classes

Part of [Five–six edges](five-six-edges.md). Keep the notation of [Part 7](five-six-edges-7-fork-shoulder.md), P=12, Q=34, R=35, with A denoting nonsenders containing P, B the other nonsenders.

## 1. A phase with no full positions

At a phase with no full positions, two antipodal slots cannot both change between the nonsending marks A and B. Indeed they must both be high by the union size ≥4 and thus of list S. Throughout a neighborhood they remain nonsending, and they have the same mark by opposition. At least one of them always neighbors another nonsender (otherwise four senders). A B-list adjacent to a nonsender has either the active pair 34 or 35 or all of T, since it avoids P. The opposite B-list must also contain 34 or 35, since a triple p45 would have opposite union of size four.

Choose a nearby boundary with A on a full generic side at both positions and B cofinal on the other. Use fixed choices of the B pairs on a cofinal sequence. The slit gives true rays in the omitted members of 45 at Y on opposite tangent directions. If the choices can agree, there are opposite rays in one hue, impossible as both 4 and 5 have off-axis activation witnesses. Otherwise the two B slots are pairs 34,35 respectively (an extra P letter would exceed the opposite union). Name the first position q and take B on positive offsets by reflection. The two true rays point along Jq for the hue omitted there and −Jq for the other. At the positive-offset 34 activation the true 4 ray projects negatively, forcing all 3 limiting secants to project positively. At the simultaneous 35 activation the true 5 ray likewise projects negatively, forcing those same 3 directions to project positively on the antipodal radius. Impossible.

At a change between different diameter or parity classes where no position is full, all changed K slots have fixed low switched pairs. Adjacent such switches have opposite nonsending marks. The elementary comparisons are as in [the two-edge case, §§6–7](five-six-edges-6-two-edges.md):

A diameter with senders 2,5 reads C D K C D K with C,D the two marks in either order. Against a changed diameter 1,4 the switches 2,5 must take C, so 0,3 become D. Against a parity word take new senders even. They cannot contain both 0,4 since the switched slot 5 would need to oppose both marks. Thus take 2,4 by reflection; the new mark C at 5 forces D at both 0,3. Each is the forbidden exchange. Thus this boundary cannot involve a diameter.

For a parity change suppose one parity has a whole generic side. A double at 2,4 reads C D K C K D. A three-to-two change would force identical marks at the three nonsending positions 1,3,5 by consecutive adjacent switches, impossible. A double with adjacent omission has form E F E K F K; switches 2,3,4,5 require E and F both opposite C. With opposite omission the second form E K F E F K forces F=C and E=D, a forbidden exchange at 0,3.

With all six switching the fixed nonsending pairs alternate between P and an edge of 34,35. Pair each position off the full-side sending parity with its opposite in the reversed word. The former positions have their fixed exact pairs throughout the full generic side near the boundary. The slit supplies three true 4 or 5 rays spaced 120° apart. If all coincide in hue they straddle X; otherwise two agree and straddle the third T-switch bearing the repeated hue. Thus neither a boundary involving a diameter nor a whole-side parity change can have no full positions.

## 2. A full position with one low flank

Take W₀=X full, W₅ low and W₁ high. By Part 7 the low site has k+P, W₁ is full and W₂,W₄ high. All nonsenders on Γ_Y are exact pairs.

If y₀ sends, then W₄+u₀ near W₅ cannot use k, so has P. The adjacent W₄+u₁ near Y then has 45 by the missing robust edges Q,R. Thus y₁=P. Also y₅=P, forcing y₂,y₄ to send by adjacency and opposition. Then x₄=P and x₃=45, hence y₃=P. The same conclusion holds starting with y₄ sending (begin with x₄ and x₃). Thus either such sender gives the pattern

                        K A K A K A.

This is the only possible even parity with at least two senders. It cannot fill a whole side: the three returns W_{i+3}+u_i for i=1,3,5 each have 45, giving three true rays of 4 through Y spaced 120° apart.

No diameter is cofinal here. By the preceding argument it would have to send at 2,5; W₂ is then full. The nonsender y₄ has B by the column with x₄ near W₅. Hence y₃=P by adjacency and y₀=P by opposition. Thus W₄ cannot be full, else W₅, between two transverse full witnesses, would activate P at X against these cofinal y₀. So W₄ has just S.

If W₃ is low it has k+P by Part 7 applied at W₂. Then W₄+u₂ near W₃ has P against the sender y₂, giving W₄+u₁=45. This forces the nonsender y₁=P against y₀=P. If W₃ has S, then y₄, W₁+u₄, W₂+u₄ need six central labels, impossible. If W₃ is full, the column y₅,W₂+u₅,W₃+u₅ forces y₅ to send throughout a neighborhood (the latter two lists use four central letters near Y and W₄). This contradicts its low switch.

## 3. Other blocks of full positions

By Part 7 a full position with two low flanks only allows the opposite parity in a neighborhood. A full position flanked by two sites of list S forces the senders at offsets ±120° throughout: the test at y₄ is that otherwise y₄,x₄,W₁+u₄ need six central labels.

Next suppose a maximal proper consecutive block of full sites starts at 0, has length two through five, and is flanked by sites of list S. Then y₄ sends throughout, so there is no parity reversal. Length two also forces y₃ to send throughout, impossible. Length four puts W₄ at S, and length five gives k through W₄ against W₃ full. Thus only length three remains. On a whole generic side of diameters the senders would have to be 1,4. Reflect about the axis 1,4 to take positive offsets. The column y₀,W₂+u₀,W₃+u₀ forces k at W₂+u₀ since the return near Y is central. Similarly the column y₃,W₁+u₃,W₀+u₃ forces k at W₁+u₃. The true k rays 90 and 150 at W₁ from W₂+u₀ and y₁ straddle that last k witness of bearing just above 180, impossible.

With all six positions full, a parity change with a whole generic side is impossible by [Part 1, §4](five-six-edges-1-rules.md). Even a single cofinal diameter is impossible. Such a word has P at two opposite positions by the adjacent and opposite marks. At each such column j the six full translates W_i+u_j alternate complementary pairs. The return at i=j+3 is 45 as before. Hence those with i of the parity of j have k3, active at all three such centers. But the translate with i=j+2 approaches W_{j+1}, making k3 robust there. Since the opposite column activates k3 there too, this is impossible.

## 4. Finishing the fork

Any diameter would give a whole side of that diameter ending at another sender class, by the 60° shift. Sections 1–3 exclude every such phase. Thus only parities remain; both must occur.

Choose a phase with both parities cofinal and with as few full positions as possible. In a small neighborhood every parity boundary has exactly the same set of full positions, by closedness and minimality; each low position stays low. Take a boundary in this neighborhood with either desired parity on a whole generic side, by the first-end argument. No full positions contradict §1, all six contradict §3. If some full position has a low flank, use its own parity for the whole side, contradicting §2 or the two-low test. If all the flanks are high, §3 gives a permanent sender, impossible. This excludes the fork.