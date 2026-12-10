# Measurable absolute markers in the locally finite transfer

*Research note developed with GPT-6.2 Astra Ultra; independently checked within the project and not peer reviewed.*

This is an addendum to [absolute open anchors in ordinary-to-weak transfer](local-ordinary-weak-anchored-transfer.md). For an ordinary coloring defined on the **full real plane**, the absolute test domains $U\subset G=\mathbb R^2\rtimes S^1$ may be arbitrary Haar-measurable sets, not just open. For a coloring only of the algebraic plane, the open-anchor version remains the proved scope: restricting all Haar-measurable functions to the dense algebraic group does not faithfully encode Haar integration.

The rules remain countably many fixed finite **algebraic templates**, each with one finite set of allowed tuples and one measurable absolute test domain. Equivalently, one can allow a measurable finite-valued list of allowed label tuples depending on the absolute pose. As before, a verified conditional pair-product support selector is required. The assertion is an exact preservation modulo Haar-null exceptional poses, not a claim about pointwise weak values on one designated null-set angle.

## 1. Preserve all measurable base tests

Use the same real pose group $G$, countable right-action group $D=E\rtimes K$, and configuration space $\Omega=[m]^E$. This time the graph assignment $\gamma(x)$ is defined for **all real** $x=(p,u)\in G$ by $\gamma(p,u)(a)=c(p+ua)$, though it may not be measurable. The same relation $\gamma(xd)=S_d\gamma(x)$ holds for $d\in D$.

On the vector space of bounded arbitrary real functions of compact support in $G$, positively extend Haar integration from its bounded Haar-measurable members. For example dominate Hahn–Banach by the infimum of the Haar integrals of bounded compactly supported **Haar-measurable** pointwise majorants. For a continuous or measurable $f$ in the original domain this bound equals its integral; positivity follows by the zero majorant of $-f$ when $f\ge0$. The right amenable mean over $D$ can again average the right translates of this extension (uniform boundedness follows by translating a common integrable majorant). Call the resulting invariant functional $M$. It is **exact on every bounded compactly supported measurable base test**, since each translate of such a test already has its Haar integral.

Restrict $F\mapsto M(x\mapsto F(x,\gamma(x)))$ to $C_c(G\times\Omega)$ and use Riesz as before to obtain $\nu$. It has Haar base, finite physical-origin windows and right-action invariance. Let $J(\omega)\in\{0,1\}$ be a forbidden tuple's cylinder indicator at an algebraic relative pose $d$, and let $f(x)=1_{\{|p|\le n\}}1_U(xd)$. By the ordinary full-plane hypothesis,
$$
                         M\big(f(\cdot)\,J(\gamma(\cdot))\big)=0.
$$
To identify this with an integral under $\nu$, take compactly supported continuous $\varphi_j$ approximating $f$ in Haar $L^1$, with all supports in a common compact enlargement of the physical window (angular coordinate compact). On the graph functional, by positivity the error is at most $M(|f-\varphi_j|)=\|f-\varphi_j\|_{L^1(G)}$; on the Riesz measure the same bound follows from its Haar base and $0\le J\le1$. For $\varphi_j(x)J(\omega)$ the two integrals agree by Riesz because $J$ is a continuous cylinder. Passing to the limit gives
$$
                         \int f(x)J(\omega)\,d\nu(x,\omega)=0.
$$
Complete the Haar sigma-field if needed; the pullback of every Haar-null set to the base is $\nu$-null. Exhaustion in $n$ proves the marked zero law. The measurable marker is in the conditional factor because the factor contains the completed physical base. Thus the sigma-finite Hilbert localization and exact conditional pair independence from the open-anchor proof proceed without change.

## 2. Real positions without open-marker margins

Let $d_j\in D$ converge to a real relative rigid pose $d\in G$. For each fixed finite base window $K_n=\{|p|\le n\}$,
$$
  \int_{K_n} \big|1_U(xd_j)-1_U(xd)\big|\,dx\longrightarrow0 .
$$
Indeed all $K_n d_j$ and $K_nd$ lie in one compact enlarged base window. Truncate $1_U$ to that window and use strong $L^1$ continuity under right translation on $G$ (by $C_c$ density and right Haar invariance). This convergence also holds in local $L^1(\nu)$ because $\nu$ has Haar base. The selected tuple products already converge in local $L^1(\nu)$ by the continuous-vector argument with physical cutoffs. The product of a bounded marker and bounded tuple product therefore converges in local $L^1(\nu)$. Algebraic zero marked integrals transfer to real positions, no eventual-pointwise marker membership needed. Tonelli and the fixed sample's rigid change to physical coordinates give the same measurable rules there. Jointly measurable field versions chosen only for a.e. relative position suffice: the preimage of their spatial-null exception under any fixed-angle template-site map is planar null by translation invariance.

For example, if one phase of the *ordinary* sample is a given measurable set $A$, two unary rules (site in $A$ requires that hue, site outside $A$ prohibits it) preserve that whole phase modulo planar null sets after transfer. One may likewise freeze a prescribed partial measurable coloring on any measurable subdomain, using its separate label sets.

A reverse weak-to-ordinary implication for **all** such markers is not asserted. It does hold for testing only at points of Haar density one of the marked domains: in any finite subsystem, a small common motion keeps each density-one marker with fraction tending to one, by the right-translation diffeomorphism of the pose group for each fixed template placement, while all tested weak forbidden events remain null. A generic common motion therefore respects the finite constraints, and compactness gives their pointwise completion. In particular the earlier open-marker converse is retained. A measurable marker can include null or low-density points with no corresponding pointwise consequence from a weak pose-a.e. law; the forward direction above makes no such inference.
