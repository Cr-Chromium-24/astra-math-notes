# A pinched attached separator can change anchor labels without a robust triple

Working mathematical manuscript prepared with GPT-6.2 Astra Ultra. Independently checked in a separate review; not peer reviewed.

This is a purely topological example for the polar-rectangle model of the attached separator, not a unit-distance coloring, a class-block realization, or an extension to the six-color plane problem.

On the whole coordinate plane let
\[
 g(y)=\begin{cases}0&y\ge0,\\8y&y<0,\end{cases}
 \quad w(y)=2y^2,\qquad
 \ell(y)=g(y)-w(y),\quad u(y)=g(y)+w(y).
\]
Define disjoint open regions \(O_H=\{\ell(y)<x<u(y)\}\), \(O_T=\{x<\ell(y)\}\), \(O_R=\{x>u(y)\}\). Their union is dense (its complement is the two continuous graphs). Their closures are
\[
 H=\{\ell(y)\le x\le u(y)\},\quad T=\{x\le\ell(y)\},\quad R=\{x\ge u(y)\}.
\]
For T and R this follows by horizontal approximation. For H the same argument applies at y nonzero, where \(w(y)>0\); at \(y=0\) the only point with the weak inequalities is \((0,0)\), approached by the middle points in \(O_H\) with \(y>0\). Thus the three closed sets really are closures of genuine opens and cover every point. In particular \(T\cap R=\{(0,0)\}\) in the entire plane, including the boundary of the square used below; there is no nondegenerate T–R continuum anywhere.

Use the closed square \(S=[-1,1]^2\) with its top edge as the outer rim, bottom edge as the inner side and vertical edges as the two radial sides. Its top collar \(y\ge3/4\) is genuinely pure H, because \(g(y)=0\) and \(w(y)\ge9/8>1\). Its bottom collar \(y\le-3/4\) is genuinely pure R, because \(u(y)=8y+2y^2\le-39/8<-1\) there. There is no fourth support in the model.

Let
\[
 M=\{(\pm2y^2,y):0\le y\le 1/\sqrt2\}.
\]
This is the union of two actual arcs glued at \((0,0)\), hence a compact continuum. It lies in \(H\cap(T\cup R)\), spans the two vertical sides, and misses both circular-side analogues and their pure collars. Its left-side contact is only in H,T and its right-side contact only in H,R (among the anchor labels the sets are \(\{T\},\{R\}\)); at the shared pinch the exact closed list is \(H,T,R\). The upper portion of \(H\cap S\) is connected: each point connects horizontally to \(x=0\) and then vertically to the pure top collar. It contains all of \(M\), so \(M\) really is attached to the outer interval through a single actual H-component. The two true pair arcs on \(M\) give robust H–T and H–R at the pinch. But T–R at that point is not robust, since their whole closed intersection is a singleton. In particular there is no fully robust triple even though the separator has distinct side anchor sets and both its pair pieces are true arcs, not just cofinal contacts.

The complement of H here separates the two genuine anchor regions: it is the disjoint union \(\{x<\ell(y)\}\cup\{x>u(y)\}\), so no connected open subset can meet both \(O_T,O_R\) without entering H. The lower continuation of H exits through the left vertical side, allowing the left side near the bottom to be R. Thus this example does not satisfy opposite anchored-color exclusions along the *entire* radial sides, which would give an actual Sperner triangle. It shows why endpoint side-label sets alone are insufficient and why the local connected exterior condition in the companion inference is nonautomatic.
