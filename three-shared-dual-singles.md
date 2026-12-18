# Two low singles cannot flank a dual four–five edge

Working mathematical manuscript. Hand proof, not peer reviewed.

Fix one six-hue sample terminal for [ordinary preparation, §2](nonfull-edge-preparation.md). A list is by closed supports; a site of order at least four is high. As in [the high-triangle theorem](three-shared-five-emitter.md), assume

* (T3) high edges share at most three labels;
* (R4) at an order-four center, open intervals of exact pairs from its own list on its unit circle cannot approach a high neighbor sharing three of its labels.

Let \(O=0,\ X=e_0\) in degrees be a unit pair with
\[
 S(O)=ijkde,\qquad S(X)=ijkq,\qquad
             ij,\ kq\ \text{active at }X.
\]
Here an active pair occurs as the exact list on a nonempty open interval of that center's unit circle. Use [the dual sides](three-shared-dual-sides.md) and [the one-way restrictions](three-shared-dual-saturation.md), arranging an exact \(ik\) arm on \(\Gamma_O\) at \(X\) in the direction of increasing angle and \(q\) on the decreasing arm. At \(O\), \(i\) lies locally on one closed radial side relative to \(\Gamma_X\) and \(j,k\) on the other. On that circle near \(O\) at least one of \(d,e\) occurs everywhere. Neither \(id\) nor \(ie\) activates at \(O\).

**Claim.** At least one common unit neighbor of \(O,X\) has both \(d,e\).

## 1. Three actual directions

Write the slots on \(\Gamma_O\) as
\[
 X=e_0,\quad U=e_{60},\quad A=e_{120},\quad C=e_{180},\quad B=e_{240},\quad V=e_{300},
\]
with subscript \(s\) adding \(s\) to all bearings. By the high-triangle theorem both \(U,V\) are low. Each has \(d\) or \(e\) by the one-way restrictions. If neither is double, then, renaming \(d,e\), both have exactly \(qkd\).

For all sufficiently small \(s<0\) the slots \(U_s,V_s\) have exactly \(kd\): \(q\) is absent there and central singletons are impossible. For small \(s>0\) both carry \(q\), since \(k\) is absent on that side. These absences are [the one-way restrictions, §3](three-shared-dual-saturation.md). Thus for \(s>0\) both \(A_s,B_s\) lack \(q\) by transversality, and have at least two central letters. For \(s<0\), both **carry** \(q\). Indeed, on generic rotations adjacent lists are disjoint and opposite lists use at most three central letters in union, by the elementary bracketing argument at the start of [the five-site path proof, §1](three-shared-five-path.md); four lost letters in both opposite tangent sectors would straddle the last one's witness. A central pair at \(A_s\) disjoint from \(U_s=kd\) would violate this bound with \(V_s=kd\); likewise for \(B_s\). Generic rotations are dense, so closedness suffices.

Now \(X+A_s\) near \(U\), for negative \(s\), lacks \(q\) against the actual arc at \(A_s\). Only \(k,d\) remain, and \(k\) alone is impossible against \(X\); thus \(d\) has a true arm of tangent bearing 30 at \(U\). Its projection toward \(O\) is negative. Near \(O\) the full \(d\) support is exterior to or on \(\Gamma_U\) by [nonstraddling](equal-four-1-contacts.md). On \(\Gamma_X\) at \(O\) toward 90 the \(d,e\) cover therefore gives
\[
                          e:90 .
\]

## 2. The two other arms

Put \(R=\{i,j,e\}\). We claim that, for each \(W=A,B\), there is \(f_W\in R\) such that
\[
 S(W)=q+(R\setminus\{f_W\})
       \quad\text{or}\quad qd+(R\setminus\{f_W\}),
 \qquad f_A:210,\quad f_B:330
\]
where the directions indicate true arms at \(O\). The second list is the high case. We give both slot arguments at once, writing \(L=U,V\) respectively for the neighbor on the \(X\) side, and \(L'=-W=V,U\).

If \(W\) is low it carries \(q\) and exactly two central letters by §1. Neither can be \(k,d\), by the adjacent low comparison with \(L\) in [the five-site path proof, §1](three-shared-five-path.md): two adjacent low slots cannot have \(q\) and a common central letter. This comparison, like the bracketing bound, has no no-entry premise. Thus the pair \(R\setminus\{f_W\}\) holds throughout the increasing arm at \(W\). For \(s>0\), the point \(W_s-W\) on \(\Gamma_{L'}\) lacks both letters by transversality. The circle of the exact triple \(L'=qkd\) is covered by \(R\), by [prepared triple coverage](prepared-triple-rule.md) as recalled in [private passage, §1](three-shared-private-passage.md). This forces \(f_W\) with the stated direction.

If \(W\) is high, it has order four by (T3), with \(q\) and three central letters. It cannot retain \(k\):

* If it also retains \(d\), near \(L\) on \(\Gamma_W\) only central letters \(q,k,d\) are possible. Exact central pairs are dense on subintervals by the [four-site local test](three-shared-active-entry.md). The activation matching at \(W\) permits only one pair of these three, which therefore passes through \(L\) against \(O\) in \(k\) or \(d\).
* Otherwise \(d\) is the only possible exterior at \(L\) and cannot pass against \(O\), forcing exact \(qk\) intervals arbitrarily close on \(\Gamma_W\). But \(q,k\) near \(L\) are confined to opposite closed sides of \(\Gamma_X\), by the two actual opposite arms at \(X\) on \(\Gamma_O\) and transversality. No such interval exists on the distinct circle.

By (R4) the two exterior letters of \(W\) cover on \(\Gamma_W\) near \(O\). The points \(L'_s-L'\) for \(s<0\) are on that circle, with **neither** \(k\) nor \(d\), by the exact decreasing \(kd\) arm at \(L'\) and transversality. Therefore \(W\) cannot omit both \(k,d\). It has the asserted high list, and these points carry \(f_W\) by the same cover. Their limiting directions are 210 and 330, respectively, as required.

## 3. The lost letter

The three letters \(e,f_A,f_B\) are distinct. If equal, the three directions 90,210,330 strictly straddle against any witness, yet each high label has a witness at its center. If just \(f_A=f_B\), test against \(X\). If just \(e=f_A\), test against \(B\), which retains \(e\); if just \(e=f_B\), test against \(A\).

One of \(A,B\) thus has \(f_W=j\). If low, its exact increasing arm \(ie\) activates \(ie\) at \(O\), impossible. If high, the cover on \(\Gamma_W\) near \(O\) uses \(j,k\). These are confined to the **same** closed radial side of \(\Gamma_X\), and the two circles are transverse there. This final contradiction proves the claim. No no-entry assumption at a five-site was made.

*AI-assisted research (GPT-6.2/6.3 Astra), independently checked; not peer reviewed. This is a local result on the [Hadwiger–Nelson problem](https://www.erdosproblems.com/508), not a proof of the plane’s chromatic number.*
