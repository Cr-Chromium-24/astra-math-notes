# A high edge needs three common labels or a shared activation

Working mathematical manuscript. Hand proof, not peer reviewed.

Use one fixed dense-open six-hue sample terminal for [simultaneous preparation, §2](nonfull-edge-preparation.md). Write \(F_i\) for a closed hue, \(S(x)\) for the list of closed hues at x, and \(\Gamma_x\) for its unit circle. High sites have at least four labels and high edges join two such sites at distance one. A pair in the list at a center is active there if some open arc of its circle has exactly that pair as list throughout.

**Theorem.** If the high graph has an edge, then in this same sample it has an edge with at least three common labels, or an edge with exactly two common labels whose common pair is active at one or both endpoints.

The conclusion does not give an activation on a preassigned edge. In particular the case of two common labels with an activation is left open.

Assume toward a contradiction:

* (T) every high edge has exactly two common labels;
* (N) at both ends of each high edge that common pair is inactive.

Thus all high-edge endpoints have order four, and their two respective private pairs together with their shared pair partition the six labels. A mixed pair at an endpoint uses one shared and one private letter.

Use the [contact tools](equal-four-1-contacts.md), high-label witnesses, activated degree and [triple rule](prepared-triple-rule.md). At a four-site, activations form a matching and an interval of its circle free of exterior labels has a dense open subset of constant exact central pairs; see [dual entry, §1](two-shared-dual-entry.md). A robust pair at a site (common nondegenerate compact continua arbitrarily near it) cannot occur as a two-label ball at a unit neighbor. The robust graph on each list is connected. A hue through an arc excludes a transverse unit witness at an interior point by nonstraddling.

## 1. No inactive endpoint

Suppose \(C=0\) has a high neighbor but no activation. Its circle is covered by its two exterior labels h,g. With \(e_s=(\cos s,\sin s)\) in degrees, at the six slots \(e_{s+60j}\) use generic parameters where all lists are locally constant. These form a dense open set by closedness. The exterior choices must be unique and alternating by transverse exclusion at adjacent slots. The two closed conditions retaining each of the two assignments cover all parameters. Their exclusive open parts are both nonempty by rotation through 60 degrees.

Choose the right endpoint of a component of an exclusive open part, and rotate so this endpoint has parameter zero. Both assignments hold there, and immediately below there is h through at even slots and g at odd ones after naming the letters. At the limiting \(k_j=e_{60j}\) all six sites retain hg.

Each is high. Indeed hg cannot be robust there: project a purported sufficiently small common continuum to \(\Gamma_C\) at each of the two adjacent slots by taking intersections of its points' unit circles. Each projection must be constant by the transverse strict-bracket test of dual entry §1. The continuum would lie on two distinct unit circles. A list exactly hg is therefore impossible by connectedness, and a triple would be robust by the two nonparallel witnesses at adjacent slots. By (T) the six lists alternate, say
\[
                 S(C)=abcd,\quad S(k_{2j})=abhg,\quad S(k_{2j+1})=cdhg .
\]
None of the six has an activation. At \(k_0\), for instance, hg and ab are prohibited by (N) toward \(k_1,C\), and a mixed activation using h or g would give that letter robust degree at most one since hg is nonrobust. Likewise at the others.

Now \(\Gamma_{k_0}\) is covered by c,d. At the shifted position \(z=k_0+e_{120+\delta}\) with \(\delta<0\) sufficiently small, h is absent. Indeed the actual lower-angle h arm at \(k_2\) has tangent direction 30 toward \(k_1\), confining h near \(k_1\) to the closed disk of \(k_2\). At \(\delta=0\), \(z=k_1\); the derivative for increasing angle points at 210, with strictly negative projection on \(k_1-k_2=e_0\), so the indicated negative offset lies outside. Locally \(S(z)\subseteq cdg\).

The two alternating assignments on this new circle cannot both hold at any such offset: that would force z high by the same two-adjacent-slot proof. By connectedness one assignment persists throughout a short negative interval. At the slot \(k_0+e_{180+\delta}\) we obtain a fixed c or d arm toward 90 at C. Rotate the same argument by 120 and 240 degrees to obtain c or d arms toward 210 and 330. Two of these three arms share a hue. Some odd site \(k_j\) has opposite strict comparisons to those arms at C (for 90,210 take \(k_1\), then rotate). It carries both c,d, impossible by nonstraddling.

## 2. No private activation

Suppose \(S(C)=ijcd,\ S(X)=ijhg,\ |C-X|=1\), with hg active at X. By [private pairs](two-shared-private-pairs.md), a radius interval for hg translates to an active pair at C meeting ij. By (N) this is a mixed pair, say ic. All activations at C are then mixed; at X only hg can be active.

Let Y be **either** common unit neighbor of C,X. It is low: a high Y would have to contain the exterior pair of each endpoint by (T), so its list would be cdhg, contradicting (N) on X,Y.

We claim Y carries both h,g. If not, near Y on \(\Gamma_C\) there must be exterior-free subintervals arbitrarily close, since a single exterior through would be impossible against X. Thus Y retains an active pair of C by closedness and the central-pair test. Write it \(uv\) with \(u\in ij,\ v\in cd\). If Y has no exterior then this pair is through near Y on \(\Gamma_C\): the disjoint second pair cannot approach the low Y. This contradicts the witness X for u. Otherwise \(S(Y)=uvk\) with \(k\in hg\). On \(\Gamma_X\) near Y a gap missing v would have exactly uk, both compulsory against X, contradicting the matching with hg at X. So v is through there, impossible against C. This proves the claim.

Consequently \(\Gamma_Y\) near X is ij-covered: a gap would give exact hg against Y, impossible by robustness at an exact pair or complementary coverage at a triple.

By [exact neighboring continua, §1](mixed-activation-pinning.md), the ic activation at C supplies nondegenerate compact continua of exact ij arbitrarily close to C. Take one sufficiently close for the transverse projection to **both** covering circles \(\Gamma_Y\) near X. The constant projections give unit-circle centers for this same continuum, hence are equal. Their common value is the intersection X, not the other intersection C. Thus an exact ij arc lies on \(\Gamma_X\), contrary to (N). This excludes private activation.

## 3. A single activation would give a wall

By §§1–2, every endpoint has a mixed activation relative to **every** incident edge. In particular the common pair is robust at both ends: the activated shared letter must have both other letters as robust neighbors. By the [dual entry theorem](two-shared-dual-entry.md) each endpoint has only one activation. Take such a center \(C=0\), rename its labels ijcd, the single activation ij, and the exteriors h,g.

First, no two positions 60 degrees apart on \(\Gamma_C\) are exterior doubles, meaning sites carrying both h,g. Two low doubles are ruled out by the degree-free contact comparison of dual entry §2. If X is high, name the shared pair \(uv\) and write \(S(X)=uvhg\). For a second double Y at spacing 60 the circle \(\Gamma_Y\) is uv-covered near X, exactly as there (high by (N), low by the pair or triple test). But now C and X both activate mixed pairs relative to their edge, so the [mixed pinning test, §2](mixed-activation-pinning.md) excludes this transverse cover. In particular this does not infer a true cross contact at a single-activation center.

We use the closed binary wall of [entry, §§2–5](equal-four-2-entry.md). Here are explicitly its inputs and the changes to the shadow and protection arguments. Let P be the closure of exact ij on \(\Gamma_C\) and H,G the closures of the h,g traces from outside P. These states cover, each P point is approached by exact ij interval interiors, and by (N) every P point is low. There is no triple intersection. Repeated P,H or P,G intersections at spacing 60 would be identical exact triples, impossible by complementary coverage. Repeated H,G was just excluded.

For generic angles at spacing 60 the chosen states differ, by transversality. Thus the lifted grid argument of entry §2 applies without a swap: successive differences over 60 degrees lie in one chamber avoiding multiples of three. For nonparallel sources \(s,t\in\Gamma_C\) jointly carrying all three states the sum \(s+t\) belongs to \(F_c\cup F_d\):

* If s is a P,H switch and t has G, use complementary coverage of the exact ijh triple at s. Without c,d at the sum it forces g through on \(\Gamma_s\) against t. Exchange exteriors as needed.
* If s is an H,G switch and t has P, approximate t by interiors of exact ij intervals. Without c,d at the sum, the approximating sums would have only h,g by transversality against those intervals. Both are compulsory against s. For high s this contradicts robustness of hg at s, since s activates a mixed pair relative to C. For low s the exact pair at the sum is robust, so on its unit circle near s a central label is compulsory. At most one is available, impossible against C by transversality.

This supplies exactly the closed shadow needed in entry §4. In particular the nonzero-winding contour at lifted difference \(3/2\) and its Hausdorff limit give a compact connected wall B in \(F_c\cup F_d\) with \(1\le|z|\le R<2\), crossing in both closed half-planes from each ray to its opposite. The crossing proof of entry §5 gives a cd double in B, no robust cd at any such double, and a double neighbor at distance one on each side of its radial line. None of these steps uses an upper bound on the order of an H,G switch. A double and a double neighbor cannot both be high here either: by (T) they would share just cd, robust at both ends by the mixed activations, contradiction. A low double cannot have just cd by connectedness of the robust graph. Write its list as cdk. Among its two sources \(z=s+t\), choose s carrying the state of k (P for either i or j). If s had only that state, its hue k would be through, impossible against z by transversality. Hence s is a switch. A P switch is low and retains ij, so cannot be a cd double. Neither can a low H,G switch. A high H,G switch containing cd would have \(S(s)=cdhg\), making C's ij activation private on C,s, already impossible by §2. Thus s is not a cd double.

On the unit circle of each double neighbor through z, k is compulsory near z: cd is locally nonrobust and either singleton alone is impossible. Hence both distinct neighbors must be collinear with z and s. One must equal s, the desired contradiction. This argument does not presume the two double neighbors are nonantipodal.

---

Prepared with GPT-6.3 Astra Persistent. Independently checked hand proof; not peer reviewed.
