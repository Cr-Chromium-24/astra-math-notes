# The aligned phase at the passing endpoint

Working mathematical manuscript. Hand proof; not peer reviewed. Use the additional **component assumptions** of [Part 15 §2](unequal-five-15-orientation.md) throughout. We adapt the low-position comparison of [the three-edge path, §§3–4](five-six-edges-12-short-path.md) without a full neighbor.

With Y=0, X=e₀, Z=e₁₈₀, S(Y)=C+h, C=adrg, again write yⱼ(t)=S(e_(60j+t)). Call a slot with k a sender K; K allows extra labels. Use generic parameters. By [Part 15](unequal-five-15-orientation.md) all slots are low except possibly at X,Z. Off the XZ diameter h is absent; by [Part 13](unequal-five-13-paired-projections.md) index 0 nonsends throughout sufficiently small generic offsets from zero, and by Part 15 index 3 sends there. Near that phase only odd slots can send, since the two remaining even positions L,M also lack k.

**Claim.** There is one θ strictly between 0° and 60° with these properties:

* on 0<t<θ all generic senders are odd, on θ<t<60 all are even;
* for a suitable ordering P,Q of ad,rg, the two generic words immediately below and above θ are respectively
```
          Q   P   Q   K   ar  K
          K   ar  K   P   Q   P  .
```
The full circles are obtained by shifts through 60°. No constancy of the individual words throughout the two larger open intervals is asserted.

## 1. Diameters are impossible

On 0<t<60 no position is high. Each nonsender uses at least two members of C, any adjacent nonsenders give the complementary ends ad and rg, and opposite slots together retain at most three of C by [Part 4 §1](unequal-five-4-repetition.md). Also a change of status at a position gives a low switch with exact list k plus one of these ends, by [Part 1 §1](unequal-five-1-axial.md). Two adjacent switches have complementary ends.

At least two senders occur, since a string of five successive nonsenders gives opposite disjoint pairs. There are no adjacent senders. Thus the class of the sender set is odd, even or one of the three diameters (exactly two antipodal senders).

Suppose a diameter occurs. Near the endpoints of the interval (0,60) we already have parity classes by the observations above and the shift. So there is a change from this diameter to another class at an interior phase. As usual take a boundary of the interior of the closure of that generic class, with another generic class cofinal. A diameter word must repeat, by the adjacent and opposite rules; after reindexing it reads

                         P Q K P Q K .

Against the new diameter at 1,4, position 5 changes to P by comparison with the switch at 4. Hence position 0 changes to Q by adjacency of nonsenders, impossible since it already has P at the same low site. The other new diameter is reflected. Against a parity word take the new senders even by a half-turn if needed. Both 0 and 4 cannot send because the changed 5 would have to complement both switches. Thus the new senders are 2,4 or their reflection, with the same contradiction. These arguments need only cofinal occurrences of the two words.

## 2. Parity changes

Consider a change of parity at an interior phase with a whole generic side of one parity and the opposite parity cofinal. Call the lower parameter side old, the upper new, and pick cofinal sender sets on both sides. Changed positions have their respective nonsending pairs fixed by their low switch lists.

If three senders exchange for three, the low switches alternate P,Q. For each old nonsender its opposite is a new nonsender with disjoint pair. Apply [the slit comparison, §4](equal-five-edges-1-rules.md) with the fifth color h at Y. The old nonsending pair is on negative offsets and its opposite on positive ones; at least one of the two has a whole side, since it lies off the corresponding sender parity and has a fixed low switch pair. Thus for each of three radii q spaced by 120° we obtain a true h ray −Jq. One points strictly toward Z, impossible by [Part 6](unequal-five-6-synchronization.md).

For two against three take the double at 2,4. At positions 1,3,5 the switch pairs all coincide by consecutive switch comparisons, so the nonsending slot 0 on the double sample must complement them by adjacency and also meet the pair at 3 by opposition, impossible. If two face two with adjacent omissions, take the doubles at 2,4 and 3,5 by symmetry. Positions 3 and 5 have equal pairs by the switch at 4, and slot 0 again gives the contradiction on the first double.

The two omitted positions are therefore opposite. Write m for the old omission and use cyclic indices starting at m. The old senders are at relative indices 2,4 and the new at 1,5. Old positions 1,5 must have the same pair Q by adjacency to the nonsender at 0; the new positions 2,4 have the complementary pair P by the switch comparisons. Thus the words in relative indices are

                         P Q K D K Q
                         E K P Q P K .

Here D must meet P by opposition and fit with Q in a list of size at most three by the low site at 3. It cannot contain all of Q by opposition with P, hence cannot be a triple or either end. Thus D=ar, and likewise E=ar.

## 3. The direction of the change

Write φ=t+60m for the actual bearing of the old omission in the original indexing. Again the two slits comparing relative positions 1,5 with their respective opposites produce true h rays at Y in directions φ−30 and φ−150. Both have nonnegative projection onto X since neither can point strictly toward Z. Thus φ lies in [60,120] modulo 360. As 0<t<60 this forces **m=1**.

In particular every boundary with one whole parity side is from odd to even in the direction of increasing t. There cannot be any even interval followed later by an odd interval in (0,60), since the first endpoint of the former parity extended generically toward the latter would contradict that direction. The parity near zero is odd and near 60 even, so there is exactly one change θ. Near it only the two words stated in the claim can occur, by the cofinal argument and finiteness. This proves the alignment, including the actual one-sided intervals needed in its use.