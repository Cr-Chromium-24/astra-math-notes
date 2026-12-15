# 3. Balanced switches, antipodes and parity

Part of [the five-label triangle obstruction](equal-five-triangle.md). Use [Part 1](equal-five-triangle-1-fan.md) and [Part 2](equal-five-triangle-2-menus.md).

Assume we have a unit equilateral triangle X,Y,Z of high sites with the same five labels S, only outsider k. At a generic phase t the six columns use translations u_j=e_{t+60j}; a column assigns exactly one sender (row with k) and the other two lists are central, pairwise disjoint, of size ≥2. Each row sends twice by the preceding triangle argument. Use coordinate axes with Y−X=e₀ and Z−X=e₆₀. We work in the open phase interval (0,60) so that transverse contacts of translated rows are automatic.

## 1. The switch table

We compare two words occurring on sequences of generic phases converging to the same interior parameter. We call them cofinal at that parameter. The labels “old” and “new” simply distinguish the two choices, except in §2 where they are in increasing phase order and one of them is required to fill all generic parameters on its own side near the parameter.

Suppose one column changes from sender D to sender E; write C for its third center and u for the limiting unit translation. At D′=D+u,E′=E+u the lists are respectively k+P, k+Q for central pairs P,Q. Indeed these are k-switch sites, so Part 1 §4 applies. On the respective nonsending sequences the lists are exactly P or Q, active at D and E and robust at D′ and E′ respectively. Also P,Q are disjoint, and the same disjointness holds for any two adjacent switches on one row: in both cases the crossing line is transverse to the rim circles.

Write z for the fifth central hue, S=P∪Q∪{z}. In the third row the old and new lists must respectively be
                       
                    {z,p},  {z,q},             p∈P, q∈Q.        (1)

Indeed they are subsets of {z}∪P and {z}∪Q by the column comparisons. If C′=C+u is low, both lists must include z and have size two or their union would have size at least four. The limiting support at C′ is their union. If C′ is high, both P,Q are active at C′. To see this, Γ_{C′} near D′ cannot be covered throughout by k because of the transverse k witness E′. Points lacking k on this arc must carry both members of P against C′, giving exact pair intervals; similarly at E′. Hence neither pair is robust at C′, barring it from the limits of generic lists on Γ_C at that point (a generic list containing the pair would give common intervals arbitrarily close). This proves (1) in the high case too. In either case z is through on Γ_C near C′: k is absent there, so in every sufficiently close generic column either D or E is the nonsender with its fixed pair, and the same argument forces z. Both pairs in (1) are active at C.

## 2. The shared hue has a strict sign

For this section let the old and new phases approach from the left and right respectively, with one of the two sender words filling its entire generic side locally. Put s=C−D, r=C−E. The projections on u of **all** limiting secants at C in the hue z have strict sign
                      
               σ = −sgn(det(u,s) det(u,r) det(s,r)).             (2)

Suppose the old side is full. At E′ the pair Q is through on the old one-sided arc, with ray −Ju. Its projection toward C′ has sign −sgn det(u,r). Therefore near C′ a direction of displacement h with h·r strictly opposite in sign to det(u,r) excludes Q, by the comparison against this true arm. On Γ_{D′} at C′ take the side tangent to
                      
                  h=−sgn(det(u,r) det(s,r)) Js.
                      
It has precisely that exclusion. No k is present near C′, and P alone cannot cover a list on this circle because P is robust at D′. Thus z has a true ray h through C′. Its projection toward C (direction −u) has sign σ. Consequently near C the full z support is confined to the corresponding radial side, and tangency of any limiting secant is impossible by the z through-arc of §1. This gives (2). With the new side full use instead P:Ju at D′ and the circle of E′, producing the same sign.

In particular two antipodal columns with the very same sender change cannot have the same shared z: the sign (2) would be unchanged on replacing u by −u.

## 3. Neighboring changes

An **adjacent swap**, D→E followed at spacing 60 by E→D, is impossible. Use P,Q,z in the first column as above and P′,Q′,z′ in the second. By the same-row switch comparison P and Q′ are disjoint, and Q and P′ are disjoint. Thus P′⊆P∪{z}, Q′⊆Q∪{z}. One equals the corresponding old pair, as P′,Q′ are disjoint. If both agree, z=z′ is impossible since both third-row lists contain it and the third row is the same. Otherwise, say P′=P and Q′={b,z} with Q={b,b′}, z′=b′. On the new side the two third-row lists need z plus one member of Q, and b′ plus one member of Q′. These would have to be disjoint, but both are two-subsets of Q∪{z}. The other case uses the old side.

For a **chain**, D→E followed by E→C, again use primes in the second column. Then
                      
                Q∩P′=∅,    {z,p}∩Q′=∅,    {z′,q′}∩P=∅.       (3)

Indeed the first condition is the same-row switch test, and the other two compare the old and new slots in the respective third rows. Since P′ is a two-subset of P∪{z}, if z=z′ then the partitions P,Q,z and P′,Q′,z′ agree. If z≠z′ then z′∈Q, z∈P′, and
                      
                           P′={z,p},      Q={z′,q′}.              (4)
                      
For example p is not in Q′ or equal to z′, hence is in P′. The analogous comparison gives q′.

## 4. No uniform shift of a cyclic word

As in §2 require one full generic side, the other word cofinal on the other side. Assume the first senders are 0,1,2,0,1,2 in some naming, and all change to the next sender cyclically. The reverse shift reduces to this by interchanging the words; the antipodal conclusion of §2 is invariant under that interchange. Index all columns modulo six. At each use P_j,Q_j,z_j,p_j,q_j as above. The third row at j and j+3 is the same, and z_j differs from z_{j+3} by §2.

Fix j and denote the two shared labels by z,w. In this row the old and the new third-site pairs at opposite slots must intersect in the respective phases by the opposite bound. The active graph there has maximum degree two and includes z p_j,z q_j,w p_{j+3},w q_{j+3}. Also the old pair at j cannot be identical to the new pair at j+3. Otherwise Q_{j+1},P_{j+2} would both avoid that same pair, contrary to their disjointness. The reversed identity is equally impossible by shifting j by three.

We claim
                      
                   p_j=p_{j+3}=a,       q_j=q_{j+3}=b.

Indeed if neither old nor new pair of opposite slots uses zw, their intersections force the equalities. If zw occurs on just one of these two sides, say the old side, then the new intersection gives a common extra label b off z,w. The three edges zw,zb,wb exhaust both z and w degrees, so the other old pair must also be zw. But a triangle of activations would force Q_{j+1},P_{j+2}, both avoiding the respective old and new pairs, to be the same remaining edge on the two other labels, impossible. Finally if zw occurs on both sides, the forbidden opposite old-new identity holds. This proves the claim.

Thus the four active edges on the row form K₂,₂ on {z,w} versus {a,b}, the whole active graph since all four degrees are saturated. Let h be the fifth label. Comparing neighboring simultaneous switches with their old or new third-site slots gives
                      
                      P_{j−1}=wa,         Q_{j+1}=wb,
                      P_{j+2}=za,         Q_{j+4}=zb.

For example P_{j−1} is active in this row and must avoid the new pair zb. By (3)–(4), either z_{j−1}=z in which case P_j=wa and Q_j=hb, or z_{j−1} differs and Q_{j−1}={z,q_j}=zb, so z_{j−1}=h, P_j=ha,Q_j=wb. Looking towards j+1 gives the complementary cases. Exactly one neighbor of z_j in the cyclic sequence of six shared labels is equal to it, and the other is h.

Consequently the sequence consists of three consecutive double blocks of distinct labels U,U,V,V,W,W up to rotation. On each block P consists of the preceding block's label and one extra label outside U,V,W, and Q of the following block's label and the other extra. These extras are fixed, say a for P and b for Q, because at a transition (4) retains the extra in each of P,Q. Thus each center has active graph K₂,₂ between the fixed pair a,b and two of U,V,W; the omitted label differs at the three centers.

Take a center X₀ omitting W in this description and a different center Y₀. On Γ_{Y₀} near X₀ every generic list carries W. Indeed every exact central pair available from Y₀ must be robust at X₀ if it occurs arbitrarily close, so must contain W by the two different K₂,₂ graphs. Any triple interval must be a clique of the robust graph at X₀, impossible off W since on the other four vertices that graph has only the two within-class edges. The outsider is absent near X₀, and a high list contains W as well. Thus W is through at X₀, contrary to the third center as transverse witness.

## 5. Which changes matter?

A balanced word of length six with neighboring letters distinct cyclically on the three sender labels either increases or decreases cyclically at all six steps, or its successive increments are +++--- up to rotation. Indeed the number of plus signs must be 0,3 or 6. In the middle case if the three plus signs are not consecutive, either the signs alternate (only two labels) or a double plus and double minus are separated by two singles, giving some label at least three times by inspection.

Between two balanced words an adjacent swap is already excluded. Fix the old word and call its label change in each slot δ_j∈{−1,0,1} modulo three. Along an old increasing step, δ stays fixed or increases by one in this **linear** order: the reverse increment would violate properness of the new word and +1→−1 would mean a swap. On a decreasing step it stays or decreases by one. Thus a cyclic old word could only change by a uniform shift, barred in §4 whenever one generic side is full.

For an old word 012021, whose signs are +++---, δ increases weakly from slot 0 to 3 and decreases weakly from 3 back to 0. A constant δ preserves all signs. If the range of δ has two values, a single nonempty proper contiguous block is shifted by +1 or −1 and balance requires three different labels within the block. Its length is three: a proper block with equal positive counts of all three labels has that length. If the range has all three values then δ₀=−1, δ₃=1 and each half has one stay and two unit changes. Thus two old increasing steps and two decreasing steps change sign. In particular the parity of the start of the new run of three plus signs is unchanged (of the rotations of +++--- exactly the even offsets have zero or two old plus positions changed).

At either endpoint of the open phase interval the two columns in which a row translates near the two other high sites cannot use that row as sender. Near 0 the possibilities are
                      
                   ZYXZYX,   YZXZYX,   ZYZXYX,   ZYXZXY,

since in columns 0,1 the senders must be Y,Z in some order, in 2,3 they are X,Z, in 4,5 they are X,Y. Keep neighboring letters distinct. The first word is cyclic, and in the other three the runs of three plus signs start at odd indices (X,Y,Z coded 0,1,2). Near 60 these words are shifted one place, so the cyclic word differs and the parity is reversed.

Consequently to exclude this whole triangle **it suffices** to exclude the three-column change of the middle case. [Part 4](equal-five-triangle-4-block.md) excludes this change even between arbitrary cofinal words. Here is why that suffices, without any local finiteness assumption. The cyclic class is isolated among all cofinal changes apart from uniform shifts. The closures of the cyclic class and the two noncyclic parities in the open phase interval are therefore pairwise disjoint and cover it. Just one class can occur by connectedness, and neither noncyclic parity works at both ends. In the cyclic class start with a generic phase, and extend the open interval with this fixed generic word maximally. An endpoint inside (0,60) would have the word on one full generic side and a different cofinal word on the other, impossible by §4. Thus the cyclic word itself is constant, also impossible at the two ends.
