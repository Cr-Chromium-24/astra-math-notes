# Both mixed role splits can have consistent witness sign in a local fixture

Working mathematical manuscript prepared with GPT-6.2 Astra Ultra. Independently checked in a separate review; not peer reviewed.

This is a relative geometric example, not a coloring of the plane and not a terminal preparation. In each construction there are six pairwise disjoint open sets with dense union in two prescribed small disks about \(Y=0,X=e_0\), plus three remote open witness disks. All genuine points in the open sets, including the remote disks, avoid same-hue distance one and genuine short relays. The prescribed closed lists are exact \(abch\) at \(Y\) and \(abctr\) at \(X\). In each case the sole closed unit witness of \(h_Y\) is nonaxial and aligned, every label at both high endpoints has an actual closed unit witness, and there is a robust common cross-edge at \(X\) so the private pair does not separate the singleton common hue from the other common hues. Thus the consistent-sign alternative is a genuine local obstruction, not just an untested assignment of caps.

Let \(\epsilon=\delta=1/100\). Around either center the *inside* and *outside* below mean strict inside or strict outside the open unit disk about the opposing center. Upper and lower mean strictly positive and strictly negative vertical coordinate. All sector sets are intersections with the corresponding open \(\epsilon\)-disk. Split the lower-inside sector at (X) by bearing 225°, or the upper-outside sector at (X) by bearing 45°, respectively, leaving the splitting ray uncolored. Give the first angular piece t and the second r, taking the upper-outside bearings in (0,180) and the lower-inside bearings in (180,270). All boundaries of this finite list of open regions have empty interior, so the appropriate unions are dense in the two \(\epsilon\)-disks.

## One aligned common hue, two remote

* At \(Y\): a is upper inside; h lower inside; b upper outside; c lower outside.
* At \(X\): a is upper inside; t,r split lower inside; c upper outside; b lower outside.

Put \(W=e_{315}\). Add to h only the disk of center \((1-\delta)W\) and radius \(\delta\), which is disjoint from the two base disks. At \(X\) on the strictly upper short germ of \(\Gamma_Y\), a and c are both in the closed list, since they approach from its two opposite radial sides there. Their classes at the original sites have opposite roles, so this is an actual common cross-edge from the singleton aligned a to c; removing \(t,r\) does not separate them. Only h is put in its indicated witness disk.

## Two aligned common hues, one remote

* At \(Y\): a is upper inside; b lower inside; c upper outside; h lower outside.
* At \(X\): a is upper inside; b lower inside; t,r split upper outside; c lower outside.

Now put \(W=e_{225}\). Again add the disk of center \((1-\delta)W\) and radius \(\delta\) to h alone. On the strictly lower short germ of \(\Gamma_Y\) at \(X\), b and c meet on an actual arc, giving a common cross-edge from the singleton remote c to b.

## Uniform propriety and class inequalities

Within either base disk all distances are strictly below one by its diameter. For any cross-pair of an aligned common hue let \(u\) be its genuine point near \(Y\) and \(v\) its genuine point near \(X\). These points are inside the opposing disks and their y-coordinates have the same sign. In particular \(0<u_x<v_x<1\); from their common vertical sign, \(|v_y-u_y|\le\max(|u_y|,|v_y|)\). Also \(v_x-u_x\le \min(1-u_x,v_x)\). If \(|u_y|\ge|v_y|\), bound the squared distance by \((1-u_x)^2+u_y^2<1\). If \(|v_y|\ge|u_y|\), bound it by \(v_x^2+v_y^2<1\). Thus the entire aligned hue is a subunit class spanning its two sectors.

For a cross-pair of a remote common hue the vertical signs are opposite and both points are strictly outside their opposing disks. With \(a_0=|u_y|,\ b_0=|v_y|,\ A=\sqrt{1-a_0^2},\ B=\sqrt{1-b_0^2}\), the outside inequalities and the small base disks give
\[
u_x<1-A,\qquad v_x>B,\qquad v_x-u_x>A+B-1>0.
\]
Then
\[
 |u-v|^2>(A+B-1)^2+(a_0+b_0)^2
 =1+2(1-A)(1-B)+2a_0b_0\ \ge1 .
\]
Hence the two sectors lie in genuinely separated subunit classes. Before adding their witness disks, the two private hues t,r each occupy just one subset of the X disk.

Finally for genuine h points \(u\) near \(Y\) in either example, \(u\cdot W>|u|/2\). For \(W=e_{315}\), the lower-inside condition gives \(u_x>0,u_y<0\), so in fact the projection is at least \(|u|/\sqrt2\). For \(W=e_{225}\) the same stronger bound holds if \(u_x\le0\). If \(u_x>0\) the lower-exterior condition gives \(u_x<|u|^2/2<\epsilon |u|/2\), hence
\[
u\cdot W=\frac{-u_y-u_x}{\sqrt2}
>\frac{\sqrt{1-\epsilon^2/4}-\epsilon/2}{\sqrt2}|u|>|u|/2 .
\]
It follows that \(|u-(1-\delta)W|^2<(1-\delta)^2\), since \(|u|^2<2(1-\delta)u\cdot W\). Every genuine point of the added disk is therefore strictly subunit from every such h point. The sole closed h point unit from \(Y\) is \(W\), the tangency of the added closed disk with \(\Gamma_Y\); all other h points near \(Y\) or in that disk are strictly subunit from \(Y\). This supplies an actual aligned, nonaxial h witness with consistent orientation. ### The two remaining high-label witnesses

For each of t,r also add an open disk of radius δ centered at X+(1−δ)e_α, with α respectively 202.5° and 247.5° in the first fixture, 22.5° and 67.5° in the second. All these added disks are disjoint from each other, the base disks, and the h witness disk. For the first fixture the vertical separation of r's unit witness from W=e315 is cos22.5°−√2/2>0.21, using cos22.5°>0.92 and √2/2<0.71. The horizontal separation of t's unit witness from W is √2/2−(1−cos22.5°)>0.62; both t/r unit witnesses have vertical separation from Y at least sin22.5°>0.38 and are unit from X. Their mutual distance is 2 sin22.5°. W itself is Y-unit and more than 0.7 vertically from X. These separations far exceed the maximum perturbation of centers (at most 2δ) plus the sum of the radii (2δ). In the second fixture the t/r unit witnesses have horizontal coordinates at least 1+sin22.5°, so they are well away from both base disks and the h witness disk; their mutual distance is again 2 sin22.5°. The elementary estimates follow from sin²22.5°=(2−√2)/4, cos²22.5°=(2+√2)/4 and 1.4<√2<1.42. Each t or r displacement u from X in its local sector satisfies u·e_α>|u|/2: in the first fixture the angular difference is at most 22.5°; in the second it is at most 22.5° plus arcsin(ε/2) because outside the Y disk requires u_x>−|u|²/2. The same tangent-disk calculation as for h gives strict subunit distance between every local t or r point and every point of its corresponding added disk. The corresponding closed tangency points give unit witnesses of t,r at X. Each of the three original shared hues has the opposing high endpoint as its unit witness. All labels at both high endpoints thus have their unit witnesses.

The strict same-class and remote-class comparisons for all six hues exclude any genuine short relay.

The examples verify the hypotheses local to the two endpoints, the actual h witness, and the indicated actual common robust cross-edge. No filling or consistency on the complement of these five disks is asserted. In particular neither fixture claims a plane coloring, an arbitrary extension, or terminality under any edits. A negative result for a full relay-free plane sample must use information not present in these local cap-and-witness tests alone.
