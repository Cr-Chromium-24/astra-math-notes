# The depth-three deep/deep branch of the final four-level square at 3
27 December 2026. Conditional on the final 30-panel and 3-primary alignment reductions, and common zero self-amplitude depth at a local-unit place over 3. Exact companion checker `verify-five-infinite-square-depth-three.js` exhausts a finite field, not a numerical search. Scope excludes gamma=3e and gamma0=2e (not the critical gamma0=e/2).

## 1. Two mandatory edges and their common normalized logarithm
Use aligned common principal generator U=s^(3^r) with e=v(3), gamma0=v(U−1)=2e. At A-L the low self power has exponent unit m, higher self exponent n with v3(n)=1, and cross p unit. At L-H the low self power relative to U³ similarly has exponent unit and higher exponent divisible exactly once by3; cross is unit by the 30-panel conditions. Both pairs have prime-to-3 Teich factors and nonzero residue amplitudes. Their respective actual low logarithm depths are 2e and 3e. Write κ_A=log(U^m)/9 reduced modulo the maximal ideal, and κ_L=log(U^n)/27 likewise. Then κ_L=(n/(3m))κ_A=±κ_A in residue characteristic3. Thus both pairs have the same nonzero normalized square K=κ_A²=κ_L², regardless of sign orientations used to analyze their chord equations.

For the L-H pair the previous Teich/Taylor theorem says the Teich chord constant F0 has valuation exactly 3e. Its reciprocal residue amplitudes S=1/P,T=1/Q are distinct: if equal, the Teich factors can be aligned to the exact equal-amplitude chord and F0=0 in all consistent signs, or the Teich cross trace with the opposite sign would give a nonzero residue unless that trace were zero (when sign is immaterial). Equivalently apply the equal-amplitude exact cancellation directly. Hence by the mod27 Teich rigidity result both values belong to F729 and differ by ±i, i²=−1. For A-L, the Teich chord constant has valuation ≥2e by comparing actual perturbations, so its reciprocal residue pair lies in equal/±i possibilities. Consequently the A value also lies in F729.

## 2. Necessary polynomial in K for distinct reciprocal amplitudes
In the notation of the earlier derivative theorem, denote P=a0²,Q=b0², W=P+Q+PQ and R=c0² in residue at the Teich triple. The actual residue chord gives R=W²/(PQ). The normalized Teich carry f=F0/3^j in residue is well-defined at low self depth j e; modulo the maximal ideal the exact leading Taylor condition is
    f + κ (D_A − sigma D_B)=0,      sigma=p/m=±1 mod3,
where
    D_A=((ξ+ξ^-1)/a0)(P+PQ−Q),
    D_B=a0 b0(ω−ω^-1).
The omitted higher-self term has strictly higher valuation, and exp/log Taylor terms beyond linear do too. This includes f=0, in which case the previous derivative square identity gives reciprocal difference 0 or1. Thus for a distinct mod9 pair (difference ±i), f must be nonzero.

The known squares of the derivative factors are
    AA=D_A²=(P+1)/P · (P+PQ−Q)²,
    BB=D_B²=W²−PQ,
because 4=1 modulo3. Eliminating the unknown choice of signed product of D_A,D_B gives the following necessary polynomial in K=κ²:
    (AA−BB)² K² − 2(AA+BB) f² K + f⁴ = 0.       (1)
Indeed K times either (D_A−D_B)² or (D_A+D_B)² is f²; subtract two linear factors to obtain (1). No assumption that K lies in F729 is made. A polynomial gcd over F729 tests for common roots even in its algebraic closure.

## 3. Carry computed without choosing square roots of the half units
The Teich amplitude P_lift=(ξ−ξ^-1)² is uniquely determined by its residue P. If p'=P_lift, its Frobenius image is f(p')=p'(p'+3)², as in the Teich rigidity proof. In an unramified extension, P_lift lies in the unramified degree-six field whenever P∈F729: Frobenius^6 fixes the residue squared amplitude, so sends ξ to ±ξ^±1 by the Teich injectivity argument, hence fixes the amplitude itself. This also holds for P=0. The same applies to Q and R_lift−4=(ω−ω^-1)². Therefore all three needed lifts may be obtained in the ring O/81 of that unramified degree-six field by six iterations of f on an arbitrary coefficient lift of the residue. Indeed f is strictly contracting on each residue class (if a−b divisible by3^k,k≥1, then f(a)−f(b) divisible by3^(k+1), since its derivative is divisible by3 and the higher difference terms are as well at least 3^(k+1)). Comparing with the actual Teich amplitude and using Frobenius^6=id gives the desired value modulo81, with precision more than sufficient.

If W≠0 in residue, then
    (P_lift+Q_lift+P_lift Q_lift)^2−P_lift Q_lift R_lift
        = F0(2W_lift−F0),
so divisibility by 3^j and quotient modulo3 give f after division by the unit 2W. If W=0 in residue, then c0=0 in residue, forcing ω²=−1 exactly by Teich injectivity, so F0=W_lift exactly. Calculate its carry directly. These rules treat both trace signs and degeneracy; the squared equation does not lose precision when used as above.

The checker realizes O/81 via i²+1=0 and 2u³+u²+(2+i)u+1=0. The cubic is irreducible over F9, as already verified in the Teich rigidity checker. It lifts to a monic polynomial (2 unit), so the degree-six residue and unramified quotient ring have the stated representation. It performs exact integer coefficient ring arithmetic.

## 4. Equal-amplitude A-L case
If the A-L reciprocal residues coincide, align the actual prime-to3 Teich self factors to the same ζ by sign/inversion, and the cross to ζ². The exact equal-amplitude cancellation law is
    (z−xy)(1−1/(zxy))=(x/y−y/x)^2/(ab).
As shown in the preceding derivative proof, ζ⁴=1 would make the left valuation >2gamma0, impossible. Otherwise the second left factor is a unit and forces v3((p−m−n)/m)=2 (since gamma0=2e). Put epsilon=((p−m−n)/m)/9, a 3-adic unit with epsilon²=1 in residue. At depth 4e the leading equality is
    (ζ²−ζ^-²) epsilon κ_A = 4 κ_A²/P.
This follows from the left first log difference, and the right log(m−n) with n/m divisible3. Divide by κ_A≠0, square, and use (ζ²−ζ^-²)²=P²+4P. The necessary scalar equation is
    K=κ_A²=P³(P+1) in residue characteristic3.             (2)
All sign choices are harmless in the squared result. This handles the equal-residue case without requiring any nonzero Teich carry.

## 5. Complete finite comparison
The checker enumerates all nonzero S,T=S±i in F729 for the depth-three L-H edge and tests the exact carry at j=3 as in §3. Twelve ordered residue pairs have adequate precision; six have zero carry, impossible by §1, and precisely six pairs remain with nonzero carry. (This agrees with the prior F729 cubic versus F9 exact torsion classification.) For each of those six ordered low/high pairs, test the three possible reciprocal A values L,L+i,L−i at j=2. There are eighteen cases:
* six distinct A=H choices have zero carry, hence fail §2;
* six equal-amplitude A=L choices use linear equation (2), whose gcd with the L-H polynomial (1) is 1;
* six remaining distinct A values use the necessary quadratic (1) at j=2, whose gcd with the L-H polynomial (1) is 1.
Thus there is no possible common K even over an algebraic closure, and no angular principal perturbation can satisfy both mandatory chords in this branch. Exact code asserts six ordered L-H pairs, eighteen comparisons, six zero carries, and zero remaining gcds.

This excludes the entire (gamma0,gamma)=(2e,3e) family under the stated common-zero-depth/alignment inputs, not the other integer/critical branches covered separately, mixed-torsion layouts, or the unrestricted rank-one problem.
