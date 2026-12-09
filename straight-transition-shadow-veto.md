# Straight \(2/4\) transition sets after profile priority

AI-assisted working proof, not peer reviewed. In a hypothetical weak six-coloring of P1 or P2, \(\Lambda_{24}\) cannot contain a nontrivial straight segment. Further, no straight line has a positive-length subset of this locus on which phase 4 has spatial density one. First apply the [priority normalization](profile-priority-exact-shell-bridge.md) with guards 2 and 4 last to prove these statements, then localize via a frozen source ball (§3) to obtain both conclusions for the original coloring. Neither result assumes BV or a true two-phase tangent. The proofs here do not control general curved or purely unrectifiable transition loci.

Write \(a=4,b=2\). We use the [direct-transition locus](complement-free-profile-reduction.md#5-common-angular-marginals-from-the-two-endpoints) and the [profile convention and table](four-pair-profile-catalog.md). At length-a.e. root of every rectifiable subset of \(\Lambda_{ab}\), its **actual** unit circle omits \(a,b\) angular-a.e. by the exact-shell priority bridge. Also \(L_a\setminus\{b\}\) is the bipartite path \(1-3-6-5\) in both profiles.

## 1. Straight segments have a wide open guard shadow

Suppose \(\Lambda_{ab}\) contains \((-L,L)\times\{0\}\). The open set
\[
 O=\{z: |z_2|<1,\quad z_1+\sqrt{1-z_2^2}\in(-L,L)
                        \text{ or } z_1-\sqrt{1-z_2^2}\in(-L,L)\}
\]
is a.e. free of \(a,b\). Every point lies on the unit circle of a root in this segment. The angular sampling exceptions and the length-null set of bad roots give a product-null subset of the \((s,\theta)\) chart for \((s,0)+e^{i\theta}\). Its image is planar null by Lipschitzness, and every point with a guard label in \(O\) belongs to that image.

Let \(y=(y_1,h)\) be sufficiently close to the middle root, with \(0<|h|\ll1\). For all unit directions \(u=(u_1,u_2)\) with \(|h+u_2|<1\), the site \(z=y+u\) belongs to \(O\). Choose its line root
\[
       s=y_1+u_1-\operatorname{sgn}(u_1)\sqrt{1-(h+u_2)^2},
\]
using either sign when \(u_1=0\). Then \(|s-y_1|\le\sqrt{2|h|+h^2}\) by the square-root inequality, so \(s\in(-L,L)\) uniformly when \(y\) is close enough to the middle. This direction condition excludes just the upward cap for \(h>0\) or downward cap for \(h<0\). The remaining angular interval contains a compact arc of width \(>\pi\), with its sites in the open guard-free \(O\). The [wide-shadow theorem](wide-guard-shadow-veto.md) therefore excludes \(y\in A_a^{(1)}\). All nearby off-line sites are excluded, so a small disk has zero \(a\)-area. Its middle cannot be in \(\Lambda_{ab}\), a contradiction.

## 2. Approximate shadow at a pure phase-4 root of a line subset

Suppose a straight line has a positive-length subset of \(\Lambda_{ab}\cap A_a^{(1)}\). Choose a measurable subset \(E\) of its line parameters of positive length where the actual shell omission holds, and a density-one parameter of \(E\). Translate and rotate so that this root is \(0\) and the line horizontal. Set \(y_r=(0,-r)\) for \(r\downarrow0\). Choose a fixed compact angular interval \(I\) of length \(>\pi\) bounded away from the downward normal, for example the complement of an open cap of halfwidth \(\pi/8\) about that direction. Then
\[
             \sup_{u\in I}|B(y_r+u,r/2)\cap A_b|=o(r^2).          \tag{1}
\]
All tested balls lie strictly below height 1 and uniformly away from height \(-1\). For \(z\) in the ball for \(u\), use the branch \(s(z)=z_1-\operatorname{sgn}(u_1)\sqrt{1-z_2^2}\), with either sign at \(u_1=0\). If \(s(z)\in E\), any image point of label \(b\) lies in a fixed planar-null set, by the Lipschitz circle sum chart over \(E\) and Fubini on angular sample failures. It suffices to bound where \(s(z)\notin E\).

If \(u_2\le3/4\), the cap exclusion puts \(u_2\) away from both \(\pm1\). Then \(|s(z)|\le Cr\) by the bounded square-root derivative; at fixed \(z_2\) the lift is translated \(z_1\). The bad area is at most \(r|[-Cr,Cr]\setminus E|=o(r^2)\). Otherwise let \(L_u=|u_1|+\sqrt r\). On the ball \(z_2>1/2\), \(1-z_2^2\asymp u_1^2+r\), and \(|s(z)|\le Cr/L_u\) by the difference-of-square-roots formula. Use \((s,z_1)\) coordinates, with inverse \((s,z_1)\mapsto(z_1,\sqrt{1-(z_1-s)^2})\). Its absolute Jacobian is \(|z_1-s|/z_2=O(L_u)\). The allowed \(z_1\) interval has length \(r\), so the bad image area is at most
\[
          CrL_u\,|[-Cr/L_u,Cr/L_u]\setminus E|=o(r^2)
\]
uniformly, since \(r/L_u\le\sqrt r\) and \(0\) is a density-one parameter of \(E\). This proves (1).

For each fixed \(C'>0\), also \(|B(y_r,C'r)\setminus A_a|=o(r^2)\) by phase-\(a\) density at \(0\). Repeat the [two-edge wide-shadow transport](wide-guard-shadow-veto.md#1-localizing-the-two-edge-transport-to-a-guard-free-arc) with center \(y_r\) and perturbation scale \(\rho=r/10\); do not assert separate density-one at the moving centers. For the forward-trimmed angular interval of \(I\) of width \(>\pi/3\), the three peripheral windows lie within \(3\rho\) of the original directions, hence inside the balls of (1). For fixed scaled angle perturbations, each indexed site's map from the translation parameter is a translate of \(\rho X\). Dividing the preceding bad areas by \(\rho^2\) gives uniformly \(o(1)\) bad-root or guard parameter measure. The exact allowed triangle constraints hold outside product-null pose sets, by their nonsingular root-angle coordinates. As in the linked proof, independent-endpoint disk coverage, overlap chains and one exact edge perturbation across two consecutive directions now give a forbidden same-side \(a\)-root triangle. This contradicts the selected density parameter. The last step does not extend as written to a root where only the **union** of the two guards has density one.

## 3. Preserve the original straight source while normalizing its unit shell

For §1, an original nontrivial segment contains a shorter nontrivial subsegment in a ball \(B\) of radius strictly less than \(1/2\). For §2, a positive-length line subset has a positive-length part in such a ball, by a countable cover. Freeze the original phase labels in \(B\) up to planar null sets in the [profile-preserving monotone construction](profile-preserving-monotone-priority.md). Interior direct-locus membership and all spatial densities there are unchanged: test smaller source balls with closures in \(B\); for sufficiently small shifts both endpoints are in \(B\), and larger tests inherit the smaller test's witness bounds. For every root of \(B\), its entire unit circle lies outside \(B\), because the diameter of \(B\) is less than one. The a.e. local priority rule on the complement therefore suffices for the exact-shell bridge on these source tracks, by the same rectifiable generic-shell Fubini step. All arguments of §§1–2 use only those actual shell restrictions at the frozen original roots and global propriety/profile of the normalized coloring. Thus §§1–2 exclude the stated original configurations as well. This does not claim that the full, potentially unbounded transition locus is preserved under normalization.
