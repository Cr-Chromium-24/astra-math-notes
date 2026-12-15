# 520191, part 8: switched exits and the last charts

[Overview](520191-full-exclusion.md) · [Previous: two available straight exits](520191-7-straight.md) · [Next: propagation on the last charts](520191-9-propagation.md)

Both twin classes now have a single robust neighbor of 1, say 2 and 4, respectively. Thus A=12, B=14 are true and there is no robust 13,15 or 24. By [part 7](520191-7-straight.md), after exchanging the classes we may assume **no robust 34 or 46**. By [transfer](520191-1-activation.md), 4 must use the switched exit: true 45 and 5–236. We first exclude a switched exit on the 2 side as well.

Suppose we have true
               U=23, V=45, F=3–456, E=5–236.
Assume no robust 34 (as in the remaining branch with no 34,46). Other straight robust options are immaterial. At a 123 slot A needs 3, U needs 1 and a=u by the 2 component, impossible; similarly 145. The only 1 slots are
               L=13: a=b opposite u=f,
               P=15: a=b opposite v=e.
All low hues are supported. At any 2 slot a=u, at a 3 slot u=f, at a 4 slot b=v, and at a 5 slot v=e. Use these relations on generic charts throughout.

## 1. Rows

On a 1-free row F needs 2 and E needs 4, with the other choice respectively in 45 and 23. At the 2 slot u opposes f as U excludes 2; hence no 3 occurs there. Similarly at the 4 slot v opposes e and no 5 occurs. If 2,4 are in a common slot, its neighbor must therefore have 3,5 together. Conversely a 35-bearing slot cannot touch 1 and requires both 2 and 4 at its neighbors by these rules. At such a neighbor, 24 or 246, one has a=u opposite b=v since the F,E strips force 2 and 4 respectively and f,e must oppose. Two co-slots are impossible by the tangent triangle in [part 5, §1](520191-5-square.md) (1 has a witness by any robust crossing root). With one, its two neighboring 24 or 246 positions are each also adjacent to a 1 slot, and opposite those 1 slots, impossible since a,b oppose. Thus there are no co-slots.

The remaining 1-free rows split into
             N=25,256,26   against   M=34,346,46.
F and E both force 2 at N and 4 at M, so e=f on both axes. Hence
       N: a=u opposite f=e,    and if 5 occurs, v=e.
       M: b=v opposite e=f,    and if 3 occurs, u=f.
Thus an N on a 1-free row cannot be opposite an M on such a row unless they are 26 and 46. The slots 36 and 56, if any, can only be between two P or two L neighbors respectively, since they cannot be on a 1-free row.

## 2. Locating the 1 slots

A chart with no 1 would be alternating N,M with only 26 and 46, contradicting disjointness. With one 1 the other five positions alternate N and M. Among their antipodal pairs both must be 26 against 46, again giving consecutive 6-bearing positions (the first and second of the five).

Two 1 slots cannot be at distance two steps. The remaining three consecutive non-1 positions would be N,M,N or M,N,M. In the first case neither bounding 1 slot can be P: the adjacent N would be 26, where A needs 6 and B needs 2 against P, giving a opposite b despite an antipodal 1 slot. With both L, an N cannot be opposite L by a=u. The second case is symmetric.

With two antipodal 1 slots, each intervening pair is N,M. They must have the same order, else we again have adjacent 26,46. Nor can one 1 slot be P and the other L: the intervening pair where N touches P and M touches L would again be 26,46. Thus the chart is one of the following words repeated twice, up to dihedral symmetry:
               P,26,34       or       L,46,25.
Here a,b oppose on the two non-1 axes. In the first chart this follows at 26 against P as above, and at 34 because A and E need 4 on the 1-free, 5-free row, while b=v opposes e. The second chart is symmetric.

With three 1 slots all other positions must avoid 2 opposite L and 4 opposite P. Any 24 or 246 also gives a opposite b against either 1 neighbor by the A,B table; 26 needs P neighbors, 46 needs L, each again with a opposite b. A 25 or 256 needs L neighbors, and 34 or 346 needs P neighbors. Thus the only remaining words are P alternating with 36 or L alternating with 56. Indeed all neighbors of every non-1 position must have the same 1 type, and the antipodal requirement then bars 25,256,34,346. In either repeating type a=b on all axes, implying separation below 60°; hence no two-1 chart can occur, since that needs separation above 60°. But over these two alternating types 3 and 5 mark oppositely, so 35 is not robust. With 34 absent F therefore forces robust 36, barring the first type. The second type alone marks 3 and 6 oppositely, impossible by that same 36.

## 3. The two-1 words

Every generic chart has precisely one a,b agreement axis. Thus their projective agreement interval has width 60° (at most 60° by uniqueness, at least 60° by coverage). Rotate and reflect to take a at 120° and b at 0°. List axes at 0°,60°,120° with common shift t∈(−30°,30°), so the middle has agreement. At the first and last axes e=f by the 1-free row; at the middle either e or f is negative, by P or L respectively.

In fact the ordered slots are respectively
                    34,P,26       or       46,L,25
at these three axes. For the P chart, e=b at 26 by the forced 2 with B and E (against P and 34 respectively), and e=a at 34. Reversing the two non-1 axes would make the e signs +,−,+, impossible. Likewise for L using f. Consequently the first axis always has b=v positive by its 4, and the third a=u positive by its 2.

There can be no change from L to P in the increasing t direction. Take opposing charts arbitrarily close across such a parameter. A reflected outer sum at the first position uses a third-axis positive-offset summand 26 (on the P chart) and a middle negative-offset summand 13 (on the L chart), using repetition at antipodes. Their combined labels exclude 1,2,3,6; the B,V positive blockers exclude 4 and 5. This gives a contradiction. The strict positivity of v at this interior parameter follows from its positivity on the whole first interval.

A change from P to L is excluded in exactly the same way with the **antipodal first position** and the inner order. Both signs reverse, and both summands are taken at antipodal positions on their respective charts, which repeat. If both types occur then a pair of chart intervals of different types has a boundary with such arbitrarily close ordered inputs by density. Equivalently take the supremum of the initial interval with only the first type on generic parameters. Thus all charts have one type.

If all are P, v is positive over the entire first interval and negative on the middle, so v has angle 300°. An outer reflected sum at 330° uses 26 at 270° just on its positive side and 34 at 30° just on its negative side. These eliminate 2,3,4,6, while the B,V positive blockers eliminate 1 and 5. The all-L case follows by interchanging the twin classes and reflecting the axes (the absence of 34 was used only to rule out three-1 charts).

This excludes both true switched exits in the remaining branch.

## The last branch

By the preceding argument and the exit transfer we now have true

           A=12,   B=14,   V=45,   C=2–56,   E=5–236

and no robust 13,15,24,34,46. True projected contacts supply the indicated robust root choices at p. Pairs and triples have the established upper list. Only a singleton 3 is possible. Use limiting rays a,b,v,c,e respectively. All low hues have witnesses by 12,14 and a robust 25 or 26.

## 4. Basic rows

The 1 slots are P=15 and L=13 or 123 (145 would have b=v by its 4 but B needs 5 and V needs 1). At P we have a=b opposite v=e and at L at least a=b. At a 1-free row E needs 4, and its 4 slot K satisfies b=v opposite e by the shared component and V excluding 4. Neither K nor its antipode can contain 5. When the row lacks 5, A and C need 4 on that slot and C needs 3 on the other, giving
         K=24,46,246  |  R=3,23,36,          a=c=e opposite b=v at K.
Here and throughout incompatible pairs are discarded by disjointness. Such a K has no 1 at its antipode.

If a 1-free row has 5, then besides K it has either 35/356 or 25/256: E needs 2 or 3 there, and 56 cannot supply them. In the former case K is 24,46 or 246. At such a K we have c=e opposite b by C and E requiring 4 there. The full sign rule follows below. In the latter 25/256 case the 25 root is impossible since it requires 34 across a 1-free row, so C is true 26; K must have 3 and 4 and C needs 3 against 5. E needs 4 against 2. These opposite forced strips give the exact row
         34 | 25,   with c=b=v opposite e at 34 and a=c opposite v=e at 25.

A 35/356 has two K neighbors, since it cannot touch 1. Each of these K slots has its other neighbor lacking 5, since that position is opposite the other K. Thus each K either has a 1-free, 5-free row or is adjacent to a 1 slot. In the latter situation a P needs 2 opposite across its row by B, so a,b oppose at that K by A needing 4 or 6. Against L, A requires 4 and B requires 2 or 6, also making a,b oppose. Consequently neither K is opposite 1. In particular both have a 1-free, 5-free row because their opposite positions are precisely the potential 1 neighbors. Thus in this first case they obey the same sign rule as in a 5-free row.

## 5. Number of 1 positions

With none, 1-free rows alternate K and non-K by 4 occurrence; no 5 can occur since it would be opposite K. This is a **regular chart** with X=R against Y=K.

With one at 0, the remaining positions alternate K and non-K. If K at 1,3,5, then both non-K positions lack 5 by antipodal K. Now K at 3 cannot be opposite 1. So K at 2,4. Positions 1,5 lack 5 by their respective antipodal K, and are R. Hence 0 is P. Position 3 can be R or 35/356, but not 25 since a required K=34 would meet R. Neither 1 nor5 can be 36, as B against P and E against 24 would force 3 there, contradicted by b opposite e on its K axis. The E force here means all viable E roots on 36|24 must choose 3|4. This also shows positions 1,5 are singleton 3 when the middle of the 1-free chain is 35/356 and the neighboring K have 2.

With two 1s a distance two apart, put them at 0,2. The endpoints 3,5 of the 1-free chain are opposite 1. They cannot be K (a 5-free incident row or a 35-bearing neighbor gives a opposite b; a 25 between two K=34 requires both 1 neighbors of those K to be P, again impossible since b=v at the K opposite P). Thus K at 4. Positions 3,5 are R with both 1s of type P, or both 25 with both 1s of type L. A 35 cannot touch a 1 and 25 against K=34 precludes an R at the other end.

The 25 option is impossible. At 34 we have c=b. At its antipode 1 between two L, the slot lacks 1,3 and 5 (by K), leaving 24,46,246 as 26 is robust. Against L, A forces 4 and B forces 2 or 6, so a opposite b. But c=a there by 2 or by the C=26 force of 4 at 46 against L.

With P at 0,2 the R endpoints cannot be 36 by the same B,E strip argument (now using P at the antipode). At position 1 opposite K and between the P's the options are 3,23,36,34,346 and the **blanks** 24,26,246, as 46 cannot touch P. If it is a blank, both R are singleton 3. Indeed at any 23 opposite P the true C shortens to true 26 by [part 7, §2](520191-7-straight.md): a 25 approach on C would have the a sign on this axis by the 2 component, contrary to the B collar forcing 5 with that same sign at P. Thus c=a by the 23 slot. At P against a blank, C requires 1 (the other slot has no 3; if it is 26 then it is itself barred). This forces c opposite a=b, impossible.

With two antipodal 1s, the two intervening 1-free rows consist each of a K and an R or 25, since 35 cannot touch a 1. A row 34|25 must have P adjacent to 34 and L adjacent to 25, and the latter L is 13. In a second such row 34 is opposite 25, impossible by v,e. In a 5-free second row, R must adjoin P, K adjoin L. That K is opposite 34, giving c=a opposite b and c=b, impossible.

If both rows are 5-free, there must be at least one P in order to neighbor R. With L and P we have a regular chart (X slots R,L,R against Y slots K,P,K). With P and P, each K must be 24: 46 cannot touch P; at 246 B would force 2 against P, while E forces 4 against R on the other side. Hence R is 3 or 36. If opposite 24 it cannot be 36 by the B,E strip argument. This gives the **irregular charts**
                 P,24,3,P,3,24
                 P,24,R,P,24,R′     (R,R′ independently 3 or 36).
In the first, each 24 is opposite a 3. In the second the 24 slots are antipodal.

Finally with three 1s, a=b on all axes. Consecutive 1 positions in this alternating arrangement cannot be of opposite types P and L, since the intervening 24 or 246 (26 cannot touch L and 46 cannot touch P) needs 4 for A against L and 2 for B against P. If all P the other slots lack 4 by b opposite v, and 26 needs a opposite b against P, leaving R. If all L the remaining slots must contain 5: 24,46 or 246 would demand a opposite b by the L row. A 56 needs 13 or 123 neighbors and forces them to be exact 13: A forces 3 against 56, and E (56 itself barred) forces 1 there. A 256 is impossible opposite L by the witnessed singleton 4; a 25 cannot touch 123. Thus this type is 13 alternating with 25 or 56.

## 6. Resulting phase

Except the irregular charts, there is an alternating assignment of X and Y. Every X carries 3 except the single possible blank, between P neighbors and opposite K, with genuine 3's at the two other X positions. Every Y is P or K (the latter on a 5-free row), or in the last all-L chart it is 25 or 56. The assignment is unique from the places bearing 3. At every P axis a=b opposite v=e; on the all-L chart the same rule holds on all axes since A forces 5 against 13 and E excludes 5, while e=v by the 5 arc. At each regular K axis a=c=e opposite b=v. Hence on all regular charts
                 v=−a,    e=−b
in sign, with a=b precisely at non-K axes.
