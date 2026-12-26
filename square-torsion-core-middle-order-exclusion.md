# Fixed middle in rank-one torsion core; exclusion of every repeated middle order

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 27 December 2026 (Beijing date). This theorem concerns the exactly-two-infinite-root full-square residual with three torsion core selfs, all three actual core crosses of infinite order, rank-one enlarged angular group generated modulo torsion by an algebraic unit t. It is not an exclusion of all rank-one squares. It sharpens prior synchronized Galois gap argument without needing its qualitative boundedness or a torsion denominator cutoff.

**Theorem.** In such a residual, one of the three core sites is forced to be the middle radius at EVERY embedding exhibiting large gaps (all three pair distances of radii >1). Its torsion full-self order differs from those of both other core sites. Consequently all three orders cannot be equal; in the algebraic-unit regime no torsion self at these cores can have prime-power order, since the equal-ideal theorem would force all three orders equal. Further, if the distinguished middle order n>=24 then the greatest of all three core orders is at least n+7. The two endpoint orders may still coincide.

## 1. The same middle in every large-gap embedding

Write core half-self x_i roots of unity, full-self u_i=x_i² of finite order, and actual core cross z_ij=η_ij t^p_ij non-torsion (p_ij!=0). The chord trace is
  z_ij+z_ij^-1 = b_i/b_j+b_j/b_i+b_i b_j,   b_i=x_i−x_i^-1.
At every number-field embedding σ, each b_i is purely imaginary nonzero and associated positive conjugate radius r_i=1/|σ(b_i)|>=1/2. The trace is ±(r_i²+r_j²−1)/(r_i r_j). The reciprocal-root pair lies on the unit circle iff the absolute trace <=2, equivalently |r_i−r_j|<=1 since r_i+r_j>=1. As all p_ij are nonzero, all three gap flags synchronize: either all <=1 (small) or all >1 (large). In the latter case every cross is off the circle. Such an embedding exists by Kronecker because t is a nontorsion algebraic unit. Every primitive multiplier embedding of the joint full-self cyclotomic field extends to the ambient field.

For a large-gap embedding sort the three positive radii r_1<r_2<r_3 (these labels local to the embodiment). Put
  ℓ_ij=arcosh((r_i²+r_j²−1)/(2r_i r_j)) = |p_ij| log(max(|σ(t)|,|σ(t)|^-1)) >0.
In 1+1 Minkowski space with squared norm X0²−X1² consider
  P_1=r_1(1,0), P_2=r_2(cosh ℓ12,sinh ℓ12),
  P_3=r_3(cosh(ℓ12+ℓ23),sinh(ℓ12+ℓ23)).
P_2−P_1 has squared norm 1 and is future timelike, since its time coordinate >0. After Lorentz boost by −ℓ12, P_3−P_2 likewise is future timelike norm 1 because r_3>r_2. The sum of future unit timelike vectors has norm >=2: each is (cosh a,sinh a) for a real a, and inner product cosh(a−b)>=1. Thus
  r_1²+r_3²−2r_1r_3 cosh(ℓ12+ℓ23)>=4>1.
Strict increase of cosh on positive arguments implies ℓ13>ℓ12+ℓ23. Therefore the unique largest absolute free cross exponent strictly exceeds the sum of the other two, and the corresponding edge always joins the extreme radii in every large-gap embedding. Its opposite site is the distinguished middle. This reasoning does not presume a single geometric radial order across *all* embeddings, nor any sign of b_i except pure imaginary.

## 2. A conditional primitive-multiplier concentration lemma

Let nonzero rational phases of respective exact orders n,N. Normalize the first to 1/n by a primitive multiplier modulo lcm(n,N), possible by CRT. Write second c/N in this normalization with gcd(c,N)=1; set g=gcd(n,N). For all primitive multipliers fixing the first phase, the residues u=ck mod N range uniformly over the units of Z/N congruent to c modulo g (CRT compatibility and equal-sized fibers).
If the resulting unit complex numbers exp(2π i u/N) all have real parts >1/2, then necessarily
  N=g, or N=2g with g odd.
Proof: decompose mean using CRT over prime powers p^e||N. Writing f=v_p(g) in [0,e], the additive character factors with primitive p^e component. For f=e it is constant modulus 1; for 0<f<e all p^(e-f) lifts of the fixed unit residue mod p^f are available, so the character sum vanishes by geometric series; for f=0 its mean is the normalized primitive Ramanujan sum μ(p^e)/φ(p^e). The latter has magnitude zero if e>=2, and 1/(p−1) otherwise, <=1/2 except p=2,e=1. The product mean has real part >1/2, and hence magnitude >1/2. All factors must be the modulus-1 cases, giving precisely the stated possibilities. This uses actual primitive units, not equidistribution asymptotics.

## 3. Equal orders for middle and one endpoint are impossible

Suppose middle and one endpoint have order n, both physical radii distinct. Their phase numerators under any primitive common multiplier cannot be equal up to sign; otherwise they were originally equal up to sign. Write M_s=1/(2 sin(π/s)) for real s>=2, increasing. If n>=13, normalize middle phase 1/n. Its radius M_n and the equal-order endpoint radius <=M_(n/2) differ by >1. Indeed with x=π/n<=π/13<22/91, cos x>=1−x²/2>8039/8281 and sin x<x,
  M_n−M_(n/2) = (1−1/(2cos x))/(2 sin x)
   > (7797/16078)*(91/44) = 709527/707432 >1.
Thus all primitive lifts of this normalization have one large gap, so every such embedding must be large-gap. The unequal-order other endpoint must be above the middle by >1 (fixed-middle property).

The same conclusion holds, if there is any large-gap embedding, for n<=12 in the following sense. At such an embedding the middle radius >1.5 because the lower endpoint radius >=.5. For n<=12, any centered primitive numerator of magnitude >=2 has radius <=M_6=1, so the middle numerator is ±1; also n<=9 cannot give radius >1.5 because sin(π/9)>1/3 (e.g. sin x>=x−x³/6 with 3.14<π<22/7). Thus 10<=n<=12, and at the normalized middle 1/n the equal-order endpoint is smaller by >1 (it was smaller in that embedding and is fixed in all primitive lifts). This provides the same required large-gap condition for all lifts. If n<=9, the absence of any large-gap embedding already contradicts the algebraic-unit nonroot t.

Let N be the other endpoint's order. Under every lift fixing the normalized middle, its radius >M_n+1, so its centered phase magnitude strictly less than 1/n. In particular N>n, and all these phases have cos(2π θ)>1/2 since n>=10. By §2 N=g or2g with g=gcd(n,N) and latter g odd. Since g divides n and N>n, the only option is N=2n, g=n odd. The normalized other endpoint numerator modulo 2n must be ±1 because its centered phase magnitude <1/n. Independent phase sign changes do not affect radii or synchronization. Hence normalize the three phases to 1/n (middle), c/n (equal-order endpoint, 2<=c<=n/2 and gcd(c,n)=1), and 1/(2n) (other endpoint). Cases n<=19 reduce to finite n=11,13,15,17,19. The exact companion checker proves all 27 such panels have an embedding with gap >1 but either a gap <1 or middle strictly extreme.

For odd n>=21, use the primitive multiplier k=n+2 modulo 2n, coprime because n odd. Middle phase 2/n gives radius >=n/(4π)>147/88, third phase 1/2+1/n gives radius 1/(2 cos(π/n)) < 1/(2*(.98)) =25/49. Their gap >1. Large-gap status forces the equal-order endpoint radius greater than the middle, and thus centered numerator of 2c modulo n has magnitude exactly 1. Hence c=(n−1)/2 up to sign. The three phases (up to independent signs) are now
  middle: 1/n; endpoints: 1/(2n), 1/2−1/(2n).

For primitive odd k let v=π k/(2n). At that Galois embedding the radii are
  r_m=1/(2|sin 2v|), r_E=1/(2|cos v|), r_F=1/(2|sin v|).
If k/(2n) lies in [1/12,1/10], then π/12<=v<=π/10. Both r_m,r_E are in [1/2,1], so their gap <1. Meanwhile r_F−r_E>=1/(2 sin(π/10))−1/(2 cos(π/10))>1: sin(π/10)=(√5−1)/4 gives first summand (√5+1)/2>8/5, and cos(π/10)>5/6 gives second summand <3/5. Thus synchronization fails.

The Möbius primitive fraction count in an open interval of length 1/60 is >=φ(N)/60−2*2^ω(N), positive for N>432000 by φ(N)/2^ω(N)>=√(N/30) (factorwise proof in the prior effective-order lemma). Here N=2n. Hence for n>216000 there is always a forbidden primitive multiplier in the interval. For all odd n=21..216000, the exact integer checker tests every integer k in [ceil(N/12),floor(N/10)] until a gcd-one hit. It finds precisely twelve exceptional n, namely
   21,23,25,31,33,35,43,45,51,55,81,85.
For each of these, it directly checks finite primitive multipliers using BigInt-certified sine/radius intervals and finds mixed-gap or wrong-middle contradiction. The whole replay has 27 initial finite panels, 121 exact geometric tests total including exceptions, 206921 integer gcd trials, max 12 trials at n=39501, 176 sine/radius cache entries. All pass. This is a completed finite certificate, not an experimental cap.

Therefore no shared middle/endpoint torsion full-self order exists at any size. In particular all three equal impossible (also directly for n<=12: all radii below 2, no large gaps possible). Combining the equal local-unit ideal theorem with cyclotomic prime-power valuations, any prime-power torsion full-self order would force all three orders the same prime power, now impossible.

## 4. Order gap when the distinguished middle order is large

Let middle order n>=24. Suppose all other core orders <=n+6. Normalize middle phase 1/n. For s>=2, derivative M_s'=π cos(π/s)/(2s² sin²(π/s))<=1/(2π). To see sin² x>=x² cos x for 0<x<=π/2, log derivative of sin x/(x sqrt(cos x)) on 0<x<π/2 is cot x−1/x+(tan x)/2 >=0: x(1+cos² x)>=2sin x cos x follows from sin x<=x and 1+cos² x>=2cos x. Limiting ratio at zero is 1. Thus M_(n+6)−M_n<1 (π>3). No radius can be above the middle by >1, so every primitive lift of this normalization must have small gaps. Each other radius >=M_n−1, which by §3's strict M_n−M_(n/2)>1 means centered phase strictly less than 2/n. Since n>=24, its complex part cos(2π θ)>1/2. Apply §2 separately to other order N. N=g or2g, latter g odd. If N>n, g must equal n, and N=2n>n+6 contradiction. If N=n, same order for middle/endpoint already excluded. Otherwise N<=2n/3: if N=g<n then proper divisor <=n/2; if N=2g<n and g odd, gcd(n,2g)=g implies n/g odd>=3, so N<=2n/3. But for s>=2n/3>=16, derivative M_s'>=cos(π/s)/(2π)> (19/20)*(7/44)=133/880 (since cos(π/16)>19/20). Therefore M_n−M_(2n/3)> (n/3)*133/880>=8*133/880>1. An endpoint of order <=2n/3 has radius below M_n−1 in every embedding, contradiction. Thus max order >=n+7.

## 5. Checker and scope

Companion `verify-square-torsion-core-middle-order-exclusion.js` independently certifies finite panels from explicit BigInt intervals and exhaustive integer gcd loops. It uses Machin 16 atan(1/5)−4 atan(1/239), fixed scale 10^50, alternating rational Taylor lower/upper for atan through terms 49 and 50 and sine through terms 15 and 16. Monotone on [0,π/2]; exact half-turn sine special case. Every geometric contradiction strict by interval endpoints, no numerical equality judgment. No need to import the prior small-denominator enumeration; the only background results are exact chord, angular rank-one/unit hypothesis, adjacent-torsion core crosses nontorsion, equal ideal valuations, elementary Kronecker. The endpoint orders could still coincide; all-distinct non-prime-power torsion orders also remain unresolved. Full plane six-colorability untouched.
