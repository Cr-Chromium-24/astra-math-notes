# The low-D bearing is strictly acute

Working mathematical manuscript prepared with GPT-6.2 Astra Ultra. Independently checked in a separate review; not peer reviewed.

Keep the very same low-D shared-private sample, including the robust poles D, R, q from [the second-pole theorem](relay-free-shared-low-d-second-robust-pole-v1.md) and all notations in [the arcs-and-cutoff theorem](relay-free-shared-low-d-arcs-angle-cutoff-v2.md). In particular D, R, q have complementary covers {a,b,r}, {a,h,t}, {a,b,c} on their respective unit circles. Among the established supports used here are:
- G=D+e180 carries r_R, since the entire closed D-circle interval [120°,180°] does;
- b_R=b_P differs from b_Y;
- c_U=c_Y;
- the low-D bearing already satisfies 60°<θ<Θ=75°+arccos(5/(4√2))<105°.

For the final inequality, cos30°=√3/2<5/(4√2) by 24<25, so the arccos is less than 30°. Subscripts on hue labels identify closed short-distance classes. The notation e_s is the unit vector of bearing s°, so, for example, V−U=−√3 e_90.

## A remote a-arc and its endpoint

Let N=D+e_120=U+e_(θ+60), where X+e_120=U. On Γ_D look at W_s=D+e_s with θ<s<120°. This is strictly inside B(R,1), because the R cap has endpoints at θ−60 and 180; it is strictly outside the closed P disk, because P's bearing at D is θ−60 and s exceeds θ. Thus b at W_s would belong to b_R=b_P, which is impossible. Any r would similarly belong to r_R; but W_s is strictly more than one from G=D+e_180, a member of that class, because 60°<180°−s<120°. Thus r is absent as well.

Complementary coverage forces a along this entire open arc. It is a single closed-class arc, including endpoints by closure: all of the rim points in question have mutual distances <1 since 120°−θ<60°. The endpoint N lies outside the closed Y disk (indeed the closed Y cap on Γ_D starts at 180 and ends at θ+240, so 120 is outside it). Thus the class of a at N is different from a_Y. In fact the full a arc is outside the closed Y disk. No assertion is made that the remaining three noncomplementary hues are absent.

## A hole in the Y cap of Γ_q when θ≥90°

Suppose 90°≤θ<Θ. Set Z=q+e_165. It is in the strict Y cap on Γ_q because 120°<165°<θ+180°. It is strictly subunit from R=q+e_120, their angular separation being 45°. Hence any potential b would belong to two different classes b_Y and b_R, impossible. Any potential c or a is in the corresponding Y class. The exclusions of these two hues use opposite tests:
- Z is strictly more than one from the c_Y witness U.
- Z is strictly less than one from N, an a witness in another class than a_Y.

Here are exact estimates for both. Define A(φ)=|e_φ+e_165−√3 e_90|², so the squared distances |Z−U|² and |Z−N|² are respectively A(θ) and A(θ−60). The second identity uses R−e_(θ+60)=e_(θ−60). With C=cos15° and S=sin15°, the squared components are
  A(φ)=(cosφ−C)²+(sinφ+S−√3)².
For θ≥90° in the allowed range, both components before squaring are negative and nonincreasing in θ, so A(θ)≥A(90°). Also C²=(2+√3)/4>11/12, S<1/3, and √3>5/3; consequently A(90°)=C²+(1+S−√3)²>11/12+1/9>1.

For φ∈[30°,45°), the derivative of A in φ, up to the positive degrees-to-radians factor, is
  2[C sinφ−(√3−S) cosφ]<0,
since C<1, tanφ<1 and √3−S>1. Our θ−60 lies in that interval. Thus A(θ−60)≤A(30°). Since √3/2<C<1 and 1/4<S<1/3, at φ=30° we have
  A(30°)<(1−√3/2)²+(√3−3/4)²=85/16−(5/2)√3<1.
The last strict comparison follows from √3>69/40. The sine bounds follow from sin15°=(√6−√2)/4 or equivalently S²=(2−√3)/4: S²>1/16 because √3<7/4, and S²<1/9 because √3>14/9.

Both claimed exclusions follow: c_Y cannot reach beyond radius one about U, while subunit distance from N would require its different a class. Thus Z has none of {a,b,c}, contradicting robust complementary coverage on Γ_q. The argument applies also at θ=90°, with strict distances, so the conclusion is 60°<θ<90° in this branch.

This does not eliminate the smaller-angle low-D cases or give any exclusion in the distinct high-D branch. It does prove the full remote a arc, whose endpoint N is also on the robust primary's circle Γ_U.