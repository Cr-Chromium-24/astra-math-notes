# Sector rigidity at two-color tangents with a bipartite pruned link

AI-assisted research note, independently checked; not peer reviewed. This proves the sector input used by the [interface veto](bipartite-pruned-link-bv-veto.md). No interface-length restriction is asserted here.

Let \(c\) be a finite weak proper measurable coloring of the Euclidean plane. Let \(a,b\) be two distinct labels, and suppose the realized triangle link at \(a\), after deleting \(b\), is bipartite with sides \(E,F\) on the remaining labels (isolated names can be assigned a side). We write \(A_i\) for each phase. A point \(x\) has an **ordered two-phase halfplane tangent** with normal \(n\) if, after rescaling by \(r\downarrow0\) at \(x\), the indicators of \(A_a,A_b\) converge in local planar \(L^1\) to those of \(n\cdot w<0\) and \(n\cdot w>0\), respectively. The conclusions below concern such tangents, not merely occurrence of \(a/b\) direct changes at \(x\).

## 1. Excluding the other guard off the two normal directions

Translate \(x\) to the origin. Set \(\kappa=\pi/3\), \(R=R_\kappa\), and let \(J\) be rotation through \(\pi/2\). For any compact set of unit directions \(u\) avoiding \(\pm n\), put
\[
            \lambda(u)=-3/(n\cdot Ju),\qquad v_r(u)=e^{ir\lambda(u)}u .
\]
The denominator is bounded away from zero over the compact directions. For the fixed unit displacement \(v_r(u)\), the ball \(B(u-rn,3r/8)\) pulls back to a ball centered at
\[
               u-rn-v_r(u)=-rn-r\lambda(u)Ju+O(r^2)
\]
with uniform error. Its center has \(n\)-coordinate \(2r+O(r^2)\), so the pulled-back ball is entirely in \(n\cdot w>0\) and within \(O(r)\) of the origin. By the tangent hypothesis it misses \(A_b\) on area \(o(r^2)\), uniformly on these directions. Since for **every fixed** unit displacement the same-label overlap of \(A_b\) is zero, the peripheral ball \(B(u-rn,3r/8)\) has \(A_b\)-area \(o(r^2)\), uniformly. The fixed-displacement statement follows from weak properness by local translation continuity from angular-a.e. directions. There is no claimed estimate when \(u\) tends to either normal.

## 2. Even-walk transport on each normal-bounded angular sector

Let \(t\) range over a compact angular subinterval contained strictly in one of the six sectors with endpoints \(\arg n+j\kappa\). Then all three directions \(z_j=R^j e^{it}\), \(j=0,1,2\), are uniformly away from \(\pm n\). Take
\[
\begin{split}
 e_j&=z_{j+1}-z_j\quad(j=0,1),\\
 p_0&=z_0-rn+rX,\qquad
 p_{j+1}=p_j+e^{ir\theta_j}e_j,\qquad
 w_j=p_j+R e^{ir\theta_j}e_j .
\end{split}
\]
Here \(|X|\le1/8\) and \(|\theta_j|\le1/8\). Since \(z_j+Re_j=0\), both \(w_j\) lie in \(B(-rn,3r/8)\) in the \(a\) halfplane, and each \(p_j\) lies in \(B(z_j-rn,3r/8)\). For fixed angles, each site is a translation of \(rX\). The tangent estimate for the two \(w_j\), and §1 for **all three** \(p_j\), show that outside parameter measure \(o(1)\) we have \(c(w_j)=a\) and \(c(p_j)\ne b\). For each fixed \(t\), the product-null illegal pose set can also be discarded: fixing the other angle, the map \((X,\theta_j)\) to the triangle root \(w_j\) and its peripheral angular direction is nonsingular. Thus both exact triangles are allowed, \(c(p_j)\ne a\) by properness, and the three peripheral labels form a two-edge walk in \(L_a\setminus\{b\}\). In particular the labels at \(p_0,p_2\) are on the same bipartition side.

Set \(c_0=1/64\) and \(Y=(p_2-z_2+rn)/r\). The endpoint map has form
\[
 (X,\theta)\longmapsto (X,Y),\qquad
 Y=X+F_r(\theta),\qquad
 F_r(\theta)=\frac{(e^{ir\theta_0}-1)e_0+(e^{ir\theta_1}-1)e_1}{r}.
\]
The linearization \(L\theta=\theta_0Je_0+\theta_1Je_1\) has least singular value \(1/\sqrt2\), since \(e_0,e_1\) make angle \(\pi/3\). On the parameter disk of radius \(1/8\) we have \(|F_r-L|\le r/128\), by the quadratic exponential remainder. For \(|v|\le 2c_0=1/32\) and \(r\le1\), the map \(\theta\mapsto L^{-1}(v-(F_r(\theta)-L\theta))\) maps that disk strictly to itself. Brouwer gives \(F_r(\theta)=v\). Thus all pairs \(X,Y\in B(0,c_0)\) are covered. The endpoint map has Jacobian at most one from the two unit angle-derivative columns, so the image of bad parameters has measure \(o(1)\) by the area formula; each mismatching endpoint pair has all its preimages bad. The bound is uniform on the chosen compact sector.

The two independently chosen endpoint balls therefore give matching sides with probability \(1-o(1)\), so at least \(1-o(1)\) of the first ball \(B(z_0-rn,c_0r)\) belongs to **one** side, uniformly along the compact sector. For fixed small \(r\), this side must be constant on the subarc by chaining overlapping balls: when centers are within \(c_0r\), the overlap has at least a quarter of a ball's area, and different dominant sides cannot cover that overlap by their \(o(1)\) minority portions. Whenever the actual shell site \(z_0\) is a spatial density-one point of a label, its side agrees with that dominant side: the shifted ball is contained in an \(O(r)\) ball about \(z_0\) and has a fixed positive multiple of \(r^2\) as its area. Thus **at a root whose shell is angular-a.e. typical, all six open sectors separately have a constant bipartition side angular-a.e.**, by passing through compact subarcs. This proof does not connect two neighboring sectors by the shifted-ball overlap: the middle site \(p_1\) matters, and all three directions must avoid the normals.

At such a typical shell root the six sector sides necessarily alternate. Both guard labels are absent at angular-a.e. typical sites at unit distance from \(x\): otherwise the density-one peripheral site and the positive density of the same guard at \(x\) contradict fixed-direction nonconflict. If \(u,Ru\) are typical, their actual labels form an edge in \(L_a\setminus\{b\}\). To see this, vary the exact triangle with root \(x\) by common translations in a radius-\(r\) open subball on the \(a\) side of the blown-up root and by angles in a length-\(r\) interval. The root belongs to \(A_a\) except area \(o(r^2)\); the two peripheral labels each fail on \(o(r^2)\) area uniformly in angle by density one at their exact sites. Thus this palette has positive pose measure. Since the edge crosses the bipartition, consecutive sectors have opposite sides. For almost every root in a rectifiable track of such tangents the fixed shell is indeed typical by the circle-sum area formula: for a nonzero-speed Lipschitz chart \(\gamma\), the map \((s,t)\mapsto\gamma(s)+e^{it}\) pulls back planar-null sets off the product-null locus \(\gamma'(s)\cdot e^{it}=0\).
