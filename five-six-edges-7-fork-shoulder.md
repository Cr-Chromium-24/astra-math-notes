# 7. The fork: low neighbors and a complementary triple test

Part of [Five–six edges](five-six-edges.md). Use [Part 1](five-six-edges-1-rules.md) and [Part 2](five-six-edges-2-matching.md). Here S=P∪T with P=12, T=345 and H_Y exactly P, Q=34, R=35. Put Y=0, X=W₀ full. Mark a nonsender A if it contains P and B otherwise (so containing at least two T labels); K denotes a sender. Adjacent marks differ, opposite A,B are forbidden, and every row has at least two K. A low neighbor W₁ or W₅ of X on Γ_Y is a switch with a pair active at Y, both members linked actively to k at X.

## 1. A single low T primary is impossible

Let V=W₅ low k+Q and U=W₁ high, either S or full; renaming 4 and 5 covers R. Consider column 4, namely y₄, x₄ near V, and U+u₄ returning to Y. The last two lists each have at least two labels and the return avoids k. All are mutually disjoint. A return cannot generically carry a pair active at Y.

If y₄ sends, x₄=Q, so the return must carry 5. Otherwise y₄ has exactly two labels and cannot be Q. For y₄=R the column would require x₄=k4 and the return P, impossible. For y₄=P, x₄ must use k, and to avoid 34 and 35 on the return its other label must be 3. Again the return has 5. This gives 5 through Y on Γ_U against X, impossible.

## 2. Two low primaries, both T

Denote the two pairs by Q₁,Q₅ in {Q,R}. We show that no even slot can send sufficiently near this phase. In particular the sender set cannot be a diameter or switch parity here.

If y₀ sends, y₁=Q₁ and y₅=Q₅. Then y₂,y₄ send by adjacency and opposition, so x₂=Q₁ and x₄=Q₅, forcing Q₁=Q₅. Otherwise x₃ near Y would be P, impossible. For the converse suppose y₂ sends, so x₂=Q₁ and y₁=Q₁. Let ℓ be the member of T outside Q₁. Then x₃ must contain ℓ and one member of P. The neighboring nonsender y₃ avoids both, hence contains Q₁: it has either an active pair or three letters. Thus y₀ cannot be A by opposition or B by adjacency to y₁. The same applies to y₄.

If any even slot sends cofinally, then Q₁=Q₅=Q up to renaming, and the entire even triple sends on all such samples. Each odd slot then contains Q by the preceding return argument. The reverse word with all even slots nonsending is cofinal because k cannot pass through y₀ against W₁. Take a boundary of the two types arbitrarily close to zero with a full generic side of even senders and rebase the angular frame. At W₁,W₅ locality gives lists contained in k+Q, still containing Q by the old word.

At any even slot the boundary position contains k and a central pair, so it is low or full. If low, its pair must be P when a neighboring low slot 1 or 5 also switches. Even if that neighbor does not switch, we need the same conclusion. This point is handled below. At a full even position the neighbors are both low k+Q by §1: the original adjacent position 1 or 5 must be low with k by the central-low test, and the other is low with Q by §1 and the cofinal old marks. Translating the full center by the other two even directions on the old side forces exact Q at the two low targets; hence the central return at the opposite direction carries 5 by the two adjacencies. This gives a true 5 tangent through Y at that opposite slot. At any even low switch with pair P the one-sided slit with the opposite Q on the old full side gives the same 5 tangent.

Here is the needed low-switch detail. At a low even switch with T pair D adjacent to position 1 or 5, that adjacent position cannot be Q on the reverse samples, since D meets Q. So it also switches, and has the intersecting Q, forbidden. Thus the low even pair is always P. Taking the three even indices gives three true rays of 5 spaced 120°, contradicting the original X witness. This proves §2.

## 3. Two low primaries, both P

The two low assignments, if both primaries are low, are either both T or both P by the k-degree bound at X. For two P, repeat [the two-edge local words, §1](five-six-edges-6-two-edges.md): the only change is that the central return avoiding P is now exactly 45 by absence of 34 and 35. The same old word (K even, P included odd) and new word (K odd, even B) are cofinal.

At a nearby boundary with the old word on a full generic side, every even position either is full, giving true return arcs of **both** 4,5 by an opposite P column, or is low k+D with D=34 or 35. In that case the slit gives a true tangent in the other member of 45. These three tangent directions are spaced 120°. Two chosen hues agree, say in 4. If the third is 5 and not also available in 4, the corresponding even witness bears 4 (its pair is 34), so the two 4 rays straddle it. If all three are available in 4 they straddle a high witness. This rules out both P.

Thus a full position with two low neighbors has no cofinal senders on its own parity.

## 4. The complementary triple test

This subsection applies to **any** five-site Y with full neighbor X in our component, including the later four-edge path. Let p be a low primary with list k ab. Then **no robust triple of list T′=S∖{a,b} occurs on Γ_Y except possibly opposite p**. Use [the projection bound, §2](equal-four-1-contacts.md). By Part 2, H_Y contains no triangle.

At p there are cofinal exact ab arcs on Γ_Y and ka,kb on Γ_X, by the transverse comparisons to X and Y respectively. Suppose such a robust triple r exists, neither p nor its antipode. The two intersections of Γ_p and Γ_r are transverse, Y and Z=p+r−Y. Each carries at least two of k,a,b by the k ab coverage of Γ_r and the transverse witness p. If just a pair i,j is retained, any common ij continua sufficiently near p project constantly to the short locally ij-covered arc of Γ_r at that intersection: a strict intermediate projection would exclude i,j. In particular exact ij arcs approaching p with a fixed center imply that center is the intersection, by uniqueness of a unit circle containing a nondegenerate arc. At Y this rules out exact ab arcs on Γ_X near p. At Z it rules out all partial cases (the three pairs have fixed centers Y,X,X and Z differs from either; if Z=X then X is full already). Thus Z carries all k,a,b.

If Z and X give nonparallel witness radii at p, approaching Z by genuine k points and intersecting their circles with Γ_X near p forces exact ab arcs there: only k,a,b are available locally and both a,b are needed once k is barred. This contradicts the partial pole Y. Here Z≠X; we address the remaining antipodal case Z=2p−X below. Indeed if Z=X, then r=X+Y−p is the other primary; it would be a central low primary, excluded by Part 2.

There are no distinct p_n→p with list k ab on Γ_X. Otherwise Γ_{p_n} near Y is covered by T′, since k is absent there, ab is active and hence locally nonrobust, and singleton a or b fails against p_n. The transverse intersections with Γ_r near Y carry at least two T′ letters. These points are distinct on passage to a subsequence: a fixed point unit to infinitely many p_n would have to be X. At most three can retain just two T′ letters by the constant-projection comparison for partial pairs (use one common continuum sufficiently near r against two local coverage arcs for the same pair as in the pole tools). Thus infinitely many carry all T′. One such nonparallel witness besides Y forces all T′ pairs on Γ_Y near r by the preceding genuine-approach argument, contrary to hypothesis.

Therefore Γ_X at p has the constant pairs ka,kb on the two short punctured sides: ab is excluded, singletons fail against X, changes would require triple points, and both patterns are cofinal. Consequently each of k,a,b has a true arm at p with points strictly outside Γ_Z, since Γ_X and Γ_Z are externally tangent at p when Z=2p−X. Hence near Z all three closed supports are confined to the exterior of Γ_p by nonstraddling. This is impossible because Γ_r crosses Γ_p at Z and is covered by these three hues.

## 5. A low P on one side only

Suppose V=W₅ low k+P and U=W₁ high.

The three disjoint lists y₄, x₄ and U+u₄ again have at least two labels each except possibly a sending y₄. If y₄ sends, x₄=P and thus U+u₄=45. Otherwise y₄ cannot be P since x₄ has at least one P letter. Therefore y₄=34 or 35. Then x₄=k plus a member of P, and U+u₄ is the other member plus the missing letter of 45. Thus Γ_U near Y is covered by 4 and 5, and to avoid either hue passing through against X both types y₄=34 and y₄=35 must occur cofinally.

If U has S, this is already impossible. When y₄ is B, y₁ is nonsending and hence B by opposition, forcing y₀ not B. In fact y₀ cannot be A either if y₄ also sends cofinally, since those samples force x₄=P, barring P robustly near X. When y₄ sends, x₄=P forces x₃=45 and y₃ contains P, so again y₀ must send. Since W₅ witnesses k, it is impossible for y₀ to send throughout. If y₄ never sends near the limit, then y₁ always contains 3 by the opposite union bound applied to exact 34 or 35 (a two-letter B contains 3, and any B triple then includes the opposite exact pair). This violates the transverse X witness.

Thus U is full. Consequently every generic nonsender anywhere on Γ_Y is an exact pair by the three-column argument with X,U. W₄ carries T, and if it were low it would be a robust triple by cofinal Q,R and the shift argument. This contradicts §4 with p=V. Thus W₄ is high.

## 6. The other outer position

A low W₂ would be k+P by §1. In that case §5 applies with the order reversed: W₃ is cofinally Q and R as well, y₃ also B or K. Thus y₃,y₄ must alternate between K and B. Both W₃ and W₄ are full, since k+T is contained at each. The same conclusions apply to W₀,W₁ by symmetry. In particular H_X and H_U both lack Q and R by robustness at these two full sites.

Both X,U activate 45. For X take a slot with y₃ sending. Then U+u₃ near W₂ must be P, and x₃ near Y avoids k,P, so is 45. The same works at U by reflection.

Take y₂=P, cofinal by the low switch. The translates at X and U partition k+T into pairs; as neither center activates 34 or 35, they are k3 and 45. Near U, x₂ cannot be 45 because 45 is active at U. Thus k3 is active at X and robust at U. The cofinal y₅=P forces k3 active at U by the same argument, impossible.

Hence W₂ is high. This completes the shoulder tests needed below.