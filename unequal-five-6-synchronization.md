# Synchronization of the four ordinary positions

Working mathematical manuscript. Hand proof; not peer reviewed. Use the hypotheses of [Part 2](unequal-five-2-detached.md): Y=0, X=e₀, S(Y)=C+h, S(X)=C+k, |C|=4, h passing through Y on Γ_X, and no four on Γ_Y, all in the same terminal sample. Write Wⱼ=e_(60j), uⱼ=e_(60j+t), yⱼ=S(uⱼ), U=W₁, V=W₅, Z=W₃. The ordinary positions are 1,2,4,5. The exceptional antipode Z will be assumed high in §3 only.

Use the generic conventions and matching of [Part 1](unequal-five-1-axial.md). Choose a partition of C into two active pairs at Y, calling any other pair a cross pair. Recall h has no witness at Y except Z. No h arm through Y can have a point strictly nearer than one to Z: the original h arc on Γ_X gives a point strictly farther, contradicting nonstraddling against Z.

## 1. Returns at an ordinary high position

Each ordinary high position H has list C+k. On Γ_H at Y there is a side pointing strictly toward Z, since H and Z are not collinear with Y. On that side there are arbitrarily close generic **h-free** positions, by the preceding paragraph. Their lists lie in C, have at least two labels against H and are disjoint from every active pair at Y in the sense of not containing it. Indeed the slots are on locally constant arcs, so all their internal pairs are robust there, impossible sufficiently close to Y for an active pair there. Thus each such slot has exactly two labels, one from each matching pair. In particular H activates a cross pair; we may use any active matching at Y in this conclusion.

For H=V high, use positive offsets t and the h-free returns V+u₂ just obtained. Then y₂ sends by the [return comparison, Part 1 §2](unequal-five-1-axial.md) with auxiliary X and limit position U. The point X+u₂, near U, misses h there and k by its column with y₂. Against X it needs at least two members of C. By column disjointness with V+u₂ it has exactly the complementary pair. In particular y₂ itself has just k on these samples. If U were low, [Part 1 §3](unequal-five-1-axial.md) gives S(U)=k+P with P and C∖P active at Y. Thus X+u₂ carries P and the return carries C∖P, impossible.

By reflection, **U and V are either both high or both low**.

## 2. A high position followed by a low one

Let H be any high ordinary position, and let L be a low ordinary position adjacent to it in the cyclic row. By Part 1 §3, S(L)=k+P with P and Q=C∖P active at Y. Both links between k and P are active at H. The label k must pass through L on Γ_H. Otherwise at samples there omitting k, both P letters are compulsory against H. Thus H activates the triangle on k+P. But §1 gives a cross pair active at H, using one P letter, exceeding degree two. In particular the next position beyond L on the row **cannot carry k**, by transverse exclusion against that through-arc.

If U,V are low, then W₂,W₄ must be low: otherwise apply this observation with L equal to U or V and the next position X. If U,V are high and Z carries k, W₂,W₄ are likewise high. If U,V are high and Z lacks k, either W₂ or W₄ can still be low by this test; each low one has the specified k passage.

## 3. The low ordinary row with a high antipode

Now suppose Z high and all four ordinary positions low. Write S(U)=S(V)=k+P and Q=C∖P. Each of W₂,W₄ has one of the following two types:

* **L**: exact k+Q;
* **T**: Q+a, with a∈P, and Z missing a member r of Q, hence S(Z)=C∖{r}+h+k. Here r passes through this T on Γ_Y, and ar is active at Y.

Indeed, at W₂ the slot y₂ is nonsending cofinally since y₁ sends cofinally. If W₂ carries k it must therefore have k and a pair from C. The latter pair cannot both pass through W₂ on Γ_Y against Z, which has at least three of C. Thus W₂ is a switch, and the adjacent low-switch rule of Part 1 gives type L. If W₂ lacks k then y₁=P cofinally gives y₂=Q. A pair alone at W₂ is again impossible against Z, so S(W₂)=Q+a. If none of this triple passes through on Γ_Y, all three pairs activate at Y by taking intervals omitting each member. This contradicts Part 1. Only one member r can pass, the one missing at Z; moreover both pairs from it into the other two activate by the same argument. It belongs to Q since y₂=Q cofinally. The argument for W₄ is reflected.

One L and one T are impossible. For instance if W₂ is L and W₄ is T, then y₅=P forces y₄=Q by adjacency; y₂ therefore sends by opposition to y₅=P. This makes y₁=P, impossible opposite y₄. Here and below a generic P cannot be opposite a generic Q by the same tangent test as [Part 4 §1](unequal-five-4-repetition.md), using only Y, h and its witness Z.

Two L are impossible as well. Whenever y₁=P the opposite y₄ must send, forcing y₅=P; hence y₂ also sends. The reverse implication between the P slots holds by reflection. If both send rather than taking P then y₂=y₄=Q. Thus all four statuses are synchronized. Both words are cofinal. Choose an endpoint of an interval with a whole generic side of the P word and the other word cofinal, within a sufficiently small offset neighborhood. This uses the interior-of-closure convention of Part 1, not discreteness of the switches.

Freeze the six radii at this new endpoint and call them W′ⱼ. Both W′₂,W′₄ have exact list k+Q by the two words and the old local list bounds. They are robust triples by the switch argument, which needs no second specified witness, as follows. The Q edge is immediate. For q∈Q, if k and q occur cofinally together on generic samples we have the edge kq. Otherwise shift a short arc between a Q sample and a k sample omitting q to the circle of a nearby genuine point of the other member of Q at Y. Only k,q remain, compulsory at the respective opposite ends by the original omissions and closedness. At a meeting point their edge is robust by connectedness. Use closedness of the robust edge locus. This last argument alone suffices for the triple assertion; see also [the switch proof, §3](equal-five-edges-1-rules.md).

If the P side is positive, W′₄+u₁ tends to Y from direction JW′₁, strictly toward Z, with u₁ taken on that whole side. It must carry h: it is on the circle of the robust triple W′₄, covered by P and h, and P is excluded on the generic samples by translation from y₁=P. By closure this gives a forbidden h arm. On a negative P side use W′₂+u₅ in direction −JW′₅ instead. This excludes both L.

We are left with two T. Both necessarily miss the same r at Z. The two additional members a from P must be the same, by the degree bound on r since both ar and Q activate at Y. Write P={a,d}, Q={r,g}. This is the **same repeated shoulder row** as in Part 5, now with a high Z.

## 4. Extra information in the repeated high case

The coverage and cusp arguments of [Part 5 §§1–3](unequal-five-5-cusp.md) still give the covers h,g on Γ_U and Γ_V, and h,d on Γ_(W₂) and Γ_(W₄) near Y, the dg approach directions 150 and 210, and the exact active path d–a–r–g at Y. Indeed U,V are robust triples by the switch argument above, W₂,W₄ are robust triples by the transverse witnesses Y,Z of a, and r passes on Γ_Y at both. The only input about the list at Z in the cusp argument is the presence of h. Neither g nor r can have a true arm at Y with a point strictly outside the disk of X, just as in Part 5.

Now **the only robust neighbors of h at Z are a and k, and both occur**. The two transverse covers in h,g exclude any robust hg at Z by the projection comparison in Part 5 §1. The other two covers exclude hd in precisely the same way. Since the component of h at Z is a singleton, the [supported-interface proof, §3](nonfull-edge-preparation.md) applies to this source even without transverse witnesses, as in [Part 4 §2](unequal-five-4-repetition.md): any limiting h through-arc is already impossible. Hence h cannot have robust degree one. Also **ag is active at Z**. On Γ_Z near W₂ limits lie in a,r,g, and r cannot pass through against Y. Where r is absent both a,g are required against Z.

If y₃ ever nonsends sufficiently near the displayed phase on generic samples, it is exactly ad. Indeed its two neighbors are nonsending and so y₂=y₄ are one pair, with y₃ its complement. Both neighbors contain r, hence can only be rg or ar. The complement dg is inactive at Y, leaving the asserted pair. We do **not** infer k passage from this reduction.

This does not settle the repeated chart or the high ordinary rows. When Z is high the alternatives left by this part are the repeated chart in §§3–4, the all-high ordinary row, and the mixed orders allowed in §2 when Z lacks k.
