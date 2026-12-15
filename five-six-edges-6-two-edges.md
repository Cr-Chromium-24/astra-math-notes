# 6. Two disjoint edges and an isolated label

Part of [Five–six edges](five-six-edges.md), using [Part 1](five-six-edges-1-rules.md) and [Part 2](five-six-edges-2-matching.md). Suppose H_Y consists of two disjoint pairs P,Q, leaving z. Put Y=0 and choose any full neighbor X=W₀.

## 1. Two low primaries would give two local words

Suppose W₁ and W₅ are low. Then by the primary rule their activated pairs must intersect, so both are the same, say P.

Take small generic samples of either sign. Then y₁,y₅ are K or exactly P. Neither y₂ nor y₄ can contain P: each corresponding x slot uses at least one P label. Every nonsender not containing P uses at least two of Q+z, by the activation restriction on exact pairs. Two such nonsenders cannot be adjacent, nor can one be opposite a slot carrying P by the opposite central-union bound.

If y₁=P, then y₄ sends by opposition, so x₄=P. Thus P is active at X, as such samples exist cofinally, and y₀ cannot carry P near X (a robust pair would result). Whenever x₄ or x₂ is P, x₃ near Y avoids k and P and cannot use both of Q since Q is active at Y. Consequently it is z plus one member of Q. In particular any nonsender y₃ then contains P. In the case y₁=P we have y₃ nonsending by adjacency to y₄, so y₀ sends. The same applies to y₅=P. Conversely if y₀ sends then y₁,y₅=P and we have exactly this situation. Call this the old word: even slots K, odd slots containing P.

If y₀ is nonsending then y₃ cannot carry P by opposition. If y₃ were nonsending then both y₂ and y₄ would have to send, forcing x₂,x₄=P and hence P at y₃ as just seen. Therefore y₃ sends, y₂,y₄ are nonsenders and y₁,y₅ send. This is the new word: odd slots K, even slots nonsending without P. Both words are cofinal at zero: y₁=P is cofinal, and k cannot pass through y₀ against the k witness W₁.

## 2. Three returns

Choose a nearby change with the old word on a full generic side, by extending an interval of that state toward an interval of the new state up to the first boundary of its open state. Rebase W at this parameter, leaving the old names of indices, and take old negative, new positive up to reflection. The old/new conclusions about y slots remain uniform in this neighborhood by §1 using the originally fixed X.

At each even W_r there are cofinal K and nonsending samples, so either it is low k+Q (the new nonsender must then be exact Q), or it is full. If low, apply the one-sided slit to new Q samples at r and old P on the full negative side at r+3. It gives a true z ray at Y in direction JW_r. If full, consider its translate W_r+u_{r+3} returning to Y on the full old side. This slot avoids k near Y and all of P by its column, has at least two labels and cannot carry the active Q together near Y. Hence it always carries z, giving the same true ray JW_r.

These three rays spaced 120° apart straddle the original X witness of z, a contradiction.

## 3. The two outside shoulders

Return to the phase with X=W₀. At least one of W₁,W₅ is high, say U=W₁. Consider the column y₄, X+u₄ near W₅ and U+u₄ returning to Y. The latter two lists have at least two labels each, since X is full and k is absent near Y. The three lists are disjoint. A nonsending y₄ therefore has exactly P or Q, forcing the return to carry z: it cannot contain the other pair, active at Y and hence not robust near Y. Thus y₄ must send cofinally, else z passes through Y on Γ_U against the transverse X witness. Furthermore W₅ must be high. Otherwise it is low k with a P or Q pair as in Part 2, and on sending y₄ samples X+u₄ must have that exact central pair. The return would again carry z, giving the same through contradiction.

By symmetry y₂ sends cofinally too. These statements hold for every full position. In particular two consecutive full positions imply all six full: from W₀,W₁ full both W₂,W₅ are high, and each carries k from the cofinal sends at distance two indices from one of the full positions. Iterate. Consequently whenever there is a full position, either all six are full or its two neighbors are both exact S.

## 4. No chart with all six positions full

Suppose there is such a phase. Any generic nonsender anywhere on Γ_Y is an exact P or Q pair: translating the two adjacent full centers by the same vector requires two further disjoint lists of size at least two. At any all-full phase each position both sends and nonsends cofinally, by §3 and the transverse k witness at an adjacent position.

No such phase admits a full generic side with a fixed sender **class**. Indeed choose two of its nonsenders at indices j,j+2 held throughout: use the off-parity slots or two fixed nonsenders of the diameter. For each, W_{j+3}+u_j returning to Y near this phase must carry z on the full side, just as in §3. The two true z rays through Y in directions ±JW_j and ±JW_{j+2} (same sign) straddle W_{j+1}.

To address accumulating changes, keep the original all-full phase 0 fixed. Let E and O be the sets of pairs P,Q occurring cofinally at an even or an odd y position, respectively. Each is nonempty. Suppose P occurs at an even position j. In that column the six translated lists W_i+u_j around the hexagon alternate between complementary pairs of k,Q,z: adjacent ones are disjoint, each has at least two hues, and all avoid P. The return at i=j+3 avoids k near Y and needs z as above. Thus the three even i have a common exact pair kq with q in Q. This pair is active at all three even W_i. In particular no low k+Q switch on Γ_Y can occur sufficiently near any such W_i, since that switch is a robust triple while the activated kq is locally nonrobust. Likewise if Q occurs, k+P switches are barred at those positions. The same works on odd indices.

At the all-full phase at least two sender **classes** are cofinal, since every position sends cofinally. In the cases below we explicitly obtain adjacent full positions, which force the entire hexagon full by §3.

If both E and O have size two, no low switches can occur near this phase. Extend any interval of a fixed sender class to its first boundary toward a different nearby one. Two neighboring switches are therefore full. This gives an all-full phase with a whole side of the chosen class, just excluded.

If E={P} and O has size two, any odd sender forces all three odd slots to send. Indeed its two neighboring even slots are P; their opposites cannot nonsend because they would have to agree with the opposite P and avoid the adjacent P. Choose a nearby boundary with all odd slots sending on a whole side and a word with no odd sender cofinal. Every odd slot switches and cannot be low by the odd-index test. The neighboring even slots are high by §3 and at least two of them switch too, hence are full. Again the whole phase is full. Exchange the parities as needed.

Finally if E,O are singletons, the words alternate sender status. For equal singletons this follows by adjacency. For unequal ones opposite nonsenders are impossible, requiring at least three senders. Choose a nearby boundary between the two alternating words with one on a whole side. If any position is full, each of its neighbors is high and switches too, hence full; this is impossible as before. Otherwise adjacent low switches force disjoint pairs, so the singletons differ. Apply the slit on all three opposite pairs to obtain three z arms through Y with directions spaced 120°, impossible against the original full witness.

## 5. Local status at a full position

Thus every full W₀ has neighbors W₁,W₅ both with S. In particular Y has two nonparallel high witnesses supporting z. In fact y₂ and y₄ send **throughout** a neighborhood: if y₄ did not, the column y₄, X+u₄, W₁+u₄ would have to use six central labels since its latter two points tend to W₅ and Y. Likewise at 2. So every nearby chart has the same sender class, and no diameter. In particular all switches at changes between sender classes are low.

Mark a nonsender by A if it contains P and B if it contains Q. A nonsender containing neither is a triple p,q,z with p in P and q in Q; it cannot neighbor another nonsender, since its complementary pair would have to be active at Y. Adjacent nonsenders have different marks. A marked nonsender with nonsending opposite forces the opposite to have the same mark by the central-union bound.

## 6. No diameter

At a diameter with senders 2,5 the marked word is A B K A B K up to renaming. If such a word occurs, take a full generic side of this marked word extending to its first boundary toward a different word (at least the 60° shift differs). A distinct word is cofinal on the other side. These statements use generic open patterns only, not discreteness of transitions. There are no full sites at this boundary. Exchanging the roles of P,Q on a pair of opposite positions at once is impossible: if both were A in the old and B in the new word, the one-sided slit gives **opposite true z rays** through Y. One of the two nonparallel high witnesses strictly separates them. The same applies with the marks exchanged.

A second diameter with the same senders therefore cannot differ. For a second diameter with changed senders take them to be 1,4 by reflection. The switched slots 2,5 must have A now (the adjacent low switches 1,4 used B before), so slots 0,3 change from A to B, impossible as above.

For a change to a parity class, arrange the new senders even by shifting indices by three if necessary. They cannot include both 0,4: slot 5 would have to switch to a pair avoiding the two different old marks there. Thus they are 2,4 or 0,2; by reflection and renaming take 2,4. The switch at 5 gives A opposite the old B at its neighbor 4 by switch disjointness. The new slot 0 must therefore carry B and so must 3 by opposition, again impossible. This excludes all diameters.

## 7. Parity boundary

The sender sets now have two or three slots, all of one parity. Take a boundary between old and new parities with the old parity on a full generic side and the other cofinal. Such a change is necessary by the 60° shift. Choose cofinal words of both kinds. Each changed slot is a low K-switch; thus adjacent switched slots have opposite nonsending marks. A double of senders, say 2,4, gives the form C D K C K D with C,D different, by the three consecutive nonsenders and opposition.

A three-versus-two reversal is impossible: five consecutive changed positions would force the three nonsending slots on the other parity from that double (1,3,5) to have identical marks. For two doubles, normalize the old as above. If omissions from the respective parities are adjacent take the new word E F E K F K with E,F different. The switches 2,3,4,5 require E,F both opposite C. If the omissions are opposite the new word is E K F E F K; the switched slots 1,2 and 4,5 force F=C and E=D. Both slots 0,3 therefore change from C to D. The old marks there hold on the whole full generic side near the boundary: 1,5 have fixed nonsending mark D, while the two changing marks at 0,3 force their limiting sites to be high and hence of list S. Thus the old even senders must be precisely 2 and 4. The opposite z rays of §6 again contradict the nonparallel high witnesses.

Finally a three-against-three reversal gives six adjacent low switches, with fixed nonsending pairs alternating P,Q. On the full old side near the boundary all three positions off the old sending parity are nonsending and carry their fixed common pair. Apply the slit to their three opposites in the new word: the resulting three true z rays are spaced 120° apart, impossible against even one high witness.

Thus this active graph is impossible at a five-site with a full neighbor.