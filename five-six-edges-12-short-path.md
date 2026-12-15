# 12. The three-edge path: aligning a seam

Part of [Five–six edges](five-six-edges.md). Use [Part 1](five-six-edges-1-rules.md) and [Part 2](five-six-edges-2-matching.md). Five-site Y=0 with active graph 12,23,34, z=5 isolated and outsider k. At least one full neighbor exists. All high neighbors of Y contain S and the degree conditions hold as in Part 1. Use W_j,u_j,y_j for simultaneous positions; X=W₀ when full, x_j=X+u_j. Write P,Q for the complementary ends 12,34 in either order, K for any sender, and M=23 is the middle. Generic nonsenders have size two or three; opposite central union has size at most three and at least two senders occur (not a five-cycle).

A low neighbor (at a step of 60°) of a full W on Γ_Y is a low switch with either end, not M. Indeed central-only would force a triangle at Y, the transverse witness W bars k and any central letter passing through, and Part 2 §1 applies. Both members link to k in H_W by the transverse primary test.

## 1. Full positions with a low flank

Consider X full, W₅ low with pair P=12 (rename by path reversal as required). Then W₁ cannot be high. In the column y₄,x₄,W₁+u₄ the latter two lists require two labels each, the return near Y excluding k. If y₄ sends, x₄=P and the return must have z by nonrobustness of 34 near Y. Otherwise y₄ has an exact pair. It cannot be 12 since x₄ uses a member of 12. With 34 or 23 the return again needs z: x₄ must have k plus a P hue outside y₄. This would give z through Y on Γ_{W₁} against X.

Thus both flanks are low, and use the same P by the degree-three bound on k in H_X. If y₀ sends then y₁,y₅=P, so both y₂,y₄ must send: a nonsender would have to avoid one P and meet the other by opposition. Also whenever y₂ sends, y₄ must send. Otherwise y₁=P and x₂=P. The return x₃ avoids k,P and cannot use 34 together, so has z. The nonsender y₄ opposite P cannot contain P since x₄ uses a member. It therefore cannot be a triple, and must be 23. Its adjacent nonsender y₃ then has to be 14z, impossible by the return. Reflect for y₄.

Consequently there is no cofinal diameter. If both parities are cofinal and the even parity has a whole generic side then y₂,y₄ send on this side and y₁,y₅=P. At W₂ either the low switch gives the disjoint pair 34 (W₁ also switches), or the position is full. In the former case apply the slit to P at index 5 on the whole side and 34 at 2 on the cofinal side; in the latter the returning translate W₂+u₅ must carry z against the P column. The same applies to W₄ and y₁. The resulting true z rays at Y for indices 1,5 with the same offset sign straddle X.

## 2. Other full positions

A full position with two S flanks forces y₂,y₄ to send throughout, allowing only the even sender parity. All proper blocks of two to five consecutive full positions must have S flanks by §1; the same column and block arguments as [Part 8, §3](five-six-edges-8-fork-words.md) show that neither a parity change nor a diameter on a whole generic side is possible. That test for proper blocks uses no fork assumption.

In a full hexagon every nonsender is an exact active pair, because of two adjacent full translates. In a diameter both adjacent nonsending blocks therefore use the two ends. Choose two nonsenders at indices j,j+2. For either index i the return W_{i+3}+u_i to Y avoids k and the column end and cannot use the complementary active end, so it carries z. If this diameter fills a whole side, the two true z arms straddle the full W_{j+1}. And a parity change with one whole side is impossible by Part 1 §4.

## 3. No full positions: diameters

At a change of sender class some sender trades status with an adjacent one. If there are no full positions at the change, both are low K-switches. Thus by Part 2 §1 and disjointness they use P,Q. Consequently on the entire rim complementary triple arcs 12z,34z are barred by the switched-pair rule.

The only adjacent nonsender lists are therefore two complementary ends, or M and 14z. In a diameter, if the latter adjacency occurs both nonsending pairs of slots repeat it: the slot opposite 14z would have to be contained in that triple, hence the whole triple, and its nonsending neighbor must be M. This diameter cannot be present at the change (neither M nor 14z can give a low K-switch). Thus an old diameter with senders 2,5 reads

                         P Q K P Q K.

Against a new diameter at 1,4 the changed slot 5 takes P by adjacency to the switch at 4. Hence slot 0 takes Q. Against a new parity word take new senders even after choosing the origin. They cannot include both 0 and 4 since the switch at 5 would need to oppose both P,Q. Thus take 2,4 by reflection. Again slot 5 takes P and slot 0 takes Q. In each case W₀ is high by the two disjoint pairs there, so has S. But W₀+u₄ near the low k+P site W₅ must carry exactly P on the new samples (k excluded by y₄). This makes P active at W₀ where the old arcs made it robust. Impossible.

Thus any diameter would be impossible: take a generic interval of it to its first endpoint toward a different class (one must occur by shift), then apply §§1–3. Only the two parities remain.

## 4. No full positions: parity

Use a full generic side of one parity, the other cofinal. Changed positions have fixed nonsending pairs, all ends, with adjacent ones complementary. An adjacent nonsender to a switched nonsender is its complementary end by the complementary-triple ban.

For three against three the six switched pairs alternate P,Q; the slit on the three opposite pairs gives three true z rays spaced 120° apart straddling a full witness.

For old senders 2,4 against new 1,3,5, the switched positions 1,3,5 must have the same pair. Slot 0 must complement this and meet its identical opposite, impossible. With two against two and adjacent omissions take new senders 3,5. The switches at 3,5 likewise have the same pair by the intermediate switch at 4; the same slot-0 contradiction applies.

Thus the omissions are opposite, old senders 2,4 against new 1,5. Use the full generic side negative by choice of the physical lift. By the switched pairs and adjacency the two words are

                     P Q K L K Q       R K P Q P K.

Here L meets P and R meets Q. The slit on slots 1/4 and 5/2 gives true z rays at Y of bearings 210 and 330. If the full parity has several cofinal double words, positions 1 and 5 are still off its parity, so their two switched nonsenders are fixed on this side independently of which double occurs.

Thus W₀,W₃ lack z and are low. The old and new nonsending choices there must then be L=R=M: a crossed pair or triple there must meet the opposite end, avoid union size four with the other sample, and cannot include z. To see the triple point explicitly, a triple meeting the opposite-union bound would contain the opposite end, which is disjoint from the other sample's end at that same slot. Both W₀,W₃ are low robust triples by the pair change. The four switch slots have fixed low pairs. The two displayed words are the only nearby words: for even parity the nonsenders at 1,5 are Q and y₃ is in M∪Q, while y₀ cannot send since its limit has no k. Thus both 2,4 send, y₀=P by adjacency and y₃=M by opposition (a triple cannot contain the opposite P here). Likewise on odd samples.

Every z witness of Y (so every high neighbor) has its bearing strictly in (60,120) or (240,300), by the two true z rays and the absence of z at the four low switch positions. This argument applies at any parity change with a whole side and no full position.

## 5. No full position at a parity change

Some parity change exists with a whole side, by shift. We claim that **every** parity change lacks full positions. A full hexagon anywhere around Y already precludes the alignment of §4, since the latter confines all z witnesses to a projective interval of width 60°. Thus in this case every change with a whole side would have full positions.

If there is a change with full positions, choose one with the least positive number. It suffices to know that sufficiently near it every boundary with a whole side has a full position. Indeed these positions would then be exactly the original ones, by minimality and closedness. We may take a nearby boundary with either desired parity on its whole side, contradicting §2 or, for a full site with low flanks, §1 applied to its own parity.

To verify the sufficiency condition, only isolated full positions with two low flanks need be considered (the other proper blocks and S flanks force a fixed parity). Take one at 0. Positions 1,5 stay within low k+P neighborhoods. A sufficiently near boundary lacking full positions with a whole side would have to have its two unchanged central triples at 0,3 by §4, since they cannot be at 1 or 5. But the two required true z rays for that alignment straddle the original full W₀, a contradiction.

## 6. Exactly one aligned phase modulo 60°

Fix one full-side parity boundary with the alignment of §4: negative side even, positive odd, and unchanged positions at 0,3. Write β for the projective bearing of one full witness X, represented in (60,120). At any full-side boundary, exactly one lift a of its projective unchanged position lies in

                      I = (β−120, β−60).

This follows from the strict projective sector required for X. Reindex the slots at that lift; then its two parity states must have negative side even and positive odd, just as at 0. In fact the true z rays at Y are either a+210 and a+330 or their opposites. All first choices give the same strict projection sign on the actual X, whereas all opposite choices give the reverse sign. Nonstraddling against X fixes this sign. The first choice corresponds to even→odd by the slit formula.

Here this is a statement about actual one-sided intervals, not just cofinal words. Near the boundary the two possible indexed states are precisely the two of §4 (after renaming the ends). If arbitrarily near it there were a transition in the other direction, take an interval of the new state toward an interval of the old until the first end. That full-side boundary still has the same two unchanged positions in local indexing, and would produce the forbidden opposite projection sign. This also shows that the prescribed cofinal side fills an interval.

The interval I has length 60°. Its translates by multiples of 60° contain every full-side boundary, and inside I itself the only permitted direction of transition is even→odd. There can be at most one: two such transitions would require an intervening opposite one by the same first-end argument. Since full-side boundaries are dense among all changes, all changes therefore occur at integer multiples of 60° in our original frame. The entire open strip 0<t<60 has odd sending parity.

## 7. The remaining full position

All high neighbors have bearings strictly in (60,120) or (240,300). Thus a full position has two low flanks, each a K-switch with the same end pair. A full position in the first interval is impossible: its index would be 1 in the strip, and its even-index neighbors never send. So every full position is at 240+s for 0<s<60.

Near any such parameter s, let the common pair at indices 3,5 be Q=34 (exchange ends by reversing the label path if needed; the naming here is local). When y₃=Q, both y₂,y₄ must be the complementary end P=12, since the low Q-switch bars 12z. Also y₀ must meet Q but cannot contain all of Q by the column with the full point translated to near W₅. By the opposite union bound it must be exactly M=23. Likewise y₅=Q gives y₀,y₄=P and y₂=M. Both patterns are cofinal. Thus W₀,W₂ at this phase are low robust triples 123, and on Γ_Y near each of them 2 passes through (a nonsending list within 123 has 2). The four low lists here are 123,k34,123,k34 at indices 0,3,2,5 respectively. The two word forms here, in their respective orders starting at index 0, are

                 M K P Q P K       P K M K P Q .

Indeed the remaining odd neighbor of M must send since it also borders P. This indexing uses the radii at the full phase s; the parity boundary of §4 will be called the old seam.