# Complete lower-bin census after radius L3 bound

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 26 December 2026. A finite indexing reduction of the exact five-root square residual, not elimination of the resulting bins. Uses prior double-audited safe winding bands and v5 bound min r<L3. This census is exact and contains all thirteen remaining bin triples.

Let L1=1/2,L2=1/√3,L3=1/(2sin(2π/9)),L4=1,L5=1/(2sin(2π/15)),L6=1/(2sin(π/9)), ...; U1=L2,U2=L4,U3=L6, U_n=(1/2)cot(2π/(3n))+√3/2 for n≥4. These are the safe common-winding bands already proved, including n1–3, with increasing endpoints. Sort r1<...<r5. Put i,j,k for first three bin indices such that L_i≤r1<L_(i+1), L_j≤r2<L_(j+1), L_k≤r3<L_(k+1). Then i≤j≤k, i≤2 by v5. If no safe band contains three roots, r3>U_i,r4>U_j,r5>U_k. As all cross types except at most one outsider pair exist, r4−r1≤1,r5−r2≤1.

For i=1, U_j< L2+1 < U4=√3, so j≤3. The strict comparison L2+1<√3 follows √3<2. For i=2, U_j<L3+1<U5, so j≤4. The last follows L3<.778,U5>1.989 via the already certified rational trig bounds (same Machin π and Taylor checks as v5; or the existing displayed LU comparisons). In both cases U_k<L_(j+1)+1. If j=1 then k≤3 from L2+1<U4; if j=2 then k≤4 from L3+1<U5; if j=3 then k≤5 from L4+1=2<U6 (v5 verified); if j=4 then k≤5 from L5+1<U6 (strict A inequality in audited radius-bound 3 v4 with n=4). Finally r3>U1=L2 rules out k=1 for i1, while r3>U2=L4 rules out k<4 for i2.

Thus the full required bin menu is:

    (1,1,2), (1,1,3)
    (1,2,2), (1,2,3), (1,2,4)
    (1,3,3), (1,3,4), (1,3,5)
    (2,2,4)
    (2,3,4), (2,3,5)
    (2,4,4), (2,4,5).

No equality artifacts: strict inequalities r3>Ui, r4>Uj, r5>Uk and upper bin endpoints open justify every exclusion. All subsequent geometric interval certificates may safely use outward CLOSED rational supersets of these thirteen patterns. This is only case bookkeeping, not a claim any bin feasible physically or uncolorable.
