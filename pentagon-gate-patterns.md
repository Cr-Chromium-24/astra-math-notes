# Three pentagonal gate patterns: a hand obstruction

Working mathematical manuscript. Hand proof. Not peer reviewed.

## 1. Abstract statement

Use six slots indexed modulo six and six letters: five pair letters i modulo five carrying {i,i+1}, and K carrying a separate singleton {k}. Write eᵢ for the set carried by letter i. A word has disjoint carried sets at adjacent slots; at opposite slots, if both letters are pairs, they carry intersecting sets.

A **meeting** of two such words obeys the following conditions.

* At a given slot different letters must either be adjacent pair indices, or K and a pair from a prescribed set D (the gates).
* Some prescribed adjacent-index changes may be forbidden as well.
* At adjacent slots the two carried unions, each taken over the two words at its own slot, share at most one label.

**Claim.** There cannot be a nonempty family of words closed under cyclic shift of the slots and connected by such meetings in any of the following regimes:

1. The pairs in D are pairwise intersecting, and at least one adjacent-index change around the pentagon is forbidden.
2. D⊆{1,2,4}, and letter 4 cannot change directly to any other pair.

These include the three masks 1,3,11 of the five-center pentagonal reduction after cyclic relabeling of the indices. No geometric sufficiency of these tests is asserted.

To apply the claim to angular words, take the closures of the phase sets of the different generic words. These finitely many sets cover the parameter circle by density. The occurring words are closed under shifting one slot (rotate by 60°). The intersection graph of the nonempty closures is connected since the circle is connected. All that must be shown in any application is that these words and their meetings satisfy the assumptions; no finiteness of angular switches or actual interval ending at a given phase is needed.

## 2. Intersecting gates

First note for both regimes that any run of at least four consecutive pair slots has the same step +2 or −2 throughout in the pair indices, modulo five. Indeed adjacent pairs are disjoint; a sign change in three successive steps would give an index difference ±2 at opposite slots, impossible. Thus every word has a K: six equal steps would not return to the start.

In regime 1 the union of the K-slot sets of two meeting words is independent on the slot hexagon. Otherwise a new K adjacent to an old K entails changes through gates at both slots, whose unions would share k and at least one central label.

In a word with just one K, the five other slots form a rigid run. A meeting with another singleton-K word keeping the same K slot cannot change this run. Indeed reversing its step would give all five possible index differences over the run, including forbidden differences ±2. Translating a run with the same step nontrivially would require either such a difference or all five possible adjacent-index changes, including the forbidden one.

Suppose a word has K's at opposite slots, or it has a singleton K at j whose opposite slot j+3 carries a gate. Every meeting preserves this property on the **same diameter**. For two opposite K's this follows by union independence: a drop to a single K leaves a gate at the dropped slot. For a singleton K as indicated, slots j±2 carry pairs disjoint from the gate at j+3, hence cannot become K, and j±1 are barred by union independence. A singleton at the same slot keeps its run by the preceding paragraph, and a singleton at the opposite slot leaves a gate at j. Thus throughout the connected family all K's would be on one diameter, impossible by shift closure.

In the remaining case all K's in each word have one parity. That parity cannot change at a meeting, since by union independence two opposite singleton K's would then be necessary, again giving a gate at the opposite slot. This contradicts shift closure too.

## 3. A protected independent set

In regime 2 mark each slot carrying **the letter 4** (i.e. the pair {4,0}), and each K not adjacent to a 4. These marks form a nonempty independent set: there is some K, and if unmarked it is next to a 4. Extend the marks of a chosen word to any maximal independent set I of the hexagon. Such a set is a whole parity or an opposite pair.

We show that at every meeting from any word whose marks lie in I the next word also has all marks in I.

A new 4 outside I would have to replace a K adjacent to a 4. That old neighboring 4 would have to become K, giving adjacent unions both containing {4,0,k}. This is forbidden.

Suppose a K outside I now has no 4 neighbor. It cannot have been a K already: every old such K outside I had a neighboring 4, which cannot change to anything but K, now forbidden there. Nor was this slot an old 4. Thus at this slot j there was a change from 1 or 2 to K.

Neither neighbor was a 4 since it would have to remain one. Neither was K either: such a K would have to become a pair disjoint from the old gate at j by the carried-union test, and among gates the only possibility is 4. Therefore both neighbors were non-4 pairs. The only non-4 pair disjoint from 1 is 3, and the only one disjoint from 2 is 0. Thus the old triples of consecutive letters around j were

                           3,1,3   or   0,2,0.

In either case both slots j±2 were K. A pair in either slot would have to be disjoint from one neighboring letter of j and intersect the identical letter opposite. The old slot j+3 could not be 4 either, since 4 is disjoint from both 1 and 2. Thus j±2 were both marked. The only maximal independent set containing these two slots is their parity, which also contains j, a contradiction.

All marks consequently stay inside I through the connected family. But shifting even a single mark through all slots contradicts this. This finishes the hand proof.