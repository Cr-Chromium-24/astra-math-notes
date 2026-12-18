# A repeated-list five-star has a unit or antipodal pair, with forced activations in the strict-far antipodal cases

Working mathematical manuscript prepared with GPT-6.2 Astra Ultra. Independently checked in a separate review; not peer reviewed.

Fix a relay-free dense-open proper six-hue sample and its closed short-distance classes. Let \(Y=0\) be exact five with palette \(S\), and let \(A,B,C\) be distinct exact-five unit neighbors, with \(S(A)=S\). Here “aligned toward \(P\)” means a supported hue of \(S\) has the same class at \(Y,P\); “remote toward \(P\)” means different classes. A hue retained by \(P\) is confined near \(Y\) to the appropriate weak radial side of \(\Gamma_P\); actual strict sectors inside or outside these disks enforce the corresponding sign. Hues not in \(S\) are absent in a neighborhood of \(Y\). The repeated-palette neighbor \(A\) has at least two aligned labels, by the unconditional equal-list singleton-side obstruction.

**Conclusion 1.** Either a pair is unit (an actual all-five triangle with Y) or a pair is antipodal about Y. Under the hypothesis that no mutual pair is unit, the three mutual distances are all strictly greater than one. This does not assert any lower bound on a different pair in the already-unit branch.

**Conclusion 2.** In the antipodal alternative with all mutual distances strictly greater than one, the exact roles and some actual pair arcs can be pinned as below. No retention, active-degree or terminality beyond the class facts is necessary.

## No subunit pair in the no-unit branch

If \(A,P\) for \(P=B\) or \(C\) were strictly subunit, all their retained hues would have equal roles relative to \(Y\), since their two witnesses would belong to the same class. In the two nonempty local mixed quadrants cut by their circles, no hue retained by both can occur near \(Y\). There is at most one label of \(S\) missing at \(P\), and its \(A\)-role excludes it from one of the two mixed quadrants. Contradiction.

Suppose for the rest of the subunit comparison that no mutual pair is unit and that \(B,C\) are strictly subunit. They again have identical roles on hues retained by both. In particular both A–B and A–C are strictly superunit by the preceding paragraph and the no-unit hypothesis. Both must be unequal-list (otherwise the preceding argument applies using that repeated vertex instead of \(A\)). For an unequal neighbor \(P\) write \(\mu_P\) for the unique label of \(S\) missing at \(P\).

If \(A\) is antipodal to neither \(B\) nor \(C\), both \(\mu_B,\mu_C\) are aligned toward \(A\), because the common strict inside wedges of \(A,B\) and \(A,C\) exist and only the omitted labels can cover those wedges, as \(|A-P|>1\). Now the opposite mixed quadrants of the \(B,C\) disks locally use only the omissions (all jointly retained labels have agreeing roles). At least one mixed quadrant has directions strictly outside the \(A\) disk, so it cannot use either A-aligned omission. This contradicts coverage.

If \(A=-B\), the other pair \(A,C\) is strictly superunit and nonantipodal, still implying \(\mu_C\) aligned toward \(A\). If \(\mu_B=\mu_C\), the nonempty inside-\(B\), outside-\(C\) wedge cannot use even that sole candidate since inside B is strictly outside A. If the omissions differ, \(\mu_C\) is retained at \(B\) and remote toward \(B\), since aligned toward \(A\) and \(|A-B|=2\). Thus the same mixed wedge forces \(\mu_B\) there, and \(\mu_B\) must be remote toward \(C\) (which retains it). Take a small displacement perpendicular to \(A\) with positive scalar product toward \(C\); it is strictly outside *both* tangent disks of \(A,B\) and strictly inside \(C\). The \(B,C\) mixed test excludes all jointly retained labels; \(\mu_C\) is excluded outside A and \(\mu_B\) inside C. This contradicts coverage. The case \(A=-C\) is reflected. Therefore no mutual subunit pair exists under the no-unit hypothesis. [The independent strict-far nonantipodal obstruction](relay-free-rank5-repeat-star-strict-far-obstruction-v1.md) then forces an antipodal pair.

## Strict-far antipodal case I: B=-C

Neither \(B\) nor \(C\) can repeat \(S\): together with \(A\) it would force two equal-list strictly superunit, nonantipodal witnesses, whose common inside wedge is uncovered. Both \(\mu_B,\mu_C\) are aligned toward \(A\), from the common inside wedges with \(A\). There are necessarily three other distinct labels \(g_B,g_C,g_0\), with roles:
\[
\begin{array}{c|ccc}
 & A&B&C\\\hline
 g_B&\text{remote}&\text{aligned}&\text{remote}\\
 g_C&\text{remote}&\text{remote}&\text{aligned}\\
 g_0&\text{remote}&\text{remote}&\text{remote}
\end{array}
\]
Indeed the first two labels are required on the strict outside-A inside-B and outside-A inside-C sectors respectively. Neither omission is available there because aligned toward A. The roles relative to the other antipodal neighbor follow from mutual distance \(2\) and retention. The third label is required on a small strict outside-all point in the perpendicular direction to \(B\) pointing strictly away from \(A\): both tangent disks B,C are strictly missed, and \(A\) is missed by first order. If \(\mu_B\ne\mu_C\), these exhaust \(S\). If \(\mu_B=\mu_C=\mu\), the one additional hue must be aligned toward \(A\), since \(A\) has at least two aligned labels; it is retained and remote toward both \(B,C\).

Consider the two germs through \(Y\) on \(\Gamma_A\), one lying strictly inside B and one strictly inside C, since the corresponding radii are transverse. On the B germ, points just inside A and inside B are pure \(\mu_B\), and points just outside A and inside B are pure \(g_B\) by the table. The local hue caps towards B exclude every other candidate on that germ itself. Thus the germ's exact pair is \(\mu_B g_B\). Similarly the C germ's exact pair is \(\mu_C g_C\). These are actual active pairs at \(A\): all their hues are supported at \(A\), and the exact pairs occur on whole nondegenerate subarcs of its unit circle. In particular they are disjoint if the omitted labels differ; then the repeated neighbor \(A\) is matched. If the omitted labels agree they share that label and are not asserted to force a matching.

## Strict-far antipodal case II: A=-B (or reflected A=-C)

Again \(C\) is unequal by its nonantipodal strict-far comparison with the repeat \(A\). Its omitted label \(\mu_C\) is aligned toward \(A\), from their common inside wedge. The common inside wedge of \(B,C\) is strictly outside A (since inside B is strictly outside A). \(B\) must be unequal too: if it retained \(S\), only \(\mu_C\) could occupy the wedge, and this is excluded outside A. Also the omissions must differ, for the same reason in the equal-omission case. In the actual distinct-omission case, only \(\mu_B\) can occupy this wedge, since \(\mu_C\) is excluded there. Thus \(\mu_B\) is remote toward \(A\) and aligned toward \(C\).

The five labels and roles at \(Y\) are exactly
\[
\begin{array}{c|ccc}
 & A&B&C\\\hline
 \mu_B&\text{remote}&\text{absent}&\text{aligned}\\
 \mu_C&\text{aligned}&\text{remote}&\text{absent}\\
 g_A&\text{aligned}&\text{remote}&\text{remote}\\
 g_B&\text{remote}&\text{aligned}&\text{remote}\\
 g_0&\text{remote}&\text{remote}&\text{remote}.
\end{array}
\]
Here \(g_A\) exists by the second aligned label toward the repeat A, and its other roles follow by strict-far comparisons. The strict inside-B outside-C wedge forces \(g_B\) (inside B implies outside A, and both omissions fail there). A small displacement perpendicular to \(A\) pointing strictly away from \(C\) is strictly outside all three disks, and forces \(g_0\). These give five distinct labels and exhaust the palette.

Using the same strict sectors and closed pinning, there are full exact pair germs on the indicated circles through \(Y\):
* on \(\Gamma_A\) toward \(C\): \(\mu_B\mu_C\), since the germ is strictly inside C and outside B and the two strict sides of A there are pure in these respective hues;
* on \(\Gamma_B\) away from \(C\): \(g_Bg_0\), since the germ is strictly outside both A and C and the two sides of B there are pure in these respective hues;
* on \(\Gamma_C\) toward \(B\): \(g_B\mu_B\), since the germ is strictly inside B and outside A and the two sides of C there are pure in these respective hues.

In each bullet the other three colors of \(S\) are strictly excluded at the punctured arc itself by the listed auxiliary disk signs, and absent colors outside \(S\) stay absent near \(Y\). These exact pairs are actual activations at \(A,B,C\), respectively, since the indicated two hues in each bullet are retained by its circle center. No additional activity or contradiction is asserted.

In both of the displayed strict-far antipodal cases, A has exactly two common classes aligned with Y, whereas each unequal edge YB,YC has exactly one originally shared aligned class, and the two singleton classes have different hue labels. This follows directly from the exhausted role tables. The alternatives do not exclude all degree-three stars: the exact-unit triangle branch was not analyzed here, and the strict-far antipodal role and activation conditions are necessary only, not known realizable. No palette or edge is assumed to persist through any change of representative.
