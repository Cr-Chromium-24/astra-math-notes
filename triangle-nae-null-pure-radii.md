# No positive-measure family of pure radii in a binary unit-triangle partition

AI-assisted research note, independently checked; not peer reviewed. The condition is nonvacuous: [Erdős, Graham, Montgomery, Rothschild, Spencer and Straus](https://mathweb.ucsd.edu/~ronspubs/73_02_euclidean_ramsey_i.pdf) give a binary strip coloring avoiding monochromatic unit equilateral triangles. We prove a radial mixing property of any measurable partition with this avoidance, without assuming BV or open phases.

**Theorem.** Let \(X,Y\) partition the plane up to null sets. Suppose their monochromatic unit equilateral triangle poses each have zero area \(\times\) angle measure. For every fixed center \(z\), at almost every radius \(r>1/2\), the circle \(S(z,r)\) contains positive angular measure of each group's spatial density-one points. In particular a positive-length family of full angular shells of either group is impossible even if neither group contains any open annulus.

## 1. Transfer on genuinely angular-a.e. pure radii

Translate \(z\) to the origin, set \(s=\sqrt3/2\), and let \(A_X,A_Y\) be the respective sets of radii \(r>1/2\) whose angular samples are almost all spatial density-one points of that group. These sets are measurable by polar Fubini; use Borel density-one representatives of the planar groups. Distinct groups' density-one sets are disjoint. Almost every radius is polar-a.e. typical, meaning that the two angular fractions add to one, since the union of these density-one representatives is spatially conull. It suffices to show \(|A_X|=|A_Y|=0\).

If the two base vertices of an exact unit equilateral triangle have density one of \(X\), its apex must have density zero of \(X\) (and hence density one of \(Y\)). Otherwise at some sequence of radii \(\eta\downarrow0\), the apex ball has at least \(c\eta^2\) area of \(X\), for a fixed \(c>0\). Vary the apex through that ball and the orientation through an interval of length \(2\eta\) centered at the original angle. For each angle the two base vertices range over translates of the apex ball, contained in radius \(O(\eta)\) balls around the corresponding original density-one base points. The union of the two excluded apex subsets is \(o(\eta^2)\), uniformly in these angles. This yields a positive-area family of choices of an \(X\)-apex at each such angle and therefore positive joint pose measure, contradiction. The same implication holds with \(X,Y\) exchanged; we do not require the exact angle or apex to be pre-typical.

For fixed \(r\in A_X\), use the chord with endpoints \((\sqrt{r^2-1/4},\pm1/2)\) and rotate it by a common angle about the origin. As the angle varies, each base sweeps \(S(0,r)\) by an angular translation; both base sites therefore lie in their density-one set for a.e. angle. The two possible equilateral apices have positive radii
\[
 f_+(r)=\sqrt{r^2-\tfrac14}+s,\qquad
 f_-(r)=\sqrt{r^2-\tfrac14}-s
\]
when the second is used in the positive far regime. For each branch the apex likewise sweeps its circle by a fixed angular translation, so the density-one triangle implication applies for a.e. angle. Thus \(f_+\) maps \(A_X\) into \(A_Y\), and similarly \(f_-\) does when \(r>1\) and its output exceeds \(1/2\). This uses exact angular-a.e. samples on the original circle, not a radial continuity claim. The roles may be exchanged.

## 2. Finite overlap with distortion controlled

Both maps above are increasing with derivative \((1-1/(4r^2))^{-1/2}>1\). Also \(f_+(r)>r+c_0\) for \(r>1/2\), \(c_0=s-1/2>0\), and \(f_+(r)<r+s\). For each lower reference \(a_0>1/2\), there is a constant \(L=L(a_0)\ge1\) such that every iterate of \(f_+\) on \([a_0,\infty)\) is \(L\)-Lipschitz. Indeed,
\[
  0<\log f_+'(r)=-\tfrac12\log(1-1/(4r^2))
       \le \frac{1}{8(1-1/(4a_0^2))r^2}\quad(r\ge a_0),
\]
and along the orbit from any such \(r\) the sum of the right sides is uniformly bounded by the convergent sum using \(r_j\ge a_0+c_0j\).

In the far region \(r\ge2\), set \(F=f_-\circ f_+\). It preserves the group of a pure radius, with positive output \(>1/2\), and its two square-root deficits give
\[
  \frac1{8r}\ \le\ r-F(r)\ <\frac1{2r}.
\]
The lower bound uses just \(r-\sqrt{r^2-1/4}=(1/4)/(r+\sqrt{r^2-1/4})\ge1/(8r)\); the upper bound follows by writing the second deficit as \((1/4)/(f_+(r)+\sqrt{f_+(r)^2-1/4})\) and noting that both denominators exceed \(r\). Moreover \(0<\log F'(r)\le K/r^2\) over \(r\ge2\) for one absolute \(K\), by the preceding derivative bound twice and \(f_+(r)>r\).

If \(A_X\) has positive length, take one Lebesgue density-one radius \(r_*>1/2\) of \(A_X\) and choose \(a_0\in(1/2,r_*)\). Choose a bounded open interval \(I_0=(a,b)\subset(a_0,\infty)\) about \(r_*\) of width \(w>0\), on which \(A_X\) misses less than \(\epsilon w\), with \(\epsilon=1/(16L)\). Let \(I_n=(a_n,b_n)=f_+^n(I_0)\). Each \(I_n\) has width at least \(w\). Apart from length at most \(L\epsilon w\), its radii are pure of the group with parity \(n\) (by exact transfer and the Lipschitz bound on the image of the exceptional set).

Take \(n\) large and \(\rho=a_{n-1}+w/4>3+2/w\). Both \(I_{n-1}\) and, if \(a_n\le \rho\), \(I_n\) contain \(J=(\rho,\rho+w/2)\), since \(b_n\ge b_{n-1}\ge a_{n-1}+w\). Otherwise apply \(F\) successively to \(I_n\) until its lower endpoint is first at most \(\rho\). Each previous iterate has lower endpoint \(>\rho\), and \(a_n<\rho+s\). Since on the lower endpoints the drift is at least \(1/(8a_n)\), the stopping step count is at most \(8a_ns+1\). The final lower endpoint \(\ell\) is greater than \(\rho-1/(2\rho)>\rho-w/4\). The final width is at least \(w\) by derivatives greater than one, so this final interval also contains \(J\). Every evaluated radius of each applied \(F\) is \(>\rho\); a derivative bound for the composite through its stopping step is therefore
\[
 \exp\!\left(\frac{K(8a_ns+1)}{\rho^2}\right)\le 2
\]
when \(n\) is large, since \(a_n<\rho+s\) and \(\rho\to\infty\). This bound concerns the entire original interval \(I_n\), not just its lower endpoint. It also holds in the zero-step case.

The transported purity set in the final interval misses at most \(2L\epsilon w\) of its length, by exact two-step transfers and the composite Lipschitz bound. In \(I_{n-1}\) the opposite purity set misses at most \(L\epsilon w\). Their common interval \(J\) has length \(w/2>3L\epsilon w\), so some radius is forced pure in both groups, contradiction. The same proof treats \(A_Y\). In particular no full open annulus of radii above \(1/2\) can belong up to null sets to only one group. The conclusion is stronger: there cannot even be a positive-measure family of pure radii with no interval at all. There is no asserted uniform minority fraction or exceptional radial set shared between different centers.
