# Forced opposite statuses at the high primaries

Working mathematical manuscript. Hand proof; not peer reviewed. Keep [Part 6](neither-five-6-three-axes.md), in particular the contradiction hypothesis of **no matched endpoint**. For the edge YX use

                  Y=0,  X=e₀,  U=e₆₀,  V=e₃₀₀,
                  S(Y)=C+h,      S(X)=C+k.

Let yⱼ, xⱼ, pⱼ denote the three row lists at the translates of Y,X,U by e_(60j+t). Work throughout at sufficiently small generic offsets. The three lists in a column are disjoint as are adjacent lists in a row. We will apply the [robust and active comparisons](neither-five-1-primaries.md) at limiting sites: any exact central pair in a generic slot is active at its row center, and every pair in the slot is robust at the slot by the through-arc. Shrink the offset range in advance to exclude at each of the finitely many locations every robust edge absent at the limit.

**Claim.** The two positions y₀,y₁ always have opposite sending status, and so do y₀,y₅. Recall that y sends if it carries k, x if it carries h. The sender rule for p will be needed only if U has order five; it then uses a third missing label by Part 6.

It suffices to rule out simultaneous nonsenders at y₀ and y₁, since adjacent senders are impossible. By reflection this treats the other flank too. Suppose both nonsend, giving a pair P and the complementary triple T in S(Y).

## 1. The pair is aimed at a five-site

If P is aimed at a five-site, we may suppose it is y₀, by exchanging the two flanks of Y in the triangle if necessary (both other flanks are then high by Part 6). Thus P⊂C and y₁=T. Column 1 leaves P+k for x₁,p₁. Against X the first requires at least two, so p₁ must be a singleton. This already rules out a full U, and otherwise forces U to miss a letter d of P. Write
                   
                       P=di,    C=dijℓ,    T=hjℓ.
                   
We obtain x₁=ki, p₁=d. In column 0, x₀ avoids P and also ki by adjacency. Thus x₀ carries h since otherwise it must be jℓ, an active pair at X disjoint from ki. Now p₀ avoids d,h, so is nonsending at U. Its neighbor p₅ near X must send d: otherwise both would be nonsenders missing h of S(U), impossible since they must partition that list. Therefore p₄ is nonsending, needs at least two labels, and lacks k near Y.

This forces y₄ to send. Otherwise opposite the triple T at y₁ it must itself be T by Part 6 §2. Then p₄ would have only i available, as it lacks d,k. Hence y₅ nonsends. Next to y₀=P it must be T, forming the forbidden T,P,T at y₅,y₀,y₁. This rules out this case.

## 2. The pair is aimed at a full site

Now U is full, y₁=P and y₀=T⊂C. We have P=hi, T=C∖{i}. In column 0 the remainder is h,i,k. The full center requires at least two, forcing x₀=h and p₀=ki.

In column 1 the two other lists use only k+T. The first x₁ needs two against X; so does p₁ against U. They are pairs, and k is compulsory at x₁ by the following robust comparison: if x₁⊆T, then it activates at X a pair of T already robust there by y₀. Write x₁=kj, p₁=T∖{j}.

Slot x₂ must send h. Otherwise next to x₁ it would be the complementary triple C∖{j} at the unmatched five-site X. But this slot tends to U, giving the robust edge p₁ there against its activation at U. So x₃ nonsends and must use at least two labels of C near Y.

By Part 6 §2 the slot y₂ next to y₁=P cannot be another T since y₀ already is T; thus y₂ sends k. This makes y₃ nonsending and opposite y₀=T, hence y₃=T again. This contradicts the need for two labels of C at x₃ in that column.

## 3. The resulting switches

Thus y₀ sends if and only if neither y₁ nor y₅ sends, and when y₀ nonsends both its neighbors send. All three are genuine status switches in the sense of two cofinal generic statuses. In fact y₀ nonsends cofinally by nonpassage; if y₀ sent on no sufficiently close generic sample, both neighbors would have k through on Γ_Y, contradicting the transverse k witness X at either neighbor.

The claim is symmetric between the two five-endpoints. It concerns simultaneous generic statuses and does not assert that any switch is isolated or that a whole hexagon has alternating status.