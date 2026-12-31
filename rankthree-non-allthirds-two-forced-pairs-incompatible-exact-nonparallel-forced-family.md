# Complete one-sign-pair bound for the last triangle-free five-axis short-circuit class, with an exact realized nonparallel forced family

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

Author continuation, 31 December 2026 Beijing. This completes the **at-most-ONE actual forced sign-pair** theorem for every triangle-free actual relrank2 list of genuine distinct planar unit axes whose noncoloop rank is3. The previous dual-reviewed two-sign-pair bound left a real concern of two disjoint outside pair failures in balanced q1 and two-even settings. We now prove they cannot coexist, by a true two-endpoint-root/floor-jump rigidity argument. The only possible nonparallel forced family actually EXISTS and is explicitly classified. It has exact literal group basis, and its sole forced pair is the actual half-difference of two unit directions, not an arbitrary rational-saturated element. This is stronger than another finite threshold. It is NOT a proof of universal weak avoidance (the family is a counterexample), nor of required ambient χ existence/packing, general density5 W or the whole plane. Genuine equilateral triangles and noncoloop rank2 four-axis cores still separate.

## 1. Exact inherited structure, setting and main result

Let actual A be genuine distinct unoriented planar unit directions, actual H=<A> torsionfree and relation rank2. Central C=[1/3,2/3] mod1, weak L=[−1/3,1/3] closed, strict forced h means every true central-A character sends h into OPEN C°. Remove actual rational coloops using literal free direct-sum (any nonzero coefficient would give phase-variation width≥1/3 on closed C, impossible inside C°). Suppose remaining noncoloop rational rank3, hence five directions, triangle-free, and contains true three-support relation(s) NONE of whose actual three-axis lists has all-thirds character. The previous reviewed `rankthree-no-allthirds-short-circuits-projected-zero-column-exclusion-and-two-forced-sign-pairs.md` (B) gives exact structure when any forced h exists:

- No zero mod3 actual relation column. Unique ternary direction coloop w. Delete it, H0=<A0> for four old marks v_j rank3, true full-support sole primitive row a normalized by orientations so a_j≡1 mod3 for all j. Thus every three old directions Q-independent.
- Actual cyclic deletion index m=1, so H=H0 and actual w=3k, k∈H0. k not parallel to any individual old direction, but lies in at least one actual old pair span. At most two such bad pair spans, disjoint pairs; good pair projections available.
- At most one forced sign-pair parallel to k, with h=k/n up to sign for positive integer n.
- If any forced h Q-INDEPENDENT of k, then exactly two old marks lie in plane span_Q{k,h}, say v1,v2. At most one such candidate pair in whole core by exact row constraints. Put A_s=a3=a4=A_sum≠0, with a1+a2=−A_s. To avoid conflating list A and coefficient, below write A_s=B (integer nonzero), a1=a, a2=b. Then primitive row
      a v1 + b v2 + B v3 + B v4=0,  
      a+b=−B,  a≡b≡B≡1 mod3.
  The forced h∥_Q v1−v2. Define z=(v1−v2)/B; because gcd(a,B)=1 (primitive row), actual Bezout gives z∈H0 and literal free basis H0=Z v2⊕Z z⊕Z v3. Actual relations
      v1=v2+B z,   v4=v2−a z−v3.
  Actual k=c v2+d z for integers c,d, c≠0 (k not parallel z in present independent case), d≠0 and d−Bc≠0 (k not parallel v2/v1). h=r z, r>0 after negation, r integer, r|d, r|(d−Bc), 3∤r. These actual divisor statements come from true two-zero phase lifts, not rational-group saturation.

The lifting fact (B, independently reviewed) is used throughout: actual β:H0→T with at least two of v1,...,v4 zero lifts to true central χ0 on A0 with 3χ0=β. Each mark has central roots; because relation a actual unique, row syndrome 3-torsion, two zero-slot nonzero a residues give all possible F3 corrections via endpoint switches. True extension to H=w⊂H0 simply satisfies χ(w)=β(k) by w=3k. We will strengthen from existence to an exact description of the choice of z-root at two particular genuine β fibers, exploiting strict forced h.

**Theorem D.** If any such nonparallel forced h exists, necessarily
    (a,b,B)=(1,1,−2), r=1,
    m0=(v1+v2)/2=v3+v4∈H0,
    z=(v2−v1)/2, k=c m0, w=3c m0 with integer c≠0.
Conversely, whenever a genuine old rank3 core has this exact literal relation structure, z is forced central, and the complete forced set is precisely {z,−z}. In particular no parallel forced h coexists. Such genuine lists exist for every positive integer c (reverse w for negative). Consequently the previous two-sign-pair theorem improves to at most ONE on the whole literal H for the current residual.

Combining with already reviewed `rankthree-girth-four-unique-forced-sign-pair-and-qone-pair-bypass.md` for no ≤3-support and `rankone-non-equilateral-three-axis-universal-weak-lengthtwo-bound-and-allthirds-short-core-closure.md` for any non-equilateral all-thirds three-circuit gives at most one strict forced sign-pair for EVERY genuine triangle-free rank3 noncoloop rank-two relation core. For rank≥4 previous universal theorem still stronger. No conclusion for equilateral cases or rank2 noncoloop cores of four axes. The latter two genuinely separate. 

## 2. Exact unique root constraint on a real quotient killing v2,v3

Retain hypotheses for nonparallel forced h=r z as above. Because H0 true basis v2,z,v3, for arbitrary real t choose actual β_t with β_t(v2)=β_t(v3)=0 and β_t(z)=t mod1. Then β_t(v1)=B t, β_t(v4)=−a t, β_t(k)=d t. Whenever d t mod1∈C, there is at least one genuine lift χ0 central on all four old axes and w, because of the actual two zeros. For each actual real t with this central target, away from the discrete ordinary roots B t∈Z or a t∈Z, set:
    χ0(z)=(t+j)/3 mod1,  j∈F3;
    χ0(v2)=s/3, χ0(v3)=u/3 mod1, s,u∈{1,2}.
True relation/basis determines all other phases. Since B t and a t nonintegral, v1 and v4 each have unique central 3rd-root of corresponding β value. Specifically a real numerator θ divided by3 lies in central iff its floor is1 modulo3 when θ nonintegral. Thus the literal central constraints on v1 and v4, using a≡B≡1 mod3, are exactly
    floor(B t)+s+j ≡1 mod3,
    floor(−a t)+s−j−u ≡1 mod3.
Put f=floor(B t), g=floor(a t), and use floor(−a t)=−g−1 for these generic t. They determine
    s≡1−f−j,       u≡j−f−g−1  mod3.               (2.1)
So exactly two residues of j are forbidden (possibly the same), namely j1=1−f when s=0 and j2=f+g+1 when u=0. EVERY remaining j yields an actual central old phase by the literal H0 basis: choose these s,u endpoints and z root, all actual marks have prescribed central roots, and w phase d t central. No relation beyond true basis and given formulas. We do not assume any inadmissible lift.

Because r|d and d t∈C (avoids0), r t noninteger. With 3∤r, the condition that h=r z strictly central permits precisely one residue j, given by
    floor(r t)+r j≡1 mod3.                        (2.2)
Since EVERY actual valid lift must centralize h strictly, there must be exactly one valid j from (2.1). Thus j1,j2 distinct, and their remaining residue is
    j≡−j1−j2≡1−g mod3.
Combining with (2.2), we obtain necessary identity
    floor(r t)−r floor(a t)≡1−r mod3               (2.3)
for ALL real t with d t mod1∈C and B t, a t noninteger. This comparison is about actual available roots on an actual character family. It is not an assumption that a desired root can always be independently prescribed, nor a counting statement on artificial projected lattice. Endpoint t where a or B product integer will not be needed: use neighboring generic t and jumps.

## 3. Exact divisor and earliest-jump rigidity: r=|a|

First show a|d. If some real t0 has a t0∈Z and d t0 mod1∈C° (STRICT interior), choose a small interval around t0 entirely with d t mod1 in C°. Since r|d, r t0 cannot be integer (if so d t0 integer). Thus floor(r t) constant through that point for nearby t, whereas floor(a t) jumps with sign(a)≠0 at t0. Take generic t on either side arbitrarily close, avoiding discrete B or a product roots; (2.3) valid on both sides and jump −r sign(a) must vanish mod3. Contradiction since 3∤r. This rules out EVERY such integer-a root with d-image in C°. In particular the image of full root subgroup {t:a t=0 mod1} under multiplication by d cannot meet C°. This full cyclic image has order |a|/gcd(|a|,|d|), as actual arithmetic of roots. Which subgroup orders avoid strict central? Only 1 and3: order2 has half, even orders half, odd order≥5 nearest to half distance≤1/(2m)<1/6; order3 has only central endpoints. Since a≡1 mod3, 3∤a, its subgroup order cannot3. Thus order1, a|d. No need incorrectly demand avoiding closed C at singular root. 

Now floors floor(r t) and floor(a t) constant on EVERY open real grid cell (ell/|d|,(ell+1)/|d|), as r,a divide d in integers. Each such cell contains a NONEMPTY OPEN subinterval with d t mod1 in C°, even if d negative (C symmetric). Choose t there avoiding finite excluded roots B and a; identity (2.3) thus holds on whole grid cell since its two floors constant. True identity across adjacent cells, all real t off grid. Compare earliest positive jump t0=1/max(r,|a|). If r>|a|, only floor(r t) jumps there, by+1. Other floor constant. This is grid boundary because r|d; adjacent cell congruence would change by1, impossible. If |a|>r, only floor(a t) jumps (sign(a)), giving −r sign(a) nonzero mod3, also contradiction. Therefore r=|a|. Includes negative a exactly, no assumption signs of normalized actual row coefficients. This is a uniform arithmetic equality independent of actual coefficient magnitudes.

## 4. Second actual quotient killing v1,v3 forces r=|b|, hence primitive shape exactly (1,1,−2,−2)

The alternative literal basis v1,z,v3 is also integer-direct (since v2=v1−B z, unimodular substitution). Now v4=v1+b z−v3 by a+b=−B. Genuine β'_t kills v1,v3, assigns z phase t. Then β'_t(k)=(d−Bc)t, which is nonzero-speed coefficient d'=d−Bc≠0. Previously r|d' and 3∤r. True lift exists for every d't∈C via two zeros. Write χ0(v1)=s/3, χ0(v3)=u/3, χ0(z)=(t+j)/3. For B t,b t noninteger central v2 and v4 conditions are
    floor(−B t)+s−j≡1 mod3,
    floor(b t)+s+j−u≡1 mod3.
Put f=floor(B t), g'=floor(b t), so s≡j+f+2 and u≡2j+f+g'+1. Excluded j residues s=0: j1=−f−2≡1−f; u=0: j2=f+g'+1. As in §2 forced h unique j requires these distinct and remaining j≡1−g'. Thus
    floor(r t)−r floor(b t)≡1−r mod3.
Exactly same jump proof with d', b now gives b|d' (subgroup avoid C°, 3∤b) and r=|b|. All lifted phases are actual, both signs of d' allowed.

Then |a|=|b|=r, and normalized a,b≡1 mod3 preclude opposite signs (a=−b would make other residue2). Thus a=b, B=−2a. Primitive true single row gcd(a,b,B)=|a|=1, and a≡1 mod3 entails a=+1, not −1. Therefore
    (a1,a2,a3,a4)=(1,1,−2,−2),    r=1.
This gives exact integer shape, no other possibilities for nonparallel h forced. In particular its true physical line even specifies actual half difference z=(v2−v1)/2.

## 5. Actual unit geometry forces w along actual midpoint; explicit rephase destroys every possible parallel forced h

Define true actual m0=(v1+v2)/2=v3+v4 by the exact row just proved. It belongs literal H0 and m0=v2−z. Hence H0=Z m0⊕Z z⊕Z v3 actual basis. Recall z=(v2−v1)/2. Because v1=m0−z and v2=m0+z are actual unit vectors, their physical norms give
    m0·z=0,  |m0|²+|z|²=1.
Both m0,z nonzero since distinct unoriented v1,v2. Actual k=c v2+d z=c m0+(c+d)z, c≠0 integer. w=3k true unit, so |k|=1/3. Orthogonality gives
    1/9=c²|m0|²+(c+d)²|z|².
Thus |m0|≤1/(3|c|)≤1/3 and |z|≥sqrt(8/9)>1/3. The integer coefficient c+d cannot be nonzero or squared norm would exceed1/9. Therefore d=−c, k=c m0 and true w=3c m0. In particular |m0|=1/(3|c|); if desired actual z norm sqrt(1−1/(9c²)). This physical argument uses ordinary real vector norm plus ACTUAL integer coefficients c,d in proved basis. Rational saturation would not give the integer obstruction.

Suppose additionally some parallel forced h; prior exact B classification implies up to sign h=k/n for positive integer n. Since H0 actual basis and k=c m0, such h is actual only if n|c. Choose following legitimate true character by independent basis phases:
    χ(m0)=t=1/(6|c|), χ(z)=1/2,
    χ(v3)=(1+t)/2.
Then v1=m0−z, v2=m0+z both have phase 1/2+t modulo1 in CLOSED C (t≤1/6); v4=m0−v3 phase (1+t)/2 modulo1, same as v3 and both central. w=3c m0 phase sign(c)/2, i.e. 1/2 central. This is a genuine full central-A character. But h=k/n has phase (c/n)t=sgn(c)/(6n), weak. Any negative h also weak. Contradiction. Thus no possible parallel forced h coexists with nonparallel h; this closes the two-choice issue of previous note.

## 6. Converse exact forced property, actual family realized, complete sign-pair classification

In the exact genuine family v1=m0−z, v2=m0+z, v3+v4=m0, w=3c m0, actual c nonzero, all units, H0 true literal basis (m0,z,v3), we show z strictly forced. For ANY genuine central character, m0 phase is sum of two central phases (v3+v4), so belongs CLOSED weak L (C+C modulo1 exactly L). Suppose χ(z) also in L. Choose real signed reps M,Z∈[−1/3,1/3] for χ(m0),χ(z). v1,v2 central implies M−Z,M+Z modulo1 in C. These real numbers in [−2/3,2/3], hence |M±Z|≥1/3. But min(|M+Z|,|M−Z|)=||M|−|Z||≤1/3, with equality requiring one of |M|,|Z| equals1/3 and other0. So M is 0 or±1/3. Then χ(w)=3c M mod1=0, not central, contradiction. Thus χ(z) outside closed weak and hence strictly central. Same −z. All these inequalities include possible boundary phases, which are exactly dealt with; this is not merely a near0 statistical obstruction.

For the exact family complying with genuine rank3/triangle-free/no-all-thirds hypotheses, theorem B's actual forced line/divisor restriction and §§2–5 mean no other nonparallel sign-pair and no parallel forced sign-pair. Thus complete forced set EXACTLY {z,−z}. We may independently check existence of the special family with all intended hypotheses, not just an abstract phase pattern:
for every positive integer c set N=3c≥3,
    m0=(1/N,0),
    z=(0,sqrt(1−1/N²)),
    v1=m0−z, v2=m0+z,
    v3=m0/2+(0,sqrt(1−1/(4N²))),
    v4=m0/2−(0,sqrt(1−1/(4N²))),
    w=(1,0)=3c m0.
All five actual planar directions unit, distinct even as unoriented axes (all positive real coordinates, distinct imaginary signs/magnitudes, w real). Rational rank3: m0 nonzero real horizontal; two perpendicular nonzero heights sqrt(N²−1)/N and sqrt(4N²−1)/(2N) have irrational ratio. Indeed their ratio rational would imply sqrt((N²−1)(4N²−1)) rational and hence integer. Its square is 4N⁴−5N²+1, strictly between consecutive squares
    (2N²−2)² = 4N⁴−8N²+4
and (2N²−1)² = 4N⁴−4N²+1
for N≥3. Contradiction. Thus m0,z,v3 rationally independent. Actual group generated by five marks equals Z m0⊕Z z⊕Z v3, since m0=v3+v4, z=v2−m0 and all five expressed in basis. Exact actual relation rank2, primitive full lattice generated by rows
    v1+v2−2v3−2v4=0,
    w−3c(v3+v4)=0.
To verify these form actual full basis, eliminate w with coefficient1 and note true primitive unique old row and old rank3. Every mark lies in at least one true relation, no rational coloops. Every three of v1,v2,v3,v4 independent since sole full-support old row. A triple w plus two old can be dependent only when the projected pair onto V/Qm0 parallel (other direction w projects0): v1,v2 project ±z; v3,v4 project ±v3 modulo m0; the two lines independent. Thus exactly two true three-support circuits w,v1,v2 and w,v3,v4. Their primitive relations are w−3c(v3+v4)=0 and 2w−3c(v1+v2)=0 (second divide by gcd(2,3c) if necessary). Each has sole nonzero mod3 coefficient on w, no all-thirds, no equilateral triangle. Hence family actual fits present hypotheses and realizes strict forced ±z of physical size <1. Reverse w orientation for negative c if desired. This explicit counterexample to universal weak avoidance is compatible with every old theorem and does not constitute any non-W or plane obstruction. The physical pair uniqueness remains exact and useful even though universal avoidance fails.

## 7. Consequence for balanced q1 and exact remaining scopes

Now for ANY genuine actual rank-two relation list whose noncoloop rank is3 and no true equilateral triple, the three possibilities are: no three-support (previous at-most-one), at least one non-equilateral all-thirds triple (previous universal weak), or all three-support triples no all-thirds (this exact theorem). Thus full triangle-free r3 class at most ONE forced sign-pair on literal H_A. Rank≥4 physical previous theorem has no forced element; rank≤1 relation universal old theorem; true rank2 with r2 noncoloop FOUR axes and rank3 genuine equilateral exceptions not claimed. Extra true free coloops cannot cause forced h involving their coefficients. For h outside literal H_A, adding actual quotient char variations on larger actual G/H_A after some central phase extension makes h weak (nontrivial finite root coset or whole T cannot fit open C°), as previous. Thus field rational saturation not used, and any forced h needed for actual pair failure is in literal H_A.

For genuine relative q1 with actual ambient χ:G→F2 and central old zero set A as in former conditional gluing, if A relationrank2 and triangle-free rank≥3 core, all its at most one possible strict forced pair ±h blocks at most one real unordered UNORIENTED outside unit pair of equal positive oriented free frequencies. This is physical uniqueness: for nonzero fixed h of norm<2, two unit vectors differing by h obtained from two-circle intersection; the two ordered solutions have same unordered unoriented axes (global negate/swap), and norm≥2 blocks no distinct axes. Distinct absolute free frequencies can always center via primitive two-slot affine width≥1. The earlier old q1 parity-admissible leftover pair test thus works for ALL four-odd patterns including balanced 2+2 (at least two distinct admissible pairs), one-even via distinct-frequency already, and two-even under precise old zero-winding equal-even necessary structure (if χ on either even1 then leave even/odd; else both even0 and equal, odds same χ gives two choices, odds opposite χ difference outside actual H_A gives weak). The formerly possible two disjoint blocked pairs from the B two-sign-pair bound are now impossible in this triangle-free rank3 class. It is a conditional closure only for genuine existed ambient χ with the stated old zero class. It does not establish χ extension or binary/rational packing, or any ordinary-coloring converse, or unconditional density-five W, or whole-plane conclusion. Retain all old zero-winding/frequency hypotheses where those prior steps require them; new phase centralizing A and outside pair can be fully re-chosen and need not share old winding.

Independent rigorous review requested: actual uniqueness of valid j and true modulo3 floor identities on the two real two-zero quotient families; root-image avoids OPEN C (order3 exception handled by gcd) and earliest jump exact divisibility for signed coefficients; primitive normalized row forces (1,1,−2,−2); physical midpoint orthogonality/integer coefficient and explicit rephase of old full literal basis destroys parallel forced h; converse actual z strict and realized rank3 family exact actual three-support/relations. No finite computational search used as proof, no external publication.
