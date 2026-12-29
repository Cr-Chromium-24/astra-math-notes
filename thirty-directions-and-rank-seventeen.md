# Thirty actual unoriented planar unit directions are GOOD; actual relation rank seventeen is six-colourable

Author manuscript, 29 December 2026. This develops the already independently double-reviewed corrected independently skewed two-half wave palette. The new continuous six-height domain has a complete exact author replay, with a stronger pairwise L/U conflict certificate, not a sampled-grid assertion. The final theorem and complete standalone certificate passed two independent mathematical and computational reviews. AI-assisted research by GPT-6.2 Astra Ultra; not peer reviewed. No unrestricted plane six-colour solution is claimed.

**Theorem.** Every finite menu of at most 30 distinct unoriented actual planar unit directions is GOOD in the prior two-independent-safe-loops torus-palette sense, and is ordinarily six-colourable on all direction-group cosets. Every finite actual planar unit-direction menu of integer relation rank s≤17 is GOOD, with no restriction on its total number of directions. Consequently any finite non-six-colourable planar unit-distance graph must have at least 31 distinct unoriented actual edge directions and at least 18 independent actual integer relations among those oriented unit vectors.

## 0. Exact inputs, files and scope

The geometric palette used here is ONLY the corrected common-amplitude independent-skew v2 manuscript, independent-skew-two-half-wave-palette.md, with its double-audited necessary additional upper middle amplitude G(s)≤A in the sufficient test and exact sorted cross-cutoff guard. Its accompanying 28-direction theorem and corrected verifier were independently Cold2-reviewed. The present proof does NOT use the proposed separate endpoint amplitudes geometry unpublished separate-amplitude proposal. That is a distinct author-level geometric strengthening awaiting independent review. In particular, here both completed half profiles have common A',M' endpoints and the cross-sign middle upper cap is always enforced, even at cutoff equality.

Other public mathematical inputs are the earlier geometric sign-independent symmetric criterion and strict nested obstruction derivation (signed-variable-height-wave-palette.md §5), and the previous hereditary density-three theorem at public commit 2b6792c (hereditary-density-three-proof-index.md, density-three-complete-ternary-list-dispatch.md and its proof index). The latter is used ONLY for the relation-rank inference; it inherits the previously explicitly cited Wang–Xue flatness input. The direct 30-direction proof below does not need Wang–Xue. GOOD means a homomorphism from the actual direction-generated subgroup to a two-dimensional torus with a finite six-colour palette, all given actual shifts safe off null colour-point seams, and two independent continuous safe closed loops. Generic common phase translation gives an ordinary colouring on each countable subgroup coset. This is sufficient, not equivalent to ordinary six-colourability.

Complete verifier: verify-signed-wave-six-heights-30.js (standalone exact source). Actual deterministic segmented author execution sources verify-skew-30-relative-historical-batch.js and verify-skew-30-relative-fine-historical-batch.js; skew-30-exact-run-manifest.json records the precise staging and final result. The standalone source is compiled/syntax-checked and is deterministically equivalent to the executed segmented tree, as established in §8. Independent complete replay of the standalone source or a separate verifier is requested. We make no claim to have separately rerun that standalone source end-to-end as author. The actual segmented execution reached zero unresolved frontier. Earlier exploratory incomplete attempts are not used as evidence.

## 1. Strict rotation averaging at the smaller window

Set Bmax=29/50=0.580 and permit b in [1/2,29/50]. For uniformly rotated axes modulo π, each unoriented actual unit axis has absolute vertical height |sin θ|. The probability that its height falls in the OPEN window (1/4,29/50) is 2Δ/π, with
    Δ=arcsin(29/50)−arcsin(1/4).
We show Δ<7π/60 by entirely rigorous rational comparisons. Both angles and Δ lie strictly between 0 and π/2. Since
    sin Δ = (29 sqrt(15) − sqrt(1659))/200,
and 3873²=15,000,129>15·1000², 4073²=16,589,329<1659·100², we obtain
    sin Δ < (29·3873/1000 − 4073/100)/200 = 71587/200000.
On the other hand 157/50<π<22/7 gives
    1099/3000 < x=7π/60 < 11/30.
By the elementary Taylor lower bound sin x≥x−x³/6 for 0<x<π/2,
    sin(7π/60) > 1099/3000 − (11/30)³/6
                = 58015/162000 = 11603/32400
                > 71587/200000.
For the last inequality, compare cross products 11603·200000=2320600000 and 71587·32400=2319418800. Strict monotonicity of sine proves Δ<7π/60. Thus for N≤30 nonempty menu the expected count of actual directions in the OPEN window is 2NΔ/π<7. Some real orientation has at most six such heights. N=0 is vacuous. Independence of axes is not assumed. Any actual height outside the open window is already covered by the low/high default caps in §2, even at endpoints. Fewer than six relevant heights may be padded by copies of 1/4, under either sign, because they are always low and duplicate the low default.

The task is therefore the complete continuous lemma on all sorted real six-lists
    1/4 ≤ t1 ≤ ... ≤ t6 ≤ 29/50
and every possible actual vertical sign on each index. The smaller Bmax is important: it enables a 30-direction rather than a 28-direction result while still using six relevant heights. It makes the width constraints more restrictive, so one must actually prove the new continuous domain and reduced b-range; the prior 28 theorem by itself does not imply it.

## 2. Actual amended physical skew palette and cap repair

Let a in [1/4,b−1/4], k_+=a, k_−=b−a, τ_ε=b+k_ε, G(s)=sqrt(1−s²). Orient each actual unit direction to horizontal coordinate G(s)≥0 and signed vertical component εs. Call s low if s≤k_ε, high if s≥b, middle otherwise. Define
    A=G(max({1/4} union all actual low heights)),
    B=G(min({Bmax} union all actual high heights)).
Since k_ε≥1/4 and b≤Bmax, directions at height≤1/4 or≥Bmax impose no stronger cap than the defaults. In particular every actual middle direction is in the counted open window.

The corrected v2 physical criterion is: there is W such that
    2B≤W≤2A;
    B≤G(s)≤A and B+G(s)≤W≤A+G(s) for each actual middle;
    W≥G(s)+G(u) for same-sign middle pairs s+u>τ_ε;
    W≤G(s)+G(u) for same-sign middle pairs s+u<τ_ε.
No pair bound at equality, and duplicate/diagonal pairs included. B≤G(s) automatically holds for all middles. The upper cap G(s)≤A is essential for unequal signed low cutoffs; the earlier v1 omitted it and is not used.

For clarity the geometry input is recalled: A'=min(A,W−B), M'=max(W−A,B)=W−A' give B≤M'≤A'≤A, and the repaired conditions ensure actual G(s) and W−G(s) both in [M',A']. Each sign completed nonincreasing polygonal half on [k_ε,b] has endpoints A',M' and middle data (s,G(s)),(τ_ε−s,W−G(s)); ordered-ordinate consistency is exactly the strict sum pair test and reflection reverses both coordinates. Equal-abscissa data lie on completed vertical segments. Use the positive half on actual row z in (a,b), reflected negative on z in (0,a), with common endpoint values. The actual B row offset is a, column shift τ_+=b+a, period3b in height. Colours A and B species, each row label mod3. The established four same/next-column A/B cases and local negative reflection give strict off-seam conflicts impossible; low at k_ε and high at b are handled by exact vertical exclusions. The two completed graphs are safe even for their non-unit shifts and endpoints, and the safe rectangle [−M',M']×[b,2b] connects both loops. Normalized period λ1=(1,(b+a)/(3b)),λ2=(0,1), winding vectors λ1−λ2 and λ1. Thus an actual GOOD palette, not an abstract scalar colouring. These are precisely the v2 geometric conditions, unchanged in the new proof. We do not invoke the separate-amplitude candidate.

Global sign reversal and replacing a by b−a exchanges k_+,k_− and τ values, preserving the entire scalar criterion including common amplitudes. Thus only 32 masks with the last of the six bits fixed zero need checking; their complements follow. Equal-height indices may have arbitrary signs and ordering among ties. In verifier bit1 uses cutoff a, bit0 b−a.

## 3. Symmetric shortcut: strict nested OPEN obstruction

When a=b/2 the low cutoffs coincide, so the corrected common upper middle cap holds automatically. Ignore signs, imposing both middle pair conditions on all middle pairs, which only strengthens a sufficient test. Adjoin sorted default endpoints t0=1/4,t7=Bmax=29/50. The lower W terms are exactly equivalent to
    L_{ij}=G(t_i)+G(t_j) for i≤j with t_i>b/2 and t_i+t_j>3b/2,
and upper terms
    U_{kl}=G(t_k)+G(t_l) for k≤l with t_l<b and t_k+t_l<3b/2.
High-high and high-middle give the B and B+middle caps; low-low and low-middle give A and A+middle caps; mixed low/high excluded by membership. Same-index terms included, defaults ensure nonempty lower and upper menus. Exact endpoints low/high have their own caps, not middle membership. If all L≤all U there exists W and the amended geometry applies.

For any actual active L/U pair, the lower height sum strictly exceeds upper sum. If the lower G-sum were strictly greater than the upper G-sum, the lower sorted height pair would have to lie strictly inside the upper sorted pair. Here is the general elementary lemma used again later:

**Nesting lemma.** If 0≤u≤v<1, 0≤x≤y<1, u+v≥x+y and G(u)+G(v)>G(x)+G(y), then x<u≤v<y.
Proof: when both lower coordinates ≥ corresponding upper coordinates, G decreases and no strict greater sum. When both lower coordinates ≤ upper, larger/equal total forces equality coordinatewise. When u≤x and v≥y, reduce v to v'=x+y−u≥y with v'≤v. By decreasing G the original G-sum≤G(u)+G(v'). For fixed total x+y the pair (u,v') is at least as spread as (x,y); concavity and symmetry imply G(u)+G(v')≤G(x)+G(y). (E.g. the concave symmetric function z↦G(z)+G(x+y−z) is nondecreasing up to the central point.) Thus none of those placements obstructs; remaining strictly nested placement necessary. Equal outer endpoints excluded by the coordinatewise cases or sum comparison. All heights here <1, G strictly decreasing on positive range and concave. The conclusion is necessary, not sufficient for radical violation.

This proves any symmetric strict radical conflict is from indices k<i≤j<l. The obstruction b-interval for genuine G(t_i)+G(t_j)>G(t_k)+G(t_l) is OPEN:
    (max(t_l,2(t_k+t_l)/3), min(2t_i,2(t_i+t_j)/3)).
On eight indices there are 126 nested patterns; l=7 cannot be strictly U-active when b≤Bmax=t7; 70 remain. All other patterns including nested equal-height coincidences and diagonal lower pairs retained.

Given closed ordered slot bounds L_i,H_i, overestimate every possible obstruction in common 3D b-scale by the OPEN
   (max(3L_l,2(L_k+L_l)), min(6H_i,2(H_i+H_j))).
Discard a pattern if ceil radical sum at inner lower endpoints≤floor radical sum at outer upper endpoints (strict comparison impossible). Also discard empty intervals or intervals not intersecting the CLOSED target [3D/2,3D·29/50]; equality endpoints do not intersect an open interval. Each actual obstruction is a subset of this enlarged interval. Scan forward in ascending lower endpoints from e=3D/2; if next lower≥e then this e is uncovered; otherwise update e=max(e,upper). Closed target covered only if reach strictly exceeds upper target. Thus any uncovered point certifies common b for all actual lists in that box, and for all masks. A union that potentially covers is not a proof of actual failure; try fixed candidates and/or refine.

For strengthened symmetric fixed-b test and pairwise skew enclosures both use §4 joint extrema. Five default symmetric b candidates are endpoints, midpoint and quarter-points. A sixth may be proposed by approximate centre-list obstruction gap, rounded to an even integer D-scale b. Candidate range and evenness are checked before exact acceptance. At a candidate b, only retained patterns whose enlarged OPEN interval strictly contains 3b could obstruct. In L inner pair truncate both intervals from below at b/2, impose relaxed sum≥3b/2; U outer pair truncate both above b and impose relaxed sum≤3b/2. Use exact joint extrema from §4: if possible L maximum upper bound≤U minimum lower bound, impossible conflict. Infeasible rectangles/slices mean activation impossible. If every potential pattern excluded, fixed b certifies all lists, otherwise no assertion of failure. Dropping sorted and diagonal equality conditions creates a conservative superset, so all actual realizations remain covered.

## 4. Exact radical joint extrema in every signed test

For x∈[l,h], y∈[p,q] and a possible L activation x+y>τ, relax to closed sum≥τ. Empty actual branch skipped if h+q≤τ (strict activation). For a feasible relaxed rectangle take S=max(τ,l+p)≤h+q. Because G decreases, any larger sum may be reduced to S within rectangle coordinates, possibly increasing G sum. The maximum G(x)+G(y) occurs on x+y=S. The feasible x interval is
    [max(l,S−q), min(h,S−p)].
The function G(x)+G(S−x) is concave symmetric, maximum nearest S/2 (clamp). Evaluate upper bound via two exact radical CEILINGS at that coordinate. For U activation x+y<τ, skip if l+p≥τ; otherwise use relaxation sum≤τ, largest feasible sum S=min(τ,h+q) by monotone G, same feasible x interval, and concavity gives minimum at one of its endpoints. Evaluate both sums of exact radical FLOORS and take minimum. These bounds remain valid for any pair of independent variables from their closed intervals, including original same-index diagonal pairs after dropping x=y, and any actual order restrictions. Relaxing strict membership and sum inequalities never removes any actual values, so only makes certification harder. This is an exact extremum computation, not numerical optimization.

Use D=1000·2^36. Endpoint heights q are stored as q/D; all b,a,τ and endpoints are integer at scale D. Common radical scale 2D permits half-integer equalization x=S/2. For doubled coordinate X=2Dt return floor/ceil of sqrt((2D)^2−X²) via exact BigInt integer square root; floor oracle checks its defining two square inequalities. Ordinary endpoints use X=2q. For L clamped doubled coordinate X=min(2x_H,max(2x_L,S)) while S,x_L,x_H stored on D scale, second doubled coordinate 2S−X. U endpoint sums are evaluated at integral D-scale endpoints. All exact radical inequalities compared in common scale 2D. No floating radical used for proof acceptance.

## 5. The corrected signed amplitude guard and old stronger common-width check

At fixed b,a and fixed actual mask, potential middle i exists only H_i>k_i and L_i<b, conservative closed interval m_i=max(L_i,k_i), h_i=min(H_i,b). A possible low j exists if L_j≤k_j, and its maximal possible low height is min(H_j,k_j). The real geometric cap G(actual middle)≤A is equivalent to every actual middle height ≥ every actual low height (and low default, which is automatic). For an actual middle i and actual low j:
- j<i: actual sorted order gives t_j≤t_i. j=i: mutually exclusive actual categories, impossible.
- j>i with k_j≤k_i: t_j≤k_j≤k_i<t_i.
- j>i with k_j>k_i and L_j≤k_j: require min(H_j,k_j)≤max(L_i,k_i).
This last non-strict comparison implies the cap in all such realizations, with equality harmless. Refuse parameter when guard fails; never infer an actual counterexample. It is exactly the corrected v2 sorted guard. It is checked BEFORE either common-width or new pairwise test. Defaults satisfy cap since 1/4 below every middle. Thus every actual low≤middle≤high in any certified mask candidate; high comparison follows common b. This ordering is needed later, not replaced by an unjustified same-sign cutoff assumption.

For conservative common-width test bound A below by min of floor G(min(H_i,k_i)) over each possible low and default G(1/4); bound B above by max of ceil G(max(L_i,b)) over each possible high H_i≥b and default G(Bmax). For each possible middle, ceil at m_i upper bounds G and floor at h_i lower bounds it. Enforce W lower bound 2B_U, every B_U+ceil G(m_i), all sign-specific L upper maximum bounds; W upper bound 2A_L, every A_L+floor G(h_i), all sign-specific U lower minimum bounds. The last are §4 joint extrema on the potential middle intervals using τ=b+k of that sign, only for same-sign pairs, including diagonal. A nonempty width interval proves a COMMON W for every actual realization in entire box/mask. This is the old (stronger-than-necessary) test. If common width fails, do not reject immediately; use the following new exact pairwise term method, which can establish existence of W depending on the actual list. No actual palette requirement demands the same W for every list in a verification box, only the same parameter witness b,a plus existence of W for each.

## 6. New rigorous pairwise lower/upper term certificate (main computational improvement)

Consider one fixed b,a,mask and box whose repaired guard passed. Index defaults t0=1/4 (always low), t7=Bmax (always high). Define three mutually exclusive ACTUAL statuses L (low, ≤k_i), M (middle, k_i<s<b), H (high, ≥b), where actual membership at equality is unambiguous. Potential low/high/middle intervals are closed enclosures of these statuses:
    low: [L_i,min(H_i,k_i)] if L_i≤k_i;
    high: [max(L_i,b),H_i] if H_i≥b;
    middle: [max(L_i,k_i),min(H_i,b)] if H_i>k_i,L_i<b.
For defaults use their fixed heights. Multiple statuses may be possible in the same box, but NEVER simultaneously actual for one coordinate. All terms below carry both their actual coordinate indices and necessary statuses. Each term is a sum of two G values, with repetitions permitted.

**Expand all potential L/U terms.**
For EACH actual list, B=max_{actual high indices including default} G(t_j) and A=min_{actual low indices including default} G(t_j). Therefore the exact lower width requirements are the following actual active terms, and upper requirements similarly:
- Lower: 2G(t_h) for each actual high h, from 2B; G(t_h)+G(t_m) for each actual high h and actual middle m, from B+G(t_m).
- Upper: 2G(t_l) for each actual low l, from 2A; G(t_l)+G(t_m) for each actual low l and actual middle m, from A+G(t_m).
- Lower middle-middle: each same-sign actual middle pair i≤j with t_i+t_j>τ_ε.
- Upper middle-middle: each same-sign actual middle pair i≤j with t_i+t_j<τ_ε.
No cross-sign pair requirement and no branch at pair sum equality. Guard already gives standalone middle G(s)∈[B,A]. Because min/max distribution over actual high/low sets, the expansions are exactly equivalent to the amended W inequalities (per actual list). E.g. W≥max_h(G(t_h)+G(t_m)) iff W≥each such term, and upper min similarly. Nonempty lower and upper sets guaranteed by defaults. Consequently W exists for that actual list iff EVERY ACTUAL lower term≤EVERY ACTUAL upper term.

Create conservative POTENTIAL lower and upper term sets by all eligible potential status pairs, no actual status assumed. Skip same index simultaneously as high and middle or low and middle (cannot coexist); diagonal same status allowed. For same-sign potential middle pairs, use actual possibly active strict branch and §4 enclosures. Every actual active term appears among these potential terms. Each lower term P stores integer upper bound P.val on its G-sum and lower bound P.smin on its height sum (both valid IF actually active). Each upper Q stores integer lower bound Q.val on G-sum and upper bound Q.smax on height sum. For base cap terms upper/lower radical sums at respective endpoints suffice; height sum bound is sum of lower/upper endpoints. For potential middle L use §4 joint maximum upper and smin=max(τ,l+p). For potential middle U use §4 joint minimum lower and smax=min(τ,h+q). Include all diagonal terms; if §4 slice infeasible no actual activation so omit. Sort the two coordinates within a term by ACTUAL global index, including default indices. Sorting does not change its value or sum.

**Pairwise elimination, exact necessity.** For a potential lower term P with endpoint descriptors u,v and potential upper term Q with x,y (each descriptor has actual index, necessary status, and conservative height interval), it suffices to prove that if BOTH are actually active then their lower G-sum≤upper G-sum. The following checks are independently sound; passing any one eliminates that pair's possible strict conflict. All comparisons use true actual coactivation implications, never require potential statuses all to be simultaneously realizable.

(i) With the exact radical bounds, if P.val≤Q.val, impossible strict radical violation.

(ii) If an actual index shared by the terms is required to belong to DIFFERENT statuses on the two sides, coactivation impossible: statuses L/M/H are disjoint even at all equality thresholds. Check all four endpoint index combinations. This applies also to repeated indices inside a diagonal term and to defaults.

(iii) A descriptor u has actual height≥descriptor x under coactivation whenever at least one holds: u.index≥x.index (actual global sorted list); u.status>x.status in ordering low<mid<high (actual low≤middle≤high from corrected guard and common high threshold); or u.intervalLower≥x.intervalUpper (exact interval comparison). Call this relation ge(u,x). It does not assert a fictitious strict separation when two heights tie. If either endpoint permutation matches both lower descriptors to upper descriptors with ge (u≥x,v≥y OR u≥y,v≥x), then decreasing G gives lower G-sum≤upper G-sum. All compared statuses are actual conditional status labels; earlier-low/later-high ambiguities only restrict the set of joint actual lists, not these implications. In particular the status-order test MUST follow the repaired amplitude guard, as the code does.

(iv) If P.smin≥Q.smax then under actual coactivation lower height sum≥upper height sum. The general nesting lemma §3 then says strict radical conflict can occur only if lower pair strictly inner in height. Since actual coordinates are globally sorted, strict inner placement requires STRICTLY nested indices x.index<u.index≤v.index<y.index. If the index condition fails, no strict radical conflict. This check uses actual total-sum ordering, established by necessary conditional enclosures, and concavity. It does not require the two terms to be of same sign; when their sum thresholds differ, we apply it only if the exact smin/smax comparison proves the needed ordering. Diagonal, shared coordinate equality, equal-height distinct index cases are covered because strict inner placement is necessary, and equal index cannot imply strict inner height.

(v) Shared ACTUAL coordinate cancellation. If u.index=x.index, the corresponding radical values in the actual terms coincide exactly, regardless of what interval enclosures were used separately. (Status conflict already handled.) Cancel that one occurrence. If ceil G(v.intervalLower)≤floor G(y.intervalUpper), remaining actual lower radical≤upper, proving pair. Similarly for u.index=y.index, v.index=x.index and v.index=y.index, compare respective residual endpoint descriptors. This cancellation uses equality of actual index, NOT merely overlapping boxes, numerical proximity, or same sign. With diagonal repeated index cancel just one matched occurrence; the remaining radicals still represented correctly. Even if both coordinates coincide, cancellation valid (and index-order check often already handles it). Each residual bound based on that descriptor's necessary closed status interval is conservative. No sorted equality is silently relaxed into a false cancellation.

These checks cover every pair either by an exact proof or leave it unresolved. If for some possible lower/upper pair NONE of checks certifies, reject this parameter candidate (do not claim actual failure). If every potential pair has a certifying check, then for EVERY actual list in this closed box/mask, every actual simultaneously active lower/upper pair satisfies L≤U. Taking actual maximum lower and minimum upper proves existence of W for that list, possibly varying by list. All amended v2 scalar conditions follow. This gives genuine mathematically valid universal whole-box certificate, without needing a common W or treating separate assignments of the same actual variable as independent in a way that could lose validity. Extra potential pairs only make the test more conservative.

Implementation relativePass in standalone script constructs descriptors low={index,status=0,l,h}, middle=1 plus sign, high=2, with default indices 0 and n+1. It uses all high diagonal and high-middle terms, low diagonal and low-middle, and same-sign middle pairs indexed by (i−1)*n+(j−1) matching exact precomputed PL/PU. Terms store sorted endpoint descriptors and sum endpoints. conflict() returns false exactly for (i)–(v), including both ge matchings. Every lower×upper pair is tested; any unresolved true conflict flag rejects. The common-width passMask first checks the repaired sorted guard, then its exact common-width bounds; when any width crossing occurs (including intermediate partial accumulation), invokes relativePass which independently tests ALL terms, not only those seen before early failure. Thus the shortcut does not omit an unseen pair or bypass the guard. If common-width test succeeds, no relative pass needed. The independent half profiles and common A cap are those of amended v2, with no separate endpoint-amplitude assumption.

## 7. Parameter search, exact arithmetic, full continuous box cover

Represent the closed sorted six-list domain by groups [L,H,c] (integer scale D; c consecutive ordered slots in [L/D,H/D]). Start [250·2^36,580·2^36,6] with all 32 masks. Each unresolved node chooses group maximizing BigInt c(H−L)^2 (first on tie), cuts at exact midpoint m, creates child for every j=0..c with first j of those slots in [L,m], rest c−j in [m,H], omitting zero groups. All children cover parent INCLUDING shared midpoint faces; any sorted real list admits such cut count. Mask set sent to children is only masks not certified for entire parent; certifying a mask removes it from every descendant soundly. A symmetric pass certifies all remaining masks. If all masks solved at node it is terminal. Otherwise refine. Nonintegral/indivisible midpoint throws, never certifies. There is no acceptance depth cutoff. This is exhaustive closed real subdivision and proof induction, not finite point samples.

At each node try §3 symmetric open-interval and exact strengthened fixed-b passes. If still unresolved and depth≥28, try fixed legal skew candidates b in
 {580,560,540,520,500,570,550,530,510,575,565,555,545,535,525,515,505}/1000,
 a=1/4+(b−1/2)·j/5 for j=0,5,2,3,1,4.
These b,a are exact at D scale, because b-thousandths differ from 500 by multiples of5. All lie within required ranges and can select different candidates for different masks. For each candidate precompute signs' cap extrema, potential intervals, exact joint L/U bounds; then guard and common/relative exact tests per residual mask. The pairwise test greatly reduces needed depth in much of the domain, though narrow boxes near pair activation boundaries may require adaptive candidates.

A deterministic additional fine parameter stage is used at nodes with global processed count≥1,665,788 and depth≥34 when coarse skew candidates have unresolved masks. The count threshold is only a reproducible witness search schedule, historical because first exact coarse-only staged run paused at node1,665,788 depth54 with one mask; it is not a mathematical assumption or acceptance shortcut. Fine bank b=integer bb/1000 for bb=500,...,580; a at exact D-scale 250·2^36 + floor((bb−500)·2^36·j/10), j=0,...,10, with floor via BigInt. These all satisfy b∈[1/2,29/50],1/4≤a≤b−1/4; actual integer bounds asserted. For each residual mask, centre-list floating G and approximate width slack rank the candidates and retain up to 16 highest-scoring, stable deterministic tie order. This is PURELY a proposal heuristic. Even if its sign/status comparisons or radical approximations are numerically imprecise, no leaf is ever accepted on that basis; each proposed b,a is then tested by the same exact cap guard, interval radicals and common/relative term certificate for the ENTIRE closed box/mask. If no proposal proves it, refine. Neither centre-sampled positive width nor a numerical negative score is evidence about the actual continuum. In the final complete run 621 fine exact tests occurred, with 153 successful fine masks. Fine candidates are integer; no floating radical enters acceptance.

All arithmetic in exact tests is comparison/addition or small-integer multiplication on safely represented integers (except explicitly BigInt computations). D=68719476736000; 12D=824633720832000<2^53. All scaled endpoints, candidate thresholds, radical outputs, term sum bounds, doubled line coordinates, obstruction endpoints at3D scale, differences and comparisons lie within this bound. Integer square root radicands and split weight squares computed in BigInt. Radical input coordinate integer/range checked before exact root. Dyadic midpoint splits and fixed symmetric candidate divisions exact, with even integer candidate/range asserted. Coarse grid fractions integer before scaling; fine floor division BigInt exact. Non-proof Math.sqrt appears only in approximate centre gap and fine centre candidate ranking; any chosen candidate is subsequently exact tested. Infinity is only sentinel for empty middle min in common-width check, not a real acceptance approximation: no middle gives upper=2A_L. Inactive strict branch entries are undefined, omitted because no actual activation; exact inclusive relaxations overestimate possible conflicts. No unsupported numerical solver, tolerance, sampling inference, or assumed favorable orientation beyond the strict average.

## 8. Actual complete author execution and reproducibility

The complete accepted-leaf tree has been actually executed in deterministic JavaScript execution segments. Full original statements and exact acceptance code were used throughout the final run, with precisely the witness search stage described above. Earlier exploratory common-width-only run was partial and not used for this theorem. Earlier relative-only stage started at root with all masks, executed segments of 100k, 200k, then 300k-node budgets, continuing through exact persisted state (stack, all counters, cache arrays, all Number integers serialized losslessly). This stage stopped before splitting at its first depth54 unresolved node number 1,665,788. It had:
    nodes 1,665,788; certified leaves 837,239; depth54;
    skew leaves 111,336; skew nodes 111,685;
    pattern tests 116,605,160; retained intervals 19,376,561;
    fixed leaves 66,919; fixed tries 5,802,546;
    coarse parameter calls 1,110,714; certified masks 3,563,395;
    attempted coarse masks 9,707,045;
    stack frontier33 plus CURRENT unresolved box residual mask8.
The current box scaled lows
 [20302444625920,27178754375680,29149741711360,30157381304320,34043991162880,37100128829440],
highs
 [20313517588480,27189827338240,29160814673920,30168454266880,34055064125440,37111201792000].
This was not a counterexample; coarse b=.535 candidate crossed an actual pair sum threshold in the closed box. An approximate positive-slack centre suggested finer b candidates but ONLY the next exact fine test was used to solve the whole box.

Resume applied exact fine proposal/acceptance ONLY to the current residual mask using the new bank, before any additional node pop, with no repeat of the original node's symmetric/coarse work or counters. Separate bootstrap replay on the exact saved halted state confirmed two fine exact calls/tests, one accepted mask, same unchanged stack of33, nodes still1,665,788, leaves837,240, skew leaves111,337, certified masks3,563,396. Thus current node fully solved. The subsequent batches executed next 100k, 500k, 500k and remaining 8,657 nodes, with fine stage for unresolved masks after the deterministic threshold/depth condition. The full result:
    nodes 2774445
    certified terminal leaves 1395296
    maximum depth 54
    nested patterns 70
    nested pattern tests 194211150
    conservative intervals retained 30725160
    exact cached radical endpoints 7770
    symmetric exact fixed-b leaves 104214
    symmetric fixed-b candidate attempts 9682347
    skew certified terminal leaves 192363
    skew fallback nodes 193243
    coarse skew parameter calls 1899596
    certified skew masks (including fine) 6149779
    attempted coarse skew masks 17174376
    fine exact parameter calls 621
    fine exact mask tests 621
    fine successful masks 153
    FINAL unresolved frontier 0.
Partial-mask removals at internal nodes mean total mask certificates need not equal 32 times terminal skew leaves. A certificate at an ancestor covers that mask for all descendants; only remaining masks passed downward. Counts are reproducibility records, not a substitute for box coverage induction. Empty frontier after complete exact acceptance/subdivision proves all real lists and masks.

The standalone exact script starts from scratch and has no segmentation state or stop-before-split depth54 rule. The deterministic fine stage activates at exactly node1,665,788 (if depth≥34 and remaining masks); this reproduces the historical resumed run: all earlier transitions identical; at node1,665,788 after identical coarse filtering, same b,a fine bank and exact tests solve its sole residual mask, equaling confirmed bootstrap counts; following nodes have the same order, mask sets, cached roots and counters as segmented replay. Segmentation merely suspended the loop with its exact ordered stack and map cache, restoring all values without changing which node/mask is processed. Thus by induction standalone traversal identical, and it asserts the complete successful count vector with zero final frontier. The exact frozen source was syntax-compiled and persisted readback byte-identical. As noted, the actual author replay was segmented rather than a redundant second unsegmented complete execution. Independent Cold reviews should fully replay standalone or independently produce a continuous exact cover. Source and manifest filenames in §0. No actual system cloud-heavy task or other agent was started in this work.

## 9. Conclusion and actual rank dispatch

The continuous box proof gives, for every sorted six-list and actual signs, some fixed legal b,a and (for that actual list) W satisfying precisely the corrected common-cap geometric theorem. Apply rotation average for ≤30 actual axes, pad missing heights, and restore actual uncounted heights via defaults. Thus every such direction menu is GOOD and ordinarily six-colourable for its prescribed shifts. Different actual menus can use different palettes and W; no uniform single palette for all possible directions asserted.

For finite actual oriented-unit menu D of size N let r=dim_Q(span_Q D), s=N−r be the actual integer relation rank (kernel over Z of the map from Z^N to the actual generated torsion-free subgroup of R²). Choice of orientation only changes signs of columns. If a menu is non-GOOD, choose inclusion-minimal non-GOOD submenu F. The prior double-reviewed hereditary-density-three theorem (2b6792c) gives |F|−2r_F≥4, equivalent to δ_F=2s_F−|F|≥4. Newly |F|≥31 because every ≤30 actual direction menu GOOD. Thus
    2s_F = |F|+δ_F ≥31+4=35, hence integer s_F≥18.
Actual relation rank cannot increase under taking a submenu: any integer relation on its actual vectors extends by zeros to one on the full menu. Therefore all finite menus with s≤17 are GOOD, irrespective of total size. A finite planar unit-distance graph requiring more than six colours has non-GOOD actual direction menu because GOOD gives a proper ordinary colouring. Its full menu consequently has at least31 distinct directions and at least18 independent actual integer relations. No assertion that its full menu itself must satisfy δ≥4; only the minimal non-GOOD submenu does. No relation between this s and arithmetic field/radial/angular ranks is assumed. The 30-direction theorem is independently elementary geometry and complete finite exact proof; the rank17 inference inherits the explicit prior density-three dependency including Wang–Xue. Neither establishes unrestricted plane six-colourability nor exhibits any seven-chromatic witness.

The new pairwise conflict test strengthens general signed-wave box verification while respecting the corrected amplitude guard, and may be used in future seven-height or more flexible continuous searches. It does not imply a common W exists across a certified box and no such claim is needed. Author complete result, subsequently passed both independent mathematical and exact computational reviews.

## Reproduction files and independent checks

Run `node verify-signed-wave-six-heights-30.js` for the complete deterministic from-root certificate. [Execution manifest](skew-30-exact-run-manifest.json) documents the earlier segmented run. The two historical batch sources are function bodies with externally supplied state/budget, not standalone programs: [first stage](verify-skew-30-relative-historical-batch.js) · [second stage](verify-skew-30-relative-fine-historical-batch.js). [First independent review](thirty-directions-and-rank-seventeen-cold1.md) · [second](thirty-directions-and-rank-seventeen-cold2.md). Both independently executed the original standalone from root to frontier zero. [Independent former critical box check](verify-30-bootstrap-cold1-independent.js) · [independent critical-slice checker](verify-thirty-directions-critical-slice-cold2.js).
