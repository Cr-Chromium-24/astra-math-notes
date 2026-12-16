# 4. Synchronous belt changes

Part of [Two through double-outsider primaries](one-active-through-doubles.md). Use [Part 3](one-active-bb-3-recurrence.md) §4, including the graph and complement data. Let 0<t<60 and write Fⱼ for the generic slot xⱼ (not a planar support in this note). A slot is an active pair or a triple. Neighbors are disjoint, opposite unions have at most four elements. Here F₁,F₄ have neither 2 nor 4 even at exceptional positions by the two true slopes of each. The pair 24 cannot be exact at F₀,F₃: at e_t the 2 right ray has positive sign but the downward 2 direction has negative, contrary to the full signs since 4 also has a true ray. Reversing the radius does not help.

## 1. Complementarity from below

Take the robust triples 12k approaching X. Their complementary coverage gives 34m coverage on Γ_X by closedness, so 12k is impossible as an exact slot. No robust triple 34m occurs on Γ_X, or in fact anywhere within distance strictly below two from X. Otherwise it has infinitely many distinct partners. A single partial pole would contradict [the pole bound, §2](equal-four-1-contacts.md). With no partial pole, both poles of one partnership carry all of 34m. This is impossible by the proof of [the moving-trace argument, §5](full-six-edges-1-rules.md), starting at its paragraph “At a on Γ_y,Γ_z” with a the 34m triple; that part uses only the partner and these two full poles for a, not any primary assumption. In particular on Γ_X a low 34m change with two different cofinal pairs or a triple arc is impossible. At a full neighbor of X both common poles are high: a low one would be a robust triple whose three edges are in H_X, hence 34m by the graph bound.

## 2. No intermediate pair in the band

Every generic F₁ and F₄ contains all of 13 or all of km. We check F₁, the other by shifting by three. The allowed pairs are contained in 13,24,km,34,3m,4m. Any triple in 13km contains a whole block. Thus only the exact pair 3m needs exclusion.

For this pair, F₀ is one of 124,14k,24k and F₂ is one of the same three or 24. For F₀=14k, F₅ lies in 23m and hence contains 3m, leaving only 1k (not active) in the opposite band slot F₄. If F₀=124 or 24k and F₂=14k, F₃ lies in 23m and can add at most one of 3,m to F₀. No allowed pair does this. Otherwise F₂ contains 24. If F₀=124 then F₃=13, F₄=km and F₅ can have only 3. For F₀=24k we get F₃=km, F₄=13 and only m for F₅.

## 3. The first forced full neighbor

F₁ changes from 13 to km so both blocks are cofinal at some interior parameter. At every such change the actual position 1 is a four-site 13km. Position 0 must be **full**. Indeed it cannot be four. On the 13 charts its list uses a pair or triple from 24km with 24 not available as an exact pair. On the km charts it uses a pair or triple from 1234 with 24 not available. If the union fits in a low list it must be 34m via 4m and 34 (a triple choice on one side forces a subset of that triple on the other, and neither permits 24 alone). The shared-pair switch makes this a robust triple, impossible by §1.

If F₄ changes block here too then position 3 likewise is full. By §1 positions 2,5 are high, and each must be full since adjacent to a four-site. Thus there is a full triangle with X, so every generic slot on Γ_X is a pair: translate the triangle by a generic unit vector, obtaining three disjoint lists of size at least two.

If F₄ does not change block here, its fixed pair passes through. Position 5 is high by §1 but omits this pair by the transverse chord. Hence it has exactly the four remaining labels.

## 4. Simultaneity

At a 13/km block change at x₁ let p,x₁,x₅ be the actual positions 0,1,5; p is full. If the opposite x₄ has a fixed block D through it then w=x₅ has exactly the four labels outside D.

Translate X,p,w together by u₄ with varying generic arguments near the change, holding p,w fixed. Their three lists are pairwise disjoint. The X row carries D. Thus the w row uses no outsiders, so has the **same** active central pair throughout: w is four with a full neighbor and cannot be dual. The p row needs two letters, so has the complementary central pair throughout. At the change p+u₄=w. This gives a through-arc there against X, a transverse full witness. Impossible.

The argument with indices shifted by three is identical. Every change has both positions x₁,x₄ four with list 13km, and all the others full as shown in §3. In particular Γ_X has only exact pair lists on generic intervals, by translating a full triangle. Hence so has the circle of each of the four full positions at a change.

## 5. The two triangles

At a synchronous change parameter t₀∈(0,60), arrange the fixed actual positions on Γ_X as

     p, q, r, s, q′, w                 (indices 0 to 5).

Here p,r,s,w are full and q,q′ have exactly Z=13km. For angles varying generically, translate all seven positions (including X) by one common unit vector v. The two full triangles X,p,w and X,r,s give two partitions into disjoint exact pairs, by transverse chords. Denote the translated X pair by T and those for the four full positions by P,R,S,W. The translated q list, being disjoint from T,P,R, is contained in W∩S. Likewise the q′ list is contained in P∩R.

### The outsider assignment

There is an open arc with T=24 by the mixed activation at X. There q and q′ must use central pairs. Each thus has a unique active pair by no dual. These two fixed pairs are complementary in Z. Neither can be 13 or km, since both of those are robust at each of q,q′ from the original change. Thus each meets both blocks 13 and km.

If T=13 or km, the q,q′ slots each need an outsider and their outsiders are different. In particular 2 is either in both P,R (when at q′) or in both W,S (when at q). Exactly one of these two assignments holds. The same two possibilities exhaust every T lacking 2. Indeed the only other pairs lacking 2 are 34,3m,4m. For any of them at most one outsider is available when 4 occurs, forcing either q or q′ to take its exact central pair. Containment then gives W=S and P=R. For 3m, both q and q′ may need outsiders; if so use the original argument, otherwise a central pair again suffices.

At two successive radii 60 apart with T lacking 2, these assignments alternate, since P cannot repeat 2, nor can W.

### The short contradiction

Use v=uⱼ(t) with t generic near t₀ and on either specified side. At j=1,4 both T slots are blocks by §2 and the exact pair rule. At j=1, the q′ slot tends to X, from direction 330+t₀ on the negative side and 150+t₀ on the positive. Thus it must use 2 on the negative side and 4 on the positive, since 2 is on the right and 4 on the left in limiting directions at X. At j=4 the q slot tends to X, from 150+t₀ on the negative side and 330+t₀ on the positive, so it must use 4 and 2 respectively.

Consequently on either side, the 2 assignment is the **same** in positions 1 and 4. Alternation around each chain of length three from one position to the other requires T to use 2 at an intervening position. But the only active pair containing 2 is 24, and this pair cannot occur in positions 0 or 3. Therefore positions 2 and 5 both have T=24, on both sides. This gives 24 through w on Γ_X against its transverse full neighbor p, a contradiction.