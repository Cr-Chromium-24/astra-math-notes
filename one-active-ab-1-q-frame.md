# A mixed pair of low primaries: the complementary pair at the four-site

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand argument; not peer reviewed.

## 1. Hypotheses, notation and results

Use exactly the fixed sample and assumptions 1–4 in [Two through double-outsider primaries](one-active-through-doubles.md). In particular the six opens are disjoint with dense union in the real plane, each avoiding distance one. Write Fᵢ for their closures, S(z) for the list of supported labels at z and Γ_z for the unit circle there. A robust pair at z admits nondegenerate compact common continua in every neighborhood; an active pair consists of two of the site's labels forming the exact list on an open arc of its unit circle. In the chosen component of the high graph (orders ≥4 joined at distance one), assume no five-sites, no changes of list between adjacent nonfull sites, no full–four–four triangles, and no dual four-site adjoining a full site. Full means order six, low means below four. Keep the indicated degree, witness, exact-three, supported-interface, active-pair deletion and other local hypotheses. In this argument we need no case conclusion of the linked note or any assumption of successful global preparation.

Use angles in degrees, e_t the unit vector of bearing t, juxtaposition for sets of labels. Put
     
       Y=0,       X=e₀,      Wⱼ=e_{60j},
       U=W₁,      V=W₅,      A=X+U,      B=X+V,      C=2X.
       
Assume Y,X are in the component, Y has four central labels P∪Q where P and Q are disjoint pairs and P is the only active pair there. X is full, with the two remaining labels k,m called outsiders; write F=km for their pair. The primaries U,V are low, with U having list kP and V containing both outsiders. Assume **k passes through U and m passes through V on Γ_X**, i.e. each is supported on a whole open arc containing that primary. Write

       xⱼ=X+e_{60j+t},      yⱼ=Y+e_{60j+t}

and use uⱼ,vⱼ similarly about U,V. Use slots also for their lists. Thus the x slots at zero are C,A,U,Y,V,B in that order.

**Claim 1.** The exact pair Q does not occur on open arcs of Γ_X arbitrarily close to Y.

**Claim 2.** Suppose at X some connected arm in k through X has a limiting secant ray with opposite strict projection signs on e₁₂₀ and e₂₄₀. Then V has exactly kmq for one member q of Q; k does not pass through V. Write Q=qg. There is a naming P=pl and a sign σ such that, for sufficiently small generic t with sign σ, the row of X is

               jg, mq, kp, lg, mq, ki          (P=ij).

The choice of i,j is not yet specified. For the opposite sign x₂=kl, x₃ contains p and at least one Q member, and x₄=F.

These are local reductions; no assertion of either passage or of the additional arm for a general mixed edge is made.

## 2. Elementary local rules

Use [dual four–six Part 1 §§1–2](dual-four-six-1-rules.md) for the contact and primary tests and conventions. In particular, use generic angular samples where all indicated lists are locally constant, a dense open condition; compulsory memberships extend by closure. A state is cofinal if it occurs on such samples arbitrarily close to the phase, on the specified side when indicated. Shrink to cofinal states, never presupposing finitely many switches. Neighboring slots in a row and corresponding slots on two unit-separated rows are disjoint, by transverse chords. A slot on Γ_X needs at least two letters; a slot on Γ_Y without outsiders is precisely P. A through-arc vetoes a transverse unit witness; its interior tangent directions exclude its hue in two small opposite punctured sectors at its circle center.

Distances from a point in Fᵢ to a connected subset of Fᵢ cannot strictly straddle one. Thus a true i ray (from a connected arm through a site) with positive, respectively negative, projection toward a unit witness confines the i support near the witness to the closed disk, respectively the exterior of the open disk, of the original site. At an interior activation radius, a true ray of one letter forces all limiting support directions of the other to have strictly opposite projection sign. Limits of true rays in a fixed hue at a fixed site are true rays by taking unions of the arms.

Use also the opposite-union rule: the two slots three apart on Γ_X leave at least two available letters for opposite tangent sectors at X, because one letter alone contradicts nonstraddling against its fixed witness by choosing opposite rays off the perpendicular. If only two letters remain and form an active pair, each sector is pure by local nonrobustness. When both share a witness, the choices there are opposite by comparison to that witness.

By the primary tests, U is a robust triple, meaning all three pairs are robust. Its circle is covered by Q and m. At X both links of k to P are active on exact intervals arbitrarily close to U, and F is active cofinally at V. Thus k has saturated active degree three at X, and no link to Q is active. The pair P at Y and all active pairs elsewhere are locally nonrobust, and robust graphs are connected.

## 3. Three transverse runs

The through k arc bars k at A,W₂. The pair P cannot be robust at W₂. Otherwise on Γ_{W₂} near U, absence of k would yield a ball using only P meeting this circle, impossible by the robust-edge test. Thus k would pass through U there against X. It follows that m passes through W₂ on Γ_Y, since any cofinal y₂ without m would give P there. Hence m is absent at W₃. Likewise m through V on Γ_X bars m at B,W₄.

The slots y₃,y₄ therefore use distinct states, one P and one carrying k. They cannot change sufficiently near zero, including at zero. Indeed a common change would give kP at both points, hence exactly kP since both lack m and a four-site would have Y's list. As in the low switch rule of dual four–six Part 1 §2, an end of a common P interval with k cofinal gives a robust triple; a triple subarc cofinal there suffices also. But its circle is covered by Q and m, impossible at the neighboring kP point. For the endpoint take a component of the interior of the closure of one of the two generic assignments; at an interior end the other assignment is cofinal. Since x₄=F cofinally by the double primary test, y₄=P cofinally and hence throughout. Thus y₃ carries k throughout, and V lacks both P labels by the through P arc at W₄.

Consequently x₄ can be F, hm or hkm for a possible third letter h∈Q. Also x₁ uses at most one P member. Indeed at low A the presence of both would violate the neighboring low triple comparison with U (an exact two-site there would have both through against U). At four A, since k is absent, U would be a single-outsider primary with shared active pair P, barring a robust P there.

## 4. Creating the two Q signs

For now suppose either the cofinal Q of Claim 1 or the additional k ray of Claim 2. In the first case the [two-sector rule](active-pair-deletion.md) gives such a ray: deleting Q at X isolates k, so one of the opposite tangent sectors at each such exact Q activation near Y has only k. In either case let σ=±1 normalize the k ray to positive, negative projection on e₁₂₀,e₂₄₀ respectively. Normalization multiplies **directions** at X and Y by σ, not the radii or the parameter t. Write Dᵢ for the normalized directions of the whole closed support at X.

The k activations toward U and V give, by the sign rule and passage of m at V,

           D_P ⊂ [210,390],       D_m ⊂ (150,330),

where D_P is the union. Here and below angles wrap. Thus on sign t=σ, y₀ on the arm at X of normalized direction 90 carries k (no m, no P), giving the true k ray 90. It follows that y₁=P and y₅ carries m.

At Y the P passage at W₄ leaves only Q in opposite punctured tangent sectors about 150,330. Hence by [binary projection, §4](full-six-edges-1-rules.md) all common Q continua sufficiently near X lie on Γ_Y. In a small punctured sector missing that circle and admitting only Q, no point can carry both by robust connectedness; thus the sector is pure.

Take such sectors at X in normalized directions slightly above 30: the P directions stop at 30, k is absent by the tangent gap from U, and m is absent. This gives a true limiting ray 30 of one letter q∈Q. For direction 150, if both outsiders pass through V take another such sector by the two gaps. Otherwise V is a robust triple Fh by the low full-rim shift (a further pair or a triple interval besides F), so its circle near X in normalized direction 150 requires the Q member other than h, since P is absent. Thus we have a true 150 ray. Its letter g differs from q by the opposite strict comparisons to Y.

At Y the q,g supports are accordingly on opposite closed sides of Γ_X, with q on the normalized left to first order, g on the right. The two sectors there therefore have pure q and g respectively about 150 and 330. Applying the comparison back to X gives

            D_q in the closed right semicircle, D_g in the closed left.

On sign σ this forces q on u₅ near X (Γ_U requires Q or m at direction 30) and g on v₁ (either the gaps or the robust triple as above). These facts did not require an activation of Q.

## 5. Mixed partners and the first half-row

Each d∈P occurs in an exact pair with a Q letter in x₃ cofinally at Y. Otherwise split F_d locally at Y by the sides of Γ_X, using as targets q and g according to their permitted sides. Here are details for closed pieces. Off Γ_X, at any nonsingleton in d its target must be present by robust connectedness and local nonrobustness of P. On Γ_X every point carrying d must carry some member of Q by the same facts and exclusion of singletons facing X. Assign it to each piece corresponding to its Q letters. If a point of the circle carries only q among Q, d cannot approach from the open g side: in a small half-ball on that side only P would be available, so a single P letter fills it by local nonrobustness. If d, the circle boundary has an interval in d and without g, forcing exact dq on generic arcs there, a contradiction. The same holds with the names exchanged. Thus the pieces are closed on a sufficiently small closed disk and can meet only where both targets occur. This is the forbidden supported-interface data for d at Y with its nonparallel witnesses U and X.

On sign σ, x₁ lacks k by passage at U, P by y₁ and g by v₁. Thus x₁=mq. The slots x₀,x₅ lack m,q by adjacency to x₁ or the q on u₅ and the m passage at V. They are disjoint pairs in kP+g, and x₀ lacks k by y₀. As kg is inactive, x₅=ki, x₀=jg with P=ij. This forces x₄=mq by adjacency: V=qkm loses k and is a robust triple whose circle is covered by P and g.

The slot v₂ near Y on sign σ has normalized direction 210, so g is absent. A fixed P member l fills the arm by local nonrobustness of P. Thus x₂=kp with P=lp, and x₃=lg by adjacency and the absence of generic P together there. Likewise u₄ at Y has g on this side, q on the opposite side by the Q coverage and the disk roles. Therefore x₄=F on the opposite side. The asserted first half-row follows, and the exact mixed pair containing p in x₃ must occur cofinally on the opposite side. The activated lg near Y gives D_l⊂[270,390]. On that opposite side v₁ at X is P-covered (normalized 330) and u₅ is g-or-m covered (normalized 210).

## 6. Proof of Claim 1: exclusion of cofinal Q

Assume Q is cofinal in x₃. Fix the notation of §§4–5, which applies by the two-sector argument.

On the opposite side (sign t=−σ) the x₄ slot is F. Then x₅ is central, and the x₁ slot at A can use m and at most one P letter as well as Q. It can never contain g. Indeed the union with x₄ would remove both outsiders and g, leaving only P+q at the normalized 150+t tangent, impossible by their direction bounds. Thus x₁ is one of

                   mq, md, dq, mdq      (d∈P).

The slot y₀ never uses k on sufficiently near opposite-side samples. To see this, X is isolated among full sites by the two true Q signs at a fixed activation. Any nearby point of Γ_Y carrying k punctured at X is therefore low: fours would have Y's list. At the end of an open k state the only two possible changes of kind would be to P or m. The former is impossible: for a common kP arc use robustness directly, for an end of a common P interval bordering an exterior k state use the low switch rule, both contradicting local absence of robust k links to P. In more detail, near a low point with kP but no m, if there are P intervals and arbitrarily close k-only-in-the-outsider-sense intervals, a maximal open P interval has an end with k cofinal within this low neighborhood. If k,m meet at an end without P cofinal, y₅ at the same parameter carries both by the compulsory opposite assignment (its neighborhood always requires an outsider). This violates the low adjacent double test. Here y₅ too is low nearby since V is low. Hence the open k state cannot end punctured nearby on that side; through k at X is impossible against U. Here for the k state use components of the interior of its closure, since any generic y₀ carrying k lacks m by y₅ and lacks the pair P by the activation obstruction.

We now take cofinal x₃=Q samples on this opposite side. By the two-sector rule for Q one tangent sector at X uses k; hence k cannot occur in x₀.

If m occurs in x₀ then y₀=P and P is robust at X. Also x₁=dq so x₀=mg by disjointness, with d∈P. The exact pair dq saturates q with g,m,d. Write P=dr; x₂ must be kr. The central slot x₅ misses g and cannot use P as an exact pair. Thus x₅ would use q. It cannot include d as well: then at the normalized 30+t tangent of x₂,x₅ nothing remains (k,r,d,q barred; m,g away). Therefore x₅=rq, contradicting saturation of q.

Consequently x₀ and x₅ are complementary exact central pairs. If x₀=P then x₁=mq is possible, but x₅=Q is impossible: at its activation q and g true rays 30,150 must have opposite projections on e_{300+t}, requiring t>0. Yet then on the 30+t tangent k is barred by x₂, q,g by x₅, and m,P by direction. If x₀=Q then x₁=md for a P letter d and x₅=P. This gives d the four active neighbors k,m,the other P member and its mandatory mixed partner. Thus we have two mixed pairs.

### First mixed order: x₀=dq, x₅=rg with P=dr

Necessarily x₁=mr and x₂=kd. The opposite union x₂∪x₅ leaves only mq in the tangent sectors. This is an active pair, so the sectors are pure and opposite by nonrobustness at X and the common V witness (choose the small sectors away from a perpendicular to XV). In particular m has a true normalized ray near 210+t, since q cannot be there. At the mr activation near 60 this requires all r directions to have nonnegative projection on e₆₀ in the limit. Thus D_r lies in [330,390] using also the e₁₂₀ bound. But the true q ray 30 at the dq activation toward C confines D_d to the closed left semicircle. This contradicts robustness of dr: r activates with k,m,g, leaving precisely d,q as its two robust neighbors.

### Second mixed order: x₀=dg, x₅=rq with P=dr

At the normalized 30+t tangent the only possible letter is d: k barred by x₂, r,q by x₅, and m,g by their directions. Thus x₂=kr, t<0 by the e₁₂₀ sign, and every such cofinal t gives d a true ray at 30+t.

Here r is fixed by taking a cofinal subfamily. It follows that d is absent in **all** sufficiently near x₂ samples with t<0. Indeed each such small negative t lies strictly between two of these true-ray parameters; the two d rays compare strictly oppositely on e_{120+t}. Thus throughout this side x₂=kr. Also q now activates with g,m,r, so x₁ cannot be dq. The first list in §6 and exclusion of r by x₂ therefore force m throughout this side; it already fills x₁ on the σ side. Hence C lacks m by the transverse chord from A.

The site B has k from the σ side and rq from the opposite side. It must be four: m is absent, and a low triple would share k,q with the adjacent V=qkm. Thus B adds d or g to krq. Its sole active pair is kq by the single-outsider primary V. Now C carries dg and is low (no m; the triangle with B,X). Of the two outsiders to B, m is missing at C, so C is the other single-outsider primary. It must contain kq, impossible with dg at a low point.

This eliminates both orders and proves Claim 1.

## 7. Completing Claim 2

Assume the extra ray. By Claim 1 each generic x₃ sufficiently near Y uses one P letter and at least one Q member. Thus x₂ is k with exactly the other P member.

In fact x₂ is kl throughout the opposite side. Otherwise take an interior change there in the P assignment, say at parameter s. The neighboring sites U_s=X+e_{120+s},Y_s=X+e_{180+s} contain kP and P plus a Q member respectively. U_s has exactly kP, and Y_s must be four, for adjacent low triples on Γ_X cannot share P. Hence Y_s has Y's list. In the rotated frame Y_sX the other primary V_s=X+e_{240+s} near V has F. The single primary U_s forces P to be the unique active pair of Y_s. Both passages at U_s,V_s persist locally; indeed F now passes through V_s since x₄=F throughout the opposite interval.

For sufficiently small s the original D_P,D_m exclusions about normalized upward persist about the rotated upward, giving a k arm on Γ_{Y_s} at X by the four-site central-only test. Thus §§2–5 apply after rotation, forcing a lost k passage at V_s, a contradiction.

Consequently x₃ has p throughout that side, x₂=kl. In particular both P letters have opposite true vertical arms at Y on Γ_X. This proves Claim 2.