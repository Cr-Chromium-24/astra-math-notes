# The all-high row closes at a one-sided interval

Working mathematical manuscript. Hand proof; not peer reviewed. Keep exactly the [setup and additional no-four assumption of Part 11](unequal-five-11-all-high-switches.md), in the same fixed sample. In particular, Y=0, X=e₀, U=e₆₀, L=e₁₂₀, Z=e₁₈₀, M=e₂₄₀, V=e₃₀₀, with X,U,L,M,V all of list C+k and Y of list C+h. We prove this row impossible.

## 1. The three possible nonsender records

Choose a letter a in C robust with h at Z, as given by [Part 7 §2](unequal-five-7-four-returns.md). Name the matching at Y as ad,rg. The same part gives a cross pair omitting a in each of the disjoint unions

                     G=R₁∪R₅,      H=R₂∪R₄.

Thus after naming r,g suitably we have dg in G and dr in H. In fact either dg belongs to R₁ and dr to R₂, or dg belongs to R₅ and dr to R₄. Indeed at most one of the four families can have no omission of a, and the omitting pair in each family is prescribed by its union.

By Part 11 §1 this activates both dr and ar at one of L,M, saturating r. By Part 7 §1, ar is active also at X. Both dg and dr are robust at Y.

Recall the offsets uⱼ=e_(60j+t), yⱼ=S(uⱼ). Whenever y₀ is a nonsender D at a sufficiently close generic offset, Part 11 §2 gives

             S(L+u₀)=S(M+u₀)=k+f,     S(Z+u₀)∩C={q},     {f,q}=C∖D.

Here D is a pair active at Y. It cannot be dg or dr by robustness at Y, nor ar since ar is active at X and thus locally nonrobust there. Moreover f cannot be r since kf activates at both L,M. And q cannot be a: the slot Z+u₀ could then use only a,h, impossible by the singleton and robust-pair tests at Z. These restrictions give the following table, one choice per D:

                    D       f       q
                    ad      g       r
                    rg      a       d
                    ag      d       r.

## 2. Constancy on nonsending intervals

Take a short open interval of offsets close to zero all of whose generic positions y₀ are nonsenders. Throughout it L+u₀ carries k by closure. Thus u₀ itself lacks k everywhere on this interval, by its transverse unit contact with this through-arc; the radius L is not parallel to the moving radius u₀. Also u₀ lacks h by proximity to X. Its list is therefore a subset of C and is low since Γ_Y admits no fours.

No two rows of the table have meeting relative closures in the interval. At a meeting offset s, put w=e_s. A meeting between ad and rg would require all four labels at w. A meeting between rg and ag would put ar together at a low point near X, impossible by the [prepared triple rule, corollary](prepared-triple-rule.md).

For a meeting between ad and ag the list of w is adg. Both L+w and M+w contain d,g by the table. At least one of them must be high: dg is active at U or V by its membership in G, so the same low-list prohibition applies at the corresponding translate near U or V. This translate has C+k by its proximity and the no-four assumption on Γ_L or Γ_M. Each letter of adg at w now has a transverse witness against passage on Γ_Y. Omitting each letter in turn on this circle forces all three exact pairs against Y, giving an impossible active triangle at Y by [Part 1 §2](unequal-five-1-axial.md).

The relative closures cover the interval by density, so the record is fixed by connectedness.

## 3. An endpoint with two different arms in the same pair

Fix first a sufficiently small generic **negative** offset t₀ with a visit to R₁ on Γ_U near Y. This exists by [Part 6 §1](unequal-five-6-synchronization.md), since this is the side pointing toward Z. If the return pair is A, the slot

                               X+e_(240+t₀)

has exact list A* by Part 7 §1. Choose −5°<t₀<0. The same slot translated by w−X for w near X has list contained in A*, and thus equal to A* if w has list C+k, by the singleton test.

Within a sufficiently small positive window take the lower end s of an open nonsending interval maximal for the property of §2. More explicitly, take a component of the interior of the closure of the generic nonsending offsets in this window. Generic senders and nonsenders both occur arbitrarily close to zero from above by Part 11 §2, and the statuses are locally constant on generic sets. Thus such a component exists, s>0, and generic senders are cofinal from below at s. Take the window small enough for the preceding fixed slot comparison and for 0<s<5°. At this switch

                     w=e_s,       N=L+w,       T=M+w

all have list C+k by Part 11 §§3–4.

Let D,f,q be the record fixed on the interval. On the positive side, by closedness, D has true arms at w on Γ_Y, k and f have true arms at N on Γ_L, and q has a true arm at Z+w on Γ_Z, all with direction Jw of bearing 90+s. The arms at N point strictly away from w since (Jw)·L>0. The arm at Z+w also points strictly away from w since (Jw)·Z=sin s>0.

By nonstraddling, near w the k,f supports are outside the open disk of N, and q is outside the open disk of Z+w. But Γ_T at w has a short arm of initial direction 150°, since w−T=U. This direction projects strictly positively on both L and Z. Thus this arm enters both open disks and misses k,f,q. Near w only D remains. Both of its members are compulsory since T contains both. They have true arms through w in direction 150°.

Now D meets A*: otherwise D=A, impossible since D is active and A robust at Y. For a common letter we have a unit witness at w+e_(240+t₀) by the fixed slot comparison. The two arms through w in this letter give opposite strict comparisons to this witness. The direction 150° projects positively onto the radius of bearing 240+t₀, while 90+s projects negatively. This contradicts nonstraddling.

This rules out the all-high ordinary row under the stated extra absence of fours on Γ_L and Γ_M. If one of those circles instead has a four, it already gives a four–five edge in the original component. No new sample or extension of the activated-pair hypotheses is used.
