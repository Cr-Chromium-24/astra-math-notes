# The only remaining interior exterior-crescent switches consume distinct saturated X anchors

*Developed with GPT-6.2 Astra Ultra; independently checked. Not peer reviewed.*

Retain exactly the fixed-sample hypotheses and notation of the [exterior-crescent switch exclusion](shadow-antipodal-open-crescent-except-primaries-v1.md): \(X,Y\) are adjacent exact five–four lists \(C+t+r,C+h\), two common colors aligned and \(o\) outward. The sample is relay-free and already terminal for the stated shadow-certified high-witness and supported-interface leaf moves (including exact triples). Put \(L=B(X,1)\setminus\overline B(Y,1)\), with \(U,V\) the equilateral primaries. Throughout \(L\) the only possible colors are \(h,o,t,r\). Call \(z\) a switch if it carries two robust pairs \(ha,hb\), with distinct \(a,b\in\{o,t,r\}\). Write \(c\) for the third of these three anchor labels.

**Theorem.** Any switch in \(L\) must consume at least one of the three anchored classes \(o_X,t_X,r_X\), meaning that this same class contains both \(E\) and \(E+(Y-X)\) for an associated point \(E\in\Gamma_X\). The switch-to-\(E\) map is injective, and different \(E\)'s cannot use the same anchor class. Thus there are at most **three** switch points in \(L\). The claim bounds points, not arcs at them, and does not itself exclude the switches or supply an attached separator.

## Exact geometry of an exceptional circle

Off \(\Gamma_U\cup\Gamma_V\) the exterior-crescent switch theorem already excludes \(z\), so suppose \(z\) is on the upper exceptional circle after setting \(X=0,Y=1\). By that theorem's trigonometry \(z=u e^{i\phi}\) with \(\alpha=\arccos(u/2)=60^\circ+s\), \(0<s<30^\circ\), and \(\phi=120^\circ+s\). The two ends of the open \(X\) cap on \(\Gamma_z\) are
\[
 E=e^{i(\phi+\alpha)}=-e^{i2s},\qquad U=e^{i(\phi-\alpha)}=e^{i60^\circ}.
\]
Measured positively from the \(z\)-radius to \(E\), the point \(P\) at angular distance \(60^\circ\) along this cap is, by its rotated radius,
\[
 P=2\sin s\,e^{i(270^\circ+s)}=1-e^{i2s}=1+E.
\]
Thus \(P,U\) are both on \(\Gamma_Y\), and distinct since \(|P|=2\sin s<1=|U|\). These are the only two intersections of \(\Gamma_z,\Gamma_Y\). The cap angle at \(z\) is \(2\alpha\in(120^\circ,180^\circ)\); its end \(E\) is strictly exterior to the closed Y disk. The intersection at \(P\) is transverse since \(1<|z-Y|<2\) (strict exteriority and \(u<1\)). It follows that the part of the open X cap strictly outside Y is exactly the open arc \(G\) from \(E\) to \(P\), with angle \(60^\circ\) at \(z\). Any two points of \(G\) are strictly less than one apart and two distinct radii of \(G\) are nonparallel. The lower exceptional circle is the complex conjugate case; then still \(P=1+E\), and its \(E\)'s have bearings opposite those of the upper case. The upper \(E\)'s for \(0<s<30^\circ\) are all strictly below the real axis and the lower \(E\)'s strictly above, so the two \(s\)-parametrizations together map \(z\) injectively to \(E\).

Open neighborhoods of all points of \(G\) have lists contained in \(h,a,b,c\); any of a,b,c on \(G\) is in the corresponding X class. As before the two robust pairs at \(z\) force
\[
 G\subset c_X\ \cup\ (a_X\cap b_X).
\]
Indeed, absence of c and one of a,b at an arc point would give a two-label ball of the corresponding robust h-pair meeting \(\Gamma_z\).

## Why one of the two types fills all of \(G\)

If \(z\) is exact \(hab\) and c is absent at some point of \(G\), it is absent on a subarc, which consists entirely of \(a_X,b_X\). If \(ab\) were robust, the fully robust triple at \(z\) would require complementary coverage of \(\Gamma_z\); this is impossible on that subarc (the two aligned hues are absent there as well). Hence both a,b are robust leaves and each has two nonparallel unit witnesses from the subarc. The exact-triple supported-interface leaf rule forbids this. Thus the rank-three switch requires \(G\subset c_X\).

Now suppose \(z\) is exact \(habc\), and neither type fills all \(G\). Take a short open subarc \(I\) of \(G\setminus c_X\) and a short open subarc \(J\) of \(G\setminus(a_X\cap b_X)\), both nonempty by the relative closedness of the classes. The first carries a,b everywhere and the second c everywhere.

There is at most one h point in \(I\). Any h points of \(I\) belong to one h class by its strict subunit pairwise distances. If this h class is remote from \(h_z\), then each such point \(p\in I\) pins the robust pair \(ha\) near \(z\) to \(\Gamma_p\), by inward confinement of a from its actual X class and outward confinement of h by class separation. Two points would leave a finite intersection and contradict robustness. If this h class is \(h_z\), each such point caps the full local h,a,b supports inside its closed disk. Its strict exterior near \(z\) is necessarily c, giving a two-sided common-limit c arc through \(z\) along \(\Gamma_p\). Two such arcs from distinct nonparallel radii exclude every closed c unit witness at \(z\) by strict straddling. This contradicts the high-label witness rule available in the same sample. Consequently \(I\) contains an exact \(ab\) arc, so \(ab\) is active and nonrobust at \(z\). Both a and b have two nonparallel unit witnesses, and the high-point supported-interface leaf rule therefore forces both \(ac\) and \(bc\) robust (given \(ha,hb\) robust and \(ab\) not robust).

On \(J\), h must occur everywhere. Otherwise the list at an arc point would be singleton c, or exactly ac or bc, because a and b cannot both occur there. A singleton c would be genuine despite its unit witness \(z\); either exact pair would give a forbidden two-label ball for a robust pair at \(z\). Fix \(p_0\) on the exact ab subarc of \(I\). For every \(q\in J\), \(h_q\ne h_z\): if equal, h,c would be confined near \(z\) to the closed \(q\) disk, and a,b to the closed \(p_0\) disk, leaving the nonempty strict double-exterior wedge of these nonparallel radii uncovered. Distinctness and nonparallelism follow because \(p_0\) carries both a,b while \(q\) does not and both lie in \(G\).

If two distinct \(q\in J\) carried a too, each would pin the robust \(ha\) support near \(z\) to its own unit circle (since h is remote there and a belongs to its X class). Thus at most one point of \(J\) carries a, and symmetrically at most one carries b. Removing those at most two points gives a nondegenerate exact \(hc\) subarc of \(J\). In particular \(hc\) is active. Choose \(q_0\) on this subarc. Near \(z\) a,b lie in the closed \(p_0\) disk, c in the closed \(q_0\) disk, and h in the closed exterior of the \(q_0\) disk, because \(h_{q_0}\ne h_z\). On the strict exterior of \(p_0\), the two sides of \(\Gamma_{q_0}\) are therefore pure c inside and pure h outside. The transverse germ of that circle exterior to \(p_0\) gives an actual \(hc\) arc by closure, making \(hc\) robust at \(z\) in contradiction with active \(hc\). This rules out neither-type-full, proving the claim.

## Counting actual switch sites

Either full-type case forces one actual anchor class to contain both limits \(E,P\) of \(G\) by closedness: use \(c_X\) if \(G\subset c_X\) or either \(a_X,b_X\) otherwise. Take two distinct associated points \(E,E'\). If both pairs \(E,E+1\) and \(E',E'+1\) lay in the same class, its diameter bound would require both opposite diagonals to have length at most one. But
\[
 |(E+1)-E'|^2+|(E'+1)-E|^2=2+2|E-E'|^2>2.
\]
So each actual anchored class is consumed by at most one switch. There are only three anchors. Consequently two cofinal robust anchor loci on a qualifying separator can overlap only at this finite set; if a qualifying \(M\subset L\) avoids it, connectedness of \(M\) forces a single anchor throughout. This last statement assumes actual \(M\) in the union of the anchors and one h class, not just an abstract cover. No representative change, arbitrary interface clearing, axis feasibility, existence of a separator, or mixed-edge exclusion is claimed.