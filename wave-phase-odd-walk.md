# Every pair of published wave color regions needs at least three colors

AI-assisted working note, not peer reviewed. This is a construction test, not an obstruction to unrestricted six-coloring. Start from the complete wave in [O’Neill–Kirkby–Astra–Fable, Theorem 3 and §§2, 4](https://charlesponeill.com/maths-releases/hadwiger-nelson/hadwiger-nelson.pdf). A natural repair is to forget its actual individual labels and pool its six legacy open color regions into three prescribed unions, then two-color each induced exact unit graph. We prove **all 15 unions of two different legacy regions contain an odd cycle**. In particular \(A_0\cup B_0\) has one of length at most 27; \(A_0\cup B_2\) has a 15-cycle; and same-sided pairs contain triangles. No original tile or large core is required to remain monochromatic. All points avoid the source boundary lines and seams, so no convention there can invalidate the witnesses. No profile grid search is used.

## 1. Geometry and four explicit endpoints

Use the paper's exact width \(W=1847355387214/10^{12}\) and height \(H=1/2\). In column \(iW<x<(i+1)W\), put \(u=x-iW\), \(t=y-3i/4\). The left side \(u<r(t)\) has phase \(j=\lfloor2t\rfloor\bmod3\) (call it \(A_j\)); the right side \(u>r(t)\) has phase \(j=\lfloor2(t+1/4)\rfloor\bmod3\) (call it \(B_j\)). Use only strict interiors. Section 4 certifies that \(0.876497\le r\le0.970859\) for the entire piecewise-linear profile. The identities \(r(H-t)=r(t)\) and \(r(t+H/2)+r(t)=W\) give the exact value \(r(1/8)=W/2\).

Put \(L=0.876496\). The core
\[
 A=\{0<x<L,\ 0<y<1/2\}
\]
is strictly in \(A_0\), and
\[
 B=\{W-L<x<W,\ -1/4<y<1/4\}
\]
is strictly in \(B_0\) because \(W-L=0.970859387214>0.970859\). Use the same conservative core widths in all columns and all vertical translates of phase zero. The reflection through \(C=(W/2,1/8)\) is \(I(x,y)=(W-x,1/4-y)\). It swaps these paired-phase cores: physical column \(i\) goes to \(-i\), \(u\) to \(W-u\), and \(t\) to \(1/4-t\). An \(A_0\) height \(t\in(3m/2,3m/2+1/2)\) becomes a \(B_0\) height \(1/4-t\in(-3m/2-1/4,-3m/2+1/4)\). The reverse follows by involution. No reflection symmetry of the actual variable seam beyond the fixed core inclusions is needed.

Set
\[
 \epsilon=(1/10000,0),\qquad
 e=\left(\frac{463}{500},-\frac{\sqrt{35631}}{500}\right),\qquad
 z=C+\epsilon,\qquad a_\pm=C\pm\epsilon+e,\qquad b=I(a_-)=C+\epsilon-e .
\]
The vector \(e\) is exactly unit by squaring. Then \(z\) is strictly in \(B_0\) of column 0, by \(r(1/8)=W/2\) and the positive horizontal offset. Both \(a_\pm\) are strictly inside the left \(A_0\) core of column 1 (raw height between \(-3/4\) and \(-1/4\), relative horizontal coordinate less than \(L\)). In fact
\[
 1.8495<(a_\pm)_x<1.8498,\qquad
 -0.253<(a_\pm)_y<-0.252 .
\]
The vertical bound uses \(.377<\sqrt{35631}/500<.378\). The reflected \(b\) is therefore in the \(B_0\) core of column \(-1\). The terminal pairs \(az\) and \(bz\), where \(a=a_+\), are exactly unit.

## 2. Explicit equal-parity walks to a central unit rung

Let \(\ell=.001,\ h=.49,\ \beta=(\ell+h)/2=.2455,\ Y=1/8\), and put \(X=(W-1)/2\), \(P=(X,Y)\). We construct a unit walk of length 12 from either \(a_\pm\) to \(P\), alternating actual \(A_0,B_0\) cores at every step.

First step by \((-{\sqrt3}/2,1/2)\) to \(b_\pm^1\). This is inside \(B\) because its coordinates satisfy
\[
 .983<(b_\pm^1)_x<.984,\qquad .247<(b_\pm^1)_y<.248
\]
by \(.8660<\sqrt3/2<.8661\). Take a leftward unit step down to height \(\ell\), namely to
\[
 (x_\pm,\ell)=\left((b_\pm^1)_x-\sqrt{1-((b_\pm^1)_y-\ell)^2},\ell\right).
\]
Here the radical is between .969 and .970 (square the bounds using \(.246<(b_\pm^1)_y-\ell<.247\)). In particular \(x_\pm\in(.012,.016)\) and this new point is in \(A\).

Here is an adjustable four-step module starting at \(A\)-point \((x,\ell)\). For \(t\in[-.24,\beta]\) define \(D_t(y)=\sqrt{1-(y-t)^2}\) and
\[
 \Delta(t)=D_t(\ell)-D_t(h)\ge0.
\]
Use successively the points
\[
 (x+D_t(\ell),t),\quad(x+\Delta(t),h),\quad
 (x+\Delta(t)+D_\beta(h),\beta),\quad(x+\Delta(t),\ell).
\]
The first and third are in \(B\), and every step is exactly unit: \(D_\beta(h)=D_\beta(\ell)\) since \(\beta\) is the midpoint. The module shifts the initial low \(A\)-point horizontally by \(\Delta(t)\), without changing its height. The continuous function has \(\Delta(\beta)=0\) and
\[
 .286< \Delta(-.24)=\sqrt{1-.241^2}-\sqrt{1-.73^2}<.288
\]
(e.g. the two terms lie in \((.970,.971)\) and \((.683,.684)\)). Take the first module at \(t=-.24\), and choose the second at \(t\in(0,\beta)\) by the intermediate value theorem so the final horizontal coordinate equals \(X\). Indeed
\[
 0<X-(x_\pm+\Delta(-.24))<.127<\Delta(0),\qquad \Delta(\beta)=0,
\]
where \(\Delta(0)>.99999-.872=.12799\) by squaring the two radical bounds. Restricting the second module to positive \(t\) also avoids the alternative-side boundary at height zero.
Every intermediate \(A\)-abscissa is between \(x_\pm\) and \(X\). For each intermediate \(B\)-abscissa its displacement right from the corresponding \(A\)-abscissa is greater than .969 (the low-site and midpoint arguments have vertical magnitude at most .2445) and at most one. Thus it is in \((.981,1.425)\subset(W-L,W)\), at a strict \(B\) height by its definition. This also verifies the module stays in the safe cores for both signs and any nonunique IVT choice.

Finally change height from \(\ell\) to \(Y\) at horizontal coordinate \(X\) via the \(B\)-point \((X+D_\gamma(\ell),\gamma)\), \(\gamma=(\ell+Y)/2\). Its core membership follows from the same bounds and \(D_\gamma(\ell)=D_\gamma(Y)\) makes both steps unit. The two starting steps, two four-step modules and two final steps total 12. All algebraic relations can be used exactly; the IVT parameter is given by explicit radical equations on a compact interval with the indicated endpoint signs.

Now \(I(P)=(X+1,Y)\), so the central rung \(P,I(P)\) is unit. Follow \(z\to a_+\), its 12-step walk to \(P\), the central rung, the reverse reflection of the \(a_-\)-walk from \(I(P)\) to \(b=I(a_-)\), and \(b\to z\). These are \(1+12+1+12+1=27\) unit edges in \(E_0\). By decomposing at any repeated vertices an odd closed walk contains an odd simple cycle. This rules out every bipartition of the designated phase, regardless of regularity or periodicity, without requiring any of its original individual A/B labels to remain fixed.

### Independent component check

The same existence conclusion can be seen without the finite modules. Every point of \(R=(.006,.84)\times(0,1/2)\) has both a closer-than-one and farther-than-one point in \(B\): to the left side of \(B\) the infimum squared distance is at most \((.970860-.006)^2+.25^2<1\), while to its right it is at least \((W-.84)^2>1\) in the limiting supremum. Along the circle there is then an open opposite-color arc. Choose two distinct nonparallel unit directions into \(B\). In the walk \(x\to y\to x\to y'\to x\) keep steps 1 and 3 fixed, and vary the angles of returns 2 and 4. Their tangent derivatives are independent and all intermediate sites stay in the original open cores under small perturbations, so the endpoint reaches an open neighborhood of \(x\) in its alternating component. Thus reachability partitions the connected \(R\) into relatively open components and all of \(R\) is in one. Its reflection has the same property, and \((.4,.125)\) and \((1.4,.125)\) give a unit rung between them. The explicit two-step entrances above land in \(R\), and the alternating return path between \(a_+,b\) has odd length. The finite modules give the stated size bound in place of this IFT argument.

## 3. Every cross-type pair

Vertical translations by \(H\) preserve the wave geometry and shift both phase indices by one. It is enough to treat \(A_0\cup B_\Delta\), \(\Delta\bmod3\). The walk above is \(\Delta=0\). The reflection \(J(x,y)=(x,H-y)\) retains column \(i\) and sends \(t\) to \(H-t-3Hi\). By \(H\)-periodicity and \(r(H-t)=r(t)\), it preserves the two sides and sends \(A_j\) to \(A_{-j}\), \(B_k\) to \(B_{1-k}\), with indices modulo three. Thus it sends the first walk into \(A_0\cup B_1\).

For \(\Delta=2\), the entire strict split rectangle
\[
 ((-L,0)\cup(0,L))\times(0,1/2)
 \ \subset\ B_2\text{ of column }-1\ \cup\ A_0\text{ of column }0 .
\]
On the left the local abscissa is \(W+x>W-L\); the local ordinate is \(t=y+3/4\in(3/4,5/4)\), exactly the \(B_2\) band. Put \(s=7/8\), \(k=\sqrt{15}/8\). Alternate eight forward increments \((s,(-1)^m k)\), \(m=0,\ldots,7\), separated by seven backward increments \((-1,0)\). Each is strictly unit, the total vertical increment vanishes and the horizontal total is \(8s-7=0\). Before forward steps the horizontal coordinates relative to the start are \(-m/8\), \(0\le m\le7\); after the first seven forward steps they are \((7-m)/8\), \(0\le m\le6\). These 15 numbers are all distinct and lie in \([-7/8,7/8]\). Start at horizontal coordinate \(1/2000\), and at vertical coordinate \((1/2-k)/2\). Since \(7/8+1/2000<L\) and \(k<1/2\), every vertex stays strictly in the rectangle and its horizontal coordinate is never zero. The two height levels avoid all its horizontal seams as well. This is an explicit 15-cycle (indeed induced: horizontal distance one can occur only on a designated backward step, and cross-height distance \(7/8\) only on a designated forward step).

## 4. Every same-type pair, and the precise regrouping obstruction

Every unordered pair of distinct \(A\)-phases becomes \(A_0\cup A_1\) under an integer vertical translate by \(H\). In column zero, the safe portion \((0,L)\times((0,1/2)\cup(1/2,1))\) belongs to it. Take one vertex \((1/1000,1/100000)\), a second displaced by \(u=(1/100,c)\) with \(c=\sqrt{1-1/10000}\), and the third displaced by \(R_{-\pi/3}u\), where \(R\) denotes rotation. This is an exact unit equilateral triangle. The largest horizontal coordinate is less than \(.001+.005+.8661=.8721<L\); the second vertical coordinate is below one and above \(1/2\) since \(.999<c<.99999\), and the third is
\(.00001+c/2-\sqrt3/200\in(.490,.493)\). All three sites are strict. The earlier center reflection \(I\) sends \(A_j\) to \(B_{-j}\), treating every \(B\)-pair.

Therefore **every one of the 15 unions of two distinct legacy color regions requires at least three colors**. This is stronger than the nine cross-pair claims. In particular any way of pooling the six regions in three fixed pairs, then allowing arbitrary two-coloring inside each pair, fails. More generally, no partition of the legacy regions into three or more nonempty separately paletted groups with disjoint palettes totaling at most six can work. A single legacy region needs at least two labels: \(A_0\) itself contains a strict unit pair starting at \((.001,.001)\) with displacement \((.87,\sqrt{1-.87^2})\); symmetry treats the other five. Any group containing two legacy regions needs at least three labels by the theorem. At least three groups therefore cost at least \(2+2+3=7\) if any is nonsingleton, and cost twelve if all are singletons. We make no assertion about a regrouping into just one or two palettes, or a coloring free to move points between legacy groups.

### Replay and relationship to earlier repairs

Run `python3 -B verify_wave_phase_odd_walk.py` beside this note. This independently checks the rational position, radical, interval, and step-count margins, with no floating arithmetic. The profile bounds and midpoint symmetry are the stated primary inputs from §4. Our earlier [wave-core and defect result](six-color-complete-wave-limits.md) quantified the obstruction to keeping large rectangles individually monochromatic, even with unspecified labels on those rectangles and arbitrary choices in the gaps. The present obstruction fixes only the palette budget on paired unions and does not require any one rectangle, or any one original tile interior, to remain monochromatic.
