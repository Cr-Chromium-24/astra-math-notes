# The shared-single row: two compulsory high events

Working mathematical manuscript. Hand proof; not peer reviewed. Use [the middle table](matched-five-6-middle-table.md), row F with V low. Thus
                   
              Y=0,   X=e₀,   U=e₆₀,   V=e₃₀₀,   L=e₁₂₀,
              S(Y)=abcdh,   S(X)=abcdk,   S(U)=kab,   S(V)=hbd.

The active cycle at Y is a,b,h,d,c and the robust cycle is a,d,b,c,h. At X the active cycle is k,a,c,d,b. The situation admits the following relabeling and change of coordinates, called exchange: half-turn about the midpoint of XY, exchange a,d and exchange h,k. This interchanges the roles of the two centers and of U,V. It respects the normalization: at X the b role toward V is negative by its 90° direction and hence the d role is positive by the bd activation there. In particular all the single-primary assertions starting at Y also apply in exchanged coordinates.

## 1. Signs and columns

The exact pair bd occurs at x₃(+) near Y. Thus b,d have the true common direction 270° at Y; h has direction 90° by x₃(−). At V the h passage on Γ_Y and the exact hd,hb arms give
                   
                     y₅(−)=hb,       y₅(+)=hd.

Indeed y₅(−) is outside the disk of X and y₅(+) inside, so use the b,d roles at X and the singleton test. By opposition y₂(−)=Q must intersect hb, so Q=dh since the possibilities within cdh are cd,dh. On the other side any extra f of [Part 3 §2](matched-five-3-single.md) is b, robust with d at Y, so h still occurs. Thus h passes at L on Γ_Y.

At Y choose the contact directions of [the fan](neither-five-3-contact-fan.md). With angles taken modulo 360, the following bounds suffice:
                   
       ah: α∈(30,90],    ad: δ∈[330,390),   bd:270,
       bc: β∈[210,270),  ch: γ∈[90,210).

Indeed a points into the closed positive half-circles toward X and U, b into the negative ones; d faces right, c left. Toward L the h role is positive via 90°, with no tangent by passage; the d role is negative via 270°. At bearing 390° the d role on the exact dh arm just below 120° would be positive, so the right endpoint for δ is excluded. Toward V, b has the positive role via 270°. Distinct contacts give the remaining strict bound.

Let θ=60°+t with 0<t<60°. For the two **middle columns** use
                   
                  W=Y±e_θ,           T=X±e_θ,

with the same sign, upper for plus, lower for minus. These are the old positions 1 and 4 in simultaneous generic offset notation. For the upper column, if any common letter with Y occurs at W, its support there is confined to one radial side of Γ_Y, according to
                   
                        inside       outside
                W       a,h          b,c,d
                T       a,b,c        k,d .

In the second row use the disk of X. Indeed at Y the α comparison is strictly positive, the β and 270° comparisons strictly negative. At X exchange the roles and reverse signs. In the lower column reverse all entries. The comparisons remain strict throughout this open range, not just generically.

At a generic angle choose a representative of each slot list: if it sends use the private letter missing at its center; if not, choose any two letters having opposite roles. Such a pair exists by radial coverage and must be active since opposite roles exclude the common direction of robust neighbors. Thus W has choices
                   
                         ac, ab, bh, dh, k
                   
and T has
                   
                         cd, bd, bk, ak, h.

The displayed choices are subsets, not necessarily the whole lists. Since W,T have disjoint lists and both V±e_θ and U±e_θ avoid these lists and need a letter of ack and cdh respectively, the representative pairs of choices are confined to
                   
       first group:   (ac,bd), (ab,cd), (ac,h), (ab,h), (k,cd), (k,bd), (k,h);
       second group:  (bh,ak), (dh,bk), (dh,ak).

These are just the disjoint choices not exhausting either required triple. In fact the second group occurs precisely when W has h but no k and T has k but no h. To check that choosing representatives cannot misclassify it, a first-group choice without senders exhausts abcd, so h at W or k at T is impossible by the coverage on unit translates. A choice with a sender plainly cannot have the claimed properties.

## 2. A high position on entry

In each column the first group holds near t=0 and the second near t=60°. At the start y₁(+) is k and x₄(+) carries h, the latter by exchange. At the end y₂(−)=dh and y₅(−)=hb; neither sends, and the opposite-center choices follow by exchange (or directly from the two groups). Thus in each column there is an interior phase t at which both groups are cofinal, by connectedness of the parameter interval and density of generic samples.

At any such phase at least one of the following holds:
                   
    W is high with dh cofinal in the second group;
    T is high with ak cofinal in the second group.

Indeed, fix a cofinal representative from each group. One slot in the second-group record has dh or ak as indicated. Take W with dh, the other choice following by exchange. If the first-group representative there is ac or ab, all four letters are retained at the limiting site. Otherwise W carries k too. A low W would have list kdh and would be a robust triple by the switch and [the short shift argument](equal-five-edges-1-rules.md) (at low order the dh side is exact). Then Γ_W near T must be covered by a,b,c. Yet those three supports are confined to the same side of Γ_X at T by the sign table. The circles cross transversely at T, impossible. This argument applies to either column.

## 3. The phase is prescribed

A high W as in §2 forces
                   
         t = max(δ−330°, γ−150°).

Indeed at Y the tangents have bearings 330°+t and 150°+t. Since W retains d,h, the ad direction cannot lie strictly above 330°+t (against the bd comparison), nor can the ch direction lie strictly above 150°+t (against ah). These are exactly the weak upper bounds on the two threshold values. At least one bearing must be a chosen contact by the high-radius argument of [the fan, §2](neither-five-3-contact-fan.md). Only ad and ch respectively can occur there, giving equality. Similarly for a high T use the exchanged frame.

If one center supplies both compulsory high positions, they are antipodal. Both thresholds must then be equal by the same fan section, and the two high positions have order five, one omitting a and one c in the Y-centered frame: they must omit one label each from ad and ch, and both retain d,h. This is a restriction on the two interior transitions, not a claim that the two phases are distinct or that the high points are already excluded.
