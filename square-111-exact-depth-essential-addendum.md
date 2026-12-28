# Essential addendum to the exact-depth-e core 3-adic reduction: the omitted same-center double-exception case

Research note, 29 December 2026. Developed with GPT-6.2 Astra Ultra; corrected mathematical proof and applicable computations independently checked by two separate GPT-6.2 Astra reviewers. AI-assisted working manuscript, not peer reviewed. This essential repair of the original case classification has been independently verified with two exact finite-field implementations.

This is a necessary correction to the path layout classification in §4 of square-111-3adic-exact-depth.md. Exactly two exceptional W_i of *different* outsider types have two distinct possibilities, not one: their two missing directed paths can have distinct centers (original case B), or the same center (case C, omitted in the initial manuscript). One cannot freely reverse the cyclic order without swapping T,U simultaneously, since the actual T paths run forward and U paths run backward. Correctly, for four controlled paths:
- A: two same-type exceptions ⇒ W0=W1=T, W2=T^-2;
- B: two distinct-type exceptions with different centers ⇒ W0=T,W1=U, W2=(TU)^-1;
- C: two distinct-type exceptions at the SAME center ⇒ W0=T,W2=U, W1=(TU)^-1.
In each line sign choices of T,U have been normalized by inversion; the corresponding exact path incidence is preserved. Three controlled paths still lie in the previously classified A-type with U=T². No conclusions of original §1–3 and the ≥5 case are altered. This addendum treats C in the two depths that were meant to be excluded; the h=e C branch requires separate work.

## Case C at h=e/2

Here two missing paths are T and U at core0. Both cores1,2 double-controlled. Once core ratios have no 3-primary part, all principal factors coincide and every core minimal. By original §1 derivative rule (D) both double cores must have full residue angle −1. Their actual finite ratio W1 is nontrivial prime-to-3, so reduction injective excludes this. No new computation.

## Case C at h>e

Original §3 carry rule (C) gives a unique common inverse-squared amplitude s_* for both double-controlled cores1 and2, and the two outsider inverse-squared amplitudes must differ by ±I (I²=−1). The two core full residues are distinct, so equality of traces forces them inverse: X2=X1^-1 in the residue field. In the actual angular group W0=T,W2=U gives X0=T X1 and X2=U X0=TU X1. Thus after residue reduction X1²=(TU)^-1. Here TU≠1: W1=(TU)^-1 actual nontrivial prime-to-three torsion and reduction injective.

Let a,b,r be Cayley coordinates of T,U,X1 respectively, t=a²,u=b²,R=r². These full residue steps differ from 1, because their squared amplitudes are units. Also r≠0 since X1²≠1. The earlier inverse squared amplitudes are t−1,u−1,R−1, so all three belong to a three-element affine coset of {0,I,−I}, each distinct. Consequently
       t+u+R=0,  (t−u)²=−1,  tu=R²+1.
The last identity follows from (t+u)²−(t−u)²=4tu=tu in F3.
The relation X1²=(TU)^-1 gives the exact Cayley identity
       (R+1)(a+b)=r(ab+1).
Indeed a+b≠0 since TU≠1, and the Cayley coordinate of X1² is −(R+1)/r. Put y=ab, so y²=R²+1 and (a+b)²=−R−y. Squaring that identity and expanding over F3 yields
       R²(R+1)=(R²+R+1)y.
Squaring once more and substituting y²=R²+1 gives
       R³+R²−R+1=0.
All expressions follow by polynomial operations, no division by the displayed coefficient of y. For example the latter factor identity is
      (R−1)^4(R²+1)−R^4(R+1)^2=R³+R²−R+1
in F3. The cubic has no F3 root and is irreducible. Thus R belongs to F27 represented by this cubic, and t,u are the distinct roots of t²+R t+R²+1. Its discriminant −1 is nonsquare in F27; hence both lie in F729=F27(I), I²=−1, with t=(−R+I)/2 and u=(−R−I)/2. Neither squared Cayley coordinate equals1 or0, as also apparent from the irreducible quadratic.

The full outer trace corresponding to t is τ=2(t+1)/(t−1). In the explicit quadratic field, recursively evaluate trace power L_n=T^n+T^-n from L0=2,L1=τ using L_2j=L_j²−2, L_(2j+1)=L_j L_(j+1)−τ, L_(2j+2)=L_(j+1)²−2. The companion independent finite trace verifier verify-111-exact-depth-case-c-addendum.js gives both conjugates (the results are already in F27, so the sign of I does not change them):
       L_364=2, L_182=1, L_52=1+R+2R², L_28=R.
As a nonzero angle w satisfies w^n+w^-n=2 iff w^n=1, and 364=4·7·13, these show exact order364 for each outsider, including both reciprocal angle choices and all Frobenius conjugates. Since actual outsider orders are odd and prime-to-three, and their reductions are injective, this is impossible.
The construction reviewer independently obtained exactly order364 by explicit F729 Cayley square roots, agreeing with the trace-only independent computation here. The trace certificate avoids any choice of square roots of t,u.

Thus the additional case C at h=e/2 and h>e is excluded; together with the original §1–4 proof including existing A/B/≥5 branches the exact principal depth h=e necessity is restored, as confirmed by two independent full reviews of the corrected theorem. This is not the h=e four-controlled C solution.

Persistent companion readback PASS:
[[364,[[2],[]]],[182,[[1],[]]],[52,[[1,1,2],[]]],[28,[[0,1],[]]]]
