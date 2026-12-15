# 4. The three-column change

Part of [the five-label triangle obstruction](equal-five-triangle.md). Use the switch table in [Part 3](equal-five-triangle-3-switches.md) even for arbitrary cofinal words, without a full side. No finite-search premise is used.

## 1. Conventions

Up to reversing the cyclic order of the columns, choosing their origin, interchanging the two cofinal words and renaming the centers, the remaining change is

```
     column     0 1 2 3 4 5
        old     X Y Z Y X Z
        new     Y Z X Y X Z .
```

Indeed the changing block has three different labels, cyclically shifted, and in the old word the second half after that block has the same first two labels in reverse and ends with its third. This follows at once by reading the possible distinct-label blocks in 012021. Read the block in the direction in which each new sender is the next old one. We may reflect the plane to keep increasing columns as positive rotations. The limiting radius of column 0 makes an angle θ* which is not a multiple of 60° from the side lines of XYZ. At a nearby phase θ use uⱼ=e_{θ+60j}. All comparisons involving columns of one word are simultaneous, passing to subsequences to fix finitely many lists.

Write Pⱼ,Qⱼ,zⱼ,pⱼ,qⱼ for the data of the switch table in columns 0,1,2. Letters juxtaposed in an entry mean an unordered pair, and k denotes a sender, possibly with a central label. The lists are

```
               old                            new
  X   k     z₁p₁   Q₂     L  k  M      P₀    z₁q₁   k      L′ k  M′
  Y   Q₀    k      z₂p₂   k  A  B      k     P₁     z₂q₂   k  A′ B′
  Z   z₀p₀  Q₁     k      C  D  k      z₀q₀  k      P₂     C′ D′ k
```

The variables L,M,A,B,C,D and their primed versions denote nonsenders with two or three central labels. Two such opposite slots have union of size at most three, hence intersect, and if one is a triple it contains the other. Same-column and neighboring same-row lists are disjoint. The active graph H_R at center R has maximum degree two and contains every exact pair entry in that row, in either word. Reversing columns by j↦2−j, exchanging the words and exchanging Y,Z preserves the display, exchanging P,Q and p,q with reversed indices. Reflect the plane as needed.

We will use the following **local graph test**. On Γ_R sufficiently near a different center W of the high triangle, generic lists are pairs or triples using only the common central five-set S. Indeed k is absent near W, a singleton fails against R, and a fourth label would force all five there by condition 1, impossible on a generic arc by transversality in a tangent sector at R. A pair belongs to H_R∖H_W, and a triple is independent in H_W: any pair on arcs arbitrarily close to W is robust there. Finiteness allows a common neighborhood for these restrictions. These candidates cannot all contain a fixed hue, since it would pass through W on Γ_R against the transverse third center. In particular if H_W is a five-cycle, only pairs can occur.

## 2. Exactly one change of shared label

By the reversal we need only z₀≠z₁=z₂. The neighboring switch rules give, in suitable names,
                    
        P₀=ab, Q₀=cd, z₀=e, p₀=a, q₀∈{c,d};
        P₁=P₂=ae, Q₁=Q₂=bc, z₁=z₂=d, q₁=c.

Indeed P₁=z₀p₀ and Q₀=z₁q₁. In H_Y we have cd,ae,dp₂,dq₂; since p₂∈{a,e} the degree bound gives q₂=c.

In the old word L avoids bc, whereas C must meet ea on its opposite slot and avoid L. Thus L=dr with r∈{a,e}, and C=tβ where t is the other of a,e and β∈{b,c}; a triple C would contain both e,a. Likewise B avoids cd and must meet dp₂, so it is an exact pair through p₂. This vertex already has edges ae and dp₂ in H_Y, forcing B=ae.

Now A avoids B and D avoids C. Both avoid t and are disjoint from each other, hence they partition the other four labels into pairs. Since A avoids r and D avoids β, we have D=rγ with γ the other of b,c. Thus H_Z includes ae,bc,tβ,rγ, a saturated four-cycle. It also includes eq₀, forcing q₀=c, so its edges are exactly ae,bc,ec,ab.

But H_X contains ab,bc,cd. Hence all pairs of H_Z∖H_X contain e, as do all independent triples in H_X (the path on a,b,c,d has independence number two). This fails the local graph test at X on Γ_Z.

## 3. Two changes of shared label

Now z₀≠z₁ and z₁≠z₂. Use the same column 0 and 1 normalization as in §2. Write r=p₁, t the other member of ae. One further application of the switch rules gives
                      
        P₂=dr,       Q₂=tβ,       z₂=γ,       q₂=β,       p₂=v∈{d,r},
                      
where β,γ partition bc. In H_Y we have cd,ae,bc,γv. If γ=c, the degree bound forces v=d, impossible since B would be opposite cd and adjacent to cd. Thus γ=b, β=c. If v=d then B, avoiding cd and meeting bd, is an exact pair through b, but both its active edges bd,bc meet cd. Hence v=r.

The graph H_Z contains dr,bc,ae,eq₀. If r=e, then q₀=d by the degree bound and C′ is both opposite and adjacent to ed. Thus r=a, t=e, v=a. In particular H_Y is the path d,c,b,a,e with at most the optional edge de.

Old L avoids ec, so is contained in abd. As an exact pair it must contain a, since d already has neighbors a,c in H_X. As a triple it also contains a. Thus C must be an exact pair through e opposite ea, not using a, so C=eq₀.

If q₀=c, then D avoiding ec and opposite bc is an exact pair using b, not c. Neither a nor e is possible (a already has d,e in H_Z), so D=bd. Now B, contained in abe and opposite ba, can only be ab,ae or abe by H_Y. Since A avoids both B and D, only B=ab is possible, forcing A=ce, absent from H_Y.

If q₀=d, the graph H_Z is exactly the triangle ade and the edge bc. Every pair of H_Z∖H_Y contains d, as does every independent triple of H_Y (the other four contain the path c,b,a,e). This fails the test at Y on Γ_Z.

## 4. A single shared label: the exact two rim words

The remaining case has all Pⱼ=ab, all Qⱼ=cd, and all zⱼ=E, the fifth central label. Write tⱼ for the other member of ab than pⱼ, and vⱼ for the other member of cd than qⱼ. For each j the third row in its column has the four active edges
                      
                    ab, cd, E pⱼ, E qⱼ,
                      
with the sole possible additional edge tⱼvⱼ. We keep this optional edge.

Old L avoids cd, so is ab, E p₁ or abE. Because C is opposite E p₀ and avoids L, the triple is impossible. If L=E p₁ then C must use p₀, not E, so it is a pair. The neighbors of p₀ in H_Z are exactly E and t₀, both in L in this case. Thus L=ab. This gives C=E q₀, using its opposition to E p₀ and the two active neighbors of E in H_Z. Then D avoids E q₀ while opposite cd, forcing the exact pair t₀v₀ by the remaining active choice at v₀. Thus H_Z is a full five-cycle. By reversal so is H_Y, and in the new word
                      
                    M′=cd,       B′=E p₂,       A′=t₂v₂.

If (p₂,q₂)=(p₀,q₀), these two five-cycles coincide, impossible by the local graph test. In the old word B avoids cd and meets E p₂, so it is ab, E p₂ or abE. The triple leaves only q₀ for A avoiding both B and D. If B=ab then A=E q₀, forcing q₂=q₀. If B=E p₂, then to leave two labels for A, necessarily p₂=t₀ and A=p₀q₀; this last cross edge requires q₀=v₂. Thus either the q choices agree, or both choices differ. Reversal gives either agreement of the p choices or both choices differ. The choices cannot both agree, so both differ.

Write P=p₂, Q=q₂, T=p₀, V=q₀. The letters here are single labels. The two active graphs are
                      
                    H_Y: TP,VQ,EP,EQ,TV,
                    H_Z: TP,VQ,ET,EV,PQ.

We will need Y's new and old words and the reversal symmetry:
                      
                    Y new    k, TP, EQ, k, TV, EP,
                    Y old   VQ,  k, EP, k, TV, EP.

## 5. The tangent contradiction

Use a new phase θ near θ* and an old phase θ+δ near θ*, so |δ| may be made arbitrarily small, say below 10° throughout. Measure bearings of support secants at Y from θ. A common 180° reversal of all these bearings is allowed in projection comparisons, since all signs reverse together.

The opposite slots 2 and 5 of the new Y row exclude E,P,Q from two open sectors at Y about 30 and 210 by the interior tangent test. The only choices T,V have no robust edge there. Thus each sector is pure by local robust connectedness, and the choices differ by a transverse high witness. Use the lift in which T has a true ray 30 and V a true ray 210.

For an exact active pair a true ray of one member at the center fixes the strictly opposite projection sign of all limiting secants of the other on the activation radius, as proved in the fan argument. Apply this to TV at 240, TP at 60 and VQ at δ. The full limiting secants are confined to
                      
                T:(−30,150),   V:(150,330),   P:(150,330),
                Q:(270+δ,450+δ).
                      
Here and below all angular intervals are circular and open. Only E remains at 150, giving a genuine E sector. At 330 only E,Q remain, another nonrobust pair, hence there is one pure sector there. This must be Q, since a second E sector would straddle a transverse high witness.

Now EQ at 120, EP at 300 and VQ at δ, using these additional true rays, give the stronger full bounds
                      
              T:(−30,150),     V:(150,270+δ),   E:(30,210),
              P:(210,330),     Q:(270+δ,390).
                      
In particular the two members of every H_Y edge have disjoint closed sets of limiting directions, so cannot coexist in a sufficiently small punctured neighborhood of Y. As a five-cycle has no independent triple, lists there have at most two hues.

On Γ_Z near Y the two punctured sides are thus constant pairs, by the singleton prohibition and closedness. They are disjoint by the transverse witness X. By §4 the choices are ET, EV, PQ. They must use PQ; it cannot be antipodal to EV because the latter lies in (150,210) and the former in (270+δ,330). Therefore the two pairs are ET and PQ. The bearing g of the tangent pointing to ET, in this lift, satisfies
                      
                            90+δ < g < 150,
                      
by the E,T bounds and the opposite P,Q bounds.

Let θ tend to θ* and δ to zero. Modulo 180 the bearing of this fixed tangent relative to θ* lies in [90,150]. Neither endpoint is possible: a perpendicular to YZ differs from a triangle side line by 30 modulo 60, whereas θ* is not along any of the three side lines. Thus g lies strictly in (90,150) in the limit.

Apply the same proof after the reversal of §1. Reflect in a line of bearing θ*+60 so that the reversed limiting radii are again θ*+60j. The role of Y is now Z. The tangent is again perpendicular to YZ in these reflected coordinates; its relative bearing g′ therefore satisfies
                      
                    90 < g′ < 150,          g+g′ ≡ 120 (mod 180).
                      
This is impossible since 180<g+g′<300.

Thus no two cofinal words exhibit the three-column change. By the parity and cyclic arguments in Part 3 this completes the proof under the two stated local hypotheses.
