# Repeated low singles: the last antipode

Use [Part 26](one-active-aa-26-retained.md) and [Part 27](one-active-aa-27-same-list.md), and all their fixed hypotheses. With m not passing through X on Γ_Y, the only remaining case is

              P=ph,    K=kph,    S(C)=khQ,    d=p.

We use three facts of the earlier reduction: X,A,B are full; all K edges and Q are active at X; the omission α=β=h cannot occur, so x₃ never contains h at sufficiently small generic parameters. We will show that the equal omission k is now compulsory at some parameters, and that the retained-letter endpoint proof applies to k.

## 1. Three links to Q

No generic x₀ can contain both Q letters. Otherwise both shoulders must be m with a K member and hence km, so x₂=x₄=P. A km shoulder opposite P would give the two Q disk roles at Y, requiring mixed activations near Y with **both** members of P, as in the second test of Part 27 before §1. This contradicts the exclusion of h at x₃.

Each of k,h must be omitted separately cofinally at x₀ since full A is a transverse witness at C. By the preceding paragraph, each omission gives an exact pair of the other K member with one Q member.

We claim that p likewise activates with a Q member at X, on arcs accumulating at Y. If not, Q passes through Y on Γ_X: x₃ needs two letters among p and Q and never has an exact mixed pair sufficiently near Y. Thus two opposite punctured sectors at X about the vertical directions miss Q.

Near X the circle Γ_Y is covered by k,m by [Part 10](one-active-aa-10-fixed-shoulder.md). And Γ_C is covered there by p,m: in [the column test of Part 21 §1](one-active-aa-21-low-column.md) the two full slots x₃,a₃ are disjoint and each needs at least two letters, none m. This leaves at most one letter of S(C) for c₃ so an outsider is compulsory.

Take genuine m points z tending to A. Their unit circles miss m and do not contain X. Consider the short arc on Γ_z joining its intersections near X with Γ_Y and Γ_C. It stays in the indicated vertical sectors for all sufficiently near z. Indeed parametrize both fixed circles by signed arclength from X with upward tangent; at arclength zero the squared distance to z minus one has the same nonzero value E on both, with derivatives tending to −√3. The intersections exist by transversality and both displacements are (E/√3) times the upward unit vector plus an error of size o(|E|). They are distinct since the two fixed circles meet only at X, and the short joining arc has diameter o(|E|).

Thus this joining arc uses only K letters. All K pairs are locally nonrobust at X, so connectedness of the robust graph at each point forces singleton lists; connectedness of the arc makes them constant. But at its Γ_Y end k is compulsory and at its Γ_C end p is compulsory. This contradiction proves the claim.

## 2. The forced equal omission

Each K member now has a unique active partner in Q outside its two K neighbors. These three partners use both Q letters since Q itself is active and the maximum active degree is three. There can be **no active link of m**. Indeed only the less used Q letter could activate with m. Deleting it together with m leaves the two K members using the more frequent Q letter isolated separately in the remaining robust graph, with two more vertices present. This contradicts [active-pair deletion](active-pair-deletion.md).

Take cofinal samples with k in y₀, which exist by m nonpassage. At them y₁=y₅=P, hence x₁,x₅ omit P. Also x₀ must be hν with ν∈Q, by the k exclusion there and §1. Write Q=λν. Both shoulders therefore use only k,m,λ. Each needs k since mλ is not active. This forces α=β=k, so the shoulders are both exact pairs by the opposite bound with x₂=x₄=P. Thus both are kλ.

## 3. Applying the retained-letter endpoint argument

Take a maximal interval of this equal omission containing one of the indicated samples. Both shoulders stay kλ on that interval by [Part 24 §2](one-active-aa-24-equal-gates.md), so x₀=hν throughout. There is an interior end since both omissions take other values cofinally at zero.

Apply [Part 26 §3](one-active-aa-26-retained.md) from the displayed four-edge graph onward with its retained letter p replaced by k, its d by our p, and h unchanged. To make the scope precise:

* The induced active graph at X on S(C)=khQ has exactly kh,kλ,hν,Q. It has no triangle. We need that km cannot be active, already proved in §2. In fact it is robust since k has three active neighbors and requires two robust neighbors.
* At an end with A_s full, C_s is therefore four, and B_s full would give the same two translated hν arms at C_s. A low B_s must be a single kλ with outsider p, since outsider m would activate km. But V_s contains h,p, so either shares two letters with this low B_s or has a through hp pair against it. Reflect for B_s full.
* With both shoulders low, the end is nonzero. As in that proof, both omissions must change and the two shoulder lists are then kQ and kλm in some order. The two opposite gates hp prohibit equal triples by comparison to A or B. Distinct primaries force C_s low, where the retained hν and the change to Q at one shoulder contradict the adjacent low rule.

Thus the same endpoint obstruction applies; it does not require k to be in P or any k activation near Y. This excludes the last case.

**Conclusion.** In the [fixed sample and setup of Part 1](one-active-aa-1-partners.md), at a four–full edge with two low primaries both equal to kP, the other outsider m must pass through the full endpoint on the four-site's unit circle. This conclusion concerns the given edge. Selecting another edge with a missing passage, and cases with one or more full primaries, are separate questions.