# Repeated low singles: no other low antipode

Use [Part 1](one-active-aa-1-partners.md) with m not passing through X on Γ_Y. We show **C cannot be low**. The argument adapts the overlap and opposite-star comparisons of [full edges, Part 2](full-six-edges-2-overlap.md) and [Part 3 §5](full-six-edges-3-freeze.md), but does not assume all high neighbors are full. In particular we do not import those exclusions.

Suppose C low. By [Part 13](one-active-aa-13-low-shoulders.md) some shoulder is high. A four-site there would force C=K by the classification of Part 1 §1, impossible by [Parts 14](one-active-aa-14-equal-omissions.md) and [15](one-active-aa-15-full-shoulder.md). Reflect so A is full.

## 1. The two active graphs

Both X,A have low common neighbors U,C. Thus C carries a robust triple T with all its pairs active at both centers, as for K at U. This T differs from K and is not L by Part 1 §2 (C is at distance √3 from U). It cannot share just one label with K by the active degree bound. Its one new letter is not m by Part 13 §1 since T shares at least one P letter. Write

                    K=abc,     T=abq,      Q=qg.

Use H_X,H_A for the active graphs. Both contain

                    D={ab,ac,bc,aq,bq}.

Neither contains gm: deleting that pair would leave a and b isolated with c,q still present, at least three robust components, contrary to the [two-sector rule](active-pair-deletion.md). Each graph can add either cq alone, or at most one edge each from c,q to g,m. At X we know qg is active by [Part 10](one-active-aa-10-fixed-shoulder.md).

On either full circle no generic slot can be the complement of K or of T. For instance translate a supposed qgm interval on Γ_X by U−X. It lands on Γ_U, which requires one of those three letters, but all three are excluded by transverse chords off the diameter. The other cases use the corresponding low neighbor.

For small generic t consider x₁ near A and a₄=A+e_{240+t} near X. The choices at x₁ are exact edges of H_X not in H_A, or triples independent in H_A, by local nonrobustness at A. Likewise for a₄ with the graphs exchanged. Thus the possible triples before the independence test are

                       agm, bgm, cqg, cqm.

Indeed both complementary triples are forbidden and D bars all other triples. Each of a,b,c,q must be omitted cofinally at both slots against U or C. A letter carried throughout x₁ cannot occur generically on Γ_A near X or be active at A, by transverse chords. The reverse also holds.

## 2. The graph alternatives

If H_A adds cq then H_X must contain cm. Otherwise every possible x₁ contains g: the pair choices are qg or cg and the triples must use gm. Thus a₄ avoids g and is confined to cq,cqm, impossible. When cm is present, x₁ has menu

                       qg, cm, agm, bgm,                       (1)

and qg is cofinal. Indeed otherwise m passes through A, and a₄ avoiding m is forced to cq (cqg is not independent at X).

Suppose H_A does not contain cq. If H_X contains cm, then at a₄ one must omit both g,m individually since each has an active link at X. The only triples independent in H_X from the preceding list are agm,bgm. Thus H_A must add both qm and cg. The converse holds by the exchanged reasoning if H_A uses both g,m in its edges outside D: H_X must add both exteriors by the same test, in the crossed order. Again x₁ has menu (1), with qg cofinal by the m witness rule.

In the remaining cases H_X uses only g in the extra edges. If H_A uses g but not m, then both x₁ and a₄ must omit g cofinally. This requires cqm at each, so neither can have m through (the other slot gives transverse witnesses). To omit m each requires a g link absent in the other graph, hence H_X adds just qg and H_A just cg.

This last case is impossible. For every small generic t the two U slots x₂,a₃ must agree. If they cover K together, a₂ avoids all of K by column and neighboring disjointness, leaving the complementary triple qgm or a pair therein, both barred on Γ_A. Thus they are the same exact pair. Similarly the C slots x₀,a₅ agree, using x₅ and the forbidden cgm with no internal active edge at X. Choose a sample x₀=a₅=bq. Then x₁ must be agm by its menu and adjacency to bq. This forces x₂=a₃=bc, and a₄ avoiding b,c,q must itself be agm. Now x₄⊆K must avoid agm by column disjointness but meet the same agm in x₁ by opposite union. Contradiction.

Finally suppose H_A has no extra g link. The choices of a₄ all use m (cqg is not independent in H_X). Thus m passes through X, so x₁ must avoid m and hence contain g. In turn a₄ avoids g. The remaining choices are qg,cg,cqg for x₁ and qm,cm,cqm for a₄. By the separate omissions of c,q, both exact pairs at each must occur cofinally.

## 3. Excluding these opposite stars

In the last alternative m passes through X on Γ_A, so B lacks m. It cannot be four as its two low primaries V,C differ, and thus it is low. By Part 11 §1 it has a robust triple with one K letter j and a pair from L. This pair is necessarily qg. As C already shares q, we must have j=c.

At X all six links across the two groups abg and cq are active. Thus in a small neighborhood of X any connected set missing m stays in one group by local robust connectedness and closedness. Take genuine m points tending to A. Their unit circles have connected arcs across that neighborhood which must use the group cq: near a fixed exact cm slot on Γ_A sufficiently close to X only c is available on these arcs. But they also meet Γ_B near X by transversality, where the robust cqg at B requires a,b or m. This is impossible.

## 4. The two forced pair intervals

It remains that cm is active at X and (1) holds with qg cofinal. Necessarily c=k by Part 13 §1. Also B is full. Otherwise B is low as before. By [Part 11 §1](one-active-aa-11-gates.md) its robust triple has a K letter j with an active link to one member of its L pair passing through B on Γ_X. It cannot be a or b since the only available partner for those is q, which belongs to C. So j=c and the link is cm. Now the L pair of B must contain m and be active at X, impossible since neither qm nor gm is active.

Apply §2 also at B in place of A, with V,C in place of U,C. The cm alternative at X therefore gives the same menu (1) for x₅, again with qg cofinal.

Deleting qg at X isolates k from the other remaining letters a,b,m. Thus at every exact qg activation one tangent sector is pure k by the two-sector rule. In particular the cofinal qg activations near Y give a true vertical k ray at X, of some sign σ: take limits along a subsequence of rays in the same closed hue through X. At a qg activation in x₁ its k ray must be σ times e_{150+t}, by comparison to U with the vertical ray. By comparison to A it then requires t<0: e_{150+t} projects on e₆₀ with sign −sign(t), whereas the upward vertical projects positively.

Thus qg occurs cofinally on the negative side in x₁. Every sufficiently small negative parameter s lies between two such parameters. Their indicated true k rays compare strictly oppositely toward x₁(s), so x₁(s) lacks k. In fact x₁(s) must be low: it cannot be full, and a four-site would require its two low primary neighbors near U,C to have identical triples within K,T respectively, impossible. At a low point a qg choice cannot change to another member of (1), since the union would have at least four letters. Consequently qg fills the whole shortened negative side in x₁. By reflection qg fills the positive side in x₅.

Now x₀ lacks q on both punctured sides, contrary to the three cofinal pairs of T at C. This completes the low-antipode exclusion.